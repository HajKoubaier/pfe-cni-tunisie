
import React, { useState } from 'react';
import { Plus, Clock, FileEdit, X, Image as ImageIcon, Video, Trash2, FileText, ExternalLink, Loader2 } from 'lucide-react';
import { NewsItem, Language, SiteData } from '../../types';

interface GestionnaireActualitesProps {
  news: NewsItem[];
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireActualites: React.FC<GestionnaireActualitesProps> = ({ news, lang, t, onUpdateSiteData, siteData, handleFileUpload, uploading, notifyAction }) => {
  // --- ÉTATS DU GESTIONNAIRE D'ACTUALITÉS ---
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null); // Actualité en cours d'édition
  const [newsModalOpen, setNewsModalOpen] = useState(false); // Fenêtre d'édition ouverte/fermée
  const [editLang, setEditLang] = useState<Language>(lang); // Langue choisie pour l'édition
  const isRtl = lang === 'ar';

  // --- OUVRIR L'ÉDITEUR ---
  const openNewsEditor = (n?: NewsItem) => {
    if (n) {
      setEditingNews({ ...n }); // Mode modification (clonage pour éviter les mutations directes)
    } else {
      // Mode création d'une nouvelle actualité
      setEditingNews({
        id: 'new-' + Math.random().toString(36).substr(2, 9),
        title: { fr: '', ar: '', en: '' },
        date: new Date().toLocaleDateString('fr-FR'),
        summary: { fr: '', ar: '', en: '' },
        imageUrl: '',
        videoUrl: '',
        content: { fr: '', ar: '', en: '' }
      });
    }
    setNewsModalOpen(true);
  };

  // --- SAUVEGARDER L'ACTUALITÉ ---
  const handleSaveNews = () => {
    if (!editingNews) return;
    const exists = siteData.news.some(n => n.id === editingNews.id);
    if (exists) {
      // Mise à jour de l'existant
      onUpdateSiteData({
        ...siteData,
        news: siteData.news.map(n => n.id === editingNews.id ? editingNews : n)
      });
      const title = editingNews.title.fr || editingNews.title.ar || 'Article';
      if (notifyAction) notifyAction('update', 'Actualités', `a mis à jour l'article: ${title}`);
    } else {
      // Ajout en haut de la liste
      onUpdateSiteData({
        ...siteData,
        news: [editingNews, ...siteData.news]
      });
      const title = editingNews.title.fr || editingNews.title.ar || 'Nouveau';
      if (notifyAction) notifyAction('add', 'Actualités', `a ajouté un nouvel article: ${title}`);
    }
    setNewsModalOpen(false);
    setEditingNews(null);
  };

  // --- SUPPRIMER L'ACTUALITÉ ---
  const handleDeleteNews = (id: string) => {
    const newsItem = siteData.news.find(n => n.id === id);
    onUpdateSiteData({
      ...siteData,
      news: siteData.news.filter(n => n.id !== id)
    });
    const title = newsItem ? (newsItem.title.fr || newsItem.title.ar || 'Article') : 'Article';
    if (notifyAction) notifyAction('delete', 'Actualités', `a supprimé l'article: ${title}`);
  };

