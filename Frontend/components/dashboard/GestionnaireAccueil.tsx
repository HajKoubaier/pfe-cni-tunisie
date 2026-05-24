import React, { useState } from 'react';
import { 
  ArrowUp, ArrowDown, Save, RefreshCcw, Info, LayoutGrid, GraduationCap,
  BarChart3, Plus, Trash2, Edit2, CheckCircle2, Monitor, FileText, Shield, Activity
} from 'lucide-react';
import { Language, SiteData, HomeConfig } from '../../types';
// Fallback local initial state if needed
const initialHomeConfig: HomeConfig = {
  about: {
    title: { fr: 'À PROPOS DU CNI', ar: 'عن المركز الوطني للإعلامية', en: 'ABOUT CNI' },
    p1: { fr: '', ar: '', en: '' },
    p2: { fr: '', ar: '', en: '' },
    stats: [
        { label: { fr: 'Ans', ar: 'سنة', en: 'Years' }, value: '41', description: { fr: "41 ans d'experience dans le domaine des TIC", ar: "41 عامًا من الخبرة في مجال تكنولوجيا المعلومات والاتصالات", en: "41 years of experience in the ICT field" }, color: 'blue' },
        { label: { fr: 'Agents', ar: 'عامل', en: 'Agents' }, value: '213', description: { fr: "107 Ingénieurs / 15 Techniciens", ar: "107 مهندس / 15 فني", en: "107 Engineers / 15 Technicians" }, color: 'cyan' },
        { label: { fr: 'Serveurs', ar: 'خادم', en: 'Servers' }, value: '50', description: { fr: "aux quels sont connectés 4500 postes de travail", ar: "التي ترتبط بها 4500 محطة عمل", en: "to which 4500 workstations are connected" }, color: 'blue' },
        { label: { fr: 'Structures', ar: 'هيكل', en: 'Structures' }, value: '1200', description: { fr: "Connectés au CNI", ar: "مرتبطة بالمركز الوطني للإعلامية", en: "Connected to CNI" }, color: 'cyan' },
        { label: { fr: 'Agents', ar: 'عامل', en: 'Agents' }, value: '620000', description: { fr: "Gérés par le système INSAF", ar: "تتم إدارتها بواسطة نظام إنصاف", en: "Managed by the INSAF system" }, color: 'blue' }
    ]
  },
  statsSection: {
    title: { fr: 'CNI en chiffres', ar: 'المركز في أرقام', en: 'CNI in figures' },
    visible: true
  },
  sectionOrder: ['stats', 'about', 'services', 'projects', 'news', 'partners']
};

import GestionnaireServices from './GestionnaireServices';
import GestionnaireActualites from './GestionnaireActualites';
import GestionnairePartenaires from './GestionnairePartenaires';

interface Props {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  t: any;
  handleFileUpload: (file: File) => Promise<string | null>;
  uploading: boolean;
}

