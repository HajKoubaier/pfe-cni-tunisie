
import React from 'react';
import { Calendar, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppView, Language, NewsItem } from '../../types';
import { translations } from '../../translations';
import { newsData as defaultNews, newsUIStrings } from '../../src/data/news';

interface SectionActualitesProps {
  setView?: (view: AppView) => void;
  lang?: Language;
  newsData?: NewsItem[];
  onSelectNews?: (id: string) => void;
  customTitle?: { fr: string, ar: string, en: string };
  customBadge?: { fr: string, ar: string, en: string };
  customDesc?: { fr: string, ar: string, en: string };
  showAllView?: AppView;
}

const SectionActualites: React.FC<SectionActualitesProps> = ({ 
  setView, 
  lang = 'fr', 
  newsData: externalNews, 
  onSelectNews,
  customTitle,
  customBadge,
  customDesc,
  showAllView = 'news-list'
}) => {
  const isRtl = lang === 'ar';
  
  const news = (externalNews && Array.isArray(externalNews)) ? externalNews : defaultNews;
  const ui = newsUIStrings[lang];

  const labelText = customTitle ? customTitle[lang] : ui.label;
  const descText = customDesc ? customDesc[lang] : ui.desc;

  const handleNewsClick = (id: string) => {
    onSelectNews?.(id);
    setView?.('news-detail');
  };

  const featuredNews = news[0];
  const otherNews = news.slice(1, 4); // Show next 3 items

  return (
    <section className="py-32 bg-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className={`mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8 animate-reveal ${isRtl ? 'md:flex-row-reverse flex-row-reverse' : 'flex-row'}`}>
           <div className={`flex flex-col ${isRtl ? 'items-end' : 'items-start'} gap-4 group`}>
             <h2 className="text-3xl md:text-4xl font-black text-[#002b5c] uppercase tracking-tight transition-all group-hover:pl-2">
               {labelText || 'ACTUALITÉS'}
             </h2>
             <div className="w-20 h-1.5 bg-[#e60000] rounded-full transition-all group-hover:w-32"></div>
           </div>

           <button 
             onClick={() => setView?.(showAllView)}
             className="flex items-center gap-3 text-blue-600 font-black uppercase tracking-widest text-sm hover:text-blue-800 transition-all group relative py-2"
           >
             <span className="relative z-10">{lang === 'ar' ? 'عرض كل الأخبار' : 'Lire la suite'}</span>
             <ArrowRight size={18} className={`${isRtl ? 'rotate-180' : ''} transition-transform group-hover:translate-x-2`} />
             <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></div>
           </button>
        </div>

        {/* Dynamic News Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Featured News (Left) */}
          {featuredNews && (
            <div className="lg:col-span-7 group cursor-pointer" onClick={() => handleNewsClick(featuredNews.id)}>
              <div className="space-y-6">
                <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl relative">
                  <img 
                    src={featuredNews.imageUrl} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    alt={typeof featuredNews.title === 'string' ? featuredNews.title : featuredNews.title[lang]} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                <div className={`space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-2xl md:text-3xl font-black text-[#002b5c] leading-tight group-hover:text-blue-600 transition-colors">
                    {typeof featuredNews.title === 'string' ? featuredNews.title : featuredNews.title[lang] || featuredNews.title.fr}
                  </h3>
                  <div className="flex items-center gap-3 text-slate-400 font-bold text-sm">
                    <Calendar size={16} />
                    <span>{featuredNews.date}</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed line-clamp-3 text-lg">
                    {typeof featuredNews.summary === 'string' ? featuredNews.summary : featuredNews.summary[lang] || featuredNews.summary.fr}
                  </p>
                  <button className="flex items-center gap-2 text-blue-600 font-black uppercase tracking-widest text-sm hover:gap-4 transition-all">
                    {lang === 'ar' ? 'اقرأ المزيد' : 'Lire la suite'}
                    <ArrowRight size={18} className={isRtl ? 'rotate-180' : ''} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Secondary News (Right) */}
          <div className="lg:col-span-5 space-y-10">
            {otherNews.map((item, idx) => {
              const itemTitle = typeof item.title === 'string' ? item.title : item.title[lang] || item.title.fr;
              const itemSummary = typeof item.summary === 'string' ? item.summary : item.summary[lang] || item.summary.fr;

              return (
                <div 
                  key={item.id} 
                  className={`flex flex-col sm:flex-row gap-6 group cursor-pointer animate-reveal ${isRtl ? 'sm:flex-row-reverse' : ''}`}
                  style={{ animationDelay: `${(idx + 1) * 0.15}s` }}
                  onClick={() => handleNewsClick(item.id)}
                >
                  <div className="w-full sm:w-40 h-32 rounded-2xl overflow-hidden shadow-lg shrink-0">
                    <img 
                      src={item.imageUrl} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      alt={itemTitle} 
                    />
                  </div>
                  
                  <div className={`flex-1 space-y-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <h4 className="text-lg font-black text-[#002b5c] line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                      {itemTitle}
                    </h4>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                      {item.date}
                    </p>
                    <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                      {itemSummary}
                    </p>
                    <button className="flex items-center gap-1.5 text-blue-600 font-black uppercase tracking-tighter text-[10px] hover:gap-2 transition-all">
                      {lang === 'ar' ? 'اقرأ المزيد' : 'Lire la suite'}
                      <ArrowRight size={12} className={isRtl ? 'rotate-180' : ''} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionActualites;
