
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  FileText,
  Settings,
  Bell,
  LogOut,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  Shield,
  Monitor,
  Database,
  Lock,
  Menu,
  X,
  CreditCard,
  Building2,
  Mail,
  TrendingUp,
  Activity,
  Globe,
  FileEdit,
  Code,
  Search,
  LucideIcon
} from 'lucide-react';
import { User, Language, SiteData, HeroSlide } from '../../types';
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
  Database,
  Activity,
  Settings
};

// Modular Components
import ControleVisibilite from '../dashboard/ControleVisibilite';
import GestionnaireHero from '../dashboard/managers/GestionnaireHero';
import GestionnaireActualites from '../dashboard/managers/GestionnaireActualites';
import GestionnaireServices from '../dashboard/managers/GestionnaireServices';
import GestionnaireMedias from '../dashboard/managers/GestionnaireMedias';
import GestionnaireArticles from '../dashboard/managers/GestionnaireArticles';
import GestionnaireMenu from '../dashboard/managers/GestionnaireMenu';
import GestionnaireFormation from '../dashboard/managers/GestionnaireFormation';
import GestionnaireAccueil from '../dashboard/GestionnaireAccueil';

import { StatsCard, ListCard, GaugeWidget } from '../dashboard/DashboardWidgets';

export interface TableauGeneralProps {
  user: User;
  onLogout: () => void;
  lang: Language;
  onLangChange: (lang: Language) => void;
  siteData: SiteData;
  onUpdateSiteData: (data: SiteData) => void;
}

