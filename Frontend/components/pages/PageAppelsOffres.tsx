import React from 'react';
import { Megaphone, Calendar, ChevronRight, Gavel, FileText, Download, Eye } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../translations';
import MotifGeometrique from '../ui/MotifGeometrique';
import { resolveFileUrl } from '../../src/utils/fileUtils';

import { jsPDF } from 'jspdf';
const tendersUIStrings = {
  badge: { fr: 'OPPORTUNITÉS & MARCHÉS', ar: 'فرص وطلبات عروض', en: 'OPPORTUNITIES & TENDERS' },
  download: { fr: 'TÉLÉCHARGER', ar: 'تحميل', en: 'DOWNLOAD' },
  download_pdf: { fr: 'VOIR LE PDF', ar: 'عرض الملف', en: 'VIEW PDF' },
  results_title: { fr: 'Résultats & Avis', ar: 'النتائج والبلاغات', en: 'Results & Notices' }
};

interface TendersPageProps {
  lang?: Language;
  tenders?: any[];
  pdfDocuments?: any[];
}

const PageAppelsOffres: React.FC<TendersPageProps> = ({ lang = 'fr', tenders = [], pdfDocuments = [] }) => {
  const t = translations[lang as Language];
  const isRtl = t.dir === 'rtl';

  const handleDownloadPdf = async (item: any) => {
    const downloadUrl = item.pdfUrl || item.url || item.image;
    
    if (downloadUrl && (downloadUrl.endsWith('.pdf') || item.isPdf)) {
      const link = document.createElement('a');
      link.href = resolveFileUrl(downloadUrl);
      link.target = '_blank';
      link.download = item.title || 'document.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (downloadUrl) {
      window.open(resolveFileUrl(downloadUrl), '_blank');
    }
  };

  // If tenders is empty but pdfDocuments has some, fallback to filtering (for safety)
  const sourceTenders = tenders.length > 0 ? tenders : pdfDocuments.filter(d => d.category === "Appel d'offres" || d.category === "APPEL D'OFFRES");

  const TENDERS = sourceTenders.map(item => ({
    id: item.id,
    title: typeof item.title === 'string' ? item.title : (item.title[lang] || item.title.fr),
    type: item.category,
    date: item.date || '--/--/----',
    status: item.status || (lang === 'ar' ? 'مفتوح' : 'Ouvert'),
    image: '/assets/images/ao_default.jpg',
    isPdf: true,
    pdfUrl: item.url
  }));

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
                    {tendersUIStrings.badge[lang] || tendersUIStrings.badge.fr}
                </span>
                <div className="w-12 h-[1px] bg-slate-200"></div>
            </div>
            
            <div className="space-y-8 max-w-5xl">
              <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black text-[#003d7a] tracking-tighter leading-[0.85] uppercase italic">
                {t.tenders_page.title}
              </h1>
              
              <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-1.5 h-16 bg-blue-600/30 rounded-full mt-1"></div>
                <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed italic">
                  {t.tenders_page.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-32 space-y-32">
        {/* Section: Appels d'Offres Actuels */}
        {TENDERS.length > 0 && (
          <div className="space-y-12">
            <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/20">
                <Megaphone size={28} />
              </div>
              <h2 className="text-3xl font-black text-[#00152b] tracking-tight uppercase">
                {lang === 'ar' ? 'طلبات العروض الجارية' : 'Appels d\'Offres en Cours'}
              </h2>
              <div className="flex-1 h-[1px] bg-slate-100 hidden md:block"></div>
            </div>
            
            <div className="grid gap-6">
              {TENDERS.map((item) => (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden bg-white hover:bg-slate-50/50 border border-slate-100 hover:border-blue-200 rounded-[2.5rem] p-8 transition-all duration-700 cursor-pointer flex flex-col md:flex-row items-center justify-between gap-8 ${isRtl ? 'md:flex-row-reverse' : ''}`}
                  onClick={() => handleDownloadPdf(item)}
                >
                  <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-[0.03] transition-opacity pointer-events-none"></div>
                  
                  <div className={`flex items-center gap-8 flex-1 w-full ${isRtl ? 'flex-row-reverse' : ''}`}>
                    {/* Icon Container */}
                    <div className="w-20 h-20 bg-slate-50 text-blue-600 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-700 shadow-sm group-hover:shadow-xl">
                      <Gavel size={32} strokeWidth={1.5} />
                    </div>
                    
                    {/* Content */}
                    <div className={`flex-1 min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                      <h3 className="text-xl font-black text-[#00152b] tracking-tight group-hover:text-blue-600 transition-colors mb-3 uppercase line-clamp-1">
                        {item.title}
                      </h3>
                      <div className={`flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <span className="text-blue-600 bg-blue-50 px-4 py-1.5 rounded-xl border border-blue-100 shadow-sm">
                          {item.type}
                        </span>
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                        <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg">
                          <Calendar size={12} className="text-blue-500" />
                          {item.date}
                        </span>
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                        <span className="text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    className={`relative z-10 px-10 py-5 bg-[#00152b] text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-500 flex items-center gap-4 overflow-hidden group/btn ${isRtl ? 'flex-row-reverse' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadPdf(item);
                    }}
                  >
                    <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    <Download size={18} className="relative z-10" />
                    <span className="relative z-10">{tendersUIStrings.download[lang] || tendersUIStrings.download.fr}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>


    </div>
  );
};

export default PageAppelsOffres;
