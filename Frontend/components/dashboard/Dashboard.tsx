import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  FileText,
  Settings,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Users,
  Shield,
  Monitor,
  Menu,
  X,
  Mail,
  Globe,
  FileEdit,
  ExternalLink,
  GraduationCap,
  Calendar,
  LucideIcon
} from 'lucide-react';
import { User, Language, SiteData, HeroSlide } from '../../types';
import { PdfDocument, Project, Partner } from '../../types';
import { translations } from '../../translations';
import { sidebarItemsData } from '../../src/data/dashboardData';

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Menu,
  Globe,
  Monitor,
  Users,
  FileText,
  FileEdit,
  Shield,
  ExternalLink
};

// Modular Components
import ControleVisibilite from './ControleVisibilite';

import GestionnaireActualites from './GestionnaireActualites';
import GestionnaireServices from './GestionnaireServices';
import GestionnaireMedias from './GestionnaireMedias';
import GestionnaireArticles from './GestionnaireArticles';
import GestionnaireMenu from './GestionnaireMenu';
import GestionnaireFormation from './GestionnaireFormation';
import GestionnaireSessions from './GestionnaireSessions';
import GestionnaireFormateurs from './GestionnaireFormateurs';
import GestionnaireCalendrier from './GestionnaireCalendrier';
import EspaceFormation from './EspaceFormation';
import EditeurContenu from './EditeurContenu';
import GestionnaireAccueil from './GestionnaireAccueil';
import GestionnairePartenaires from './GestionnairePartenaires';
import PdfManager from './PdfManager';
import ProjectsManager from './ProjectsManager';
import PartnersManager from './PartnersManager';
import GestionnairePiedDePage from './managers/GestionnairePiedDePage';
import GestionnaireEnTete from './GestionnaireEnTete';
import GestionnaireHero from './GestionnaireHero';
import IdentityManager from './IdentityManager';
import UserManager from './UserManager';
import SideImagesManager from './SideImagesManager';
import GestionnaireContact from './GestionnaireContact';
import LoginPageManager from './LoginPageManager';
import NotificationBell from './NotificationBell';
import { uploadFile } from '../../src/utils/api';

// Modals
import PdfEditorModal from './modals/PdfEditorModal';
import ProjectEditorModal from './modals/ProjectEditorModal';
import SideImageEditorModal from './modals/SideImageEditorModal';
import PartnerEditorModal from './modals/PartnerEditorModal';

import { StatsCard, ListCard, GaugeWidget } from './DashboardWidgets';

