import React from 'react';
import { Language, PageSection } from '../../types';
import { translations } from '../../translations';
import {
    Headphones, Settings, CheckCircle2, Wrench, Truck,
    LucideIcon, Layers, Zap, Search, Target, Layout,
    Smartphone, Database, Presentation, ShieldCheck,
    LifeBuoy, MapPin, Clock, PhoneCall
} from 'lucide-react';
import PageDynamique from './PageDynamique';

const ICON_MAP: Record<string, LucideIcon> = {
    Headphones, Settings, CheckCircle2, Wrench, Truck,
    Layers, Zap, Search, Target, Layout, Smartphone,
    Database, Presentation, ShieldCheck, LifeBuoy,
    MapPin, Clock, PhoneCall
};

interface DeploymentPageProps {
    lang?: Language;
    sections?: PageSection[];
}

const PageDeploiement: React.FC<DeploymentPageProps> = ({ lang = 'fr', sections = [] }) => {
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
                    title: { fr: 'Déploiement & Assistance', ar: 'النشر والمساندة الفنية', en: 'Deployment & Assistance' },
                    content: { fr: 'Une présence nationale pour assurer la continuité de vos services informatiques.', ar: 'تواجد وطني لضمان استمرارية خدماتكم المعلوماتية.', en: 'A national presence to ensure the continuity of your IT services.' }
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
                                    {lang === 'ar' ? 'القرب والفعالية' : 'PROXIMITY & RESPONSIVENESS'}
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                                {getL(headerTitle)}
                            </h1>
                            <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed border-l-4 border-blue-600 pl-10 italic">
                                {getL(headerSubtitle)}
                            </p>
                        </div>
                        <Settings size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10 animate-spin-slow`} />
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
                {/* Contenu supprimé à la demande de l'utilisateur */}
            </div>
        </div>
    );
};

export default PageDeploiement;
