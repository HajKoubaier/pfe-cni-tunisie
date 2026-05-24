
import React, { useState } from 'react';
import { Download, FileText, Search, ArrowRight, ChevronRight } from 'lucide-react';
import { translations } from '../../translations';
import { Language } from '../../types';
import MotifGeometrique from '../ui/MotifGeometrique';
import { resolveFileUrl } from '../../src/utils/fileUtils';
const documentsUIStrings = {
  badge: { fr: 'DOCUMENTS OFFICIELS', ar: 'وثائق رسمية', en: 'OFFICIAL DOCUMENTS' },
  title: { fr: 'Ressources & Documentation', ar: 'الموارد والوثائق', en: 'Resources & Documentation' },
  subtitle: { fr: 'Accédez à l\'ensemble des documents administratifs et techniques du CNI.', ar: 'الوصول إلى كافة الوثائق الإدارية والتقنية للمركز.', en: 'Access all administrative and technical documents of CNI.' },
  search_placeholder: { fr: 'Rechercher un document...', ar: 'بحث عن وثيقة...', en: 'Search for a document...' },
  sort_by: { fr: 'Trier par :', ar: 'ترتيب حسب:', en: 'Sort by:' },
  sort_title: { fr: 'Titre', ar: 'العنوان', en: 'Title' },
  sort_category: { fr: 'Catégorie', ar: 'الفئة', en: 'Category' },
  sort_size: { fr: 'Taille', ar: 'الحجم', en: 'Size' },
  order_asc: { fr: 'Croissant', ar: 'تصاعدي', en: 'Ascending' },
  order_desc: { fr: 'Décroissant', ar: 'تنازلي', en: 'Descending' },
  loading: { fr: 'Chargement du document...', ar: 'جاري تحميل الوثيقة...', en: 'Loading document...' }
};

import { jsPDF } from 'jspdf';

interface DocumentsPageProps {
  lang?: Language;
  pdfDocuments?: any[];
}

