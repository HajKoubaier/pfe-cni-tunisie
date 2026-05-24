
import React from 'react';
import { Language, PageSection } from '../../types';
import { 
    Share2, Network, ShieldCheck, Smartphone, Info, History, 
    ArrowRight, Building2, UserCheck, FileText, CheckCircle2, 
    LucideIcon, Database, Layers, Zap, Search, Target, Layout, 
    Smartphone as Mobile, Globe, Wifi, Activity
} from 'lucide-react';
import { translations } from '../../translations';

const ICON_MAP: Record<string, LucideIcon> = {
    Share2, Network, ShieldCheck, Smartphone, Info, History, 
    Building2, UserCheck, FileText, CheckCircle2, Database, 
    Layers, Zap, Search, Target, Layout, Mobile, Globe, 
    Wifi, Activity
};

interface InteropPageProps {
    lang?: Language;
    sections?: PageSection[];
}

const PageInterop: React.FC<InteropPageProps> = ({ lang = 'fr', sections = [] }) => {
    const isAr = lang === 'ar';
    const isRtl = isAr;

    // Helper to get localized content
    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

    const titleSection = sections.find(s => s.type === 'title');

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Header Engine */}
            {(() => {
                const defaultHeader = { 
                    title: { fr: 'Interopérabilité', ar: 'الترابط البيني', en: 'Interoperability' },
                    content: { fr: 'La plateforme nationale d\'échange de données au service de l\'administration.', ar: 'المنصة الوطنية لتبادل البيانات في خدمة الإدارة.', en: 'The national data exchange platform serving the administration.' }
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
                                    {lang === 'ar' ? 'الترابط الحكومي' : 'INTERCONNEXION GOUVERNEMENTALE'}
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                                {getL(headerTitle)}
                            </h1>
                            <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed border-l-4 border-blue-600 pl-10 italic">
                                {getL(headerSubtitle)}
                            </p>
                        </div>
                        <Network size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10`} />
                    </div>
                );
            })()}

            <div className="max-w-7xl mx-auto px-6 py-32 space-y-32">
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

                {sections.map((section, idx) => {
                        if (section === titleSection) return null;
                        
                        const lTitle = getL(section.title);
                        const style = section.style || {};
                        
                        const alignmentClass = style.textAlign === 'center' ? 'text-center' : style.textAlign === 'right' ? 'text-right' : '';
                        const widthClass = style.width || 'w-full';
                        const radiusClass = style.borderRadius || 'rounded-[3rem]';
                        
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
                                <div key={section.id} {...commonProps} className={`${commonProps.className} grid grid-cols-2 lg:grid-cols-4 gap-8 animate-reveal`}>
                                    {(section.items || []).map((stat, i) => {
                                        const Icon = ICON_MAP[stat.iconName || 'Activity'] || Activity;
                                        return (
                                            <div key={i} className="premium-card p-10 group hover:translate-y-[-8px] transition-all">
                                                <div className="flex items-center gap-6 mb-10 relative z-10">
                                                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                                        <Icon size={32} />
                                                    </div>
                                                    <div className="h-[2px] flex-1 bg-slate-50 group-hover:bg-blue-100 transition-colors"></div>
                                                </div>
                                                <div className="space-y-2 relative z-10">
                                                    <div className="text-4xl font-black tracking-tighter text-[#1a365d] group-hover:scale-110 transition-transform origin-left">{stat.value}</div>
                                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{getL(stat.title)}</div>
                                                </div>
                                                <div className="absolute bottom-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                                    <Icon size={100} />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            );

                        case 'grid':
                            return (
                                <section key={section.id} {...commonProps} className={`${commonProps.className} space-y-16 animate-reveal`}>
                                    <div className={`flex items-center gap-8 ${style.textAlign === 'center' ? 'justify-center' : style.textAlign === 'right' ? 'flex-row-reverse' : ''}`}>
                                        <h2 className="text-4xl font-black uppercase tracking-tight text-[#1a365d]">{lTitle}</h2>
                                        <div className="flex-1 h-2 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors"></div>
                                    </div>
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                                        {(section.items || []).map((pilot, i) => {
                                            const Icon = ICON_MAP[pilot.iconName || 'Share2'] || Share2;
                                            return (
                                                <div key={i} className="premium-card p-12 group hover:translate-y-[-8px] transition-all flex flex-col gap-10">
                                                    <div className="w-20 h-20 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                                                        <Icon size={40} />
                                                    </div>
                                                    <div className="space-y-6 flex-1 relative z-10">
                                                        <h3 className="text-2xl font-black text-[#1a365d] uppercase tracking-tight leading-tight">{getL(pilot.title)}</h3>
                                                        <p className="text-lg font-medium leading-relaxed text-slate-500 line-clamp-4">
                                                            {getL(pilot.content)}
                                                        </p>
                                                    </div>
                                                    {pilot.value && (
                                                        <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest self-start group-hover:bg-blue-600 group-hover:text-white transition-all relative z-10">
                                                            <Database size={14} />
                                                            {pilot.value}
                                                        </div>
                                                    )}
                                                    <div className="absolute bottom-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                                        <Icon size={120} />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </section>
                            );

                        case 'list_item':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-8 p-10 premium-card hover:bg-slate-50 group border-none animate-reveal ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                        <ShieldCheck size={32} />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black text-[#1a365d] uppercase tracking-tight">{lTitle}</h3>
                                        <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-blue-600 transition-colors">{getL(section.content)}</p>
                                    </div>
                                </div>
                            );

                        case 'text':
                            return (
                                <div key={section.id} {...commonProps} className={`${commonProps.className} glass-morphism rounded-[4rem] p-24 shadow-2xl animate-reveal border-none bg-slate-900 text-white overflow-hidden`}>
                                    <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                                    <div className={`flex items-center gap-8 mb-12 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                        <Smartphone size={64} className="text-blue-400/50" />
                                        <h3 className="text-4xl font-black uppercase tracking-tight text-glow">{lTitle}</h3>
                                    </div>
                                    <p className="text-2xl font-medium leading-relaxed italic border-l-4 border-blue-600 pl-12 relative z-10 text-blue-100/70">
                                        {getL(section.content)}
                                    </p>
                                </div>
                            );

                        case 'image':
                             return (
                                 <div key={section.id} {...commonProps} className={`${commonProps.className} premium-card rounded-[4rem] overflow-hidden shadow-2xl group aspect-video border-none animate-reveal`}>
                                     <img 
                                         src={section.imageUrl || '/assets/images/placeholder.jpg'} 
                                         alt={lTitle} 
                                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                                     />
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

export default PageInterop;
