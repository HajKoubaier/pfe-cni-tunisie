import React from 'react';
import { FileText, Loader2 } from 'lucide-react';
import { PdfDocument, Language } from '../../../types';

interface PdfEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingPdf: PdfDocument;
  setEditingPdf: (pdf: PdfDocument) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
  uploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: any) => void;
}

const PdfEditorModal: React.FC<PdfEditorModalProps> = ({
  isOpen, onClose, onSave, editingPdf, setEditingPdf,
  lang, editLang, setEditLang, isRtl, t, uploading, handleFileUpload
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل الملف' : 'PDF DOCUMENT CONFIG'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Document Title ({editLang})</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm" value={editingPdf.title[editLang] || ''} onChange={e => setEditingPdf({ ...editingPdf, title: { ...editingPdf.title, [editLang]: e.target.value } })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">PDF URL / Path</label>
            <div className="flex gap-2">
              <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm" value={editingPdf.url} onChange={e => setEditingPdf({ ...editingPdf, url: e.target.value })} />
              <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center">
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
                <input type="file" className="hidden" accept="application/pdf" onChange={(e) => handleFileUpload(e, 'pdf')} />
              </label>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Category</label>
            <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm appearance-none font-bold text-sm" value={editingPdf.category} onChange={e => setEditingPdf({ ...editingPdf, category: e.target.value })}>
              <option value="Appel d'offres">Appel d'offres (Tender)</option>
              <option value="Document">Document Général</option>
              <option value="Résultat">Résultat (Result)</option>
              <option value="Avis">Avis (Notice)</option>
              <option value="Autre">Autre (Other)</option>
            </select>
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">SAVE DOCUMENT</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export default PdfEditorModal;
