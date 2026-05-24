
import React, { useState } from 'react';
import { Plus, Monitor, FileEdit, X, Trash2, Image, Briefcase, Code, Settings, Database, Shield, Book, Users } from 'lucide-react';
import { Service, Language, SiteData } from '../../types';

interface GestionnaireServicesProps {
  services: Service[];
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  siteData: SiteData;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireServices: React.FC<GestionnaireServicesProps> = ({ services, lang, t, onUpdateSiteData, siteData, handleFileUpload, uploading, notifyAction }) => {
  // --- ÉTATS DU GESTIONNAIRE DE SERVICES ---
  const [editingService, setEditingService] = useState<Service | null>(null); // Service en cours d'édition
  const [serviceModalOpen, setServiceModalOpen] = useState(false); // Modal ouvert/fermé
  const [editLang, setEditLang] = useState<Language>(lang); // Langue d'édition
  const isRtl = lang === 'ar';

  // --- OUVRIR L'ÉDITEUR ---
  const openServiceEditor = (s?: Service) => {
    if (s) {
      setEditingService({ 
        ...s,
        items: s.items || { fr: [], ar: [], en: [] },
        imageUrl: s.imageUrl || '',
        icon: s.icon || 'monitor'
      });
    } else {
      // Mode création d'un nouveau service
      setEditingService({
        id: 'new-' + Math.random().toString(36).substr(2, 9),
        title: { fr: '', ar: '', en: '' },
        description: { fr: '', ar: '', en: '' },
        icon: 'Monitor',
        imageUrl: '',
        items: { fr: [], ar: [], en: [] },
        fullContent: { fr: '', ar: '', en: '' }
      });
    }
    setServiceModalOpen(true);
  };

  // --- SAUVEGARDER LE SERVICE ---
  const handleSaveService = () => {
    if (!editingService) return;
    
    // Normalize ID: lowercase, trim, remove spaces
    const normalizedId = editingService.id.toLowerCase().trim().replace(/\s+/g, '-');
    const finalService = { ...editingService, id: normalizedId };

    const currentServices = siteData.services || [];
    const exists = currentServices.some(s => s.id === finalService.id);
    if (exists) {
      // Mise à jour
      onUpdateSiteData({
        ...siteData,
        services: currentServices.map(s => s.id === finalService.id ? finalService : s)
      });
      if (notifyAction) notifyAction('update', 'Services', `a mis à jour le service: ${finalService.title.fr}`);
    } else {
      // Ajout à la liste
      onUpdateSiteData({
        ...siteData,
        services: [...currentServices, finalService]
      });
      if (notifyAction) notifyAction('add', 'Services', `a ajouté le service: ${finalService.title.fr}`);
    }
    setServiceModalOpen(false);
    setEditingService(null);
  };

  // --- SUPPRIMER LE SERVICE ---
  const handleDeleteService = (id: string) => {
    const service = (siteData.services || []).find(s => s.id === id);
    onUpdateSiteData({
      ...siteData,
      services: (siteData.services || []).filter(s => s.id !== id)
    });
    if (notifyAction && service) notifyAction('delete', 'Services', `a supprimé le service: ${service.title.fr}`);
  };

  return (
    <>
      {serviceModalOpen && editingService ? (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setServiceModalOpen(false)}>
          <div className={`bg-white rounded-[2rem] shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col ${isRtl ? 'text-right' : 'text-left'} relative`} dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
            <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
            
            {/* Header */}
            <div className={`p-8 pb-4 flex justify-between items-center relative z-10 border-b border-slate-50 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">
                {editingService.id.startsWith('new-') ? (lang === 'ar' ? 'أضف خدمة جديدة' : 'ADD NEW SERVICE') : (lang === 'ar' ? 'تعديل الخدمة' : 'EDIT SERVICE')}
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

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 relative z-10 custom-scrollbar">
              <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{t.dashboard.common.title} ({editLang})</label>
                  <input
                    type="text"
                    className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-lg font-black text-slate-900 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                    value={(editingService.title as Record<Language, string>)[editLang] || ''}
                    onChange={e => setEditingService({ ...editingService, title: { ...editingService.title, [editLang]: e.target.value } })}
                  />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">{t.dashboard.common.description} ({editLang})</label>
                <textarea
                  rows={3}
                  className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 outline-none resize-none amiri-font focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                  value={(editingService.description as Record<Language, string>)[editLang] || ''}
                  onChange={e => setEditingService({ ...editingService, description: { ...editingService.description, [editLang]: e.target.value } })}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">Icône</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold outline-none focus:border-primary/50 shadow-sm"
                    value={editingService.icon}
                    onChange={e => setEditingService({ ...editingService, icon: e.target.value })}
                  >
                    <option value="Briefcase">Briefcase (Conseil)</option>
                    <option value="Code">Code (Développement)</option>
                    <option value="Settings">Settings (Projets)</option>
                    <option value="Database">Database (Hébergement)</option>
                    <option value="Shield">Shield (Sécurité)</option>
                    <option value="Monitor">Monitor (Infrastructure)</option>
                    <option value="Book">Book (Formation)</option>
                    <option value="Users">Users (Intranet)</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">Image URL</label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-bold outline-none focus:border-primary/50 shadow-sm"
                      placeholder="/assets/images/..."
                      value={editingService.imageUrl || ''}
                      onChange={e => setEditingService({ ...editingService, imageUrl: e.target.value })}
                    />
                    {handleFileUpload && (
                      <div className={`absolute top-1/2 -translate-y-1/2 ${isRtl ? 'left-4' : 'right-4'}`}>
                        <input 
                          type="file" 
                          id="service-image-upload" 
                          className="hidden" 
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await handleFileUpload(file);
                            if (url) setEditingService({ ...editingService, imageUrl: url });
                          }} 
                        />
                        <label htmlFor="service-image-upload" className={`cursor-pointer p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                          {uploading ? <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></span> : <Image size={16} />}
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* DETAILED CONTENT EDITOR (KTIBA) */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">
                  {lang === 'ar' ? 'المحتوى التفصيلي (كتيبة)' : 'Contenu détaillé (KTIBA)'} ({editLang})
                </label>
                <textarea
                  rows={6}
                  className={`w-full bg-slate-50 border border-slate-200 rounded-[1.5rem] p-5 text-sm text-slate-700 outline-none amiri-font focus:bg-white focus:border-primary/50 shadow-sm leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}
                  placeholder={lang === 'ar' ? 'اكتب المقال الكامل للخدمة هنا...' : 'Écrivez le contenu détaillé ici...'}
                  value={(editingService.fullContent as Record<Language, string>)?.[editLang] || ''}
                  onChange={e => setEditingService({ 
                    ...editingService, 
                    fullContent: { ...(editingService.fullContent || { fr: '', ar: '', en: '' }), [editLang]: e.target.value } 
                  })}
                />
              </div>

              {/* DYNAMIC LIST EDITOR FOR ITEMS */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] opacity-80">
                    {lang === 'ar' ? 'عناصر ومميزات الخدمة' : 'Caractéristiques & Services détaillés'} ({editLang})
                  </label>
                  <button 
                    onClick={() => {
                      const currentItems = (editingService.items as Record<Language, string[]>)[editLang] || [];
                      setEditingService({
                        ...editingService,
                        items: {
                          ...editingService.items as Record<Language, string[]>,
                          [editLang]: [...currentItems, '']
                        }
                      });
                    }}
                    className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <div className="space-y-3">
                  {((editingService.items as Record<Language, string[]>)[editLang] || []).map((item, idx) => (
                    <div key={idx} className="flex gap-2">
                       <input
                        type="text"
                        className={`flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:border-primary/30 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                        value={item}
                        onChange={e => {
                          const newItems = [...(editingService.items as Record<Language, string[]>)[editLang]];
                          newItems[idx] = e.target.value;
                          setEditingService({
                            ...editingService,
                            items: { ...editingService.items as Record<Language, string[]>, [editLang]: newItems }
                          });
                        }}
                      />
                      <button 
                        onClick={() => {
                          const newItems = (editingService.items as Record<Language, string[]>)[editLang].filter((_, i) => i !== idx);
                          setEditingService({
                            ...editingService,
                            items: { ...editingService.items as Record<Language, string[]>, [editLang]: newItems }
                          });
                        }}
                        className="p-3 text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  {((editingService.items as Record<Language, string[]>)[editLang] || []).length === 0 && (
                    <div className="text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Aucun élément</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className={`p-8 pt-4 border-t border-slate-100 flex gap-4 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <button
                onClick={handleSaveService}
                className="flex-1 bg-primary text-white font-black px-10 py-4 rounded-2xl text-[11px] uppercase tracking-[0.3em] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {t.dashboard.common.save}
              </button>
              <button
                onClick={() => { setServiceModalOpen(false); setEditingService(null); }}
                className="px-10 py-4 border border-slate-200 text-slate-400 font-black rounded-2xl text-[11px] uppercase tracking-[0.3em] hover:bg-slate-50 hover:text-slate-600 transition-all"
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
            <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.services_mgr}</h2>
            <p className="amiri-font text-slate-400 text-sm mt-1">{lang === 'ar' ? 'إدارة كتالوج الخدمات والحلول الرقمية.' : 'Architect the global service catalog and digital solutions.'}</p>
          </div>
          <button
            onClick={() => openServiceEditor()}
            className={`flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <Plus size={18} /> {t.dashboard.common.add_service}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {(services || []).length === 0 && (
            <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
              <p className="text-slate-300 font-black uppercase tracking-widest text-xs">{t.dashboard.common.no_data}</p>
            </div>
          )}
          {(services || []).map(s => (
            <div key={s.id} className={`p-6 bg-slate-50 border border-slate-100 rounded-[2rem] flex justify-between items-center hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all group ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-14 h-14 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Monitor size={20} />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-base tracking-tight">{(s.title as Record<Language, string>)[lang] || s.title.fr}</h4>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">ID: {s.id}</p>
                </div>
              </div>
              <div className={`flex gap-2 ${isRtl ? 'mr-4' : 'ml-4'}`}>
                <button onClick={() => openServiceEditor(s)} className="p-3 bg-white text-primary rounded-xl hover:bg-primary hover:text-white shadow-sm transition-all border border-slate-200">
                  <FileEdit size={16} />
                </button>
                <button 
                  onClick={() => { 
                    if (window.confirm(isRtl ? 'هل تريد حذف هذه الخدمة؟' : 'Supprimer ce service ?')) {
                      console.log(`🗑️ Deleting service: ${s.id}`);
                      handleDeleteService(s.id); 
                    }
                  }} 
                  className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all border border-red-100"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default GestionnaireServices;