export interface DashboardProps {
  user: User;
  onLogout: () => void;
  lang: Language;
  onLangChange: (lang: Language) => void;
  siteData: SiteData;
  onUpdateSiteData: (data: SiteData) => void;
  onRefreshMenus?: () => void;
  autoSaveStatus?: 'idle' | 'saving' | 'saved' | 'error';
  onSaveAndExit?: (data: SiteData) => Promise<void>;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  onLogout, 
  lang, 
  onLangChange, 
  siteData, 
  onUpdateSiteData, 
  onRefreshMenus, 
  autoSaveStatus = 'idle',
  onSaveAndExit
}) => {
  const t = translations[lang as Language];
  const isRtl = lang === 'ar';
  
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [heroForm, setHeroForm] = useState<HeroSlide[]>(siteData.hero || []);
  const [selectedPageForEditor, setSelectedPageForEditor] = useState<string | null>(null);

  useEffect(() => {
    setHeroForm(siteData.hero || []);
  }, [siteData]);

  const handleSaveHero = () => {
    onUpdateSiteData({ ...siteData, hero: heroForm });
    alert(t.dashboard.common.success_save);
  };

  const toggleVisibility = (id: string) => {
    onUpdateSiteData({
      ...siteData,
      visibility: { ...siteData.visibility, [id]: !siteData.visibility?.[id] }
    });
  };

  const handleUpdateMenu = (newMenu: any[], deletedViews?: string[]) => {
    let newPageContent = { ...siteData.pageContent };
    let hasDeletedContent = false;

    if (deletedViews && deletedViews.length > 0) {
      deletedViews.forEach(v => {
        if (newPageContent[v]) {
          delete newPageContent[v];
          hasDeletedContent = true;
          console.log(`🗑️ Deleted pageContent for view: ${v}`);
        }
      });
    }

    onUpdateSiteData({ 
      ...siteData, 
      mainMenu: newMenu,
      ...(hasDeletedContent ? { pageContent: newPageContent } : {})
    });
  };

  const isAdmin = user.role === 'admin';
  const isComm = user.role === 'responsable_communication' || isAdmin;
  // Modal States
  const [activeModal, setActiveModal] = useState<'pdf' | 'project' | 'sideImage' | 'partner' | null>(null);
  const [editingPdf, setEditingPdf] = useState<PdfDocument | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [editLang, setEditLang] = useState<Language>(lang);
  const [publishAllSuccess, setPublishAllSuccess] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingSideImage, setEditingSideImage] = useState<any>(null);

  const uploadFileToServer = async (file: File): Promise<string | null> => {
    try {
      setIsUploading(true);
      const result = await uploadFile(file);
      if (!result.ok) {
        alert(result.error);
        return null;
      }
      return result.url;
    } catch (error) {
      console.error('Error uploading file:', error);
      alert(lang === 'ar' ? 'فشل رفع الملف' : 'Échec du téléchargement du fichier');
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const handlePublishAll = async () => {
    try {
      await onUpdateSiteData(siteData);
      setPublishAllSuccess(true);
      notifyAction('update', 'Global', 'a publié toutes les modifications en attente');
      setTimeout(() => setPublishAllSuccess(false), 5000);
    } catch (err) {
      console.error("Publish failed:", err);
    }
  };

  const notifyAction = useCallback(async (action: string, target: string, details: string) => {
    console.log(`🔔 Sending Notification: [${action}] [${target}] ${details}`);
    try {
      const response = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.email || 'admin@cni.tn',
          userName: user?.fullName || 'Admin CNI',
          userRole: user?.role || 'admin',
          action,
          target,
          details
        })
      });
      if (!response.ok) {
        console.error('🔔 Notification API Error:', response.status);
      }
    } catch (err) {
      console.error('🔔 Notification Network Error:', err);
    }
  }, [user]);

  // --- HANDLERS FOR PDF ---
  const openPdfEditor = (pdf?: PdfDocument, category?: string) => {
    setEditingPdf(pdf || { 
      id: Date.now().toString(), 
      title: { fr: '', ar: '', en: '' }, 
      url: '', 
      category: category || 'Document' 
    });
    setEditLang(lang);
    setActiveModal('pdf');
  };

  const handleSavePdf = () => {
    if (!editingPdf) return;
    const isTender = editingPdf.category === "Appel d'offres";
    const currentArray = isTender ? (siteData.tenders || []) : (siteData.pdfDocuments || []);
    
    const index = currentArray.findIndex(p => p.id === editingPdf.id);
    const newArray = index >= 0 
      ? currentArray.map((p, i) => i === index ? editingPdf : p)
      : [...currentArray, editingPdf];
    
    const updatedData = { ...siteData };
    if (isTender) {
      updatedData.tenders = newArray;
    } else {
      updatedData.pdfDocuments = newArray;
    }
    
    onUpdateSiteData(updatedData);
    notifyAction(index >= 0 ? 'update' : 'add', 'Documents PDF', `${index >= 0 ? 'a modifié' : 'a ajouté'} le document PDF: ${editingPdf.title.fr}`);
    setActiveModal(null);
  };

  const handleDeletePdf = (id: string) => {
    if (!window.confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا الملف؟' : 'Supprimer ce document ?')) return;

    // Check in both arrays
    const pdfInDocs = (siteData.pdfDocuments || []).find(p => p.id === id);
    const pdfInTenders = (siteData.tenders || []).find(p => p.id === id);
    const pdf = pdfInDocs || pdfInTenders;

    if (!pdf) return;

    console.log(`🗑️ Deleting PDF document: ${id}`);
    const updatedData = {
      ...siteData,
      pdfDocuments: (siteData.pdfDocuments || []).filter(p => p.id !== id),
      tenders: (siteData.tenders || []).filter(p => p.id !== id)
    };

    onUpdateSiteData(updatedData);
    if (pdf) notifyAction('delete', 'Documents PDF', `a supprimé le document PDF: ${pdf.title.fr}`);
  };

  // --- HANDLERS FOR PROJECTS ---
  const openProjectEditor = (project?: Project) => {
    setEditingProject(project || { 
      id: Date.now().toString(), 
      title: { fr: '', ar: '', en: '' }, 
      description: { fr: '', ar: '', en: '' },
      image: '', 
      color: '#002b5c' 
    });
    setEditLang(lang);
    setActiveModal('project');
  };

  const handleSaveProject = () => {
    if (!editingProject) return;
    const currentProjects = siteData.projects || [];
    const index = currentProjects.findIndex(p => p.id === editingProject.id);
    const newProjects = index >= 0 
      ? currentProjects.map((p, i) => i === index ? editingProject : p)
      : [...currentProjects, editingProject];
    
    onUpdateSiteData({ ...siteData, projects: newProjects });
    notifyAction(index >= 0 ? 'update' : 'add', 'Projets', `${index >= 0 ? 'a modifié' : 'a ajouté'} le projet: ${editingProject.title.fr}`);
    setActiveModal(null);
  };

  const handleDeleteProject = (id: string) => {
    const project = (siteData.projects || []).find(p => p.id === id);
    if (!window.confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا المشروع؟' : 'Supprimer ce projet ?')) return;
    console.log(`🗑️ Deleting project: ${id}`);
    onUpdateSiteData({ 
      ...siteData, 
      projects: (siteData.projects || []).filter(p => p.id !== id) 
    });
    if (project) notifyAction('delete', 'Projets', `a supprimé le projet: ${project.title.fr}`);
  };

  // --- HANDLERS FOR SIDE IMAGES ---
  const openSideImageEditor = (image?: any) => {
    setEditingSideImage(image || { 
      id: Date.now().toString(), 
      url: '', 
      link: '', 
      label: { fr: '', ar: '', en: '' } 
    });
    setEditLang(lang);
    setActiveModal('sideImage' as any);
  };

  const handleSaveSideImage = () => {
    if (!editingSideImage) return;
    const currentImages = siteData.sideImages || [];
    const index = currentImages.findIndex(i => i.id === editingSideImage.id);
    const newImages = index >= 0 
      ? currentImages.map((img, i) => i === index ? editingSideImage : img)
      : [...currentImages, editingSideImage];
    
    onUpdateSiteData({ ...siteData, sideImages: newImages });
    notifyAction(index >= 0 ? 'update' : 'add', 'Liens Rapides', `${index >= 0 ? 'a modifié' : 'a ajouté'} une image latérale`);
    setActiveModal(null);
  };

  const handleDeleteSideImage = (id: string) => {
    if (!window.confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذه الصورة؟' : 'Supprimer cette image ?')) return;
    onUpdateSiteData({ 
      ...siteData, 
      sideImages: (siteData.sideImages || []).filter(i => i.id !== id) 
    });
    notifyAction('delete', 'Liens Rapides', `a supprimé une image latérale`);
  };

  // --- HANDLERS FOR PARTNERS ---
  const openPartnerEditor = (partner?: Partner) => {
    setEditingPartner(partner || {
      id: Date.now().toString(),
      name: { fr: '', ar: '', en: '' },
      logo: '',
      url: '',
      address: { fr: '', ar: '', en: '' },
      phone: '',
      email: '',
      visible: true
    });
    setEditLang(lang);
    setActiveModal('partner');
  };

  const handleSavePartner = () => {
    if (!editingPartner) return;
    const currentPartners = siteData.partners || [];
    const index = currentPartners.findIndex(p => p.id === editingPartner.id);
    const newPartners = index >= 0 
      ? currentPartners.map((p, i) => i === index ? editingPartner : p)
      : [...currentPartners, editingPartner];
    
    onUpdateSiteData({ ...siteData, partners: newPartners });
    notifyAction(index >= 0 ? 'update' : 'add', 'Partenaires', `${index >= 0 ? 'a modifié' : 'a ajouté'} le partenaire: ${editingPartner.name.fr}`);
    setActiveModal(null);
  };

  const handleDeletePartner = (id: string) => {
    const partner = (siteData.partners || []).find(p => p.id === id);
    if (!window.confirm(lang === 'ar' ? 'هل أنت متأكد من حذف هذا الشريك؟' : 'Supprimer ce partenaire ?')) return;
    console.log(`🗑️ Deleting partner: ${id}`);
    onUpdateSiteData({ 
      ...siteData, 
      partners: (siteData.partners || []).filter(p => p.id !== id) 
    });
    if (partner) notifyAction('delete', 'Partenaires', `a supprimé le partenaire: ${partner.name.fr}`);
  };
  const isForm = user.role === 'responsable_formation' || isAdmin;

  // Role-based theme configuration
  const roleTheme = {
    color: 'blue',
    bg: 'bg-[#002b5c]',
    text: 'text-blue-100',
    accent: '#3b82f6'
  };

  const sidebarItems = sidebarItemsData
    .filter(item => {
      // Admin sees everything
      if (isAdmin) return true;
      
      // Role-based restrictions
      if (['navigation', 'users', 'header', 'control', 'login-page', 'hero'].includes(item.id)) return isAdmin;
      
      // Training Manager specific additions: news, tenders, pdf-docs
      if (['news', 'tenders', 'pdf-docs'].includes(item.id) && isForm) return true;

      if (['services', 'news', 'articles', 'media', 'partners', 'projects', 'tenders', 'pdf-docs', 'footer', 'content-editor', 'contact'].includes(item.id)) return isComm;
      
      if (['espace-formation', 'content-editor'].includes(item.id)) return isForm;
      
      return false;
    })
    .map(item => ({
      ...item,
      icon: ICON_MAP[item.iconName] || LayoutDashboard,
      label: item.label[lang] || item.label.fr
    }));

  const renderOverview = () => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
        {/* --- BOUTON DE PUBLICATION GLOBALE --- */}
        <button
          onClick={() => {
            onUpdateSiteData(siteData);
            alert(lang === 'ar' ? 'تم نشر جميع التغييرات بنجاح!' : 'Toutes les modifications ont été publiées avec succès !');
          }}
          className="hidden md:flex items-center gap-3 bg-emerald-600 text-white px-8 py-3 rounded-2xl text-[11px] font-black shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
        >
          <CheckCircle2 size={18} />
          <span>{lang === 'ar' ? 'نشر التغييرات' : 'PUBLISH ALL'}</span>
        </button>

        <div className={`flex items-center gap-3 bg-white p-2 pr-6 rounded-2xl border border-slate-100 shadow-sm ${isRtl ? 'flex-row-reverse' : ''}`}>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black">
            {user.fullName.charAt(0)}
          </div>
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <p className="text-[11px] font-black text-slate-900 uppercase tracking-tight">{user.fullName}</p>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{user.role}</p>
          </div>
        </div>


      </div>

      {/* QUICK ACTIONS GRID */}
      <section>
        <h3 className="text-slate-400 font-black text-[10px] uppercase mb-6 tracking-[0.3em]">{isRtl ? 'إجراءات سريعة' : 'Actions Rapides'}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {isComm && (
            <>
              <button 
                onClick={() => setActiveTab('news')}
                className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <FileText size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'إضافة خبر' : 'Nouv. Actu'}</span>
              </button>

              <button 
                onClick={() => setActiveTab('footer')}
                className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Settings size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'تعديل أسفل الصفحة' : 'Edit Footer'}</span>
              </button>


            </>
          )}
          {isForm && (
            <>
              <button onClick={() => setActiveTab('espace-formation')} className="p-6 bg-[#1e3a8a] text-white border-none rounded-2xl flex flex-col items-center gap-3 hover:bg-blue-800 hover:shadow-xl transition-all group">
                <div className="p-3 bg-white/10 rounded-xl group-hover:scale-110 transition-transform">
                  <GraduationCap size={20} />
                </div>
                <span className="text-[10px] font-black uppercase">{isRtl ? 'فضاء التكوين' : 'Espace Formation'}</span>
              </button>
              <button onClick={() => setActiveTab('news')} className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <FileText size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'إضافة خبر' : 'Nouv. Actu'}</span>
              </button>
              <button onClick={() => setActiveTab('tenders')} className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <FileText size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'طلبات العروض' : 'Appels d\'offres'}</span>
              </button>
              <button onClick={() => setActiveTab('pdf-docs')} className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <FileText size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'الوثائق العامة' : 'Documents'}</span>
              </button>
            </>
          )}
          {isAdmin && (
            <>
              <button 
                onClick={() => setActiveTab('navigation')}
                className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Menu size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'إدارة المنيو' : 'Site Structure'}</span>
              </button>
              <button 
                onClick={() => setActiveTab('users')}
                className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col items-center gap-3 hover:border-blue-300 hover:shadow-xl transition-all group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Users size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-600">{isRtl ? 'إدارة المستخدمين' : 'Gestion Comptes'}</span>
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'accueil':
        return (
          <GestionnaireAccueil 
            siteData={siteData} 
            lang={lang} 
            onUpdateSiteData={onUpdateSiteData} 
            t={t}
            handleFileUpload={uploadFileToServer}
            uploading={isUploading}
          />
        );
      case 'overview': return renderOverview();
      case 'hero': return <GestionnaireHero siteData={siteData} lang={lang} onUpdateSiteData={onUpdateSiteData} handleFileUpload={uploadFileToServer} uploading={isUploading} />;
      case 'control': return <ControleVisibilite visibility={siteData.visibility || {}} toggleVisibility={toggleVisibility} lang={lang} t={t} />;

      case 'news': return <GestionnaireActualites news={siteData.news} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} handleFileUpload={uploadFileToServer} uploading={isUploading} notifyAction={notifyAction} />;
      case 'services': return <GestionnaireServices services={siteData.services || []} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} handleFileUpload={uploadFileToServer} uploading={isUploading} notifyAction={notifyAction} />;
      case 'media': return <GestionnaireMedias media={siteData.media || []} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} handleFileUpload={uploadFileToServer} uploading={isUploading} notifyAction={notifyAction} />;
      case 'articles': return <GestionnaireArticles articles={siteData.articles || []} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} user={user} handleFileUpload={uploadFileToServer} uploading={isUploading} notifyAction={notifyAction} />;
      case 'tenders':
        return <PdfManager 
          siteData={siteData} 
          lang={lang} 
          t={t} 
          isRtl={isRtl} 
          openPdfEditor={openPdfEditor} 
          handleDeletePdf={handleDeletePdf}
          filterCategory="Appel d'offres"
        />;
      case 'pdf-docs':
        return <PdfManager 
          siteData={siteData} 
          lang={lang} 
          t={t} 
          isRtl={isRtl} 
          openPdfEditor={openPdfEditor} 
          handleDeletePdf={handleDeletePdf}
          filterCategory="Document"
        />;
      case 'projects':
        return <ProjectsManager 
          siteData={siteData} 
          lang={lang} 
          t={t} 
          isRtl={isRtl} 
          openProjectEditor={openProjectEditor} 
          handleDeleteProject={handleDeleteProject} 
        />;
      case 'espace-formation':
        return <EspaceFormation 
          siteData={siteData}
          lang={lang}
          onUpdateSiteData={onUpdateSiteData}
          handleFileUpload={uploadFileToServer}
          uploading={isUploading}
          t={t}
          notifyAction={notifyAction}
        />;
      case 'contact':
        return <GestionnaireContact 
          siteData={siteData} 
          lang={lang} 
          onUpdateSiteData={onUpdateSiteData} 
          t={t}
        />;
      case 'partners':
        return <PartnersManager 
          siteData={siteData} 
          lang={lang} 
          isRtl={isRtl} 
          t={t} 
          openPartnerEditor={openPartnerEditor} 
          handleDeletePartner={handleDeletePartner} 
        />;
      case 'footer':
        return (
          <GestionnairePiedDePage 
            siteData={siteData} 
            onUpdateSiteData={onUpdateSiteData} 
            lang={lang} 
            t={t} 
            notifyAction={notifyAction} 
            handleFileUpload={uploadFileToServer}
            uploading={isUploading}
          />
        );
      case 'side-images':
        return <SideImagesManager 
          siteData={siteData} 
          lang={lang} 
          isRtl={isRtl} 
          t={t} 
          openSideImageEditor={openSideImageEditor} 
          handleDeleteSideImage={handleDeleteSideImage} 
        />;
      case 'navigation': 
        return (
          <GestionnaireMenu 
            menu={siteData.mainMenu || []} 
            lang={lang} 
            t={t} 
            siteData={siteData}
            onUpdateMenu={handleUpdateMenu} 
            onRefreshMenus={onRefreshMenus || (() => {})} 
            onEditPageContent={(view) => {
              setSelectedPageForEditor(view);
              setActiveTab('content-editor');
            }}
            notifyAction={notifyAction}
          />
        );
      case 'content-editor':
        return (
          <EditeurContenu 
            siteData={siteData} 
            lang={lang} 
            t={t} 
            onUpdateSiteData={onUpdateSiteData} 
            initialPage={selectedPageForEditor}
          />
        );
      case 'users':
        return <UserManager lang={lang} currentUser={user} notifyAction={notifyAction} />;
      case 'login-page':
        return (
          <LoginPageManager 
            siteData={siteData} 
            lang={lang} 
            onUpdateSiteData={onUpdateSiteData} 
            handleFileUpload={uploadFileToServer}
            uploading={isUploading}
          />
        );
      case 'settings':
      case 'header':
        return (
          <GestionnaireEnTete 
            siteData={siteData} 
            onUpdateSiteData={onUpdateSiteData} 
            lang={lang}
            handleFileUpload={uploadFileToServer}
            uploading={isUploading}
          />
        );
      default: return renderOverview();
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 flex ${isRtl ? 'flex-row-reverse' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <aside className={`w-80 ${roleTheme.bg} border-${isRtl ? 'l' : 'r'} border-white/5 flex flex-col hidden md:flex h-screen sticky top-0 shadow-2xl`}>
        <div className="p-10 border-b border-white/5 relative bg-white/5 overflow-hidden min-h-[140px] flex flex-col items-center justify-center">
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            <div className="w-16 h-16 bg-white rounded-2xl p-2 mb-3 shadow-xl relative z-10 flex items-center justify-center">
                <img src="/assets/images/logo/cni_logo.png" alt="CNI" className="w-full h-full object-contain" />
            </div>
            <span className={`text-[10px] font-black ${roleTheme.text} uppercase tracking-[0.3em] relative z-10`}>
              {lang === 'ar' ? 'لوحة التحكم' : 'E-CNI DASHBOARD'}
            </span>
        </div>

        <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${activeTab === item.id ? `bg-white text-${roleTheme.color}-600 shadow-lg font-black scale-[1.02]` : 'text-blue-200/60 hover:bg-white/5 hover:text-white'}`}
            >
              <div className={`p-2 rounded-xl transition-colors ${activeTab === item.id ? `bg-slate-50 text-${roleTheme.color}-600` : 'bg-white/5 text-blue-200/60 group-hover:bg-white/10 group-hover:text-white'}`}>
                <item.icon size={18} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-black">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button onClick={onLogout} className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all text-[10px] font-black uppercase tracking-widest">
            <LogOut size={20} />
            {t.dashboard.logout}
          </button>
        </div>
      </aside>

      <main className="flex-1 h-screen overflow-y-auto custom-scrollbar bg-slate-50">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 p-8 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <h1 className="text-[#002b5c] font-[900] text-3xl uppercase tracking-tight leading-none mb-1">
                {sidebarItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
              </h1>
              <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                {lang === 'ar' ? 'نظام التحكم الموحد' : 'Unified Management System'}
              </span>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md border border-white/10">
              {(['fr', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => onLangChange(l)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${lang === l ? 'bg-[#002b5c] text-white shadow-md' : 'text-slate-400 hover:text-[#002b5c]'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
            
            <NotificationBell user={user} lang={lang} />

            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>

            {/* GLOBAL SAVE BUTTON IN HEADER */}
            <button
              onClick={() => {
                onUpdateSiteData(siteData);
                alert(lang === 'ar' ? 'تم حفظ جميع التغييرات ونشرها بنجاح!' : 'Toutes les modifications ont été enregistrées et publiées !');
              }}
              className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-[10px] font-black shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
            >
              <CheckCircle2 size={16} />
              <span>{lang === 'ar' ? 'حفظ الكل' : 'SAVE ALL'}</span>
            </button>

            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>

            <div className="text-right">
              <p className="text-slate-900 font-black text-sm">{user.fullName}</p>
              <div className="flex items-center gap-1 justify-end">
                <Shield size="10" className={`text-${roleTheme.color}-600`} />
                <span className={`text-[9px] text-${roleTheme.color}-600 font-black uppercase tracking-widest`}>
                  {isAdmin ? (lang === 'ar' ? 'مسؤول النظام' : 'Administrateur') :
                   isForm ? (lang === 'ar' ? 'مسؤول التكوين' : 'Responsable Formation') :
                   (lang === 'ar' ? 'مسؤول التواصل' : 'Responsable Communication')}
                </span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl border-2 border-white shadow-xl overflow-hidden ring-4 ring-blue-50">
              <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.fullName}&background=002b5c&color=fff`} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        <div className="p-10 max-w-7xl mx-auto pb-32">
          {renderContent()}
        </div>

        {/* MODALS FOR EDITING */}
        {activeModal === 'pdf' && editingPdf && (
          <PdfEditorModal 
            isOpen={true}
            onClose={() => setActiveModal(null)}
            onSave={handleSavePdf}
            editingPdf={editingPdf}
            setEditingPdf={setEditingPdf}
            lang={lang}
            editLang={editLang}
            setEditLang={setEditLang}
            isRtl={isRtl}
            t={t}
            uploading={isUploading}
            handleFileUpload={async (e) => {
              const file = e.target.files?.[0];
              if (!file || !editingPdf) return;
              const url = await uploadFileToServer(file);
              if (url) {
                setEditingPdf({ ...editingPdf, url });
              }
            }}
          />
        )}

        {activeModal === 'project' && editingProject && (
          <ProjectEditorModal 
            isOpen={true}
            onClose={() => setActiveModal(null)}
            onSave={handleSaveProject}
            editingProject={editingProject}
            setEditingProject={setEditingProject}
            lang={lang}
            editLang={editLang}
            setEditLang={setEditLang}
            isRtl={isRtl}
            t={t}
            uploading={isUploading}
            handleFileUpload={async (e, target) => {
              const file = e.target.files?.[0];
              if (!file || !editingProject) return;
              const url = await uploadFileToServer(file);
              if (url) {
                if (target === 'pdf') {
                  setEditingProject({ ...editingProject, pdf: url });
                } else {
                  setEditingProject({ ...editingProject, image: url });
                }
              }
            }}
          />
        )}

      {activeModal === 'sideImage' && editingSideImage && (
        <SideImageEditorModal
          image={editingSideImage}
          onClose={() => setActiveModal(null)}
          onUpdateImage={setEditingSideImage}
          onSave={handleSaveSideImage}
          lang={lang}
          editLang={editLang}
          setEditLang={setEditLang}
          isRtl={isRtl}
          handleFileUpload={uploadFileToServer}
          uploading={isUploading}
        />
      )}

      {activeModal === 'partner' && editingPartner && (
        <PartnerEditorModal
          isOpen={true}
          onClose={() => setActiveModal(null)}
          onSave={handleSavePartner}
          editingPartner={editingPartner}
          setEditingPartner={setEditingPartner}
          lang={lang}
          editLang={editLang}
          setEditLang={setEditLang}
          isRtl={isRtl}
          t={t}
          uploading={isUploading}
          handleFileUpload={async (e) => {
            const file = e.target.files?.[0];
            if (!file || !editingPartner) return;
            const url = await uploadFileToServer(file);
            if (url) {
              setEditingPartner({ ...editingPartner, logo: url });
            }
          }}
        />
      )}
      </main>
    </div>
  );
};

export default Dashboard;