const TableauGeneral: React.FC<TableauGeneralProps> = ({ user, onLogout, lang, onLangChange, siteData, onUpdateSiteData }) => {
  const t = translations[lang as Language]; // Dictionnaire de traduction
  const isRtl = lang === 'ar'; // Vérification si la langue est l'arabe (droite à gauche)
  
  // --- ÉTATS DU DASHBOARD ---
  const [activeTab, setActiveTab] = useState<string>('overview'); // Onglet actif dans le menu latéral
  const [heroForm, setHeroForm] = useState<HeroSlide[]>(siteData.hero || []); // Formulaire pour modifier le slider hero
  const [chatbotActive, setChatbotActive] = useState(true); // État d'activation du chatbot

  // Mise à jour du formulaire hero si les données du site changent
  useEffect(() => {
    setHeroForm(siteData.hero || []);
  }, [siteData]);

  // --- ACTIONS DE GESTION ---
  
  // Sauvegarder les modifications du slider hero
  const handleSaveHero = () => {
    onUpdateSiteData({ ...siteData, hero: heroForm });
    alert(t.dashboard.common.success_save);
  };

  // Activer/Désactiver la visibilité d'une section du site
  const toggleVisibility = (id: string) => {
    onUpdateSiteData({
      ...siteData,
      visibility: { ...siteData.visibility, [id]: !siteData.visibility?.[id] }
    });
  };

  // Mettre à jour le menu principal du site
  const handleUpdateMenu = (newMenu: any[]) => {
    onUpdateSiteData({ ...siteData, mainMenu: newMenu });
  };

  // --- DÉTERMINATION DES RÔLES ET PERMISSIONS ---
  const isAdmin = user.role === 'admin';
  const isComm = user.role === 'responsable_communication' || isAdmin;
  const isForm = user.role === 'responsable_formation' || isAdmin;

  // Filtrer les items de la sidebar selon le rôle
  const sidebarItems = sidebarItemsData
    .filter(item => {
      // 1. Admin seul gère les menus (Navigation)
      if (item.id === 'navigation') return isAdmin;
      
      // 2. Les responsables gèrent le contenu textuel
      if (item.id === 'content-editor') return isComm || isForm;

      // 3. Spécificités Formation
      if (item.id === 'formation') return isForm;

      // 4. Spécificités Communication / Contenu
      const commItems = ['home-config', 'hero', 'services', 'news', 'articles', 'media', 'control'];
      if (commItems.includes(item.id)) return isComm;

      // 5. Tout le monde voit l'overview et les settings
      return true;
    })
    .map(item => ({
      ...item,
      icon: ICON_MAP[item.iconName] || LayoutDashboard,
      label: item.label[lang] || item.label.fr
    }));

  // --- RENDU DE LA VUE D'ENSEMBLE (STATISTIQUES) ---
  const renderOverview = () => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Section Système & Administration (Admin Only) */}
      {isAdmin && (
        <section>
          <h3 className="text-[#1e3a8a] font-black text-xs uppercase mb-6 tracking-[0.2em] flex items-center gap-3">
            <Shield size={16} /> {isRtl ? 'النظام والأمان' : 'Système & Administration'}
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <StatsCard title="Status Chatbot" value={chatbotActive ? "ACTIF" : "OFF"} icon={<Activity />} color={chatbotActive ? "emerald" : "red"} />
            <StatsCard title="Last ChromaDB" value="11:45" icon={<Database />} subtitle="Aujourd'hui" color="cyan" />
            <StatsCard title="Sections Actives" value={Object.values(siteData.visibility || {}).filter(v => v).length.toString()} icon={<Globe />} color="blue" />
            <StatsCard title="Connexions" value="128" icon={<LogOut />} trend={{ value: '12%', isPositive: true }} color="purple" />
          </div>
        </section>
      )}

      {/* Section Formation (Admin or Resp Form) */}
      {(isAdmin || isForm) && (
        <section>
          <h3 className="text-emerald-600 font-black text-xs uppercase mb-6 tracking-[0.2em] flex items-center gap-3">
            <Monitor size={16} /> {isRtl ? 'إدارة التكوين' : 'Pôle Formation'}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <StatsCard title={isRtl ? "إجمالي الدورات" : "Total Formations"} value={(siteData.trainings || []).length.toString()} icon={<Monitor />} color="blue" />
            <StatsCard title={isRtl ? "ملفات PDF" : "PDFs Ajoutés"} value={(siteData.trainings || []).filter(t => t.pdfUrl).length.toString()} icon={<FileText />} trend={{ value: '15', isPositive: true }} color="cyan" />
            <StatsCard title={isRtl ? "نسبة النجاح" : "Taux de Complétion"} value="82%" icon={<CheckCircle2 />} color="emerald" />
          </div>
        </section>
      )}

      {/* Section Communication (Admin or Resp Comm) */}
      {isComm && (
        <section>
          <h3 className="text-amber-600 font-black text-xs uppercase mb-6 tracking-[0.2em] flex items-center gap-3">
            <FileText size={16} /> {isRtl ? 'التواصل والمحتوى' : 'Communication & Contenu'}
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <StatsCard title={isRtl ? 'المقالات المنشورة' : 'Articles'} value={(siteData.articles || []).length.toString()} icon={<FileEdit />} color="blue" />
            <StatsCard title={isRtl ? 'المسودات' : 'Brouillons'} value="8" icon={<Plus />} color="amber" />
            <StatsCard title="Feedback IA" value="4.8/5" icon={<TrendingUp />} color="emerald" />
            <StatsCard title="Corrections IA" value="12" icon={<Code />} color="purple" />
          </div>
        </section>
      )}

      {/* Dernières Activités (Shared) */}
      <div className="grid md:grid-cols-2 gap-8">
        <ListCard title="Derniers Responsables" icon={<Users size={18} />} items={[
          { id: '1', label: 'Imed Ben Salah', sublabel: 'Communication', status: 'active', date: 'il y a 2h' },
          { id: '2', label: 'Sonia Trad', sublabel: 'Formation', status: 'active', date: 'Hier' },
        ]} />
        <ListCard title="Formations Populaires" icon={<TrendingUp size={18} />} items={[
          { id: '1', label: 'Sécurité Réseaux 2024', sublabel: '342 downloads', status: 'active' },
          { id: '2', label: 'IA & Cloud Souverain', sublabel: '210 downloads', status: 'active' },
        ]} />
      </div>
    </div>
  );

  // --- LOGIQUE D'AFFICHAGE DU CONTENU CENTRAL ---
  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview(); // Statistiques globales
      case 'home-config': return <GestionnaireAccueil siteData={siteData} lang={lang} onUpdateSiteData={onUpdateSiteData} t={t} handleFileUpload={async () => null} uploading={false} />; 
      case 'control': return <ControleVisibilite visibility={siteData.visibility || {}} toggleVisibility={toggleVisibility} lang={lang} t={t} />; // Visibilité des sections
      case 'hero': return <GestionnaireHero heroForm={heroForm} setHeroForm={setHeroForm} lang={lang} t={t} handleSaveHero={handleSaveHero} />; // Slider Hero
      case 'news': return <GestionnaireActualites news={siteData.news} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} />; // Actualités
      case 'services': return <GestionnaireServices services={siteData.services} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} />; // Services
      case 'formation': return <GestionnaireFormation trainings={siteData.trainings || []} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} />; // Formations
      case 'media': return <GestionnaireMedias media={siteData.media || []} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} />; // Galerie Media
      case 'articles': return <GestionnaireArticles articles={siteData.articles || []} lang={lang} t={t} onUpdateSiteData={onUpdateSiteData} siteData={siteData} user={user} />;
      case 'navigation': return <GestionnaireMenu menu={siteData.mainMenu || []} lang={lang} t={t} onUpdateMenu={handleUpdateMenu} />;
      case 'content-editor':
        return (
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden">
            <div className={`relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
              <h2 className="text-[22px] font-black text-[#002b5c] uppercase tracking-tight">
                {isRtl ? 'إدارة المحتوى النصي' : 'Gestion Contenu Textuel'}
              </h2>
              <p className="text-slate-500 text-sm mt-1 font-medium">
                {isRtl ? 'اختر صفحة لتعديل نصوصها ومحتواها.' : 'Sélectionnez une page pour modifier ses textes et son contenu.'}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
              {(siteData.mainMenu || []).map(page => (
                <button
                  key={page.id}
                  onClick={() => setActiveTab('navigation')} // Redirige vers l'éditeur de structure
                  className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] hover:bg-blue-50 hover:border-blue-200 transition-all text-left group"
                >
                  <h3 className="text-[#002b5c] font-bold group-hover:text-blue-600 transition-colors">
                    {(page.label as Record<Language, string>)[lang] || page.label.fr}
                  </h3>
                  <p className="text-slate-400 text-[10px] mt-2 uppercase tracking-widest font-black">
                    {page.sections?.length || 0} SECTIONS
                  </p>
                </button>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-4xl space-y-10">
            <div className="bg-white p-10 rounded-[2.5rem] border border-blue-100 shadow-sm">
               <h2 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tight">Configuration Super Utilisateur</h2>
               <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Identité</label>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold overflow-hidden">
                      {user.fullName}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rôle Global</label>
                    <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-700 font-black uppercase text-[10px] tracking-widest">
                      Super Utilisateur (All-Access)
                    </div>
                  </div>
               </div>
            </div>
          </div>
        );
      default: return renderOverview();
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 flex ${isRtl ? 'flex-row-reverse' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Sidebar - Modern Dark Blue */}
      <aside className={`w-80 bg-[#002b5c] border-${isRtl ? 'l' : 'r'} border-white/5 flex flex-col hidden md:flex h-screen sticky top-0 shadow-2xl`}>
        <div className="p-10 border-b border-white/5 relative bg-white/5 overflow-hidden min-h-[140px] flex flex-col items-center justify-center">
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            <div className="w-16 h-16 bg-white rounded-2xl p-2 mb-3 shadow-xl relative z-10 flex items-center justify-center">
                <img 
                  src={siteData?.globalSettings?.siteLogo || "/assets/images/cni_logo.png"} 
                  alt="CNI" 
                  className="object-contain" 
                  style={{
                    width: siteData?.globalSettings?.logoWidth ? `${Math.min(60, siteData.globalSettings.logoWidth)}px` : '100%',
                    height: siteData?.globalSettings?.logoHeight ? `${Math.min(60, siteData.globalSettings.logoHeight)}px` : '100%'
                  }}
                />
            </div>
            <span className="text-[10px] font-black text-blue-100 uppercase tracking-[0.3em] relative z-10">
              {lang === 'ar' ? 'لوحة التحكم' : 'E-CNI DASHBOARD'}
            </span>
        </div>

        <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${activeTab === item.id ? 'bg-white text-[#002b5c] shadow-lg font-black scale-[1.02]' : 'text-blue-200/60 hover:bg-white/5 hover:text-white'}`}
            >
              <div className={`p-2 rounded-xl transition-colors ${activeTab === item.id ? 'bg-blue-50 text-[#002b5c]' : 'bg-white/5 text-blue-200/60 group-hover:bg-white/10 group-hover:text-white'}`}>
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

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto custom-scrollbar bg-slate-50">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 p-8 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-1">
              <img 
                src={siteData?.globalSettings?.drapeauUrl || "/assets/images/drapeau-tn.svg"} 
                alt="Flag" 
                className="drop-shadow-sm object-cover" 
                style={{
                  width: siteData?.globalSettings?.drapeauWidth ? `${siteData.globalSettings.drapeauWidth}px` : '2rem',
                  height: siteData?.globalSettings?.drapeauHeight ? `${siteData.globalSettings.drapeauHeight}px` : 'auto'
                }}
              />
              <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse mt-1"></div>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[#002b5c] font-[900] text-3xl uppercase tracking-tight leading-none mb-1">
                {sidebarItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
              </h1>
              <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                {lang === 'ar' ? 'نظام التحكم الموحد' : 'Unified Management System'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex bg-slate-100 rounded-2xl p-1 border border-slate-200">
              {(['fr', 'ar'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => onLangChange(l)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${lang === l ? 'bg-[#002b5c] text-white shadow-md' : 'text-slate-400 hover:text-[#002b5c]'}`}
                >
                  {l === 'ar' ? 'العربية' : l.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>

            <div className="text-right">
              <p className="text-slate-900 font-black text-sm">{user.fullName}</p>
              <div className="flex items-center gap-1 justify-end">
                <Shield size="10" className="text-blue-600" />
                <span className="text-[9px] text-blue-600 font-black uppercase tracking-widest">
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
      </main>
    </div>
  );
};

export default TableauGeneral;
