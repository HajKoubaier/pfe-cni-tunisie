import React from 'react';
import { Briefcase, Settings, Code, Database, Shield, Book, Monitor, ChevronRight, LayoutGrid, Users, LucideIcon } from 'lucide-react';
import { translations } from '../../translations';
import { Language, Service, AppView } from '../../types';
import MotifGeometrique from '../ui/MotifGeometrique';
import { serviceCategories } from '../../src/data/services';

const ICON_MAP: Record<string, { icon: LucideIcon; color: string }> = {
  Briefcase: { icon: Briefcase, color: "text-blue-600" },
  Code: { icon: Code, color: "text-red-600" },
  Settings: { icon: Settings, color: "text-amber-600" },
  Database: { icon: Database, color: "text-green-600" },
  Shield: { icon: Shield, color: "text-purple-600" },
  Monitor: { icon: Monitor, color: "text-cyan-600" },
  Book: { icon: Book, color: "text-emerald-600" },
  Users: { icon: Users, color: "text-cyan-500" },
  LayoutGrid: { icon: LayoutGrid, color: "text-indigo-600" },
  Cloud: { icon: Database, color: "text-blue-400" },
  Activity: { icon: Monitor, color: "text-red-500" }
};

interface ServicesPageProps {
  lang?: Language;
  onNavigate?: (view: AppView) => void;
  servicesData?: Service[];
}

const PageServices: React.FC<ServicesPageProps> = ({ lang = 'fr', onNavigate, servicesData = [] }) => {
  const t = translations[lang as Language];
  const tr = t.services_page;
  const isRtl = t.dir === 'rtl';

  const categories = servicesData.length > 0
    ? servicesData.map(s => {
        const iconData = ICON_MAP[s.icon || 'Monitor'] || ICON_MAP.Monitor;
        return {
          id: s.id,
          view: (s.view || s.id) as AppView,
          icon: <iconData.icon className={iconData.color} size={24} />,
          data: {
            title: s.title[lang] || s.title.fr,
            items: (s.sections || [])
              .filter(sec => sec.type === 'list_item')
              .map(sec => sec.title[lang] || sec.title.fr)
          }
        };
      })
    : serviceCategories.map(cat => {
        const iconData = ICON_MAP[cat.iconName] || ICON_MAP.Monitor;
        return {
          id: cat.id,
          view: cat.view as AppView,
          icon: <iconData.icon className={iconData.color} size={24} />,
          data: {
            title: cat.title[lang] || cat.title.fr,
            items: cat.items[lang] || cat.items.fr
          }
        };
      });

  return (
    <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white py-40 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute top-10 right-10 w-64 h-64 opacity-5">
              <MotifGeometrique className="w-full h-full text-[#003d7a]" />
          </div>
        </div>
        
        <div className={`max-w-7xl mx-auto relative z-10 animate-reveal space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-6 ${isRtl ? 'justify-end' : ''}`}>
            <span className="px-5 py-1.5 rounded-full border border-blue-100 bg-blue-50/30 text-[10px] font-black uppercase tracking-[0.2em] text-[#003d7a]">
              {tr.subtitle}
            </span>
          </div>
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-[90px] font-black text-[#003d7a] tracking-tighter leading-[0.9] uppercase italic">
              {tr.hero_title}
            </h1>
            <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-1.5 h-16 bg-[#003d7a]/20 rounded-full"></div>
              <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed italic max-w-2xl">
                {t.services_sec.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-32">
        <div className={`grid lg:grid-cols-2 gap-24 ${isRtl ? 'direction-rtl' : ''}`}>
          <div className="space-y-12">
            {categories.map((cat, idx) => (
              <div 
                key={cat.id} 
                onClick={() => cat.view && onNavigate?.(cat.view)}
                className="premium-card p-10 group hover:translate-y-[-8px] animate-reveal cursor-pointer" 
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div className={`flex items-center gap-8 mb-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                    {cat.icon}
                  </div>
                  <h3 className="text-3xl font-black text-[#1a365d] uppercase tracking-tight">{cat.data.title}</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-8">
                  {cat.data.items.map((item: string, i: number) => (
                    <div key={i} className={`flex items-center gap-4 group/item ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                      <ChevronRight size={18} className={`text-blue-600 group-hover/item:translate-x-2 transition-transform ${isRtl ? 'rotate-180 group-hover/item:-translate-x-2' : ''}`} />
                      <span className="text-lg text-slate-500 font-medium group-hover/item:text-blue-600 transition-colors">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="lg:sticky lg:top-32 h-fit space-y-12 animate-reveal">
            <div className="premium-card p-16 bg-slate-900 border-none text-white">
              <h4 className="text-4xl font-black uppercase tracking-tight">{tr.cta}</h4>
              <p className="text-xl text-blue-100/70 leading-relaxed font-medium italic mt-6">{tr.cta_desc}</p>
              <button className="w-full mt-10 bg-white text-slate-900 font-black py-6 rounded-full flex items-center justify-center gap-6 hover:bg-slate-50 transition-all shadow-2xl text-xs uppercase tracking-[0.3em]">
                {tr.contact_btn} {isRtl ? <ChevronRight size={24} className="rotate-180" /> : <ChevronRight size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageServices;