const PageDocuments: React.FC<DocumentsPageProps> = ({ lang = 'fr', pdfDocuments = [] }) => {
  const [activeCat, setActiveCat] = useState("Tous");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<'title' | 'category' | 'size'>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const t = translations[lang as Language];
  const isRtl = t.dir === 'rtl';

  const handleDownloadPdf = async (doc: any) => {
    if (doc.isImage) {
      try {
        const pdf = new jsPDF();
        const img = new Image();
        img.src = doc.path;
        img.onload = () => {
          const imgProps = pdf.getImageProperties(img);
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
          pdf.addImage(img, 'PNG', 0, 0, pdfWidth, pdfHeight);
          pdf.save(`${doc.title}.pdf`);
        };
      } catch (error) {
        console.error('Error generating PDF:', error);
      }
    } else if (doc.path) {
      const link = document.createElement('a');
      link.href = resolveFileUrl(doc.path);
      link.target = '_blank';
      link.download = doc.title;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert(documentsUIStrings.loading[lang] || documentsUIStrings.loading.fr);
    }
  };

  const filteredPdfDocs = pdfDocuments.filter(d => d.category !== "Appel d'offres");
  const CATEGORIES = ["Tous", ...new Set(filteredPdfDocs.map(d => d.category))];
  const DOCUMENTS = filteredPdfDocs.map(d => ({
    id: d.id,
    title: d.title[lang] || d.title.fr,
    category: d.category,
    type: 'PDF',
    size: '---',
    path: d.url
  }));

  const filteredDocs = DOCUMENTS.filter(doc =>
    (activeCat === "Tous" || doc.category === activeCat) &&
    doc.title.toLowerCase().includes(search.toLowerCase())
  );

  const sortedDocs = [...filteredDocs].sort((a, b) => {
    let compareValue = 0;
    if (sortBy === 'title') {
      compareValue = a.title.localeCompare(b.title);
    } else if (sortBy === 'category') {
      compareValue = a.category.localeCompare(b.category);
    } else if (sortBy === 'size') {
      compareValue = 0;
    }
    return sortOrder === 'asc' ? compareValue : -compareValue;
  });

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
                    {documentsUIStrings.badge[lang] || documentsUIStrings.badge.fr}
                </span>
                <div className="w-12 h-[1px] bg-slate-200"></div>
            </div>
            
            <div className="space-y-8 max-w-5xl">
              <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black text-[#003d7a] tracking-tighter leading-[0.85] uppercase italic">
                {documentsUIStrings.title[lang] || documentsUIStrings.title.fr}
              </h1>
              
              <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-1.5 h-16 bg-blue-600/30 rounded-full mt-1"></div>
                <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed italic">
                  {documentsUIStrings.subtitle[lang] || documentsUIStrings.subtitle.fr}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-32">
        <div className="premium-card !p-8 md:!p-12">
          {/* Controls Section */}
          <div className={`flex flex-col gap-12 mb-16`}>
            <div className={`flex flex-col lg:flex-row gap-10 items-center justify-between ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
              {/* Category Filter */}
              <div className={`flex flex-wrap gap-3 ${isRtl ? 'justify-end' : ''}`}>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all duration-500 ${activeCat === cat ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/40 scale-105' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-[400px] group">
                <Search className={`absolute ${isRtl ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors`} size={20} />
                <input
                  type="text"
                  placeholder={documentsUIStrings.search_placeholder[lang] || documentsUIStrings.search_placeholder.fr}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`w-full bg-slate-50 border border-slate-100 rounded-[2rem] py-6 ${isRtl ? 'pr-16 pl-8 text-right' : 'pl-16 pr-8 text-left'} text-sm font-bold text-[#00152b] placeholder:text-slate-400 focus:ring-4 focus:ring-blue-600/5 focus:bg-white outline-none transition-all duration-500 shadow-inner`}
                />
              </div>
            </div>

            {/* Sorting & Stats */}
            <div className={`flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-slate-100 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
              <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                    {documentsUIStrings.sort_by[lang] || documentsUIStrings.sort_by.fr}
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'title' | 'category' | 'size')}
                    className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-[11px] font-black uppercase tracking-widest text-[#00152b] outline-none focus:ring-4 focus:ring-blue-600/5 transition-all cursor-pointer"
                  >
                    <option value="title">{documentsUIStrings.sort_title[lang] || documentsUIStrings.sort_title.fr}</option>
                    <option value="category">{documentsUIStrings.sort_category[lang] || documentsUIStrings.sort_category.fr}</option>
                  </select>
                </div>
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="px-6 py-3 bg-slate-50 hover:bg-blue-600 hover:text-white rounded-xl text-[11px] font-black uppercase tracking-widest text-slate-600 transition-all duration-500 flex items-center gap-3"
                >
                  {sortOrder === 'asc' ? <ChevronRight size={14} className="-rotate-90" /> : <ChevronRight size={14} className="rotate-90" />}
                  {sortOrder === 'asc' ? (documentsUIStrings.order_asc[lang] || documentsUIStrings.order_asc.fr) : (documentsUIStrings.order_desc[lang] || documentsUIStrings.order_desc.fr)}
                </button>
              </div>

              <div className="text-[11px] font-black text-blue-600 uppercase tracking-[0.2em] bg-blue-50 px-6 py-3 rounded-xl border border-blue-100">
                {sortedDocs.length} DOCUMENTS DISPONIBLES
              </div>
            </div>
          </div>

          {/* Documents Grid/List */}
          <div className="grid gap-4">
            {sortedDocs.map((doc, index) => (
              <div
                key={doc.id}
                className={`group relative overflow-hidden bg-white hover:bg-slate-50/50 border border-slate-100 hover:border-blue-200 rounded-[2rem] p-6 transition-all duration-700 cursor-pointer flex items-center justify-between gap-8 ${isRtl ? 'flex-row-reverse' : ''}`}
                onClick={() => handleDownloadPdf(doc)}
              >
                <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-[0.03] transition-opacity pointer-events-none"></div>
                
                <div className={`flex items-center gap-8 flex-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-20 h-20 bg-slate-50 text-blue-600 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-700 shadow-sm group-hover:shadow-xl">
                    <FileText size={32} strokeWidth={1.5} />
                  </div>
                  
                  <div className={`flex-1 min-w-0 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <h3 className="text-xl font-black text-[#00152b] tracking-tight group-hover:text-blue-600 transition-colors mb-3 uppercase truncate">
                      {doc.title}
                    </h3>
                    <div className={`flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">{doc.category}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                      <span className="flex items-center gap-2">
                        <Download size={12} />
                        {doc.type}
                      </span>
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                </div>

                <button
                  className={`relative z-10 px-10 py-5 bg-[#00152b] text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-500 flex items-center gap-4 overflow-hidden group/btn ${isRtl ? 'flex-row-reverse' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownloadPdf(doc);
                  }}
                >
                  <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                  <Download size={18} className="relative z-10" />
                  <span className="relative z-10">{t.common.download}</span>
                </button>
              </div>
            ))}

            {sortedDocs.length === 0 && (
              <div className="py-32 text-center bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-100">
                <FileText size={80} className="mx-auto text-slate-200 mb-8" />
                <p className="text-2xl font-black text-slate-400 uppercase tracking-widest italic">Aucun document trouvé</p>
                <button onClick={() => { setSearch(''); setActiveCat('Tous'); }} className="mt-8 text-blue-600 font-black uppercase tracking-widest text-sm hover:underline">Réinitialiser la recherche</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modern Contact CTA Section */}
      <section className="py-32 bg-[#00152b] relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-10"></div>
        <div className="absolute inset-0 bg-grid-white/[0.02]"></div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-12">
          <div className="inline-block px-8 py-4 bg-blue-600/10 border border-blue-500/20 rounded-full">
            <span className="text-blue-400 font-black tracking-[0.4em] uppercase text-[11px]">ASSISTANCE TECHNIQUE</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight text-glow">
            {lang === 'ar' ? 'هل تحتاج إلى مزيد من المعلومات؟' : 'BESOIN D\'UNE DOCUMENTATION SPÉCIFIQUE ?'}
          </h2>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto italic font-medium">
            {lang === 'ar' ? 'فريقنا متاح لمساعدتكم في الحصول على الوثائق اللازمة.' : 'Notre équipe est à votre disposition pour vous aider à obtenir les documents nécessaires.'}
          </p>
          
          <button 
            onClick={() => window.scrollTo(0, 0)}
            className="group px-12 py-6 bg-white text-[#00152b] rounded-2xl font-black text-sm uppercase tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all duration-700 shadow-2xl flex items-center gap-6 mx-auto"
          >
            {lang === 'ar' ? 'اتصل بنا' : 'CONTACTER LE CNI'}
            <ArrowRight className="group-hover:translate-x-3 transition-transform duration-500" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default PageDocuments;
