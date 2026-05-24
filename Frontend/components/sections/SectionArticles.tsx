
import React from 'react';
import { Calendar, ArrowRight, User } from 'lucide-react';
import { AppView, Language, Article } from '../../types';
import { translations } from '../../translations';

interface SectionArticlesProps {
  setView?: (view: AppView) => void;
  lang?: Language;
  articles?: Article[];
  onSelectArticle?: (id: string) => void;
}

const SectionArticles: React.FC<SectionArticlesProps> = ({ 
  setView, 
  lang = 'fr', 
  articles = [], 
  onSelectArticle 
}) => {
  const isRtl = lang === 'ar';
  const t = translations[lang as Language];

  const handleArticleClick = (id: string) => {
    onSelectArticle?.(id);
    setView?.('article-detail' as any);
  };

  if (!articles || articles.length === 0) return null;

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className={`mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8 animate-reveal ${isRtl ? 'md:flex-row-reverse' : ''}`}>
           <div className={`flex flex-col ${isRtl ? 'items-end' : 'items-start'} gap-4 group`}>
             <h2 className="text-3xl md:text-4xl font-black text-[#002b5c] uppercase tracking-tight transition-all group-hover:pl-2">
               {lang === 'ar' ? 'المقالات والمدونة' : 'ARTICLES & BLOG'}
             </h2>
             <div className="w-20 h-1.5 bg-blue-600 rounded-full transition-all group-hover:w-32"></div>
           </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((article, idx) => {
            const title = article.title[lang] || article.title.fr;
            const style = article.style || {};
            
            return (
              <div 
                key={article.id} 
                className="group cursor-pointer premium-card !p-0 overflow-hidden hover:translate-y-[-10px] transition-all duration-500 shadow-xl border-none"
                style={{ 
                  backgroundColor: style.backgroundColor || '#ffffff',
                  color: style.textColor || 'inherit',
                  animationDelay: `${idx * 0.1}s` 
                }}
                onClick={() => handleArticleClick(article.id)}
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={article.imageUrl} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={title} 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className={`p-8 space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div className={`flex items-center gap-4 text-[10px] font-black uppercase tracking-widest opacity-60 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-blue-600" />
                      <span>{article.date}</span>
                    </div>
                    <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-blue-600" />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <h3 
                    className="text-2xl font-black leading-tight group-hover:text-blue-600 transition-colors line-clamp-2"
                    style={{ color: style.textColor || '#002b5c' }}
                  >
                    {title}
                  </h3>

                  <button 
                    className="flex items-center gap-2 text-blue-600 font-black uppercase tracking-widest text-[11px] hover:gap-4 transition-all"
                    style={{ color: style.textColor ? 'inherit' : '#2563eb' }}
                  >
                    {lang === 'ar' ? 'اقرأ المقال' : 'Lire l\'article'}
                    <ArrowRight size={18} className={isRtl ? 'rotate-180' : ''} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SectionArticles;
