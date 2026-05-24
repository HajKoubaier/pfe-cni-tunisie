import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Mail, Phone, ChevronDown, Database, Shield, Book, FileText, Target, Users, History, LogIn, Globe, Code, Laptop, Search, Monitor, ShieldCheck, ArrowRight, Clock, Calendar } from 'lucide-react';
import { AppView, User, Language, SiteData } from '../../types';
import { translations } from '../../translations';
import { headerData } from '../../src/data/headerData';
import { menuItemsData } from '../../src/data/menuItems';

interface HeaderProps {
  setView: (view: AppView) => void;
  user: User | null;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  siteData?: SiteData;
  currentView: AppView;
  onSelectNews?: (id: string) => void;
}

const EnTete: React.FC<HeaderProps> = ({ setView, user, currentLang, onLangChange, siteData, currentView, onSelectNews }) => {
  // --- ÉTATS LOCAUX ---
  const [isOpen, setIsOpen] = useState(false); // État du menu mobile
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null); // Menu déroulant actif
  const [searchTerm, setSearchTerm] = useState(''); // Texte de recherche
  const [showResults, setShowResults] = useState(false); // Afficher les résultats de recherche
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const t = translations[currentLang as Language];
  const isRtl = currentLang === 'ar';

  // --- EFFET DE SCROLL ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- FERMETURE DES MENUS AU CLIC EXTÉRIEUR ---
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getMenuIcon = (iconName?: string) => {
    switch (iconName?.toLowerCase()) {
      case 'database': return <Database size={16} />;
      case 'shield': return <Shield size={16} />;
      case 'shieldcheck': return <ShieldCheck size={16} />;
      case 'monitor': return <Monitor size={16} />;
      case 'globe': return <Globe size={16} />;
      case 'users': return <Users size={16} />;
      case 'code': return <Code size={16} />;
      case 'laptop': return <Laptop size={16} />;
      case 'target': return <Target size={16} />;
      case 'history': return <History size={16} />;
      case 'book': return <Book size={16} />;
      default: return <FileText size={16} />;
    }
  };

  // --- CONFIGURATION DU MENU DE NAVIGATION ---
  const dynamicNavLinks = (siteData && siteData.mainMenu && siteData.mainMenu.length > 0) 
    ? siteData.mainMenu 
    : menuItemsData;

  const navLinks = (dynamicNavLinks || []).map((link, idx) => {
    if (!link) return { id: `link-${idx}`, name: "", view: 'home' as AppView, hasDropdown: false, items: [] };
    
    const getLabel = (label: any) => {
      if (!label) return "";
      if (typeof label === 'string') return label;
      return label[currentLang] || label['fr'] || label['en'] || "";
    };

    return {
      id: link.id || `link-${idx}`,
      name: getLabel(link.label),
      view: (link.view || 'home') as AppView,
      hasDropdown: (link.subItems && link.subItems.length > 0),
      items: (link.subItems || []).map((sub: any, sIdx: number) => {
        if (!sub) return { label: "", view: 'home' as AppView, icon: null };
        return {
          label: getLabel(sub.label),
          view: (sub.view || 'home') as AppView,
          icon: getMenuIcon(sub.iconName)
        };
      })
    };
  });

  const handleLinkClick = (view: AppView, keepDropdown = false) => {
    setView(view);
    setIsOpen(false);
    if (!keepDropdown) setActiveDropdown(null);
    window.scrollTo(0, 0);
  };

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const isActiveOrActiveDropdown = (id: string, view: AppView) => {
    return currentView === view || activeDropdown === id;
  };

  const getFilteredResults = () => {
    if (!searchTerm.trim()) return [];
    const query = searchTerm.toLowerCase().trim();
    const results: { type: 'service' | 'news' | 'page', title: string, view?: AppView, id?: string }[] = [];

    // 1. Recherche dans les pages dynamiques du menu
    const pages = [
      { title: { fr: "Accueil", ar: "الرئيسية", en: "Home" }, view: 'home' as AppView },
      ...(siteData?.mainMenu || []).map(m => ({ title: m.label, view: m.view })),
      ...(siteData?.mainMenu || []).flatMap(m => m.subItems || []).map(s => ({ title: s.label, view: s.view }))
    ];

    pages.forEach(p => {
      const title = p.title?.[currentLang] || p.title?.['fr'] || '';
      if (title.toLowerCase().includes(query)) {
        results.push({ type: 'page', title, view: p.view });
      }
    });

    // 2. Recherche dans les Services dynamiques
    siteData?.services?.forEach(s => {
      const title = s.title?.[currentLang] || s.title?.['fr'] || '';
      if (title.toLowerCase().includes(query)) {
        results.push({ type: 'service', title, view: 'services' }); // On pourrait rediriger vers le détail
      }
    });

    // 3. Recherche dans les Actualités
    siteData?.news?.forEach(n => {
      const title = n.title?.[currentLang] || n.title?.['fr'] || '';
      if (title.toLowerCase().includes(query)) {
        results.push({ type: 'news', title, view: 'news-detail', id: n.id });
      }
    });

    return results.slice(0, 8); // On affiche jusqu'à 8 résultats
  };

  const searchResults = getFilteredResults();

  return (
    <header className={`fixed top-0 left-0 right-0 z-[10000] transition-all duration-700 ${isScrolled ? 'bg-white/90 backdrop-blur-2xl shadow-premium border-b border-slate-100' : 'bg-white border-b border-slate-50'}`} ref={dropdownRef}>
      {/* Scroll Progress Bar - Dynamic & Premium */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300 z-[10001]" style={{ width: `${Math.min(100, (typeof window !== 'undefined' ? (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 : 0))}%` }}></div>

      {/* ── Bande Officielle Institutionnelle ── */}
      <div
        className={`overflow-hidden transition-all duration-500 border-b ${
          isScrolled
            ? 'max-h-0 opacity-0 border-transparent'
            : 'max-h-12 opacity-100 border-slate-100 bg-slate-50/60'
        }`}
      >
        <div className={`w-full px-6 md:px-12 lg:px-20 flex items-center justify-between h-9 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <div className="flex items-center gap-8">
            {/* Left: Flag + République + Ministère + Date */}
            <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {/* Drapeau */}
              {siteData?.globalSettings?.drapeauUrl && (
                <img
                  src={siteData.globalSettings.drapeauUrl}
                  alt="Drapeau Tunisien"
                  className="object-cover rounded-[2px] shadow-sm shrink-0"
                  style={{ 
                    width: siteData.globalSettings.drapeauWidth ? `${siteData.globalSettings.drapeauWidth}px` : '1.5rem',
                    height: siteData.globalSettings.drapeauHeight ? `${siteData.globalSettings.drapeauHeight}px` : '1rem'
                  }}
                />
              )}
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
                {siteData?.globalSettings?.republiqueTunisienne?.[currentLang] || 'République Tunisienne'}
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300 shrink-0"></span>
              <a 
                href="https://www.mtc.gov.tn/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider hidden sm:block hover:text-blue-600 transition-colors"
              >
                {siteData?.globalSettings?.ministereTechnologie?.[currentLang] || 'Ministère des Technologies de la Communication'}
              </a>
            </div>

            {/* Moved Date to Left */}
            <div className={`hidden md:flex items-center gap-4 text-primary/60 font-black text-[9px] uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}>
               <div className="flex items-center gap-2 border-l border-slate-200 pl-6 ml-2">
                  <Calendar size={12} className="text-primary/40" />
                  <span>{new Date().toLocaleDateString(currentLang === 'ar' ? 'ar-TN' : currentLang === 'en' ? 'en-US' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
               </div>
            </div>
          </div>

          {/* Languages Moved men fou9 (Top Bar Right) */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-3">
               {(['fr', 'ar', 'en'] as Language[]).map(l => (
                 <button 
                  key={l} 
                  onClick={() => onLangChange(l)} 
                  className={`text-[8px] font-black uppercase transition-all hover:scale-110 ${currentLang === l ? 'text-[#002b5c]' : 'text-slate-400'}`}
                 >
                   {l}
                 </button>
               ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className={`flex items-center justify-between gap-12 transition-all duration-700 ${isScrolled ? 'h-16' : 'h-24'}`}>
          
          <div className="flex items-center gap-8 flex-1">
            {/* Logo Section */}
            <div className="flex items-center gap-4 cursor-pointer group shrink-0" onClick={() => handleLinkClick('home')}>
              <img 
                src={siteData?.globalSettings?.siteLogo || "/assets/images/logo/cni_logo.png"} 
                alt="CNI" 
                className="transition-all duration-700 object-contain group-hover:scale-105" 
                style={{
                  height: siteData?.globalSettings?.logoHeight 
                    ? `${isScrolled ? Math.max(20, siteData.globalSettings.logoHeight * 0.7) : siteData.globalSettings.logoHeight}px` 
                    : (isScrolled ? '2.5rem' : '3.5rem'),
                  width: siteData?.globalSettings?.logoWidth 
                    ? `${isScrolled ? Math.max(20, siteData.globalSettings.logoWidth * 0.7) : siteData.globalSettings.logoWidth}px` 
                    : 'auto'
                }}
              />
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => (
                <div key={link.id} className="relative group">
                  <button
                    onClick={() => link.hasDropdown ? toggleDropdown(link.id) : handleLinkClick(link.view)}
                    className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all relative z-10 ${
                      isActiveOrActiveDropdown(link.id, link.view) ? 'text-[#002b5c]' : 'text-slate-400 hover:text-[#002b5c]'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    {(currentView === link.view || activeDropdown === link.id) && (
                      <div className="absolute inset-0 bg-blue-50/50 rounded-xl -z-0 animate-in fade-in zoom-in duration-300"></div>
                    )}
                    {currentView === link.view && (
                      <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#002b5c] rounded-full animate-in slide-in-from-left duration-500"></span>
                    )}
                  </button>

                  {link.hasDropdown && activeDropdown === link.id && (
                    <div className="absolute top-full left-0 mt-4 w-64 bg-white shadow-premium rounded-2xl p-3 border border-slate-50 animate-reveal z-[1000]">
                      {link.items?.map((item) => (
                        <button
                          key={item.label}
                          onClick={() => handleLinkClick(item.view || link.view)}
                          className="w-full px-5 py-3 text-[10px] font-bold text-slate-600 hover:bg-slate-50 hover:text-[#002b5c] rounded-xl flex items-center gap-3 transition-colors group/item"
                        >
                          <span className="w-1.5 h-1.5 bg-slate-200 rounded-full group-hover/item:bg-blue-500 group-hover/item:scale-125 transition-all"></span>
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Actions Moved to Left */}
            <div className="hidden lg:flex items-center gap-6 border-l border-slate-100 pl-8 ml-2">
              {/* Search */}
              <div className="flex items-center relative" ref={searchRef}>
                 <input 
                   type="text" 
                   value={searchTerm} 
                   onChange={(e) => setSearchTerm(e.target.value)} 
                   onFocus={() => setShowResults(true)}
                   placeholder="Rechercher..." 
                   className="bg-slate-50 border-none rounded-xl px-10 py-2.5 text-[10px] font-bold w-40 focus:w-64 focus:ring-2 focus:ring-primary/10 transition-all duration-500"
                 />
                 <Search size={14} className="absolute left-4 text-slate-300" />
                 
                 {showResults && searchTerm && (
                   <div className="absolute top-full left-0 mt-4 w-80 bg-white shadow-premium rounded-2xl p-3 border border-slate-50 z-[1000] animate-reveal">
                      {searchResults.length > 0 ? searchResults.map((res, i) => (
                        <button 
                          key={i} 
                          onClick={() => { 
                            if (res.view) setView(res.view); 
                            if (res.type === 'news' && res.id && onSelectNews) {
                              onSelectNews(res.id);
                            }
                            setShowResults(false); 
                            setSearchTerm(''); 
                          }} 
                          className="w-full p-3 hover:bg-slate-50 rounded-xl flex items-center gap-3 text-left"
                        >
                           <div className={`w-8 h-8 ${res.type === 'news' ? 'bg-amber-50 text-amber-600' : res.type === 'service' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-600'} rounded-lg flex items-center justify-center`}>
                              {res.type === 'news' ? <Calendar size={14} /> : res.type === 'service' ? <Laptop size={14} /> : <FileText size={14} />}
                           </div>
                           <div className="flex flex-col">
                              <span className="text-[10px] font-bold uppercase text-[#002b5c]">{res.title}</span>
                              <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">{res.type}</span>
                           </div>
                        </button>
                      )) : (
                        <p className="p-4 text-[10px] text-slate-400 text-center">Aucun résultat</p>
                      )}
                   </div>
                 )}
              </div>

              {/* Login/Account */}
              <button
                onClick={() => user ? handleLinkClick('dashboard-global') : handleLinkClick('login')}
                className="btn-premium !px-6 !py-3 whitespace-nowrap"
              >
                <LogIn size={16} />
                <span>{user ? 'Compte' : 'Connexion'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 lg:hidden">
            {/* Mobile Toggle only here now */}
            <button className="lg:hidden text-[#002b5c]" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay Enhanced */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-[11000] bg-white animate-reveal overflow-y-auto">
           <div className="sticky top-0 bg-white/80 backdrop-blur-md px-12 py-8 flex justify-between items-center border-b border-slate-50">
              <img src="/assets/images/logo/cni_logo.png" className="h-10" alt="" />
              <button onClick={() => setIsOpen(false)} className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl"><X size={28} /></button>
           </div>
           
           <div className="space-y-12 pb-32">
              <div className="space-y-8">
                 {navLinks.map((link, idx) => (
                   <div key={link.id} className="space-y-4 animate-in slide-in-from-left duration-500 fill-mode-both" style={{ animationDelay: `${idx * 100}ms` }}>
                     <button 
                      onClick={() => handleLinkClick(link.view)} 
                      className="block w-full text-left text-4xl font-black text-[#002b5c] uppercase tracking-tighter"
                     >
                       {link.name}
                     </button>
                     
                     {link.hasDropdown && (
                       <div className="pl-6 space-y-4 border-l-2 border-slate-100">
                         {link.items?.map((sub) => (
                           <button
                             key={sub.label}
                             onClick={() => handleLinkClick(sub.view)}
                             className="block w-full text-left text-xl font-bold text-slate-400 hover:text-[#002b5c] uppercase tracking-tight transition-colors"
                           >
                             {sub.label}
                           </button>
                         ))}
                       </div>
                     )}
                   </div>
                 ))}
              </div>

              <div className="pt-12 border-t border-slate-100 space-y-8 animate-in fade-in duration-1000">
                 <div className="relative">
                    <input type="text" placeholder="Rechercher..." className="w-full bg-slate-50 rounded-2xl px-12 py-5 text-sm font-bold border-none" />
                    <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => user ? handleLinkClick('dashboard-global') : handleLinkClick('login')}
                      className="btn-premium w-full !py-5"
                    >
                      <LogIn size={20} />
                      <span>{user ? 'Compte' : 'Connexion'}</span>
                    </button>
                    <div className="flex items-center justify-center gap-6 bg-slate-50 rounded-2xl">
                       {['fr', 'ar', 'en'].map(l => (
                         <button key={l} onClick={() => onLangChange(l as Language)} className={`text-xs font-black uppercase ${currentLang === l ? 'text-blue-600' : 'text-slate-300'}`}>{l}</button>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </header>
  );
};

export default EnTete;
