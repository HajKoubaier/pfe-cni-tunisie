
import React from 'react';
import { Language, PageSection } from '../../types';
import { 
    Globe, Link as LinkIcon, Cpu, Users, CheckCircle2, 
    LucideIcon, Award, Zap, Shield, Search, Presentation, 
    Target, Layout, Hash, Code, Smartphone, Database, Layers, TrendingUp
} from 'lucide-react';
import { translations } from '../../translations';

const ICON_MAP: Record<string, LucideIcon> = {
    Globe, Cpu, Users, CheckCircle2, Award, Zap, Shield, 
    Search, Presentation, Target, Layout, Hash, Code, 
    Smartphone, Database, Layers
};

interface InternationalPageProps {
    lang?: Language;
    sections?: PageSection[];
}

const PageInternational: React.FC<InternationalPageProps> = ({ lang = 'fr', sections = [] }) => {
    const t = translations[lang as Language];
    const isRtl = t.dir === 'rtl';

    // Helper to get localized content
    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

    const titleSection = sections.find(s => s.type === 'title');

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Header Engine */}
            {(() => {
                const defaultHeader = { 
                    title: { fr: 'Coopération Internationale', ar: 'التعاون الدولي', en: 'International Cooperation' },
                    content: { fr: 'Partenaire stratégique pour les projets technologiques euro-méditerranéens.', ar: 'شريك استراتيجي للمشاريع التكنولوجية الأورومتوسطية.', en: 'Strategic partner for Euro-Mediterranean technological projects.' }
                };
                const headerTitle = titleSection?.title || defaultHeader.title;
                const headerSubtitle = defaultHeader.content;
                
                return (
                    <div className="bg-[#00152b] text-white py-40 px-6 overflow-hidden relative">
                        <div className="absolute inset-0 bg-mesh opacity-20"></div>
                        <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:linear-gradient(0deg,white,transparent)]"></div>
                        
                        <div className={`max-w-7xl mx-auto relative z-10 animate-reveal space-y-10 ${isRtl ? 'text-right' : 'text-left'}`}>
                            <div className={`flex items-center gap-4 ${isRtl ? 'justify-end' : ''}`}>
                                <div className="w-12 h-[2px] bg-blue-500"></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                                    {lang === 'ar' ? 'البعد العالمي' : 'GLOBAL DIMENSION'}
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                                {getL(headerTitle)}
                            </h1>
                            <p className="text-xl md:text-3xl text-white max-w-4xl font-black leading-relaxed border-l-4 border-blue-500 pl-10 italic drop-shadow-md">
                                {getL(headerSubtitle)}
                            </p>
                        </div>
                        <Globe size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10`} />
                    </div>
                );
            })()}

            <div className="max-w-7xl mx-auto px-4 py-24 space-y-32">
                {titleSection && getL(titleSection.content) && (
                    <div className={`bg-white border border-slate-100 rounded-[3rem] shadow-premium p-16 max-w-5xl mx-auto relative overflow-hidden text-slate-700 animate-reveal ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
                        <p className={`text-xl md:text-2xl font-medium leading-relaxed italic border-blue-600 ${isRtl ? 'border-r-4 pr-10' : 'border-l-4 pl-10'}`}>
                            {getL(titleSection.content)}
                        </p>
                    </div>
                )}
                {/* Dynamic Section Engine */}
                {sections.map((section, idx) => {
                        if (section === titleSection) return null;
                        
                        const lTitle = getL(section.title);
                        const style = section.style || {};
                        
                        // Style helpers
                        const alignmentClass = style.textAlign === 'center' ? 'text-center' : style.textAlign === 'right' ? 'text-right' : '';
                        const widthClass = style.width || 'w-full';
                        const radiusClass = style.borderRadius || '';
                        
                        const commonProps = {
                            style: {
                                backgroundColor: style.backgroundColor,
                                color: style.color,
                            },
                            className: `transition-all duration-700 relative overflow-hidden mx-auto ${radiusClass} ${widthClass} ${alignmentClass} ${style.padding || ''}`
                        };

                        switch (section.type) {
                        case 'stats':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} grid grid-cols-2 md:grid-cols-4 gap-12 py-20 px-8 premium-card shadow-2xl ${style.backgroundColor ? '' : 'bg-slate-50/50 border-none'}`}>
                                    {(section.items || []).map((stat, i) => (
                                        <div key={i} className="text-center space-y-4 group">
                                            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto shadow-sm border border-blue-50 group-hover:rotate-12 transition-all duration-500">
                                                <TrendingUp className="text-blue-600" size={40} />
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-5xl font-black tracking-tighter text-[#1a365d] group-hover:scale-110 transition-transform">
                                                    {stat.value}
                                                </div>
                                                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                                                    {getL(stat.title)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            );

                        case 'grid':
                            return (
                                <section key={section.id} {...commonProps} className={`${commonProps.className} space-y-16 animate-reveal`}>
                                    <div className={`text-center space-y-4 ${alignmentClass}`}>
                                        <h2 className="text-4xl font-black uppercase tracking-tight text-[#1a365d]">{lTitle}</h2>
                                        <div className={`w-24 h-2 bg-blue-600 rounded-full ${style.textAlign === 'center' ? 'mx-auto' : style.textAlign === 'right' ? 'ml-auto mr-0' : ''}`}></div>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-12">
                                        {(section.items || []).map((project, i) => {
                                            const Icon = ICON_MAP[project.iconName || 'Cpu'] || Cpu;
                                            return (
                                                <div key={i} className="premium-card p-12 group hover:translate-y-[-8px] flex flex-col gap-10">
                                                    <div className="flex items-center justify-between relative z-10">
                                                        <div className="w-20 h-20 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                                            <Icon size={40} />
                                                        </div>
                                                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">ACTIVE PARTNERSHIP</span>
                                                    </div>
                                                    <div className="space-y-6 relative z-10">
                                                        <h3 className="text-2xl font-black uppercase tracking-tight text-[#1a365d]">{getL(project.title)}</h3>
                                                        <p className="text-lg font-medium leading-relaxed text-slate-500 italic">
                                                            {getL(project.content)}
                                                        </p>
                                                    </div>
                                                    <button className={`self-start px-10 py-5 bg-[#00152b] text-white rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-xl hover:scale-105 relative z-10 ${isRtl ? 'mr-auto ml-0' : ''}`}>
                                                        Discovery
                                                    </button>
                                                    <div className="absolute bottom-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                                        <Icon size={120} />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </section>
                            );

                        case 'methodology':
                            return (
                                <section key={section.id} {...commonProps} className={`${commonProps.className} p-24 rounded-[4rem] shadow-2xl bg-slate-900 border-none text-white`}>
                                    <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                                    <div className={`relative z-10 grid lg:grid-cols-2 gap-24 items-center ${isRtl ? 'text-right' : 'text-left'}`}>
                                        <div className="space-y-12">
                                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-tight text-white">{lTitle}</h2>
                                            <div className={`w-24 h-2 bg-blue-500 ${isRtl ? 'ml-auto' : ''}`}></div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 text-white">
                                                {(section.items || []).map((item, i) => (
                                                    <div key={i} className="space-y-6 group">
                                                        <div className="text-5xl font-black text-blue-500/20 group-hover:text-blue-500/50 transition-colors">0{i+1}</div>
                                                        <h4 className="font-black uppercase text-sm tracking-[0.2em] text-blue-100">{getL(item.title)}</h4>
                                                        <p className="text-sm text-blue-200/50 font-medium leading-relaxed">{getL(item.content)}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-white/5 p-12 rounded-[4rem] backdrop-blur-3xl border border-white/10 aspect-square flex items-center justify-center group overflow-hidden">
                                            <Globe size={300} className="text-blue-500/10 group-hover:text-blue-500/30 group-hover:scale-110 transition-all duration-1000 animate-pulse-slow" />
                                        </div>
                                    </div>
                                </section>
                            );

                        case 'image':
                            return (
                                <section key={section.id} {...commonProps} className={`${commonProps.className} premium-card rounded-[4rem] group`}>
                                    <img src={section.imageUrl || '/assets/images/placeholder.jpg'} alt={lTitle} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000" />
                                </section>
                            );

                        case 'list_item':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-8 p-10 premium-card hover:bg-slate-50 group border-none ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <span className="text-2xl font-black text-slate-800 uppercase tracking-tight">{lTitle}</span>
                                </div>
                            );

                        case 'text':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} max-w-5xl mx-auto glass-morphism rounded-[4rem] p-20 shadow-2xl animate-reveal border-none`}>
                                    <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/5 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"></div>
                                    <Globe size={80} className="mx-auto text-blue-600/20 mb-10" />
                                    <p className="text-2xl font-medium leading-relaxed italic border-l-4 border-blue-600 pl-10 inline-block text-slate-700">
                                        {getL(section.content)}
                                    </p>
                                </div>
                            );

                        default:
                            return null;
                    }
                })}
            </div>
        </div>
    );
};

export default PageInternational;
