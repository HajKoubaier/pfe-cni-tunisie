
import React, { useState } from 'react';
import { Plus, Clock, FileEdit, X, Image as ImageIcon, Trash2, Sparkles, Languages } from 'lucide-react';
import { Article, Language, SiteData } from '../../types';
import TranslateButton from './TranslateButton';

interface GestionnaireArticlesProps {
  articles: Article[];
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  user: any;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireArticles: React.FC<GestionnaireArticlesProps> = ({ articles, lang, t, onUpdateSiteData, siteData, user, handleFileUpload, uploading, notifyAction }) => {
  // --- ÉTATS DU GESTIONNAIRE D'ARTICLES ---
  const [editingArticle, setEditingArticle] = useState<Article | null>(null); // Article en cours d'édition
  const [articleModalOpen, setArticleModalOpen] = useState(false); // Modal ouvert/fermé
  const [editLang, setEditLang] = useState<Language>(lang); // Langue d'édition
  const isRtl = lang === 'ar';

  // --- OUVRIR L'ÉDITEUR ---
  const openArticleEditor = (a?: Article) => {
    if (a) {
      setEditingArticle({ ...a }); // Mode modification (clonage)
    } else {
      // Mode création d'un nouvel article (brouillon)
      setEditingArticle({
        id: 'new-' + Math.random().toString(36).substr(2, 9),
        title: { fr: '', ar: '', en: '' },
        author: user.fullName,
        date: new Date().toLocaleDateString('fr-FR'),
        category: 'Général',
        content: { fr: '', ar: '', en: '' },
        imageUrl: '',
        status: 'draft'
      });
    }
    setArticleModalOpen(true);
  };

  // --- SAUVEGARDER L'ARTICLE ---
  const handleSaveArticle = () => {
    if (!editingArticle) return;
    const currentArticles = siteData.articles || [];
    const exists = currentArticles.some(a => a.id === editingArticle.id);
    if (exists) {
      // Mise à jour de l'article existant
      onUpdateSiteData({
        ...siteData,
        articles: currentArticles.map(a => a.id === editingArticle.id ? editingArticle : a)
      });
      if (notifyAction) notifyAction('update', 'Articles', `a modifié l'article: ${editingArticle.title.fr}`);
    } else {
      // Ajout du nouvel article en tête de liste
      onUpdateSiteData({
        ...siteData,
        articles: [editingArticle, ...currentArticles]
      });
      if (notifyAction) notifyAction('add', 'Articles', `a publié un nouvel article: ${editingArticle.title.fr}`);
    }
    setArticleModalOpen(false);
    setEditingArticle(null);
  };

  // --- SUPPRIMER L'ARTICLE ---
  const handleDeleteArticle = (id: string) => {
    const article = (siteData.articles || []).find(a => a.id === id);
    onUpdateSiteData({
      ...siteData,
      articles: (siteData.articles || []).filter(a => a.id !== id)
    });
    if (notifyAction && article) notifyAction('delete', 'Articles', `a supprimé l'article: ${article.title.fr}`);
  };

  const updateArticleText = (field: 'title' | 'content', text: string, targetLang?: Language) => {
    if (!editingArticle) return;
    setEditingArticle({
      ...editingArticle,
      [field]: {
        ...(editingArticle[field] || { fr: '', ar: '', en: '' }),
        [targetLang || editLang]: text
      }
    });
  };

  return (
    <>
      {articleModalOpen && editingArticle ? (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setArticleModalOpen(false)}>
          <div className={`bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                {editingArticle.id.startsWith('new-') ? (lang === 'ar' ? 'أضف مقال جديد' : 'ADD NEW ARTICLE') : (lang === 'ar' ? 'تعديل المقال' : 'EDIT ARTICLE')}
              </h2>
              <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
                {(['fr', 'ar', 'en'] as Language[]).map(l => (
                  <button 
                    key={l} 
                    onClick={() => setEditLang(l)}
                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:bg-slate-100'}`}
                  >
                    {l === 'fr' ? 'FR' : l === 'ar' ? 'عربي' : 'EN'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6 relative z-10">
               <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{t.dashboard.common.title} ({editLang.toUpperCase()})</label>
                    <div className="flex gap-1">
                       {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                          <TranslateButton 
                            key={target}
                            text={(editingArticle.title as Record<Language, string>)[editLang] || ''}
                            sourceLang={editLang}
                            targetLang={target}
                            onTranslated={(val) => updateArticleText('title', val, target)}
                          />
                       ))}
                    </div>
                  </div>
                  <input
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-base font-black text-slate-900 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                    value={(editingArticle.title as Record<Language, string>)[editLang] || ''}
                    onChange={e => updateArticleText('title', e.target.value)}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{t.dashboard.common.url}</label>
                  <div className="relative">
                    <input
                      type="text"
                      className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-[11px] text-slate-900 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                      value={editingArticle.imageUrl}
                      onChange={e => setEditingArticle({ ...editingArticle, imageUrl: e.target.value })}
                    />
                    {handleFileUpload && (
                      <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-4' : 'right-4'}`}>
                        <input 
                          type="file" 
                          id="article-image-upload" 
                          className="hidden" 
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await handleFileUpload(file);
                            if (url) setEditingArticle({ ...editingArticle, imageUrl: url });
                          }} 
                        />
                        <label htmlFor="article-image-upload" className={`cursor-pointer p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                          {uploading ? <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span> : <ImageIcon size={16} />}
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{t.dashboard.common.description} ({editLang.toUpperCase()})</label>
                  <div className="flex gap-1">
                       {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                          <TranslateButton 
                            key={target}
                            text={(editingArticle.content as Record<Language, string>)[editLang] || ''}
                            sourceLang={editLang}
                            targetLang={target}
                            onTranslated={(val) => updateArticleText('content', val, target)}
                          />
                       ))}
                    </div>
                </div>
                <textarea
                  rows={8}
                  className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm text-slate-700 outline-none resize-none amiri-font leading-relaxed focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                  value={(editingArticle.content as Record<Language, string>)[editLang] || ''}
                  onChange={e => updateArticleText('content', e.target.value)}
                />
              </div>
            </div>

            <div className={`flex gap-4 pt-6 relative z-10 border-t border-slate-100 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={handleSaveArticle}
                className="flex-1 bg-primary text-white font-black px-10 py-5 rounded-2xl text-[11px] uppercase tracking-[0.3em] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {t.dashboard.common.save}
              </button>
              <button
                onClick={() => { setArticleModalOpen(false); setEditingArticle(null); }}
                className="px-10 py-5 border border-slate-200 text-slate-400 font-black rounded-2xl text-[11px] uppercase tracking-[0.3em] hover:bg-slate-50 hover:text-slate-600 transition-all"
              >
                {t.dashboard.common.cancel}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-10 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>

        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div>
            <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.articles}</h2>
            <p className="amiri-font text-slate-400 text-sm mt-1">{lang === 'ar' ? 'إدارة المقالات والمدونة المعرفية.' : 'Curate the long-form knowledge and editorial blog content.'}</p>
          </div>
          <button
            onClick={() => openArticleEditor()}
            className={`flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <Plus size={18} /> {t.dashboard.common.add_article}
          </button>
        </div>

        <div className="grid gap-6 relative z-10">
          {articles.length === 0 && (
            <div className="py-20 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
              <p className="text-slate-300 font-black uppercase tracking-widest text-xs">{t.dashboard.common.no_data}</p>
            </div>
          )}
          {articles.map(a => (
            <div key={a.id} className={`p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex items-center gap-8 hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all group ${isRtl ? 'flex-row-reverse' : ''}`}>
               <div className="w-48 h-32 rounded-3xl overflow-hidden border border-slate-200 shadow-inner shrink-0 transition-transform group-hover:scale-105">
                 <img src={a.imageUrl} className="w-full h-full object-cover" alt="" />
               </div>
               <div className={`flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                 <div className={`flex items-center gap-3 mb-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="px-3 py-1 bg-blue-50 text-primary rounded-lg text-[9px] font-black uppercase tracking-widest border border-blue-100">{a.category}</span>
                    <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{a.date}</span>
                 </div>
                 <h4 className="font-black text-slate-900 text-lg mb-2 line-clamp-1">{(a.title as Record<Language, string>)[lang] || a.title.fr}</h4>
                 <div className="flex items-center gap-4">
                    <button onClick={() => openArticleEditor(a)} className={`flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest hover:text-primary-dark transition-colors ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <FileEdit size={14} /> {t.dashboard.common.edit}
                    </button>
                    <button 
                      onClick={(e) => { 
                        e.preventDefault();
                        e.stopPropagation();
                        if (window.confirm(isRtl ? 'هل تريد حذف هذا المقال نهائياً؟' : 'Supprimer cet article ?')) {
                          console.log(`🗑️ Deleting article: ${a.id}`);
                          handleDeleteArticle(a.id); 
                        }
                      }} 
                      className={`flex items-center gap-2 text-[10px] font-black text-red-500 uppercase tracking-widest hover:text-white hover:bg-red-500 p-2 rounded-lg transition-all ${isRtl ? 'flex-row-reverse' : ''}`}
                    >
                      <Trash2 size={14} /> {t.dashboard.common.delete}
                    </button>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default GestionnaireArticles;
