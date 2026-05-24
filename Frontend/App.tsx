import React, { useState, useEffect, useCallback, useRef } from 'react';
// Force reload after data migration
import { translations } from './translations';
import { Language, AppView, User, SiteData, MenuItem, Service, HomeConfig, PageSection } from './types';
import { heroSlidesData as officialHeroSlides } from './src/data/heroSlides';
import { menuItemsData } from './src/data/menuItems';

// Layout & UI Components
import EnTete from './components/layout/EnTete';
import PiedDePage from './components/layout/PiedDePage';
import ErrorBoundary from './components/common/ErrorBoundary';

import SectionHero from './components/sections/SectionHero';
import Fonctionnalites from './components/sections/Fonctionnalites';
import SectionServices from './components/sections/SectionServices';
import DerniersProjets from './components/sections/DerniersProjets';
import SectionActualites from './components/sections/SectionActualites';
import SectionPartenaires from './components/sections/SectionPartenaires';
import SectionStats from './components/sections/SectionStats';
import SectionFormations from './components/sections/SectionFormations';
import SectionArticles from './components/sections/SectionArticles';

// Pages Components
import PageDetailActualites from './components/pages/PageDetailActualites';
import PageListeActualites from './components/pages/PageListeActualites';
import PageServiceDetail from './components/pages/PageServiceDetail';
import PageServices from './components/pages/PageServices';
import PageDocuments from './components/pages/PageDocuments';
import PageAppelsOffres from './components/pages/PageAppelsOffres';
import PageContact from './components/pages/PageContact';
import PageNomsDomaine from './components/pages/PageNomsDomaine';
import PageDynamique from './components/pages/PageDynamique';
import Authentification from './components/auth/Authentification';

// Import high-quality specialized sub-menu pages
import PagePresentation from './components/pages/PagePresentation';
import PageHistoire from './components/pages/PageHistoire';
import PageRessources from './components/pages/PageRessources';
import PageReferences from './components/pages/PageReferences';
import PageConseil from './components/pages/PageConseil';
import PageGestionProjets from './components/pages/PageGestionProjets';
import PageDeveloppement from './components/pages/PageDeveloppement';
import PageHebergement from './components/pages/PageHebergement';
import PageDeploiement from './components/pages/PageDeploiement';
import PageContinuiteActivite from './components/pages/PageContinuiteActivite';
import PageFormation from './components/pages/PageFormation';
import PageInternational from './components/pages/PageInternational';
import PageInterop from './components/pages/PageInterop';
import PageMissions from './components/pages/PageMissions';

// Dashboard & Icons
import Dashboard from './components/dashboard/Dashboard';
import ChatBot from './components/common/ChatBot';
import ScrollToTop from './components/common/ScrollToTop';
import { FileText } from 'lucide-react';

const defaultSiteData: SiteData = {
  hero: officialHeroSlides,
  services: [],
  news: [], 
  media: [],
  articles: [],
  visibility: {
    'hero': true,
    'features': false,
    'services': true,
    'projects': true,
    'news': true,
    'articles': true,
    'partners': true
  },
  trainings: [],
  trainingCalendars: { annual: [], monthly: [], others: [] },
  pdfDocuments: [],
  tenders: [],
  partners: [],
  stats: [
    { id: 's1', label: { fr: 'Utilisateurs', ar: 'مستخدم', en: 'Users' }, value: '500k+', description: { fr: "Utilisateurs actifs", ar: "مستخدم نشط", en: "Active users" }, icon: 'Users', color: 'blue' },
    { id: 's2', label: { fr: 'Projets', ar: 'مشروع', en: 'Projects' }, value: '120+', description: { fr: "Projets réalisés", ar: "مشروع منجز", en: "Completed projects" }, icon: 'Briefcase', color: 'emerald' }
  ],
  features: [],
  mainMenu: [],
  homeDisposition: ['hero', 'stats', 'services', 'projects', 'news', 'partners'],
  homeConfig: {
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
    sectionOrder: ['hero', 'stats', 'services', 'projects', 'news', 'partners']
  },
  projects: [],
  contactPage: {
    heroTitle: { fr: "Contactez nos experts", ar: "اتصل بخبرائنا", en: "Contact our experts" },
    heroSubtitle: { fr: "Contact", ar: "اتصل بنا", en: "Contact" },
    description: { fr: "Nous sommes à votre disposition pour vous accompagner dans vos projets digitaux.", ar: "نحن على ذمتكم لمرافقتكم في مشاريعكم الرقمية.", en: "We are at your disposal to support you in your digital projects." },
    phone: {
      label: { fr: "Standard", ar: "الموزع", en: "Switchboard" },
      value: "+216 71 783 055",
      hours: { fr: "Lun-Ven, 08h - 17h", ar: "الإثنين-الجمعة، 08 صباحًا - 17 مساءً", en: "Mon-Fri, 08am - 05pm" }
    },
    email: {
      label: { fr: "Email", ar: "البريد الإلكتروني", en: "Email" },
      value: "webcni@cni.tn",
      support: { fr: "Support 24/7", ar: "دعم 24/7", en: "Support 24/7" }
    },
    address: {
      label: { fr: "Siège Social", ar: "المقر الاجتماعي", en: "Headquarters" },
      value: { 
        fr: "17, rue Belhassen Ben Chaâbane, 1005 El Omrane, Tunis", 
        ar: "17 نهج بلحسن بن شعبان، 1005 العمران، تونس", 
        en: "17, Belhassen Ben Chaabane Street, 1005 El Omrane, Tunis" 
      }
    },
    workingHours: {
      label: { fr: "Horaires", ar: "ساعات العمل", en: "Hours" },
      value: { 
        fr: "Lun - Ven: 08:00 - 17:00", 
        ar: "الإثنين - الجمعة: 08:00 - 17:00", 
        en: "Mon - Fri: 08:00 - 17:00" 
      }
    },
    googleMapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.225!2d10.1658505!3d36.8126965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd3386aae7a5f9%3A0x48d6f4f6afb7d57!2sCentre%20National%20de%20l'Informatique%20(CNI)!5e0!3m2!1sfr!2stn!4v1740920000000!5m2!1sfr!2stn",
    mapsLink: "https://maps.app.goo.gl/Z41cvkJRXMjEire56"
  }
};

