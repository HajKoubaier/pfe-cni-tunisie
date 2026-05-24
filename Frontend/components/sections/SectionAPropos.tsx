
import React from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { translations } from '../../translations';
import { Language, Stat, PageSection } from '../../types';
import { aboutCheckItems } from '../../src/data/aboutData';

interface AboutSectionProps {
  onLearnMore?: () => void;
  lang?: Language;
  presentationData?: {
    title: Record<Language, string>;
    content: Record<Language, string>;
  };
  statsData?: Stat[];
  sections?: PageSection[];
}

const SectionAPropos: React.FC<AboutSectionProps> = ({ onLearnMore, lang = 'fr', presentationData, statsData, sections }) => {
  const t = translations[lang as Language] || translations['fr'];
  const isRtl = t.dir === 'rtl';

  const checkItems = aboutCheckItems[lang] || aboutCheckItems.fr;
  const displayTitle = presentationData?.title[lang] || t.about_sec.title;
  const displayContent = presentationData?.content[lang] || t.about_sec.p1;

  return (
    <section className="py-32 bg-white relative overflow-hidden font-sans">
      <div className={`max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-20 items-start ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Left Side: Presentation Text */}
        <div className={`flex-1 space-y-10 ${isRtl ? 'text-right' : 'text-left'} animate-reveal`}>
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#002b5c] uppercase tracking-tight">
              {displayTitle}
            </h2>
            <div className="w-12 h-1 bg-[#002b5c] rounded-full"></div>
          </div>

          <div className="text-slate-500 text-sm md:text-base leading-relaxed space-y-6 font-medium max-w-xl">
            <p>{displayContent}</p>
          </div>

          <div className="flex flex-wrap gap-3 max-w-lg">
             <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 uppercase tracking-widest">Conseil</div>
             <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 uppercase tracking-widest">Ingénierie</div>
             <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 uppercase tracking-widest">Qualité</div>
          </div>

          <button
            onClick={onLearnMore}
            className="group px-10 py-4 bg-[#002b5c] text-white rounded-lg text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#001a3a] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-900/10 flex items-center gap-3"
          >
            {t.common.more || 'Savoir plus'}
          </button>
        </div>

        {/* Right Side: Simple Stats Cards as seen in screenshot */}
        <div className="flex-1 w-full lg:w-auto grid grid-cols-1 sm:grid-cols-2 gap-6 animate-reveal" style={{ animationDelay: '0.2s' }}>
          {(statsData && statsData.length > 0 ? statsData.slice(0, 2) : [
            { id: '1', value: '50+', label: { fr: "Années d'expertise", ar: "سنة من الخبرة", en: "Years of expertise" }, description: { fr: '', ar: '', en: '' }, icon: '', color: '' },
            { id: '2', value: '230+', label: { fr: "Experts qualifiés", ar: "خبير مؤهل", en: "Qualified experts" }, description: { fr: '', ar: '', en: '' }, icon: '', color: '' }
          ]).map((stat, idx) => (
            <div 
              key={stat.id || idx} 
              className="bg-white border-2 border-slate-900 p-10 rounded-xl hover:shadow-2xl transition-all duration-500 group flex flex-col justify-center min-h-[180px]"
            >
              <span className="text-5xl font-black text-slate-900 block mb-2">{stat.value}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-blue-600 transition-colors">
                {stat.label[lang] || stat.label.fr}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Sections from Page Engine (optional) */}
      {sections && sections.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-20 space-y-32">
          {sections.map((section, idx) => {
            const lTitle = (section.title as any)?.[lang] || (section.title as any)?.['fr'] || '';
            const style = section.style || {};
            
            if (section.type === 'title' && lTitle.trim() === displayTitle.trim()) return null;

            const commonProps = {
                style: {
                    backgroundColor: style.backgroundColor,
                    color: style.color,
                },
                className: `transition-all duration-700 relative overflow-hidden mx-auto ${style.borderRadius || 'rounded-[3rem]'} ${style.width || 'w-full'} ${style.textAlign === 'center' ? 'text-center' : style.textAlign === 'right' ? 'text-right' : ''} ${style.padding || ''}`
            };

            switch (section.type) {
              case 'text':
                return (
                  <div key={section.id} {...commonProps} className={`${commonProps.className} max-w-5xl mx-auto glass-morphism rounded-[3rem] p-16 shadow-xl animate-reveal border-none relative`}>
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
                    {lTitle && <h3 className="text-3xl font-black mb-8 uppercase tracking-tight text-[#1a365d]">{lTitle}</h3>}
                    <div className={`text-xl text-[#00152b]/70 leading-relaxed font-medium italic border-l-4 border-blue-600/20 pl-8 ${isRtl ? 'text-right border-l-0 border-r-4 pr-8 pl-0' : 'text-left'}`}>
                       {(section.content as any)?.[lang] || (section.content as any)?.['fr']}
                    </div>
                  </div>
                );
              case 'list_item':
                return (
                  <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-8 p-8 premium-card hover:bg-blue-600 transition-all duration-500 group border-none animate-reveal ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-white group-hover:text-blue-600 transition-all duration-500 shadow-sm">
                        <CheckCircle2 size={24} />
                    </div>
                    <span className="text-xl font-black text-[#00152b] uppercase tracking-tight group-hover:text-white transition-colors">
                        {lTitle}
                    </span>
                  </div>
                );
              default:
                return null;
            }
          })}
        </div>
      )}

    </section>
  );
};

export default SectionAPropos;
