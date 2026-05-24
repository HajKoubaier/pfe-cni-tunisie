import React from 'react';
import { Language, PageSection } from '../../types';
import { translations } from '../../translations';
import { Users, Server, BookOpen, ShieldCheck, ChevronRight } from 'lucide-react';
import { resourceStatsData } from '../../src/data/secondaryData';
import { resourceHeaderData, resourceSectionsData } from '../../src/data/resourceData';

interface ResourcesPageProps {
    lang?: Language;
    sections?: PageSection[];
}

const PageRessources: React.FC<ResourcesPageProps> = ({ lang = 'fr', sections = [] }) => {
    const t = translations[lang as Language];
    const tr = t.resources_page;
    const isRtl = t.dir === 'rtl';

    // Helper to get localized content
    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Premium Hero Header */}
            <div className="bg-[#00152b] text-white py-40 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-mesh opacity-20"></div>
                <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:linear-gradient(0deg,white,transparent)]"></div>
                
                <div className={`max-w-7xl mx-auto relative z-10 animate-reveal space-y-10 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-4 ${isRtl ? 'justify-end' : ''}`}>
                        <div className="w-12 h-[2px] bg-blue-500"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                            {resourceHeaderData.subtitle[lang] || resourceHeaderData.subtitle.fr}
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                        {resourceHeaderData.title[lang] || resourceHeaderData.title.fr}
                    </h1>
                    <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed border-l-4 border-blue-600 pl-10 italic">
                        {resourceHeaderData.description[lang] || resourceHeaderData.description.fr}
                    </p>
                </div>
                <Server size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10`} />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-32 space-y-48">
                {/* Contenu supprimé à la demande de l'utilisateur */}
            </div>

            {/* Dynamic Sections */}
            {sections && sections.length > 0 && (
                <div className="max-w-7xl mx-auto px-6 py-40 border-t border-slate-100">
                    <div className="max-w-5xl mx-auto space-y-32">
                        {sections.map((section) => {
                            const lTitle = getL(section.title);
                            const style = section.style || {};
                            
                            const commonProps = {
                                style: {
                                    backgroundColor: style.backgroundColor,
                                    color: style.color,
                                },
                                className: `transition-all duration-700 relative overflow-hidden mx-auto ${style.borderRadius || 'rounded-[3rem]'} ${style.width || 'w-full'} ${style.textAlign === 'center' ? 'text-center' : style.textAlign === 'right' ? 'text-right' : ''} ${style.padding || ''}`
                            };

                            switch (section.type) {
                                case 'title':
                                    return (
                                        <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-8 mb-12 animate-reveal ${isRtl ? 'justify-end' : ''}`}>
                                            <div className="h-12 w-2 bg-blue-600 rounded-full"></div>
                                            <h3 className="text-4xl font-black text-[#1a365d] uppercase tracking-tight">{lTitle}</h3>
                                        </div>
                                    );
                                case 'text':
                                    return (
                                        <div key={section.id} {...commonProps} className={`${commonProps.className} text-2xl text-slate-600 leading-relaxed font-medium italic border-l-4 border-blue-600 pl-12 animate-reveal`}>
                                            {getL(section.content)}
                                        </div>
                                    );
                                case 'image':
                                    return (
                                        <div key={section.id} {...commonProps} className={`${commonProps.className} premium-card border-none shadow-2xl animate-reveal`}>
                                            <img src={section.imageUrl || '/assets/images/placeholder.jpg'} alt={lTitle} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000" />
                                        </div>
                                    );
                                case 'list_item':
                                    return (
                                        <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-8 p-10 premium-card hover:bg-slate-50 group border-none animate-reveal ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                                <ChevronRight size={32} className={isRtl ? 'rotate-180' : ''} />
                                            </div>
                                            <span className="text-2xl font-black text-slate-800 uppercase tracking-tight">{lTitle}</span>
                                        </div>
                                    );
                                default:
                                    return null;
                            }
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PageRessources;
