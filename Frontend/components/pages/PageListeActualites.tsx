
import React from 'react';
import { Calendar, ChevronRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { AppView, Language, NewsItem } from '../../types';
import { translations } from '../../translations';
import MotifGeometrique from '../ui/MotifGeometrique';
import { newsData as localNewsData, newsUIStrings } from '../../src/data/news';

interface NewsListPageProps {
    setView: (view: AppView) => void;
    lang: Language;
    onSelectNews?: (id: string) => void;
    newsData?: NewsItem[];
}

const PageListeActualites: React.FC<NewsListPageProps> = ({ setView, lang, onSelectNews, newsData: externalNews }) => {
    const t = translations[lang as Language];
    const isRtl = lang === 'ar';
    const news = externalNews && externalNews.length > 0 ? externalNews : localNewsData;

    return (
        <div className="bg-white min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
            {/* Premium Header */}
            <section className="relative pt-40 pb-20 bg-white overflow-hidden">
                {/* Background Decorative Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
                    <div className="absolute top-10 right-10 w-64 h-64 opacity-5">
                        <MotifGeometrique className="w-full h-full text-[#003d7a]" />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'} gap-10 animate-reveal`}>
                        <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                            <span className="px-6 py-2 rounded-full border border-blue-100 bg-blue-50/50 text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
                                {newsUIStrings[lang].list_badge}
                            </span>
                            <div className="w-12 h-[1px] bg-slate-200"></div>
                        </div>
                        
                        <button
                            onClick={() => setView('home')}
                            className={`flex items-center gap-4 text-slate-400 hover:text-blue-600 transition-all duration-500 text-[10px] font-black uppercase tracking-[0.3em] group/back ${isRtl ? 'flex-row-reverse' : ''}`}
                        >
                            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/back:bg-blue-600 group-hover/back:text-white transition-all">
                                {isRtl ? <ChevronRight size={16} className="rotate-0" /> : <ArrowLeft size={16} />}
                            </div>
                            {t.common.back}
                        </button>

                        <div className="space-y-8 max-w-5xl">
                            <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black text-[#003d7a] tracking-tighter leading-[0.85] uppercase italic">
                                {t.news_sec.title}
                            </h1>
                            
                            <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                <div className="w-1.5 h-16 bg-blue-600/30 rounded-full mt-1"></div>
                                <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed italic">
                                    {t.news_sec.subtitle}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Grid */}
            <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-40">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {news.map((item, idx) => (
                        <article
                            key={item.id}
                            className="premium-card !p-0 group hover:translate-y-[-16px] animate-reveal overflow-hidden cursor-pointer flex flex-col h-full"
                            style={{ animationDelay: `${0.1 * idx}s` }}
                            onClick={() => {
                                onSelectNews?.(item.id);
                                setView('news-detail');
                            }}
                        >
                            <div className="h-72 relative overflow-hidden shrink-0">
                                <img
                                    src={item.imageUrl}
                                    alt={typeof item.title === 'string' ? item.title : item.title[lang] || item.title.fr}
                                    className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#00152b] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                                <div className={`absolute bottom-6 ${isRtl ? 'right-6' : 'left-6'} flex items-center gap-3 text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] bg-[#00152b]/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <Calendar size={14} className="text-blue-400" />
                                    {item.date}
                                </div>
                            </div>

                            <div className={`p-10 flex flex-col flex-1 ${isRtl ? 'text-right' : 'text-left'} space-y-6 relative`}>
                                <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-[0.03] transition-opacity pointer-events-none"></div>
                                
                                <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <span className="w-8 h-[1px] bg-blue-500"></span>
                                    <span className="text-blue-600 text-[9px] font-black uppercase tracking-widest">{item.category}</span>
                                </div>

                                <h3 className="text-2xl font-black text-[#00152b] leading-tight group-hover:text-blue-600 transition-colors uppercase tracking-tight line-clamp-2 min-h-[4rem]">
                                    {typeof item.title === 'string' ? item.title : item.title[lang] || item.title.fr}
                                </h3>
                                
                                <p className="text-slate-500 text-base leading-relaxed font-medium italic opacity-70 line-clamp-3">
                                    {typeof item.summary === 'string' ? item.summary : item.summary[lang] || item.summary.fr}
                                </p>

                                <div className={`pt-8 border-t border-slate-100 flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <span className={`inline-flex items-center gap-3 text-[10px] font-black text-[#00152b] group-hover:text-blue-600 transition-all uppercase tracking-[0.2em] ${isRtl ? 'flex-row-reverse' : ''}`}>
                                        {newsUIStrings[lang].more}
                                        <ChevronRight size={16} className={`transition-transform duration-500 group-hover:translate-x-3 ${isRtl ? 'rotate-180 group-hover:-translate-x-3' : ''}`} />
                                    </span>
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 group-hover:bg-blue-600 group-hover:text-white transition-all duration-700 flex items-center justify-center text-slate-300">
                                       <ArrowUpRight size={20} className={`transition-transform duration-500 group-hover:rotate-45 ${isRtl ? '-rotate-90' : ''}`} />
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PageListeActualites;
