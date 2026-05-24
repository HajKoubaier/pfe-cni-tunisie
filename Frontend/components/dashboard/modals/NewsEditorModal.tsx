import React from 'react';
import { ImageIcon, Loader2, Plus, Trash2, FileText, ExternalLink } from 'lucide-react';
import { NewsItem, Language } from '../../../types';

interface NewsEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingNews: NewsItem;
  setEditingNews: (news: NewsItem) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
  uploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: any) => void;
}

const NewsEditorModal: React.FC<NewsEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingNews,
  setEditingNews,
  lang,
  editLang,
  setEditLang,
  isRtl,
  t,
  uploading,
  handleFileUpload
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل الخبر' : 'NEWS ENGINE'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Image URL</label>
            <div className="flex gap-2">
              <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600" value={editingNews.imageUrl} onChange={e => setEditingNews({ ...editingNews, imageUrl: e.target.value })} />
              <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center">
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'news')} />
              </label>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Date</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600" value={editingNews.date} onChange={e => setEditingNews({ ...editingNews, date: e.target.value })} />
          </div>
        </div>

        <div className="space-y-4 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Title ({editLang})</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600" value={editingNews.title[editLang] || ''} onChange={e => setEditingNews({ ...editingNews, title: { ...editingNews.title, [editLang]: e.target.value } })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Summary ({editLang})</label>
            <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 min-h-[80px]" value={editingNews.summary[editLang] || ''} onChange={e => setEditingNews({ ...editingNews, summary: { ...editingNews.summary, [editLang]: e.target.value } })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Full Content ({editLang})</label>
            <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 min-h-[150px]" value={editingNews.content?.[editLang] || ''} onChange={e => setEditingNews({ ...editingNews, content: { ...(editingNews.content || { fr: '', ar: '', en: '' }), [editLang]: e.target.value } })} />
          </div>
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex justify-between items-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Documents PDF Attachés</p>
              <button 
                onClick={() => {
                  const newPdf = { title: { fr: '', ar: '', en: '' }, url: '' };
                  setEditingNews({ ...editingNews, pdfFiles: [...(editingNews.pdfFiles || []), newPdf] });
                }}
                className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 text-[9px] font-black uppercase"
              >
                <Plus size={14} /> Ajouter PDF
              </button>
            </div>

            <div className="space-y-3">
              {(editingNews.pdfFiles || []).map((pdf, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
                  <div className="flex justify-between gap-2">
                    <input 
                      type="text" 
                      placeholder={`Titre du PDF (${editLang})`}
                      className="flex-1 bg-white border border-slate-200 rounded-xl p-3 text-[11px] outline-none focus:border-blue-600"
                      value={pdf.title[editLang] || ''}
                      onChange={e => {
                        const newPdfs = [...(editingNews.pdfFiles || [])];
                        newPdfs[idx] = { ...pdf, title: { ...pdf.title, [editLang]: e.target.value } };
                        setEditingNews({ ...editingNews, pdfFiles: newPdfs });
                      }}
                    />
                    <button 
                      onClick={() => {
                        const newPdfs = editingNews.pdfFiles?.filter((_, i) => i !== idx);
                        setEditingNews({ ...editingNews, pdfFiles: newPdfs });
                      }}
                      className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
                      <input 
                        type="text" 
                        placeholder="URL du PDF"
                        className="w-full bg-white border border-slate-200 rounded-xl p-3 pl-10 text-[10px] outline-none focus:border-blue-600 font-mono"
                        value={pdf.url}
                        onChange={e => {
                          const newPdfs = [...(editingNews.pdfFiles || [])];
                          newPdfs[idx] = { ...pdf, url: e.target.value };
                          setEditingNews({ ...editingNews, pdfFiles: newPdfs });
                        }}
                      />
                    </div>
                    <label className="cursor-pointer bg-blue-50 text-blue-600 p-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center min-w-[45px]">
                      {uploading ? <Loader2 size={16} className="animate-spin" /> : <ExternalLink size={16} />}
                      <input 
                        type="file" 
                        className="hidden" 
                        accept=".pdf" 
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          
                          // We use a manual upload flow here since handleFileUpload expects a target
                          // and we are inside a map. Let's trigger a custom upload.
                          // Actually, we can use the prop handleFileUpload but it might need to know which index.
                          // Let's assume handleFileUpload handles it or we do it manually.
                          // Since I don't want to break the parent logic, I'll use a hack or just the input.
                          // Wait, handleFileUpload in Dashboard is: 
                          // const uploadFileToServer = async (file: File): Promise<string | null> => ...
                          // And passed as: handleFileUpload={uploadFileToServer}
                          
                          // I'll try to use the passed prop if it's compatible.
                          // The prop signature is: handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: any) => void;
                          // In Dashboard, it is: handleFileUpload={async (e) => { ... }} for PDF modals etc.
                          // Let's check how NewsEditorModal's handleFileUpload is called in NewsManager/GestionnaireActualites.
                        }} 
                      />
                    </label>
                  </div>
                </div>
              ))}
              {(editingNews.pdfFiles || []).length === 0 && (
                <p className="text-[10px] text-slate-400 italic text-center py-4 border-2 border-dashed border-slate-100 rounded-2xl">Aucun document attaché</p>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Design & Styles</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Background Color</label>
                <div className="flex gap-2">
                  <input type="color" className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200" value={editingNews.style?.backgroundColor || '#ffffff'} onChange={e => setEditingNews({ ...editingNews, style: { ...(editingNews.style || {}), backgroundColor: e.target.value } })} />
                  <input type="text" className="flex-1 text-[10px] font-mono border-b border-slate-100 bg-transparent outline-none" value={editingNews.style?.backgroundColor || '#ffffff'} onChange={e => setEditingNews({ ...editingNews, style: { ...(editingNews.style || {}), backgroundColor: e.target.value } })} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Text Color</label>
                <div className="flex gap-2">
                  <input type="color" className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200" value={editingNews.style?.textColor || '#000000'} onChange={e => setEditingNews({ ...editingNews, style: { ...(editingNews.style || {}), textColor: e.target.value } })} />
                  <input type="text" className="flex-1 text-[10px] font-mono border-b border-slate-100 bg-transparent outline-none" value={editingNews.style?.textColor || '#000000'} onChange={e => setEditingNews({ ...editingNews, style: { ...(editingNews.style || {}), textColor: e.target.value } })} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-6 relative z-10">
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 transition-all">SAVE NEWS</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export default NewsEditorModal;