const App: React.FC = () => {
  // --- ÉTATS (State management) ---
  const [view, setView] = useState<AppView>('home');
  const [lang, setLang] = useState<Language>('fr');
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('cni_user');
      const token = localStorage.getItem('cni_token');
      if (!saved || saved === "undefined" || !token) return null;
      const parsed = JSON.parse(saved);
      return { ...parsed, id: parsed.id || parsed._id };
    } catch (e) {
      return null;
    }
  }); 
  const [prefillRole, setPrefillRole] = useState<string | undefined>(undefined);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  const lastProcessedPath = useRef<string>('');

  const [siteData, setSiteData] = useState<SiteData>(defaultSiteData);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // --- CHARGEMENT INITIAL DES DONNÉES (Data fetching) ---
  useEffect(() => {
    // 🌐 Tawk.to Integration
    var Tawk_API: any = (window as any).Tawk_API || {}, Tawk_LoadStart = new Date();
    (function(){
      var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
      s1.async = true;
      s1.src = 'https://embed.tawk.to/645b8e976a9aa912230c0071/1h016f4k0'; 
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin','*');
      if (s0 && s0.parentNode) s0.parentNode.insertBefore(s1,s0);
    })();

    const fetchData = async () => {
      try {
        const response = await fetch(`/api/site-data?t=${Date.now()}`);
        if (response.ok) {
          const serverData = await response.json();
          if (serverData && typeof serverData === 'object') {
            console.log('📦 SERVER DATA RECEIVED:', Object.keys(serverData));
            console.log('📦 LOADED SERVICES:', serverData.services?.length || 0);
            setSiteData(prev => {
              const merged: SiteData = { ...prev };
              Object.keys(serverData).forEach(key => {
                const val = serverData[key as keyof SiteData];
                if (Array.isArray(val)) {
                  (merged as any)[key] = val;
                } else if (val !== null && val !== undefined) {
                  (merged as any)[key] = val;
                }
              });
              return merged;
            });
            localStorage.setItem('cni_site_data', JSON.stringify(serverData));
            setIsDataLoaded(true);
          }
        }
      } catch (err) {
        const stored = localStorage.getItem('cni_site_data');
        if (stored) {
          try {
            const cached = JSON.parse(stored);
            setSiteData(prev => ({ ...prev, ...cached }));
          } catch (e) {
            localStorage.removeItem('cni_site_data');
          }
        }
      }
    };
    fetchData();
  }, []);

  const handleLogin = useCallback((loggedInUser: User) => {
    const normalized = { ...loggedInUser, id: loggedInUser.id || (loggedInUser as any)._id };
    setUser(normalized);
    localStorage.setItem('cni_user', JSON.stringify(normalized));
    setView('dashboard');
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('cni_user');
    localStorage.removeItem('cni_token');
    setView('home');
  }, []);

  const handleUpdateSiteData = useCallback(async (data: SiteData) => {
    const updated: SiteData = { ...siteData, ...data };
    if (data.pageContent) {
      updated.pageContent = { ...(siteData.pageContent || {}), ...data.pageContent };
    }
    setSiteData(updated);
    localStorage.setItem('cni_site_data', JSON.stringify(updated));

    try {
      const token = localStorage.getItem('cni_token');
      await fetch('/api/site-data', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(updated)
      });
    } catch (err) {}
    return true;
  }, [siteData]);

  const handleSaveAndExit = useCallback(async (data: SiteData) => {
    localStorage.setItem('cni_site_data', JSON.stringify(data));
    setSiteData(prev => ({ ...prev, ...data }));
    try {
      const token = localStorage.getItem('cni_token');
      await fetch('/api/site-data', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(data)
      });
    } catch (e) {}
  }, []);

  if (view === 'login') {
    return <Authentification setView={setView} onLogin={handleLogin} lang={lang} onLangChange={setLang} prefillRole={prefillRole} siteData={siteData} />;
  }

  // --- ROUTING (Gestion des vues) ---
  if (view.startsWith('dashboard')) {
    if (!user) return <Authentification setView={setView} onLogin={handleLogin} lang={lang} onLangChange={setLang} siteData={siteData} />;
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        lang={lang}
        onLangChange={setLang}
        siteData={siteData}
        onUpdateSiteData={handleUpdateSiteData}
        onSaveAndExit={handleSaveAndExit}
      />
    );
  }

  // --- RENDU DES PAGES (View Rendering) ---
  const renderPageContent = (): React.ReactNode => {
    const isDynamicService = siteData.services?.find(s => s.id === view || s.view === view);
    // Check for dynamic admin-added content for this view
    const customSections = siteData.pageContent?.[view] || [];
    
    // Search the full menu tree (top-level + all sub-items) for this view from both database and static config
    const allMenuItems = [
      ...(siteData.mainMenu || []),
      ...(siteData.mainMenu || []).flatMap(m => m.subItems || []),
      ...menuItemsData,
      ...menuItemsData.flatMap(m => m.subItems || [])
    ];
    const customPage = allMenuItems.find(m => m.view === view);

    let standardContent: React.ReactNode = null;

    switch (view) {
      case 'home':
        // Favoriser l'ordre défini dans homeConfig, sinon fallback sur homeDisposition
        let disposition = [...(siteData.homeConfig?.sectionOrder || siteData.homeDisposition || ['hero', 'stats', 'services', 'projects', 'formations', 'news', 'partners'])].filter(id => id !== 'features');
        
        // S'assurer que 'formations' est présent si non défini (migration)
        if (!disposition.includes('formations')) {
          disposition.splice(disposition.indexOf('projects') + 1, 0, 'formations');
        }

        if (siteData.homeConfig?.statsSection?.visible && !disposition.includes('stats')) {
          disposition.splice(disposition.indexOf('hero') + 1, 0, 'stats');
        }

        standardContent = (
          <>
            {disposition.map(sectionId => {
              if (siteData.visibility && siteData.visibility[sectionId] === false) return null;
              switch(sectionId) {
                case 'hero': return <SectionHero key="hero" setView={setView} currentLang={lang} heroData={siteData.hero} />;
                case 'features': return <Fonctionnalites key="features" lang={lang} featuresData={siteData.features} />;
                case 'services': return <SectionServices key="services" lang={lang} onNavigate={setView} servicesData={siteData?.services || []} />;
                case 'projects': return <DerniersProjets key="projects" lang={lang} projectsData={siteData.projects} />;
                case 'news': return <SectionActualites key="news" setView={setView} lang={lang} newsData={siteData.news} onSelectNews={setSelectedNewsId} />;
                case 'partners': return <SectionPartenaires key="partners" lang={lang} partnersData={siteData.partners} />;
                case 'formations': return <SectionFormations key="formations" lang={lang} trainings={siteData.trainings || []} calendars={siteData.trainingCalendars} />;
                case 'stats': 
                  const statsConfig = {
                    ...siteData.homeConfig,
                    statsSection: { 
                      title: { fr: 'CNI en chiffres', ar: 'المركز في أرقام', en: 'CNI in figures' },
                      visible: true,
                      ...siteData.homeConfig?.statsSection 
                    }
                  } as HomeConfig;
                  return <SectionStats key="stats" lang={lang} config={statsConfig} />;
                case 'articles': return <SectionArticles key="articles" setView={setView} lang={lang} articles={siteData.articles || []} onSelectArticle={setSelectedNewsId} />;
                default: return null;
              }
            })}

          </>
        );
        break;
      case 'news-detail': standardContent = <PageDetailActualites setView={setView} lang={lang} newsId={selectedNewsId} newsData={siteData?.news || []} />; break;
      case 'article-detail': standardContent = <PageDetailActualites setView={setView} lang={lang} newsId={selectedNewsId} newsData={(siteData?.articles as any) || []} />; break;
      case 'services': standardContent = <PageServices lang={lang} onNavigate={setView} servicesData={siteData?.services || []} />; break;
      case 'documents': standardContent = <PageDocuments lang={lang} pdfDocuments={siteData.pdfDocuments || []} />; break;
      case 'tenders': standardContent = <PageAppelsOffres lang={lang} tenders={siteData.tenders || []} pdfDocuments={siteData.pdfDocuments || []} />; break;
      case 'contact': standardContent = <PageContact lang={lang} contactData={siteData.contactPage} />; break;
      case 'news-list': standardContent = <PageListeActualites setView={setView} lang={lang} onSelectNews={setSelectedNewsId} newsData={siteData?.news || []} />; break;
      default: {
        // 1. Check if it's a dynamic Service from MongoDB
        const isDynamicServiceDefault = siteData.services?.find(s => s.id === view || s.view === view);
        if (isDynamicServiceDefault) {
          standardContent = <PageServiceDetail lang={lang} onNavigate={setView} serviceId={isDynamicServiceDefault.id} siteData={siteData} />;
          break;
        }

        // 2. Premium Custom Pages check
        const customPagesMap: Record<string, React.ComponentType<any>> = {
          presentation: PagePresentation,
          history: PageHistoire,
          resources: PageRessources,
          references: PageReferences,
          consulting: PageConseil,
          'project-management': PageGestionProjets,
          development: PageDeveloppement,
          hosting: PageHebergement,
          deployment: PageDeploiement,
          'business-continuity': PageContinuiteActivite,
          training: PageFormation,
          international: PageInternational,
          interoperability: PageInterop,
          missions: PageMissions,
        };

         const PremiumPageComponent = customPagesMap[view];
         if (PremiumPageComponent) {
           const staticPage = [
             ...menuItemsData,
             ...menuItemsData.flatMap(m => m.subItems || [])
           ].find(m => m.view === view);
           
           let finalSections: PageSection[] = [];
           if (customSections.length > 0) {
             const hasBodySections = customSections.some(s => s.type !== 'title');
             if (hasBodySections) {
               finalSections = customSections;
             } else {
               // Use custom title but keep static body sections
               const staticBodySections = ((customPage?.sections || [])).filter(s => s.type !== 'title');
               finalSections = [...customSections, ...staticBodySections];
             }
           } else {
             // Prioritize sections from the database (customPage) over static config
             finalSections = (customPage?.sections && customPage.sections.length > 0) 
               ? customPage.sections 
               : [];
           }

           const pageLabel = customPage?.label || { fr: '', ar: '', en: '' };
           const titleSection = finalSections.filter(s => s.type === 'title');
           const bodySections = finalSections.filter(s => s.type !== 'title');

           return (
             <div className="flex flex-col min-h-screen">
               <PremiumPageComponent lang={lang} onNavigate={setView} sections={titleSection} />
               {bodySections.length > 0 && (
                 <div className="relative z-10 bg-white" style={{ marginTop: '-4rem' }}>
                   <PageDynamique page={{ id: `dyn-${view}`, view, label: pageLabel, sections: bodySections } as MenuItem} lang={lang} hideHero={true} />
                 </div>
               )}
             </div>
           );
         }
        
        // 3. Admin added content via pageContent (highest priority for non-custom pages)
        if (customSections.length > 0) {
          const pageLabel = customPage?.label || { fr: '', ar: '', en: '' };
          return <PageDynamique page={{ id: `dyn-${view}`, view, label: pageLabel, sections: customSections } as MenuItem} lang={lang} />;
        }

        // 4. Dynamic sections from database or static fallback
        if (customPage) {
          const finalSections = (customPage.sections && customPage.sections.length > 0) 
            ? customPage.sections 
            : [];
          return <PageDynamique page={{ ...customPage, sections: finalSections } as MenuItem} lang={lang} />;
        }
      }
    }

    return (
      <>
        {standardContent}
      </>
    );
  };

  const isRtl = lang === 'ar';
  return (
    <div className={`min-h-screen bg-white ${isRtl ? 'direction-rtl' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>

      <EnTete setView={setView} user={user} currentLang={lang} onLangChange={setLang} siteData={siteData} currentView={view} onSelectNews={setSelectedNewsId} />
      <main className="pt-0">
        <ErrorBoundary>{renderPageContent()}</ErrorBoundary>
      </main>
      <PiedDePage lang={lang} setView={setView} siteData={siteData} />
      {view !== 'dashboard' && <ChatBot lang={lang} siteData={siteData} />}
      <ScrollToTop />
    </div>
  );
};

export default App;
