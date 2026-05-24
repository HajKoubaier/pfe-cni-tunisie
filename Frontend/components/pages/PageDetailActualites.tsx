
import React from 'react';
import { Calendar, ArrowLeft, Share2, Printer, ChevronRight, FileText, ExternalLink } from 'lucide-react';
import { AppView, Language, NewsItem } from '../../types';
import { translations } from '../../translations';
import { newsData, newsUIStrings } from '../../src/data/news';
import MotifGeometrique from '../ui/MotifGeometrique';
import { resolveFileUrl } from '../../src/utils/fileUtils';

interface NewsDetailPageProps {
  setView: (view: AppView) => void;
  lang?: Language;
  newsId?: string | null;
  newsData?: NewsItem[];
}

const PageDetailActualites: React.FC<NewsDetailPageProps> = ({ setView, lang = 'fr', newsId, newsData: externalNews }) => {
  const t = translations[lang as Language];
  
  const allNews = externalNews && externalNews.length > 0 ? externalNews : newsData;
  const article = allNews.find(n => n.id === newsId) || allNews[0];
  
  const isRtl = lang === 'ar';
  const ui = newsUIStrings[lang];

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Premium Header/Cover (Updated to White Style) */}
      <section className="relative pt-56 pb-48 bg-white overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-pulse"></div>
          <div className="absolute -top-20 -right-20 w-96 h-96 opacity-5 animate-spin-slow">
              <MotifGeometrique className="w-full h-full text-blue-600" />
          </div>
          <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'} gap-10 animate-reveal`}>
            <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span className="px-6 py-2 rounded-full border border-blue-100 bg-blue-50/50 text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
                    {ui.detail_badge}
                </span>
                <div className="w-12 h-[1px] bg-slate-200"></div>
            </div>

            <button
              onClick={() => setView('news-list')}
              className={`flex items-center gap-4 text-slate-400 hover:text-blue-600 transition-all duration-500 text-[10px] font-black uppercase tracking-[0.3em] group/back ${isRtl ? 'flex-row-reverse' : ''}`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/back:bg-blue-600 group-hover/back:text-white transition-all">
                {isRtl ? <ChevronRight size={16} className="rotate-0" /> : <ArrowLeft size={16} />}
              </div>
              {t.common.back}
            </button>

            <div className={`flex flex-col gap-8 ${isRtl ? 'items-end' : 'items-start'}`}>
                <div className={`flex items-center gap-6 text-slate-400 text-[11px] font-black uppercase tracking-[0.2em] ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <span className={`flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <Calendar size={16} className="text-blue-600" /> 
                    {article.date}
                  </span>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                  <span className="text-blue-600 font-black">{ui.category_institutional}</span>
                </div>

                <div className={`flex items-start gap-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-2 h-32 bg-blue-600/30 rounded-full mt-2 hidden md:block"></div>
                  <h1 className="text-5xl md:text-7xl lg:text-[85px] font-black text-[#003d7a] tracking-tighter leading-[0.9] max-w-5xl uppercase italic">
                    {typeof article.title === 'string' ? article.title : article.title[lang] || article.title.fr}
                  </h1>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-20 pb-40">
        <div className="premium-card !p-0 overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)]">
          {/* Main Image */}
          <div className="aspect-[21/9] w-full overflow-hidden relative group">
            <img 
                src={article.imageUrl} 
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" 
                alt={typeof article.title === 'string' ? article.title : article.title[lang] || article.title.fr} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#00152b]/40 to-transparent"></div>
          </div>

          <div className={`p-12 md:p-24 space-y-16 relative ${isRtl ? 'text-right' : 'text-left'}`}>
             <div className="absolute inset-0 bg-mesh opacity-[0.02] pointer-events-none"></div>

              {/* Action Bar */}
             <div className={`flex flex-wrap items-center justify-between gap-10 py-10 border-b border-slate-100 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className={`flex items-center gap-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <button 
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: typeof article.title === 'string' ? article.title : article.title[lang] || article.title.fr,
                          url: window.location.href
                        }).catch(console.error);
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert(lang === 'ar' ? 'تم نسخ الرابط!' : 'Lien copié !');
                      }
                    }}
                    className={`flex items-center gap-4 text-slate-400 hover:text-blue-600 transition-all duration-500 font-black text-[10px] uppercase tracking-[0.2em] group/btn ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:text-white transition-all shadow-sm">
                        <Share2 size={18} /> 
                    </div>
                    {ui.share}
                  </button>
                  <button 
                    onClick={() => window.print()}
                    className={`flex items-center gap-4 text-slate-400 hover:text-red-600 transition-all duration-500 font-black text-[10px] uppercase tracking-[0.2em] group/btn ${isRtl ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover/btn:bg-red-600 group-hover/btn:text-white transition-all shadow-sm">
                        <Printer size={18} /> 
                    </div>
                    {ui.print}
                  </button>
                </div>

                <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PUBLIÉ PAR</span>
                    <div className="flex items-center gap-4 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-xs">CNI</div>
                        <span className="text-sm font-bold text-[#00152b]">DIRECTION GÉNÉRALE</span>
                    </div>
                </div>
             </div>

             {/* Main Text Content */}
             <div className={`prose prose-2xl prose-slate max-w-none text-[#00152b]/80 leading-[1.8] font-medium amiri-font ${isRtl ? 'text-right' : 'text-left'}`}>
                <div 
                    className="article-body-content"
                    dangerouslySetInnerHTML={{ 
                        __html: (article.content && (typeof article.content === 'string' ? article.content : article.content[lang] || article.content.fr)) || "" 
                    }} 
                />
             </div>

             {/* PDF Attachments Section */}
             {((article.pdfFiles && article.pdfFiles.length > 0) || article.pdfUrl) && (
               <div className="space-y-10 pt-20 border-t border-slate-100 animate-reveal">
                 <h3 className={`text-sm font-black text-[#00152b] uppercase tracking-[0.2em] flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                   <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shadow-sm">
                     <FileText size={20} />
                   </div>
                   {isRtl ? 'وثائق مرفقة (PDF)' : 'DOCUMENTS ATTACHÉS (PDF)'}
                 </h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {article.pdfFiles?.map((pdf, idx) => (
                     <a 
                       key={idx}
                       href={resolveFileUrl(pdf.url)}
                       target="_blank"
                       rel="noopener noreferrer"
                       className={`group flex items-center justify-between p-8 bg-slate-50/50 border border-slate-100 rounded-[2rem] hover:bg-white hover:border-red-200 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                     >
                       <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                         <div className="w-14 h-14 rounded-2xl bg-white text-red-600 flex items-center justify-center shadow-sm border border-slate-100 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                           <FileText size={24} />
                         </div>
                         <div>
                           <span className="block text-[13px] font-black text-slate-900 uppercase tracking-tight mb-1 group-hover:text-red-600 transition-colors">
                             {pdf.title[lang] || pdf.title.fr || (lang === 'ar' ? 'ملف PDF' : 'Document PDF')}
                           </span>
                           <div className={`flex items-center gap-2 opacity-50 ${isRtl ? 'flex-row-reverse' : ''}`}>
                              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{lang === 'ar' ? 'عرض الملف' : 'CONSULTER LE DOCUMENT'}</span>
                           </div>
                         </div>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-red-600 transition-all duration-500">
                          <ExternalLink size={16} />
                       </div>
                     </a>
                   ))}
                   
                   {/* Backward compatibility for old single pdfUrl */}
                   {article.pdfUrl && (!article.pdfFiles || article.pdfFiles.length === 0) && (
                     <a 
                       href={resolveFileUrl(article.pdfUrl)}
                       target="_blank"
                       rel="noopener noreferrer"
                       className={`group flex items-center justify-between p-8 bg-slate-50/50 border border-slate-100 rounded-[2rem] hover:bg-white hover:border-red-200 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                     >
                        <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                         <div className="w-14 h-14 rounded-2xl bg-white text-red-600 flex items-center justify-center shadow-sm border border-slate-100 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                           <FileText size={24} />
                         </div>
                         <div>
                           <span className="block text-[13px] font-black text-slate-900 uppercase tracking-tight mb-1 group-hover:text-red-600 transition-colors">
                             {lang === 'ar' ? 'ملف PDF المرفق' : 'DOCUMENT PDF ATTACHÉ'}
                           </span>
                           <div className={`flex items-center gap-2 opacity-50 ${isRtl ? 'flex-row-reverse' : ''}`}>
                              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{lang === 'ar' ? 'عرض الملف' : 'CONSULTER LE DOCUMENT'}</span>
                           </div>
                         </div>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-red-600 transition-all duration-500">
                          <ExternalLink size={16} />
                       </div>
                     </a>
                   )}
                 </div>
               </div>
             )}

             {/* Navigation Footer */}
             <div className={`pt-20 border-t border-slate-100 flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
                <button 
                    onClick={() => setView('news-list')}
                    className={`flex items-center gap-6 group/nav ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                >
                    <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover/nav:bg-blue-600 group-hover/nav:text-white transition-all duration-700 shadow-sm group-hover:shadow-xl">
                        {isRtl ? <ChevronRight size={24} /> : <ArrowLeft size={24} />}
                    </div>
                    <div>
                        <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">RETOUR À LA LISTE</span>
                        <span className="block text-lg font-black text-[#00152b] group-hover:text-blue-600 transition-colors uppercase tracking-tight">VOIR TOUTES LES INFOS</span>
                    </div>
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Related News Suggestion Section could be added here */}
    </div>
  );
};

export default PageDetailActualites;