  return (
    <>
      {newsModalOpen && editingNews ? (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setNewsModalOpen(false)}>
          <div className={`bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            <div className={`flex justify-between items-center border-b border-slate-100 pb-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div>
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
                  {editingNews.id.startsWith('new-') ? (lang === 'ar' ? 'أضف خبر جديد' : 'ADD NEW ARTICLE') : (lang === 'ar' ? 'تعديل الخبر' : 'EDIT NEWS ARTICLE')}
                </h2>
                <p className="amiri-font text-slate-500 text-sm">
                  {lang === 'ar' ? 'تحديث بيانات الخبر والمحتوى' : 'Update news details and content'}
                </p>
              </div>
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

            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{lang === 'ar' ? 'صورة الخبر' : 'NEWS VISUAL'}</label>
                <div className="relative aspect-video rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden group shadow-inner">
                  {editingNews.imageUrl ? (
                    <img src={editingNews.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300">
                      <ImageIcon size={48} className="mb-3 opacity-30" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{lang === 'ar' ? 'أضف صورة' : 'UPLOAD IMAGE'}</span>
                    </div>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-[11px] text-slate-900 font-black tracking-widest outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                    placeholder={lang === 'ar' ? 'رابط الصورة...' : 'IMAGE URL SOURCE...'}
                    value={editingNews.imageUrl}
                    onChange={e => setEditingNews({ ...editingNews, imageUrl: e.target.value })}
                  />
                  {handleFileUpload && (
                    <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-4' : 'right-4'}`}>
                      <input 
                        type="file" 
                        id="news-image-upload" 
                        className="hidden" 
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await handleFileUpload(file);
                          if (url) setEditingNews({ ...editingNews, imageUrl: url });
                        }} 
                      />
                      <label htmlFor="news-image-upload" className={`cursor-pointer p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        {uploading ? <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span> : <ImageIcon size={16} />}
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{lang === 'ar' ? 'فيديو (اختياري)' : 'VIDEO CONTENT'}</label>
                <div className="relative aspect-video rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden group flex items-center justify-center shadow-inner">
                  {editingNews.videoUrl ? (
                    <video src={editingNews.videoUrl} className="w-full h-full object-cover" controls />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300">
                      <Video size={48} className="mb-3 opacity-30" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{lang === 'ar' ? 'أضف فيديو' : 'ATTACH VIDEO'}</span>
                    </div>
                  )}
                </div>
                <input
                  type="text"
                  className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-[11px] text-slate-900 font-black tracking-widest outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                  placeholder={lang === 'ar' ? 'رابط الفيديو...' : 'VIDEO URL SOURCE...'}
                  value={editingNews.videoUrl || ''}
                  onChange={e => setEditingNews({ ...editingNews, videoUrl: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-3 relative z-10">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{lang === 'ar' ? 'عنوان الخبر' : 'NEWS TITLE'} ({editLang})</label>
              <input
                type="text"
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-xl font-black text-slate-900 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                placeholder={lang === 'ar' ? 'أدخل العنوان...' : 'ENTER HEADLINE...'}
                value={editingNews.title[editLang] || ''}
                onChange={e => setEditingNews({ ...editingNews, title: { ...editingNews.title, [editLang]: e.target.value } })}
              />
            </div>

            <div className="space-y-3 relative z-10">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{lang === 'ar' ? 'ملخص' : 'SUMMARY'} ({editLang})</label>
              <textarea
                rows={2}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm text-slate-700 outline-none resize-none amiri-font focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                placeholder={lang === 'ar' ? 'ملخص قصير...' : 'SHORT BRIEF...'}
                value={editingNews.summary[editLang] || ''}
                onChange={e => setEditingNews({ ...editingNews, summary: { ...editingNews.summary, [editLang]: e.target.value } })}
              />
            </div>

            <div className="space-y-3 relative z-10">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{lang === 'ar' ? 'المحتوى الكامل' : 'FULL CONTENT'} ({editLang})</label>
              <textarea
                rows={5}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm text-slate-600 outline-none resize-none amiri-font focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                placeholder={lang === 'ar' ? 'المحتوى الكامل للخبر...' : 'FULL ARTICLE DESCRIPTION...'}
                value={editingNews.content?.[editLang] || ''}
                onChange={e => setEditingNews({ ...editingNews, content: { ...editingNews.content, [editLang]: e.target.value } })}
              />
            </div>

            {/* SECTION PDF DOCUMENTS */}
            <div className="space-y-4 pt-4 border-t border-slate-100 relative z-10">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{lang === 'ar' ? 'ملفات PDF المرفقة' : 'ATTACHED PDF DOCUMENTS'}</label>
                <button 
                  onClick={() => {
                    const newPdf = { title: { fr: '', ar: '', en: '' }, url: '' };
                    setEditingNews({ ...editingNews, pdfFiles: [...(editingNews.pdfFiles || []), newPdf] });
                  }}
                  className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-[9px] font-black uppercase"
                >
                  <Plus size={14} /> {lang === 'ar' ? 'إضافة ملف' : 'ADD PDF'}
                </button>
              </div>

              <div className="space-y-3">
                {(editingNews.pdfFiles || []).map((pdf, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3">
                    <div className="flex justify-between gap-2">
                      <input 
                        type="text" 
                        placeholder={lang === 'ar' ? `عنوان الملف (${editLang})` : `PDF Title (${editLang})`}
                        className={`flex-1 bg-white border border-slate-200 rounded-xl p-3 text-[11px] outline-none focus:border-primary ${isRtl ? 'text-right' : 'text-left'}`}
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
                        <FileText className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-slate-300`} size={14} />
                        <input 
                          type="text" 
                          placeholder={lang === 'ar' ? 'رابط الملف...' : 'PDF URL...'}
                          className={`w-full bg-white border border-slate-200 rounded-xl p-3 ${isRtl ? 'pr-10' : 'pl-10'} text-[10px] outline-none focus:border-primary font-mono`}
                          value={pdf.url}
                          onChange={e => {
                            const newPdfs = [...(editingNews.pdfFiles || [])];
                            newPdfs[idx] = { ...pdf, url: e.target.value };
                            setEditingNews({ ...editingNews, pdfFiles: newPdfs });
                          }}
                        />
                      </div>
                      {handleFileUpload && (
                        <div className="relative">
                          <input 
                            type="file" 
                            id={`news-pdf-upload-${idx}`} 
                            className="hidden" 
                            accept=".pdf"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const url = await handleFileUpload(file);
                              if (url) {
                                const newPdfs = [...(editingNews.pdfFiles || [])];
                                newPdfs[idx] = { ...pdf, url: url };
                                setEditingNews({ ...editingNews, pdfFiles: newPdfs });
                              }
                            }} 
                          />
                          <label htmlFor={`news-pdf-upload-${idx}`} className={`cursor-pointer p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center min-w-[45px] ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                            {uploading ? <Loader2 size={16} className="animate-spin" /> : <ExternalLink size={16} />}
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {(editingNews.pdfFiles || []).length === 0 && (
                  <p className="text-[10px] text-slate-400 italic text-center py-4 border-2 border-dashed border-slate-100 rounded-2xl">{lang === 'ar' ? 'لا توجد ملفات مرفقة' : 'No documents attached'}</p>
                )}
              </div>
            </div>

            <div className={`flex gap-4 pt-6 border-t border-slate-100 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={handleSaveNews}
                className="flex-1 bg-primary text-white font-black px-10 py-5 rounded-2xl text-[11px] uppercase tracking-[0.2em] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {lang === 'ar' ? 'حفظ التغييرات' : 'SAVE UPDATES'}
              </button>
              <button
                onClick={() => { setNewsModalOpen(false); setEditingNews(null); }}
                className="px-10 py-5 border border-slate-200 text-slate-400 font-black rounded-2xl text-[11px] uppercase tracking-[0.2em] hover:bg-slate-50 hover:text-slate-600 transition-all"
              >
                {lang === 'ar' ? 'إلغاء' : 'DISCARD'}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-10 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>

        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div>
            <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.news_mgr}</h2>
            <p className="amiri-font text-slate-400 text-sm mt-1">{lang === 'ar' ? 'إدارة ونشر الأخبار والمستجدات الرسمية.' : 'Curate and broadcast official administrative news.'}</p>
          </div>
          <button
            onClick={() => openNewsEditor()}
            className={`flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <Plus size={18} /> {t.dashboard.common.add_news}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {news.length === 0 && (
            <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
              <p className="text-slate-300 font-black uppercase tracking-widest text-xs">{t.dashboard.common.no_data}</p>
            </div>
          )}
          {news.map(n => {
            const nTitle = typeof n.title === 'string' ? n.title : (n.title[lang] || n.title.fr);
            const nSummary = typeof n.summary === 'string' ? n.summary : (n.summary[lang] || n.summary.fr);
            return (
              <div key={n.id} className={`p-6 bg-slate-50 border border-slate-100 rounded-[2rem] flex justify-between items-center hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all group ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className={`flex items-center gap-5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group-hover:border-primary/30 transition-colors">
                    <img src={n.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-black text-slate-900 text-[13px] mb-1 line-clamp-1">{nTitle}</h4>
                    <p className="amiri-font text-[11px] text-slate-500 line-clamp-2 leading-relaxed mb-2">{nSummary}</p>
                    <div className="flex items-center gap-2 opacity-60">
                      <Clock size={10} className="text-primary" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{n.date}</span>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col gap-2 ${isRtl ? 'mr-4' : 'ml-4'}`}>
                  <button onClick={() => openNewsEditor(n)} className="p-3 bg-white text-primary rounded-xl hover:bg-primary hover:text-white shadow-sm transition-all border border-slate-200">
                    <FileEdit size={16} />
                  </button>
                  <button 
                    onClick={() => { 
                      if (window.confirm(isRtl ? 'هل تريد حذف هذا الخبر؟' : 'Supprimer cette actualité ?')) {
                        console.log(`🗑️ Deleting news: ${n.id}`);
                        handleDeleteNews(n.id); 
                      }
                    }} 
                    className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all border border-red-100"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default GestionnaireActualites;
