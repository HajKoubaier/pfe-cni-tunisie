import React from 'react';
import { AppView, Language, PageSection } from '../../types';
import { translations } from '../../translations';
import { 
    ClipboardCheck, Briefcase, ArrowRight, CheckCircle, Target, 
    Users, Mail, Phone, TrendingUp, LucideIcon, ShieldCheck, 
    Zap, Repeat, Clock, Layers, Search, Database, Smartphone, 
    Presentation, Globe, Activity, ChevronRight
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
    ClipboardCheck, Briefcase, ArrowRight, CheckCircle, Target, 
    Users, Mail, Phone, TrendingUp, ShieldCheck, Zap, Repeat, 
    Clock, Layers, Search, Database, Smartphone, Presentation, 
    Globe, Activity
};

interface ProjectManagementPageProps {
    lang?: Language;
    onNavigate?: (view: AppView) => void;
    sections?: PageSection[];
}

const PageGestionProjets: React.FC<ProjectManagementPageProps> = ({ lang = 'fr', onNavigate, sections = [] }) => {
    const t = translations[lang as Language];
    const isRtl = t.dir === 'rtl';

    // Helper to get localized content
    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

    const titleSection = sections.find(s => s.type === 'title');

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Premium Hero Header */}
            {(() => {
                const defaultHeader = { 
                    title: { fr: 'Gestion de Projets & Gouvernance', ar: 'إدارة المشاريع والحوكمة', en: 'Project Management & Governance' },
                    content: { fr: 'Un accompagnement stratégique pour la réussite de vos transformations digitales.', ar: 'مرافقة استراتيجية لنجاح تحولاتكم الرقمية.', en: 'Strategic support for the success of your digital transformations.' }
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
                                    {lang === 'ar' ? 'التميز والخبرة' : 'EXCELLENCE & DEPT EXPERTISE'}
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                                {getL(headerTitle)}
                            </h1>
                            <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed border-l-4 border-blue-600 pl-10 italic">
                                {getL(headerSubtitle)}
                            </p>
                        </div>
                        <Briefcase size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10`} />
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
                                <div key={section.id} {...commonProps} className={`${commonProps.className} grid grid-cols-2 lg:grid-cols-4 gap-12 p-16 premium-card border-none shadow-2xl`}>
                                    {(section.items || []).map((stat, i) => {
                                        const Icon = ICON_MAP[stat.iconName || 'Target'] || Target;
                                        return (
                                            <div key={i} className="text-center space-y-6 group animate-reveal">
                                                <div className="w-24 h-24 bg-slate-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm border border-blue-50 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                                                    <Icon size={48} />
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="text-6xl font-black tracking-tighter text-[#1a365d] group-hover:scale-110 transition-transform text-glow">{stat.value}</div>
                                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">{getL(stat.title)}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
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
                                    <div className="grid md:grid-cols-3 gap-12">
                                        {(section.items || []).map((item, i) => {
                                            const Icon = ICON_MAP[item.iconName || 'Briefcase'] || Briefcase;
                                            return (
                                                <div key={i} className="premium-card p-12 group hover:translate-y-[-12px] animate-reveal">
                                                    <div className="w-24 h-24 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                                                        <Icon size={48} />
                                                    </div>
                                                    <h3 className="text-3xl font-black mb-8 leading-tight uppercase tracking-tight text-[#1a365d] relative z-10 group-hover:text-blue-600 transition-colors">{getL(item.title)}</h3>
                                                    <div className="space-y-6 relative z-10">
                                                        <p className="text-xl font-medium leading-relaxed text-slate-500 opacity-80 italic">
                                                            {getL(item.content)}
                                                        </p>
                                                    </div>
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
                                <section key={section.id} {...commonProps} className={`${commonProps.className} p-24 premium-card bg-[#1a365d] border-none shadow-2xl relative overflow-hidden animate-reveal`}>
                                    <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                                    <h2 className="text-5xl font-black mb-32 text-center uppercase tracking-tight text-white text-glow relative z-10">{lTitle}</h2>
                                    <div className="grid md:grid-cols-5 gap-12 relative z-10">
                                        {(section.items || []).map((step, i) => (
                                            <div key={i} className="relative group">
                                                <div className="glass-morphism p-12 rounded-[4rem] text-center space-y-10 hover:bg-white/10 transition-all duration-500 h-full border-white/10">
                                                    <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto shadow-[0_0_30px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-transform duration-500">
                                                        {i + 1}
                                                    </div>
                                                    <div className="space-y-6">
                                                        <h3 className="font-black uppercase tracking-[0.1em] text-white text-xl">{getL(step.title)}</h3>
                                                        <p className="text-sm font-medium leading-relaxed text-blue-100/50 group-hover:text-blue-100 transition-colors italic">{getL(step.content)}</p>
                                                    </div>
                                                </div>
                                                {i < (section.items?.length || 0) - 1 && (
                                                    <div className={`hidden md:block absolute top-1/2 -right-6 -translate-y-1/2 text-blue-500/30 z-10 ${isRtl ? 'rotate-180' : ''}`}>
                                                        <ChevronRight size={48} />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'list_item':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-10 p-12 premium-card hover:bg-slate-50 group border-none animate-reveal ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <CheckCircle size={40} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-3xl font-black uppercase tracking-tight text-[#1a365d]">{lTitle}</h3>
                                        <p className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">{getL(section.content)}</p>
                                    </div>
                                </div>
                            );

                        case 'text':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} glass-morphism rounded-[5rem] p-24 shadow-2xl animate-reveal border-none relative`}>
                                    <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                                    <TrendingUp size={120} className="mx-auto text-blue-600/10 mb-12" />
                                    <h2 className="text-4xl font-black uppercase tracking-tight mb-12 text-[#1a365d] text-glow">{lTitle}</h2>
                                    <p className="text-3xl font-medium leading-relaxed italic border-l-8 border-blue-600 pl-16 inline-block max-w-5xl text-slate-600">
                                        {getL(section.content)}
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-10 justify-center items-center pt-16 relative z-10">
                                        <button
                                            onClick={() => onNavigate?.('contact')}
                                            className="inline-flex items-center gap-6 bg-blue-600 text-white px-14 py-6 rounded-full font-black text-xs uppercase tracking-[0.4em] hover:bg-blue-500 transition-all shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:scale-105"
                                        >
                                            <Mail size={24} />
                                            {lang === 'ar' ? 'اتصل بنا' : 'Contactez un expert'}
                                            <ChevronRight size={20} className={isRtl ? 'rotate-180' : ''} />
                                        </button>
                                        <a
                                            href="tel:+21671783055"
                                            className="inline-flex items-center gap-6 bg-white text-[#1a365d] px-14 py-6 rounded-full font-black text-xs uppercase tracking-[0.4em] border border-slate-100 hover:bg-slate-50 transition-all shadow-2xl"
                                        >
                                            <Phone size={24} />
                                            +216 71 783 055
                                        </a>
                                    </div>
                                </div>
                            );

                        case 'image':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} premium-card group border-none shadow-2xl animate-reveal`}>
                                    <img src={section.imageUrl || '/assets/images/placeholder.jpg'} alt={lTitle} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-[3s]" />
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

export default PageGestionProjets;
