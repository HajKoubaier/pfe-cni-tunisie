import React from 'react';
import { ImageIcon, Loader2 } from 'lucide-react';
import { Article, Language } from '../../../types';

interface ArticleEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingArticle: Article;
  setEditingArticle: (article: Article) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
  uploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: any) => void;
}

const ArticleEditorModal: React.FC<ArticleEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingArticle,
  setEditingArticle,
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
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-3xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative max-h-[90vh] overflow-y-auto custom-scrollbar`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل المقال' : 'ARTICLE EDITOR'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Article Title ({editLang})</label>
              <input type="text" className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`} value={editingArticle.title[editLang] || ''} onChange={e => setEditingArticle({ ...editingArticle, title: { ...editingArticle.title, [editLang]: e.target.value } })} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Category</label>
              <select className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600 shadow-sm font-bold text-sm" value={editingArticle.category} onChange={e => setEditingArticle({ ...editingArticle, category: e.target.value })}>
                <option value="Général">Général</option>
                <option value="Technique">Technique</option>
                <option value="Innovation">Innovation</option>
                <option value="Événement">Événement</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Main Image URL</label>
            <div className="flex gap-2">
              <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600 shadow-sm" value={editingArticle.imageUrl} onChange={e => setEditingArticle({ ...editingArticle, imageUrl: e.target.value })} />
              <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center shadow-sm">
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'news')} />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Content ({editLang})</label>
            <textarea className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600 shadow-sm min-h-[300px] ${isRtl ? 'text-right' : 'text-left'}`} value={editingArticle.content[editLang] || ''} onChange={e => setEditingArticle({ ...editingArticle, content: { ...editingArticle.content, [editLang]: e.target.value } })} />
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">SAVE ARTICLE</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export default ArticleEditorModal;
