import React from 'react';
import { Language, PageSection } from '../../types';
import { translations } from '../../translations';
import { 
    Info, Award, ShieldCheck, ListChecks, Type, ChevronRight, 
    History, Building2, Users, Server, BookOpen, HardDrive, 
    LucideIcon, Target, Layout, Zap, Search, Presentation, 
    Globe, Smartphone, Database, Layers, Hash, Code, CheckCircle2,
    TrendingUp, Activity
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
    Info, Award, ShieldCheck, ListChecks, History, Building2, 
    Users, Server, BookOpen, HardDrive, Target, Layout, Zap, 
    Search, Presentation, Globe, Smartphone, Database, 
    Layers, Hash, Code, CheckCircle2, TrendingUp, Activity
};

interface PagePresentationProps {
    lang?: Language;
    sections?: PageSection[];
}

const PagePresentation: React.FC<PagePresentationProps> = ({ lang = 'fr', sections = [] as PageSection[] }) => {
    const t = (translations as any)[lang] || translations['fr'];
    const isRtl = t.dir === 'rtl';

    // Helper to get localized content
    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

    const titleSection = sections.find(s => s.type === 'title');

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Premium Hero Header */}
            {(() => {
                const defaultHeader = { 
                    title: { fr: 'Présentation du CNI', ar: 'تقديم المركز الوطني للإعلامية', en: 'CNI Presentation' },
                    content: { fr: 'Le pilier de la transformation digitale de l\'administration tunisienne.', ar: 'ركان التحول الرقمي للإدارة التونسية.', en: 'The pillar of the digital transformation of the Tunisian administration.' }
                };
                const headerTitle = titleSection?.title || defaultHeader.title;
                const headerSubtitle = defaultHeader.content;
                
                return (
                    <div className="bg-[#00152b] text-white py-40 px-6 relative overflow-hidden">
                        <div className="absolute inset-0 bg-mesh opacity-20"></div>
                        <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:linear-gradient(0deg,white,transparent)]"></div>
                        
                        <div className={`max-w-7xl mx-auto relative z-10 animate-reveal space-y-10 ${isRtl ? 'text-right' : 'text-left'}`}>
                            <div className={`flex items-center gap-4 ${isRtl ? 'justify-end' : ''}`}>
                                <div className="w-12 h-[2px] bg-blue-500"></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                                    {lang === 'ar' ? 'التميز الرقمي' : 'DIGITAL EXCELLENCE'}
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                                {getL(headerTitle)}
                            </h1>
                            <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed border-l-4 border-blue-600 pl-10 italic">
                                {getL(headerSubtitle)}
                            </p>
                        </div>
                        <Building2 size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10`} />
                    </div>
                );
            })()}

            <div className="max-w-7xl mx-auto px-6 py-32 space-y-48">
                {titleSection && getL(titleSection.content) && (() => {
                    const s = titleSection.style || {};
                    const contentStyle: React.CSSProperties = {
                        ...(s.contentColor ? { color: s.contentColor } : {}),
                        ...(s.textAlign ? { textAlign: s.textAlign as any } : {}),
                    };
                    const boxStyle: React.CSSProperties = {
                        ...(s.backgroundColor ? { backgroundColor: s.backgroundColor } : {}),
                    };
                    const contentClass = `font-medium leading-relaxed italic border-blue-600 ${isRtl ? 'border-r-4 pr-10' : 'border-l-4 pl-10'} ${s.contentFontSize || 'text-xl md:text-2xl'} ${s.fontWeight || ''}`;
                    const alignClass = s.textAlign === 'center' ? 'text-center' : s.textAlign === 'right' ? 'text-right' : isRtl ? 'text-right' : 'text-left';

                    return (
                        <div style={boxStyle} className={`bg-white border border-slate-100 rounded-[3rem] shadow-premium p-16 max-w-5xl mx-auto relative overflow-hidden text-slate-700 animate-reveal ${alignClass}`} dir={isRtl ? 'rtl' : 'ltr'}>
                            <p className={contentClass} style={contentStyle}>
                                {getL(titleSection.content)}
                            </p>
                        </div>
                    );
                })()}

                {/* Dynamic Section Engine */}
                {sections.map((section) => {
                    if (section === titleSection) return null;
                    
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
                        case 'stats':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} grid grid-cols-2 md:grid-cols-4 gap-12 p-16 premium-card border-none shadow-2xl`}>
                                    {(section.items || []).map((stat, i) => (
                                        <div key={i} className="text-center space-y-6 group animate-reveal">
                                            <div className="w-24 h-24 bg-slate-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm border border-blue-50 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                                                <TrendingUp size={48} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="text-6xl font-black tracking-tighter text-[#1a365d] group-hover:scale-110 transition-transform text-glow">
                                                    {stat.value}
                                                </div>
                                                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
                                                    {getL(stat.title)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            );

                        case 'grid':
                            return (
                                <section key={section.id} {...commonProps} className={`${commonProps.className} space-y-24 animate-reveal`}>
                                    <div className={`space-y-6 ${style.textAlign === 'center' ? 'text-center' : isRtl ? 'text-right' : 'text-left'}`}>
                                        <div className={`flex items-center gap-6 ${style.textAlign === 'center' ? 'justify-center' : isRtl ? 'justify-end' : ''}`}>
                                            <div className="w-12 h-[2px] bg-blue-600"></div>
                                            <h2 className="text-5xl font-black uppercase tracking-tight text-[#1a365d] text-glow">{lTitle}</h2>
                                        </div>
                                    </div>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                                        {(section.items || []).map((mission, i) => {
                                            const Icon = ICON_MAP[mission.iconName || 'Target'] || Target;
                                            return (
                                                <div key={i} className="premium-card p-12 group hover:translate-y-[-12px] animate-reveal">
                                                    <div className="w-24 h-24 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center mb-12 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                                                        <Icon size={48} />
                                                    </div>
                                                    <h3 className="text-3xl font-black mb-8 uppercase tracking-tight leading-tight text-[#1a365d] relative z-10 group-hover:text-blue-600 transition-colors">{getL(mission.title)}</h3>
                                                    <p className="text-xl font-medium leading-relaxed text-slate-500 relative z-10 opacity-80">{getL(mission.content)}</p>
                                                    <div className="absolute bottom-0 right-0 p-8 opacity-0 group-hover:opacity-5 transition-opacity duration-700 scale-150">
                                                        <Icon size={150} />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </section>
                            );

                        case 'methodology':
                            return (
                                <section key={section.id} {...commonProps} className={`${commonProps.className} rounded-[5rem] p-16 lg:p-32 shadow-2xl bg-slate-900 border-none text-white relative overflow-hidden animate-reveal`}>
                                    <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                                    <div className="relative z-10 space-y-32">
                                        <h2 className="text-5xl font-black text-center uppercase tracking-tight text-glow text-white">{lTitle}</h2>
                                        <div className="grid md:grid-cols-4 gap-16">
                                            {(section.items || []).map((milestone, i) => {
                                                const Icon = ICON_MAP[milestone.iconName || 'History'] || History;
                                                return (
                                                    <div key={i} className="space-y-12 group">
                                                        <div className="flex items-center gap-8">
                                                            <div className="w-24 h-24 bg-white/5 backdrop-blur-md rounded-[2.5rem] flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all duration-500 shadow-2xl">
                                                                <Icon size={48} />
                                                            </div>
                                                            <div className="h-[2px] flex-1 bg-gradient-to-r from-blue-500/50 to-transparent"></div>
                                                        </div>
                                                        <div className="space-y-6">
                                                            <div className="text-6xl font-black text-blue-400 group-hover:text-white transition-colors opacity-30">{milestone.value || (i + 1)}</div>
                                                            <h3 className="text-lg font-black uppercase tracking-[0.3em] text-white">{getL(milestone.title)}</h3>
                                                            <p className="text-lg font-medium leading-relaxed text-blue-100/40 group-hover:text-blue-100 transition-colors italic">{getL(milestone.content)}</p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </section>
                            );

                        case 'list_item':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-10 p-12 premium-card hover:bg-slate-50 group border-none animate-reveal ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-black text-[#1a365d] uppercase tracking-tight">{lTitle}</h3>
                                        {section.content && <p className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">{getL(section.content)}</p>}
                                    </div>
                                </div>
                            );

                        case 'text':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} max-w-5xl mx-auto glass-morphism rounded-[5rem] p-24 shadow-2xl animate-reveal border-none relative`}>
                                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>
                                    <Activity size={100} className="mx-auto text-blue-600/10 mb-12" />
                                    <h2 className="text-4xl font-black mb-12 text-center uppercase tracking-tight text-[#1a365d] text-glow">{lTitle}</h2>
                                    <p className="text-3xl font-medium leading-relaxed italic border-l-8 border-blue-600 pl-16 inline-block text-slate-600">
                                        {getL(section.content)}
                                    </p>
                                </div>
                            );

                        case 'image':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} max-w-5xl mx-auto premium-card rounded-[5rem] group border-none shadow-2xl animate-reveal`}>
                                    <img 
                                        src={section.imageUrl || '/assets/images/placeholder.jpg'} 
                                        alt={lTitle} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]" 
                                    />
                                    {lTitle && (
                                        <div className="p-12 bg-white border-t border-slate-50 text-center relative z-10">
                                            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">{lTitle}</p>
                                        </div>
                                    )}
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

export default PagePresentation;
