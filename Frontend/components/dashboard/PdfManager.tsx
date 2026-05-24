import React from 'react'; // Importation de React
import { FileText, Eye, FileEdit, Trash2, Plus, Layers } from 'lucide-react'; // Importation des icônes
import { Language, SiteData, PdfDocument } from '../../types'; // Importation des types

/**
 * Interface pour les propriétés du composant PdfManager
 * Gère les documents PDF (Appels d'offres et Documents généraux)
 */
interface PdfManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Traductions
  openPdfEditor: (pdf?: PdfDocument, category?: string) => void;
  handleDeletePdf: (id: string) => void;
  filterCategory?: string;
}

/**
 * Composant PdfManager : Gestionnaire de fichiers PDF et Appels d'offres
 */
const PdfManager: React.FC<PdfManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openPdfEditor,
  handleDeletePdf,
  filterCategory
}) => {
  // Extraction et filtrage des documents par catégorie
  const pdfLinks = siteData.pdfDocuments || [];
  const tendersFromDocs = pdfLinks.filter(pdf => pdf.category === "Appel d'offres" || pdf.category === "APPEL D'OFFRES");
  const tenders = [...(siteData.tenders || []), ...tendersFromDocs];
  const documents = pdfLinks.filter(pdf => pdf.category !== "Appel d'offres" && pdf.category !== "APPEL D'OFFRES");

  const showTenders = !filterCategory || filterCategory === "Appel d'offres";
  const showDocuments = !filterCategory || filterCategory === "Document";

  /**
   * Fonction interne pour afficher une ligne de document PDF
   */
  const renderPdfItem = (pdf: PdfDocument, i: number) => (
    <div 
      key={pdf.id || i} 
      className={`p-6 bg-slate-50 border border-slate-100 rounded-[2rem] hover:bg-blue-50 hover:border-blue-200 transition-all group flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}
    >
      <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
        {/* Icône du fichier PDF */}
        <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center border border-slate-200 group-hover:scale-110 shadow-sm transition-all text-red-500">
          <FileText size={28} />
        </div>
        
        {/* Informations sur le document (Titre et Catégorie) */}
        <div className={isRtl ? 'text-right' : 'text-left'}>
          <p className="font-black text-slate-900 text-base tracking-tight">
            {pdf.title[lang] || pdf.title.fr}
          </p>
          <div className={`flex items-center gap-2 mt-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <span className="text-[9px] text-blue-600 font-black uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
              {pdf.category}
            </span>
            <span className="text-[9px] text-slate-400 font-bold tracking-widest truncate max-w-[200px]">
              {pdf.url}
            </span>
          </div>
        </div>
      </div>

      {/* Boutons d'action (Voir, Éditer, Supprimer) */}
      <div className="flex gap-2">
        <a 
          href={pdf.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="p-3 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm transition-all border border-slate-100"
        >
          <Eye size={16} />
        </a>
        <button 
          onClick={() => openPdfEditor(pdf)} 
          className="p-3 bg-white text-slate-600 rounded-xl hover:bg-slate-100 shadow-sm transition-all border border-slate-100"
        >
          <FileEdit size={16} />
        </button>
        <button 
          onClick={() => handleDeletePdf(pdf.id)} 
          className="p-3 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all border border-slate-100"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-12">
      {/* SECTION 1 : APPELS D'OFFRES */}
      {showTenders && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 relative overflow-hidden" dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <FileText size={24} />
            </div>
            <div>
              <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
                {lang === 'ar' ? 'إدارة طلبات العروض' : 'GESTION DES APPELS D\'OFFRES'}
              </h2>
              <p className="amiri-font text-slate-400 text-sm mt-1">
                {lang === 'ar' ? 'إدارة ملفات PDF الخاصة بطلبات العروض.' : 'Manage PDF specifications for tender calls.'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => openPdfEditor(undefined, "Appel d'offres")}
            className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
          >
            <Plus size={18} /> {lang === 'ar' ? 'إضافة طلب عرض' : 'ADD TENDER PDF'}
          </button>
        </div>

        {/* Liste des Appels d'offres */}
        <div className="space-y-4 relative z-10">
          {tenders.length > 0 ? (
            tenders.map((pdf, i) => renderPdfItem(pdf, i))
          ) : (
            <div className="py-10 text-center border-2 border-dashed border-slate-100 rounded-[2rem] text-slate-400 text-[10px] font-black uppercase tracking-widest italic">
              {lang === 'ar' ? 'لا توجد طلبات عروض حاليا' : 'No tender calls currently listed.'}
            </div>
          )}
        </div>
      </div>)}

      {/* SECTION 2 : DOCUMENTS GÉNÉRAUX */}
      {showDocuments && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 relative overflow-hidden" dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
              <Layers size={24} />
            </div>
            <div>
              <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
                {lang === 'ar' ? 'إدارة الوثائق العامة' : 'GESTION DES DOCUMENTS GÉNÉRAUX'}
              </h2>
              <p className="amiri-font text-slate-400 text-sm mt-1">
                {lang === 'ar' ? 'إدارة الوثائق الإدارية، النتائج، والمنشورات.' : 'Manage administrative documents, results, and notices.'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => openPdfEditor(undefined, "Document")}
            className="flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
          >
            <Plus size={18} /> {lang === 'ar' ? 'إضافة وثيقة' : 'ADD DOCUMENT'}
          </button>
        </div>

        {/* Liste des Documents généraux */}
        <div className="space-y-4 relative z-10">
          {documents.length > 0 ? (
            documents.map((pdf, i) => renderPdfItem(pdf, i))
          ) : (
            <div className="py-10 text-center border-2 border-dashed border-slate-100 rounded-[2rem] text-slate-400 text-[10px] font-black uppercase tracking-widest italic">
              {lang === 'ar' ? 'لا توجد وثائق حاليا' : 'No general documents currently listed.'}
            </div>
          )}
        </div>
      </div>)}
    </div>
  );
};

export default PdfManager; // Exportation