const GestionnaireAccueil: React.FC<Props> = ({ 
  siteData, 
  lang, 
  onUpdateSiteData, 
  t,
  handleFileUpload,
  uploading
}) => {
  // Safe initialization with fallback and deep merge for new fields
  const [config, setConfig] = useState<HomeConfig>(() => {
    const base = { ...initialHomeConfig };
    if (!siteData.homeConfig) return base;
    
    // Merge existing config with initial to ensure new fields (statsSection, etc) exist
    return {
      ...base,
      ...siteData.homeConfig,
      about: {
        ...base.about,
        ...siteData.homeConfig.about,
        stats: (siteData.homeConfig.about?.stats?.length > 0) 
          ? siteData.homeConfig.about.stats.map((s, i) => ({ ...base.about.stats[i], ...s }))
          : base.about.stats
      },
      statsSection: {
        ...base.statsSection,
        ...siteData.homeConfig.statsSection
      }
    };
  });

  const [activeTab, setActiveTab] = useState<'presentation' | 'stats' | 'services' | 'news' | 'partners' | 'projects' | 'order'>('presentation');
  const [subTab, setSubTab] = useState<'content' | 'stats'>('content');
  const [localCalendars, setLocalCalendars] = useState(siteData.trainingCalendars || { annual: [], monthly: [] });

  React.useEffect(() => {
    setLocalCalendars(siteData.trainingCalendars || { annual: [], monthly: [] });
  }, [siteData.trainingCalendars]);

  // --- SAUVEGARDE GLOBALE ---
  // Met à jour l'ensemble des données du site avec la nouvelle configuration de l'accueil
  const handleSave = () => {
    onUpdateSiteData({ ...siteData, homeConfig: config });
    alert(lang === 'ar' ? 'تم حفظ التعديلات' : 'Configuration enregistrée avec succès');
  };

  const handleReset = () => {
    if (window.confirm(lang === 'ar' ? 'هل تريد حقاً استعادة الإعدادات الأصلية؟ سيتم فقدان كل التغييرات.' : 'Voulez-vous vraiment réinitialiser tout le contenu ? Tous les changements manuels seront perdus.')) {
      setConfig(initialHomeConfig);
      onUpdateSiteData({ ...siteData, homeConfig: initialHomeConfig });
      alert(lang === 'ar' ? 'تمت إعادة الضبط بنجاح' : 'Réinitialisation effectuée avec succès');
    }
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...config.sectionOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newOrder.length) return;
    
    [newOrder[index], newOrder[targetIndex]] = [newOrder[targetIndex], newOrder[index]];
    setConfig({ ...config, sectionOrder: newOrder });
  };

  return (
    <div className="space-y-8 animate-reveal">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Gestion de l'Accueil</h2>
          <p className="text-slate-500 text-sm italic">Personnalisez le contenu et la disposition de votre page principale.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={handleReset} className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all">
            <RefreshCcw size={18} /> Réinitialiser
          </button>
          <button onClick={handleSave} className="btn-primary flex items-center gap-2">
            <Save size={18} /> Enregistrer
          </button>
        </div>
      </div>

      {/* Internal Tabs */}
      <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit overflow-x-auto max-w-full">
         {[
           { id: 'stats', icon: <Activity size={16}/>, label: lang === 'ar' ? 'الأرقام' : 'Chiffres' },
           { id: 'services', icon: <Monitor size={16}/>, label: lang === 'ar' ? 'الخدمات' : 'Services' },
           { id: 'news', icon: <FileText size={16}/>, label: lang === 'ar' ? 'الأخبار' : 'Actualités' },
           { id: 'partners', icon: <Shield size={16}/>, label: lang === 'ar' ? 'الشركاء' : 'Partenaires' },
           { id: 'projects', icon: <LayoutGrid size={16}/>, label: lang === 'ar' ? 'المشاريع' : 'Nos Projets' },
           { id: 'home-formations', icon: <GraduationCap size={16}/>, label: lang === 'ar' ? 'التكوين' : 'Formations' },
           { id: 'order', icon: <LayoutGrid size={16}/>, label: lang === 'ar' ? 'ترتيب الأقسام' : 'Disposition' }
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[11px] font-black uppercase transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-primary'}`}
           >
             {tab.icon} {tab.label}
           </button>
         ))}
      </div>

      {activeTab === 'stats' && (
        <div className="space-y-8">
           <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
              <div className="flex justify-between items-center">
                 <h3 className="font-black text-slate-800 uppercase flex items-center gap-3"><BarChart3 className="text-primary" /> Configuration Section "En chiffres"</h3>
                 <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black text-slate-400 uppercase">Visibilité sur l'accueil</span>
                    <button 
                      onClick={() => setConfig({...config, statsSection: {...config.statsSection, visible: !config.statsSection.visible}})}
                      className={`w-14 h-7 rounded-full transition-all relative ${config.statsSection.visible ? 'bg-primary' : 'bg-slate-200'}`}
                    >
                       <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${config.statsSection.visible ? 'right-1' : 'left-1'}`}></div>
                    </button>
                 </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase">Titre de la section Statistiques</label>
                <div className="grid md:grid-cols-3 gap-4">
                  <input type="text" value={config.statsSection.title.fr} onChange={e => setConfig({...config, statsSection: {...config.statsSection, title: {...config.statsSection.title, fr: e.target.value}}})} placeholder="Français" className="p-3 bg-slate-50 border border-slate-200 rounded-xl" />
                  <input type="text" value={config.statsSection.title.ar} onChange={e => setConfig({...config, statsSection: {...config.statsSection, title: {...config.statsSection.title, ar: e.target.value}}})} placeholder="العربية" className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-right" dir="rtl" />
                  <input type="text" value={config.statsSection.title.en} onChange={e => setConfig({...config, statsSection: {...config.statsSection, title: {...config.statsSection.title, en: e.target.value}}})} placeholder="English" className="p-3 bg-slate-50 border border-slate-200 rounded-xl" />
                </div>
              </div>
           </div>

           <div className="grid md:grid-cols-2 gap-6">
              {(config.about.stats || []).map((stat, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6 group relative">
                   <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${stat.color === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-cyan-100 text-cyan-600'}`}>
                          {idx + 1}
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase">Statistique {idx + 1}</span>
                      </div>
                      <select 
                        value={stat.color} 
                        onChange={e => {
                           const newStats = [...config.about.stats];
                           newStats[idx].color = e.target.value;
                           setConfig({...config, about: {...config.about, stats: newStats}});
                        }}
                        className="bg-slate-50 border-none text-[10px] font-bold rounded-lg px-3 py-1 outline-none"
                      >
                         <option value="blue">Thème Bleu</option>
                         <option value="cyan">Thème Cyan</option>
                      </select>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase">Valeur (ex: 41)</label>
                        <input type="text" value={stat.value} onChange={e => {
                          const newStats = [...config.about.stats];
                          newStats[idx].value = e.target.value;
                          setConfig({...config, about: {...config.about, stats: newStats}});
                        }} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-black text-xl text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase">Unité (ex: Ans)</label>
                        <input type="text" value={stat.label[lang] || ''} onChange={e => {
                          const newStats = [...config.about.stats];
                          newStats[idx].label = { ...newStats[idx].label, [lang]: e.target.value };
                          setConfig({...config, about: {...config.about, stats: newStats}});
                        }} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase">Description détaillée ({lang})</label>
                      <textarea 
                        rows={2}
                        value={stat.description[lang] || ''} 
                        onChange={e => {
                          const newStats = [...config.about.stats];
                          newStats[idx].description = { ...newStats[idx].description, [lang]: e.target.value };
                          setConfig({...config, about: {...config.about, stats: newStats}});
                        }} 
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium italic"
                      />
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'services' && (
        <GestionnaireServices 
          services={siteData.services} 
          lang={lang} 
          t={t} 
          onUpdateSiteData={onUpdateSiteData} 
          siteData={siteData} 
        />
      )}

      {activeTab === 'news' && (
        <GestionnaireActualites 
          news={siteData.news} 
          lang={lang} 
          t={t} 
          onUpdateSiteData={onUpdateSiteData} 
          siteData={siteData} 
        />
      )}

      {activeTab === 'partners' && (
        <GestionnairePartenaires 
          siteData={siteData} 
          lang={lang} 
          onUpdateSiteData={onUpdateSiteData} 
        />
      )}

      {/* Projects Editor */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
           <div className="flex justify-between items-center">
              <h3 className="font-black text-slate-800 uppercase flex items-center gap-3"><LayoutGrid className="text-secondary" /> Liste des Projets</h3>
              <button onClick={() => {
                const newProjects = [...(siteData.projects || [])];
                newProjects.push({
                  id: `proj-${Date.now()}`,
                  title: { fr: 'Nouveau Projet', ar: 'مشروع جديد', en: 'New Project' },
                  description: { fr: '', ar: '', en: '' },
                  image: 'https://via.placeholder.com/400x300',
                  category: 'G2C',
                  visible: true
                });
                onUpdateSiteData({ ...siteData, projects: newProjects });
              }} className="px-4 py-2 bg-secondary/10 text-secondary rounded-xl text-[10px] font-black uppercase hover:bg-secondary hover:text-white transition-all">
                + Ajouter un projet
              </button>
           </div>
           
           <div className="grid md:grid-cols-2 gap-6">
              {(siteData.projects || []).map((project, idx) => (
                <div key={project.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                   <div className="flex gap-4">
                      <img src={project.image} alt="" className="w-20 h-20 rounded-xl object-cover border border-slate-100" />
                      <div className="flex-1 space-y-2">
                         <input type="text" value={project.title[lang]} onChange={e => {
                           const newProjects = [...siteData.projects!];
                           newProjects[idx].title[lang] = e.target.value;
                           onUpdateSiteData({ ...siteData, projects: newProjects });
                         }} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold" />
                         <input type="text" placeholder="URL Image" value={project.image} onChange={e => {
                           const newProjects = [...siteData.projects!];
                           newProjects[idx].image = e.target.value;
                           onUpdateSiteData({ ...siteData, projects: newProjects });
                         }} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px]" />
                      </div>
                      <button onClick={() => {
                        const newProjects = siteData.projects!.filter(p => p.id !== project.id);
                        onUpdateSiteData({ ...siteData, projects: newProjects });
                      }} className="p-2 text-red-300 hover:text-red-500"><Trash2 size={16}/></button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Formations Settings */}
      {activeTab === ('home-formations' as any) && (
        <div className="p-8 space-y-12 animate-reveal" dir="ltr">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">Calendriers de Formation</h2>
              <p className="text-slate-400 text-sm font-medium italic">Gérez et publiez plusieurs plannings de formation annuels et mensuels.</p>
            </div>
            <div className="flex items-center gap-3 bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100">
              <RefreshCcw size={18} className="text-blue-600 animate-spin-slow" />
              <span className="text-[10px] font-black text-blue-900 uppercase tracking-widest">
                Mise à jour: {siteData.trainingCalendars?.lastUpdate || '---'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Calendriers Annuels */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                  <FileText size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Calendriers Annuels</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Multi-fichiers PDF</p>
                </div>
              </div>

              <div className="space-y-4">
                {(localCalendars?.annual || []).map((cal, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <input 
                        className="bg-transparent border-none text-sm font-black text-slate-800 uppercase tracking-tight focus:ring-0 w-full p-0" 
                        value={cal.title}
                        onChange={(e) => {
                          const newAnnual = [...(localCalendars.annual || [])];
                          newAnnual[idx] = { ...newAnnual[idx], title: e.target.value };
                          setLocalCalendars({ ...localCalendars, annual: newAnnual });
                        }}
                        onBlur={() => {
                          onUpdateSiteData({ ...siteData, trainingCalendars: localCalendars as any });
                        }}
                      />
                      <a href={cal.url} target="_blank" className="text-[10px] text-blue-500 font-bold hover:underline">Ouvrir le fichier</a>
                    </div>
                    <button 
                      onClick={() => {
                        const newCalendars = { ...siteData.trainingCalendars };
                        newCalendars.annual = newCalendars.annual!.filter((_, i) => i !== idx);
                        onUpdateSiteData({ ...siteData, trainingCalendars: newCalendars as any });
                      }}
                      className="p-3 bg-red-50 text-red-600 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <label className={`w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer ${uploading ? 'bg-slate-100 text-slate-400' : 'bg-[#1e3a8a] text-white hover:bg-blue-800 shadow-xl shadow-blue-900/10'}`}>
                {uploading ? <RefreshCcw className="animate-spin" size={18} /> : <Plus size={18} />}
                <span>Ajouter un calendrier annuel</span>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".pdf" 
                  disabled={uploading}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      const url = await handleFileUpload(file);
                      if (url) {
                        const newCalendars = siteData.trainingCalendars ? { ...siteData.trainingCalendars } : { annual: [], monthly: [] };
                        if (!newCalendars.annual) newCalendars.annual = [];
                        newCalendars.annual.push({ title: file.name.replace('.pdf', ''), url });
                        newCalendars.lastUpdate = new Date().toLocaleDateString('fr-FR');
                        onUpdateSiteData({ ...siteData, trainingCalendars: newCalendars as any });
                      }
                    } catch (err) { }
                  }}
                />
              </label>
            </div>

            {/* Calendriers Mensuels */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200">
                  <FileText size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Calendriers Mensuels</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Multi-fichiers PDF</p>
                </div>
              </div>

              <div className="space-y-4">
                {(localCalendars?.monthly || []).map((cal, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-100 text-emerald-600">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <input 
                        className="bg-transparent border-none text-sm font-black text-slate-800 uppercase tracking-tight focus:ring-0 w-full p-0" 
                        value={cal.title}
                        onChange={(e) => {
                          const newMonthly = [...(localCalendars.monthly || [])];
                          newMonthly[idx] = { ...newMonthly[idx], title: e.target.value };
                          setLocalCalendars({ ...localCalendars, monthly: newMonthly });
                        }}
                        onBlur={() => {
                          onUpdateSiteData({ ...siteData, trainingCalendars: localCalendars as any });
                        }}
                      />
                      <a href={cal.url} target="_blank" className="text-[10px] text-blue-500 font-bold hover:underline">Ouvrir le fichier</a>
                    </div>
                    <button 
                      onClick={() => {
                        const newCalendars = { ...siteData.trainingCalendars };
                        newCalendars.monthly = newCalendars.monthly!.filter((_, i) => i !== idx);
                        onUpdateSiteData({ ...siteData, trainingCalendars: newCalendars as any });
                      }}
                      className="p-3 bg-red-50 text-red-600 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <label className={`w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer ${uploading ? 'bg-slate-100 text-slate-400' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xl shadow-emerald-900/10'}`}>
                {uploading ? <RefreshCcw className="animate-spin" size={18} /> : <Plus size={18} />}
                <span>Ajouter un calendrier mensuel</span>
                <input 
                  type="file" 
                  className="hidden" 
                  accept=".pdf" 
                  disabled={uploading}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      const url = await handleFileUpload(file);
                      if (url) {
                        const newCalendars = siteData.trainingCalendars ? { ...siteData.trainingCalendars } : { annual: [], monthly: [] };
                        if (!newCalendars.monthly) newCalendars.monthly = [];
                        newCalendars.monthly.push({ title: file.name.replace('.pdf', ''), url });
                        newCalendars.lastUpdate = new Date().toLocaleDateString('fr-FR');
                        onUpdateSiteData({ ...siteData, trainingCalendars: newCalendars as any });
                      }
                    } catch (err) { }
                  }}
                />
              </label>
            </div>
          </div>


        </div>
      )}

      {/* Order Editor */}
      {activeTab === 'order' && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm max-w-2xl">
           <div className="space-y-4">
              {config.sectionOrder.map((section, idx) => (
                <div key={section} className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl group hover:border-primary/30 transition-all">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary font-black">
                         {idx + 1}
                      </div>
                      <span className="font-black text-slate-800 uppercase tracking-widest text-xs">{section}</span>
                   </div>
                   <div className="flex gap-2">
                      <button onClick={() => moveSection(idx, 'up')} disabled={idx === 0} className="p-2 bg-white border border-slate-200 rounded-xl hover:text-primary disabled:opacity-30">
                         <ArrowUp size={16} />
                      </button>
                      <button onClick={() => moveSection(idx, 'down')} disabled={idx === config.sectionOrder.length - 1} className="p-2 bg-white border border-slate-200 rounded-xl hover:text-primary disabled:opacity-30">
                         <ArrowDown size={16} />
                      </button>
                   </div>
                </div>
              ))}
           </div>
           <div className="mt-8 p-6 bg-blue-50 rounded-2xl flex items-start gap-4">
              <RefreshCcw className="text-primary mt-1" size={18} />
              <p className="text-xs text-primary/70 leading-relaxed font-medium">
                Modifiez l'ordre des sections pour prioriser certains contenus (ex: monter les Actualités en période de crise ou les Services en période de recrutement).
              </p>
           </div>
        </div>
      )}
    </div>
  );
};

export default GestionnaireAccueil;
