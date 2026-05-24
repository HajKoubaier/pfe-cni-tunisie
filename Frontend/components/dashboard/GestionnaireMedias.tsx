
import React, { useState } from 'react';
import { Plus, Database, FileEdit, X, Image as ImageIcon, Video, Trash2 } from 'lucide-react';
import { MediaItem, Language, SiteData } from '../../types';

interface GestionnaireMediasProps {
  media: MediaItem[];
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireMedias: React.FC<GestionnaireMediasProps> = ({ media, lang, t, onUpdateSiteData, siteData, handleFileUpload, uploading, notifyAction }) => {
  const [editingMedia, setEditingMedia] = useState<MediaItem | null>(null);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [editLang, setEditLang] = useState<Language>(lang);
  const isRtl = lang === 'ar';

  const openMediaEditor = (m?: MediaItem) => {
    if (m) {
      setEditingMedia(m);
    } else {
      setEditingMedia({
        id: Math.random().toString(36).substr(2, 9),
        type: 'image',
        url: '',
        title: { fr: '', ar: '', en: '' },
        description: { fr: '', ar: '', en: '' },
        date: new Date().toLocaleDateString('fr-FR')
      });
    }
    setMediaModalOpen(true);
  };

  const handleSaveMedia = () => {
    if (!editingMedia) return;
    const currentMedia = siteData.media || [];
    const exists = currentMedia.some(m => m.id === editingMedia.id);
    if (exists) {
      onUpdateSiteData({
        ...siteData,
        media: currentMedia.map(m => m.id === editingMedia.id ? editingMedia : m)
      });
      if (notifyAction) notifyAction('update', 'Médiathèque', `a modifié le média: ${editingMedia.title.fr}`);
    } else {
      onUpdateSiteData({
        ...siteData,
        media: [editingMedia, ...currentMedia]
      });
      if (notifyAction) notifyAction('add', 'Médiathèque', `a ajouté un nouveau média: ${editingMedia.title.fr}`);
    }
    setMediaModalOpen(false);
    setEditingMedia(null);
  };

  const handleDeleteMedia = (id: string) => {
    const item = (siteData.media || []).find(m => m.id === id);
    onUpdateSiteData({
      ...siteData,
      media: (siteData.media || []).filter(m => m.id !== id)
    });
    if (notifyAction && item) notifyAction('delete', 'Médiathèque', `a supprimé le média: ${item.title.fr}`);
  };

  return (
    <>
      {mediaModalOpen && editingMedia && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setMediaModalOpen(false)}>
          <div className={`bg-white rounded-[2rem] shadow-2xl border border-slate-200 w-full max-w-2xl p-8 md:p-12 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative overflow-hidden`} dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-3xl font-black text-[#002b5c] uppercase tracking-tighter">{lang === 'ar' ? 'تعديل الوسائط' : 'EDIT MEDIA'}</h2>
              <div className="flex gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
                {(['fr', 'ar', 'en'] as Language[]).map(l => (
                  <button 
                    key={l} 
                    onClick={() => setEditLang(l)}
                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-[#002b5c] text-white shadow-lg' : 'text-slate-400 hover:text-[#002b5c]'}`}
                  >
                    {l === 'fr' ? 'FR' : l === 'ar' ? 'عربي' : 'EN'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8 relative z-10">
              <div className="grid grid-cols-2 gap-6">
                <button
                  onClick={() => setEditingMedia({ ...editingMedia, type: 'image' })}
                  className={`p-6 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all font-black text-xs uppercase tracking-widest ${editingMedia.type === 'image' ? 'bg-blue-50 border-[#002b5c] text-[#002b5c] shadow-md' : 'bg-white border-slate-100 text-slate-300 hover:border-slate-200'}`}
                >
                  <ImageIcon size={20} /> IMAGE
                </button>
                <button
                  onClick={() => setEditingMedia({ ...editingMedia, type: 'video' })}
                  className={`p-6 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all font-black text-xs uppercase tracking-widest ${editingMedia.type === 'video' ? 'bg-blue-50 border-[#002b5c] text-[#002b5c] shadow-md' : 'bg-white border-slate-100 text-slate-300 hover:border-slate-200'}`}
                >
                  <Video size={20} /> VIDEO
                </button>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-[#002b5c] uppercase tracking-[0.2em] opacity-60">URL</label>
                <div className="relative">
                  <input
                    type="text"
                    className={`w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30 transition-all shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                    value={editingMedia.url}
                    onChange={e => setEditingMedia({ ...editingMedia, url: e.target.value })}
                    placeholder="http://..."
                  />
                  {handleFileUpload && editingMedia.type === 'image' && (
                    <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-4' : 'right-4'}`}>
                      <input 
                        type="file" 
                        id="media-image-upload" 
                        className="hidden" 
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await handleFileUpload(file);
                          if (url) setEditingMedia({ ...editingMedia, url: url });
                        }} 
                      />
                      <label htmlFor="media-image-upload" className={`cursor-pointer p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        {uploading ? <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span> : <ImageIcon size={16} />}
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-[#002b5c] uppercase tracking-[0.2em] opacity-60">{t.dashboard.common.title} ({editLang})</label>
                <input
                  type="text"
                  className={`w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30 transition-all shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                  value={(editingMedia.title as Record<Language, string>)[editLang] || ''}
                  onChange={e => setEditingMedia({ ...editingMedia, title: { ...editingMedia.title, [editLang]: e.target.value } })}
                  placeholder={lang === 'ar' ? 'العنوان...' : 'Titre...'}
                />
              </div>
            </div>

            <div className={`flex gap-4 pt-10 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={handleSaveMedia}
                className="flex-1 bg-[#002b5c] text-white font-black px-12 py-6 rounded-2xl text-[12px] uppercase tracking-[0.3em] shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {t.dashboard.common.save}
              </button>
              <button
                onClick={() => { setMediaModalOpen(false); setEditingMedia(null); }}
                className="px-12 py-6 border-2 border-slate-200 text-slate-400 font-black rounded-2xl text-[12px] uppercase tracking-[0.3em] hover:bg-slate-50 hover:text-slate-600 transition-all"
              >
                {t.dashboard.common.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-10 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>

        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div>
            <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.media}</h2>
            <p className="amiri-font text-slate-400 text-sm mt-1">{lang === 'ar' ? 'إدارة مكتبة الوسائط الرقمية.' : 'Curate the digital media asset repository.'}</p>
          </div>
          <button
            onClick={() => openMediaEditor()}
            className={`flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <Plus size={18} /> {t.dashboard.common.add_media}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative z-10">
          {(media || []).length === 0 && (
            <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
              <p className="text-slate-300 font-black uppercase tracking-widest text-xs">{t.dashboard.common.no_data}</p>
            </div>
          )}
          {(media || []).map(m => (
            <div key={m.id} className="group relative aspect-square rounded-[2rem] overflow-hidden border border-slate-200 hover:border-primary/40 hover:shadow-xl transition-all">
              {m.type === 'image' ? (
                <img src={m.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
              ) : (
                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-primary">
                  <Video size={48} className="opacity-30" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <h4 className="font-black text-white text-xs mb-4 line-clamp-1">{(m.title as Record<Language, string>)[lang] || m.title.fr}</h4>
                <div className="flex gap-2">
                  <button onClick={() => openMediaEditor(m)} className="flex-1 py-2.5 bg-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg">
                    MODIFIER
                  </button>
                  <button 
                    onClick={() => { 
                      if (window.confirm(isRtl ? 'هل تريد حذف هذا الوسيط؟' : 'Supprimer ce média ?')) {
                        console.log(`🗑️ Deleting media: ${m.id}`);
                        handleDeleteMedia(m.id); 
                      }
                    }} 
                    className="p-2.5 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={14} />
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

export default GestionnaireMedias;
