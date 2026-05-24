
import React from 'react';
import { LayoutGrid, Briefcase, Code, Settings, Database, Shield, Monitor, Book, Users, Headphones, ArrowRight, GraduationCap, Network, Activity } from 'lucide-react';
import { translations } from '../../translations';
import { Language, AppView, Service } from '../../types';
import { serviceCategories } from '../../src/data/services';

const ICON_MAP: Record<string, any> = {
  Briefcase: Briefcase,
  Code: Code,
  Settings: Settings,
  Database: Database,
  Shield: Shield,
  Monitor: Monitor,
  Book: Book,
  Users: Users,
  Headphones: Headphones,
  Cloud: Database,
  Activity: Activity,
  LayoutGrid: LayoutGrid,
  GraduationCap: GraduationCap,
  Network: Network,
};

const ICON_COLORS: Record<string, string> = {
  consulting: 'bg-blue-50 text-blue-600',
  development: 'bg-indigo-50 text-indigo-600',
  'project-management': 'bg-amber-50 text-amber-600',
  hosting: 'bg-emerald-50 text-emerald-600',
  interoperability: 'bg-purple-50 text-purple-600',
  'business-continuity': 'bg-rose-50 text-rose-600',
  deployment: 'bg-cyan-50 text-cyan-600',
  training: 'bg-green-50 text-green-600',
  intranet: 'bg-slate-50 text-slate-600',
};

interface ServicesProps {
  lang?: Language;
  onNavigate?: (view: AppView) => void;
  servicesData?: Service[];
}

const SectionServices: React.FC<ServicesProps> = ({ lang = 'fr', onNavigate, servicesData = [] }) => {
  const t = translations[lang as Language] || translations['fr'];
  const isRtl = t.dir === 'rtl';

  const safeServices = Array.isArray(servicesData) ? servicesData : [];

  const displayServices = safeServices.length > 0
    ? safeServices.map(s => ({
        id: s.id,
        view: (s.view || s.id) as AppView,
        title: s.title || { fr: 'No Title', ar: 'بدون عنوان', en: 'No Title' },
        description: s.description || { fr: '', ar: '', en: '' },
        iconName: s.icon || 'Monitor',
        imageUrl: s.imageUrl || '',
        items: s.items || { fr: [], ar: [], en: [] }
      }))
    : [];

  const finalServices = [...displayServices];
  
  if (finalServices.length > 0) {
    console.log('✅ DYNAMIC SERVICES RENDERING:', finalServices.length);
  } else {
    console.warn('⚠️ NO SERVICES FOUND IN MONGODB');
  }

  return (
    <section className="py-32 bg-slate-50/50 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className={`text-center mb-24 space-y-6 animate-reveal ${isRtl ? 'direction-rtl' : ''}`}>
           <div className="flex flex-col items-center gap-4">
             <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
               <LayoutGrid size={20} />
             </div>
             <h2 className="text-3xl md:text-4xl font-black text-[#002b5c] uppercase tracking-tight">
               {t.services_sec.title || 'NOS PRESTATIONS'}
             </h2>
             <div className="w-12 h-1 bg-primary/20 rounded-full"></div>
           </div>
           <p className="text-sm md:text-base text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
             {t.services_sec.subtitle || "Le CNI offre une gamme complète de services numériques pour accompagner votre transformation digitale."}
           </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {finalServices.map((cat, idx) => {
            const catTitle = cat.title[lang] || cat.title.fr;
            const isRtlLocal = lang === 'ar';
            const IconComponent = ICON_MAP[cat.iconName] || Settings;
            const colorClass = ICON_COLORS[cat.id] || 'bg-blue-50 text-blue-600';

            return (
              <article
                key={cat.id}
                onClick={() => onNavigate?.((cat.view || cat.id) as AppView)}
                className="bg-white border border-slate-100 p-8 rounded-[2rem] hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 group cursor-pointer relative"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className={`w-14 h-14 shrink-0 rounded-2xl ${colorClass} flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3 shadow-sm`}>
                    <IconComponent size={24} />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-[#002b5c] text-lg font-black leading-tight uppercase group-hover:text-primary transition-colors">
                      {catTitle}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-medium line-clamp-2 leading-relaxed">
                       {cat.description?.[lang] || cat.description?.fr || "Solutions d'infrastructure et services numériques avancés pour l'administration."}
                    </p>
                    <div className="pt-2">
                       <span className="text-[9px] font-black uppercase tracking-widest text-primary/40 group-hover:text-primary transition-colors flex items-center gap-2">
                         {lang === 'ar' ? 'اكتشف المزيد' : 'En savoir plus'}
                         <ArrowRight size={12} className={isRtlLocal ? 'rotate-180' : ''} />
                       </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SectionServices;
