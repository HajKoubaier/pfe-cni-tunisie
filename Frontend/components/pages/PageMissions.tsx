import React from 'react';
import { Language, PageSection } from '../../types';
import { translations } from '../../translations';
import { Target, Code, Database, Shield, Book, Laptop, UserCheck, ChevronRight, LucideIcon } from 'lucide-react';
import MotifGeometrique from '../ui/MotifGeometrique';
import { missionsData, missionsHeaderData, missionsFooterData } from '../../src/data/missionsData';

const ICON_MAP: Record<string, LucideIcon> = {
  Target,
  Code,
  Database,
  Shield,
  Book,
  Laptop,
  UserCheck
};

interface MissionsPageProps {
    lang?: Language;
    sections?: PageSection[];
}

const PageMissions: React.FC<MissionsPageProps> = ({ lang = 'fr', sections = [] as PageSection[] }) => {
    const t = translations[lang as Language];
    const isRtl = t.dir === 'rtl';
    const tm = t.missions_page;

    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

  return (
    <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900 font-sans" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Premium Hero Header */}
      <section className="relative pt-48 pb-32 bg-[#00152b] overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:linear-gradient(0deg,white,transparent)]"></div>
        
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] translate-y-1/2"></div>

        <div className={`absolute ${isRtl ? 'left-20' : 'right-20'} top-1/2 -translate-y-1/2 text-white/[0.03] pointer-events-none hidden lg:block`}>
          <Target size={500} strokeWidth={1} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'} gap-10 animate-reveal`}>
            <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-[2px] bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                <span className="text-blue-400 font-black tracking-[0.5em] uppercase text-[11px] text-glow">
                    {lang === 'ar' ? 'الرسالة والرؤية' : 'MISSION & VISION'}
                </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none max-w-5xl text-glow uppercase italic">
              {tm.title}
            </h1>
            
            <p className="text-xl md:text-3xl text-slate-400 max-w-4xl leading-relaxed font-medium italic border-l-4 border-blue-600/30 pl-10">
              {tm.subtitle}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-32 -mt-16 relative z-20 pb-40">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {(sections && sections.length > 0 ? sections : missionsData).map((m: any, i: number) => {
            const Icon = ICON_MAP[m.iconName as keyof typeof ICON_MAP] || Target;
            const lTitle = typeof m.title === 'string' ? m.title : getL(m.title);
            const lContent = typeof m.content === 'string' ? m.content : getL(m.content);
            
            return (
              <div
                key={i}
                className="premium-card p-12 group hover:translate-y-[-20px] transition-all duration-700 animate-reveal overflow-hidden"
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-5 transition-opacity duration-1000 pointer-events-none"></div>
                
                <div className="w-24 h-24 bg-slate-50 text-slate-400 rounded-[2.5rem] flex items-center justify-center mb-12 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-sm relative z-10">
                  <Icon size={44} strokeWidth={1.5} />
                </div>

                <h3 className="text-3xl font-black text-[#00152b] mb-8 uppercase tracking-tight leading-tight relative z-10 group-hover:text-blue-600 transition-colors">
                  {lTitle}
                </h3>
                <p className="text-xl font-medium leading-relaxed text-slate-500 italic opacity-80 relative z-10 group-hover:opacity-100 transition-opacity">
                  {lContent}
                </p>

                <div className={`mt-16 pt-8 border-t border-slate-100 flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-blue-600 transition-all ${isRtl ? 'flex-row-reverse' : ''} relative z-10`}>
                  <div className="w-12 h-[1px] bg-slate-200 group-hover:bg-blue-600 group-hover:w-20 transition-all duration-700"></div>
                  <span>{missionsFooterData.label[lang] || missionsFooterData.label.fr}</span>
                </div>
                
                <div className="absolute bottom-0 right-0 p-10 opacity-0 group-hover:opacity-5 transition-all duration-1000 translate-y-10 group-hover:translate-y-0">
                    <Icon size={160} strokeWidth={1} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Vision Statement Section */}
      <section className="py-48 bg-slate-50/50 relative overflow-hidden border-y border-slate-100">
        <div className="absolute inset-0 bg-mesh opacity-[0.03]"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-16 animate-reveal">
            <div className="inline-flex items-center gap-6 px-10 py-5 bg-white border border-slate-200 rounded-full shadow-xl">
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping"></div>
                <span className="text-blue-600 font-black tracking-[0.5em] uppercase text-[11px]">STRATÉGIE 2026</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-black text-[#00152b] tracking-tighter leading-tight italic">
                {lang === 'ar' ? 'تمكين تونس رقمية، شاملة ومبتكرة للجميع.' : 'VERS UNE TUNISIE DIGITALE, INCLUSIVE ET INNOVANTE POUR TOUS.'}
            </h2>
            
            <div className="w-48 h-2 bg-blue-600 mx-auto rounded-full"></div>
        </div>
      </section>
    </div>
  );
};

export default PageMissions;
