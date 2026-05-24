
import React from 'react';
import { AppView, Language, SiteData, Service } from '../../types';
import { translations } from '../../translations';
import { 
    ShieldAlert, FileSearch, Lightbulb, Users, CheckCircle2, 
    TrendingUp, Award, ArrowRight, Mail, LucideIcon, Target, 
    Search, Presentation, ClipboardList, BookOpen, Layers, 
    Smartphone, Database, Zap, Hash, Code, ChevronRight, Monitor
} from 'lucide-react';
import MotifGeometrique from '../ui/MotifGeometrique';

const ICON_MAP: Record<string, LucideIcon> = {
    Briefcase: TrendingUp,
    Code: Code,
    Settings: Target,
    Database: Database,
    Shield: ShieldAlert,
    Monitor: Monitor,
    Book: BookOpen,
    Users: Users,
    LayoutGrid: Layers,
    Cloud: Database,
    Activity: Zap,
    TrendingUp: TrendingUp,
    Search: Search,
    FileSearch: FileSearch
};

interface PageServiceDetailProps {
    lang: Language;
    onNavigate: (view: AppView) => void;
    serviceId: string;
    siteData: SiteData;
}

const PageServiceDetail: React.FC<PageServiceDetailProps> = ({ lang, onNavigate, serviceId, siteData }) => {
    const t = translations[lang];
    const isRtl = lang === 'ar';
    
    // Find service in siteData
    const service = (siteData.services || []).find(s => s.id === serviceId);
    
    const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

    if (!service) {
        return (
            <div className="py-40 text-center">
                <p className="text-slate-400">Service non trouvé dans la base de données.</p>
                <button onClick={() => onNavigate('home')} className="mt-4 text-blue-600 font-bold">Retour à l'accueil</button>
            </div>
        );
    }

    const Icon = ICON_MAP[service.icon || 'Monitor'] || Monitor;

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900 font-sans" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Hero Header Dynamique */}
            <div className="bg-[#00152b] text-white py-48 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-mesh opacity-20"></div>
                <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:linear-gradient(0deg,white,transparent)]"></div>
                
                <div className={`max-w-7xl mx-auto relative z-10 animate-reveal space-y-12 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-6 ${isRtl ? 'justify-end' : ''}`}>
                        <div className="w-16 h-[2px] bg-blue-500"></div>
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-blue-400">
                            {lang === 'ar' ? 'خدمات المركز الوطني للإعلامية' : 'SERVICES E-CNI'}
                        </span>
                    </div>
                    <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] text-glow">
                        {getL(service.title)}
                    </h1>
                    <div className={`flex items-start gap-8 pt-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <div className="w-2 h-20 bg-blue-600 rounded-full"></div>
                        <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed italic">
                            {getL(service.description)}
                        </p>
                    </div>
                </div>
                <Icon size={600} className={`absolute ${isRtl ? '-left-40' : '-right-40'} -bottom-40 text-white/5 opacity-10 rotate-12`} />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">
                {/* 1. Article Principal (fullContent) */}
                {getL(service.fullContent) && (
                    <div className="space-y-10 animate-reveal">
                        <div className={`text-xl md:text-2xl text-slate-500 leading-relaxed font-medium italic whitespace-pre-wrap border-l-4 border-slate-100 pl-10 amiri-font ${isRtl ? 'text-right border-l-0 border-r-4 pr-10' : 'text-left'}`}>
                            {getL(service.fullContent)}
                        </div>
                    </div>
                )}

                {/* 2. Liste des caractéristiques (items) */}
                {((service.items as any)?.[lang] || (service.items as any)?.fr || []).length > 0 && (
                    <div className="grid lg:grid-cols-2 gap-20 items-center animate-reveal">
                        <div className="space-y-12">
                            <div className="space-y-6">
                                <h2 className={`text-3xl md:text-4xl font-black text-[#00152b] uppercase tracking-tighter ${isRtl ? 'text-right' : 'text-left'}`}>
                                    {lang === 'ar' ? 'ماذا نقدم لكم؟' : 'Nos engagements & solutions'}
                                </h2>
                                <div className={`w-20 h-1.5 bg-blue-600 rounded-full ${isRtl ? 'mr-0 ml-auto' : ''}`}></div>
                            </div>

                            <div className="grid gap-6">
                                {((service.items as any)?.[lang] || (service.items as any)?.fr || []).map((item: string, idx: number) => (
                                    <div key={idx} className={`flex items-start gap-6 p-6 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:border-blue-200 transition-all group ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <div className="flex-1 pt-2">
                                            <p className="text-lg font-bold text-[#00152b] leading-tight">{item}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Illustration / Image dynamique */}
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-emerald-500/20 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-duration-700"></div>
                            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border-8 border-slate-50 shadow-2xl">
                                <img 
                                    src={service.imageUrl || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop"} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                                    alt={getL(service.title)} 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#00152b]/60 to-transparent"></div>
                                <div className="absolute bottom-10 left-10 right-10">
                                    <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-4">
                                        <Icon size={24} />
                                    </div>
                                    <p className="text-white font-black text-2xl uppercase tracking-tighter">CNI DIGITAL SOLUTIONS</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default PageServiceDetail;
