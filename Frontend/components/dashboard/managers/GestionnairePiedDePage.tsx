import React, { useState } from 'react';
import { Plus, X, Upload, CheckCircle2, Link as LinkIcon, Trash2, Sparkles, Languages, ImageIcon, Loader2 } from 'lucide-react';
import { Language, SiteData } from '../../../types';
import TranslateButton from '../TranslateButton';

interface GestionnairePiedDePageProps {
  siteData: SiteData;
  onUpdateSiteData: (data: SiteData) => void;
  lang: Language;
  t: any;
  notifyAction?: (action: string, target: string, details: string) => void;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
}

const GestionnairePiedDePage: React.FC<GestionnairePiedDePageProps> = ({ 
  siteData, 
  onUpdateSiteData, 
  lang, 
  t, 
  notifyAction,
  handleFileUpload,
  uploading
}) => {
  const isRtl = lang === 'ar';
  // Fallback si jamais `siteData.footer` n'existe pas en db (bien qu'on l'ait ajouté)
  const defaultFooter = {
    description: { fr: '', ar: '', en: '' },
    address: { fr: '', ar: '', en: '' },
    phone: '',
    email: '',
    socialLinks: [],
    usefulLinks: [],
    certifications: [
      { id: 'iso', url: '/assets/images/iso_logo.png', label: { fr: 'Certification ISO', ar: 'شهادة ISO', en: 'ISO Certification' } },
      { id: 'qr', url: '/assets/images/qr_code.png', label: { fr: 'QR Code', ar: 'رمز QR', en: 'QR Code' } }
    ],
    weather: {
      visible: true,
      city: 'Tunis'
    }
  };
  
  // Migration logic if coming from old object format
  const initialFooter = siteData.footer || defaultFooter;
  if (initialFooter.certifications && !Array.isArray(initialFooter.certifications)) {
    const oldCerts = initialFooter.certifications as any;
    initialFooter.certifications = [
      { id: 'iso', url: oldCerts.iso || '/assets/images/iso_logo.png', label: { fr: 'Certification ISO', ar: 'شهادة ISO', en: 'ISO Certification' } },
      { id: 'qr', url: oldCerts.qr || '/assets/images/qr_code.png', label: { fr: 'QR Code', ar: 'رمز QR', en: 'QR Code' } }
    ];
  }
  
  const [footerState, setFooterState] = useState<any>({
    ...defaultFooter,
    ...initialFooter,
    weather: initialFooter.weather || defaultFooter.weather
  });
  const [editLang, setEditLang] = useState<Language>(lang);

  const handleChange = (field: string, value: any, isLocalized = true) => {
    if (isLocalized) {
      setFooterState({
        ...footerState,
        [field]: { ...footerState[field], [editLang]: value }
      });
    } else {
      setFooterState({ ...footerState, [field]: value });
    }
  };

  const handleSave = () => {
    onUpdateSiteData({
      ...siteData,
      footer: footerState
    });
    if (notifyAction) notifyAction('update', 'Pied de page', 'a mis à jour les informations du pied de page');
    alert(t.dashboard.common.success_save || "Modifications sauvegardées avec succès !");
  };

  const handleUploadImage = async (file: File, index: number) => {
    try {
      let url = null;
      if (handleFileUpload) {
        url = await handleFileUpload(file);
      } else {
        const { uploadFile } = await import('../../../src/utils/api');
        const result = await uploadFile(file);
        if (result.ok) url = result.url;
        else alert(result.error);
      }

      if (url) {
        const updatedCerts = [...(footerState.certifications || [])];
        updatedCerts[index] = { ...updatedCerts[index], url };
        setFooterState({
          ...footerState,
          certifications: updatedCerts
        });
      } else {
         alert("Erreur upload");
      }
    } catch (e) {
      alert("Erreur réseau lors de l'upload");
    }
  };

  const addCertification = () => {
    const newCert = {
      id: `cert-${Date.now()}`,
      url: '/assets/images/iso_logo.png',
      label: { fr: 'Nouveau Logo', ar: 'شعار جديد', en: 'New Logo' }
    };
    setFooterState({
      ...footerState,
      certifications: [...(footerState.certifications || []), newCert]
    });
  };

  const removeCertification = (index: number) => {
    const updated = [...(footerState.certifications || [])];
    updated.splice(index, 1);
    setFooterState({ ...footerState, certifications: updated });
  };

  const updateCertLabel = (index: number, val: string, targetLang?: Language) => {
    const updated = [...(footerState.certifications || [])];
    updated[index].label = { 
      ...(updated[index].label || { fr: '', ar: '', en: '' }), 
      [targetLang || editLang]: val 
    };
    setFooterState({ ...footerState, certifications: updated });
  };

  // --- Gestion des Liens Utiles ---
  const addUsefulLink = () => {
    setFooterState({
      ...footerState,
      usefulLinks: [...(footerState.usefulLinks || []), { label: { fr: 'Nouveau lien', ar: 'رابط جديد', en: 'New Link' }, url: '' }]
    });
  };
  const updateUsefulLink = (index: number, field: 'label' | 'url', value: string) => {
    const updated = [...footerState.usefulLinks];
    if (field === 'label') {
      updated[index].label[editLang] = value;
    } else {
      updated[index].url = value;
    }
    setFooterState({ ...footerState, usefulLinks: updated });
  };
  const removeUsefulLink = (index: number) => {
    const updated = [...footerState.usefulLinks];
    updated.splice(index, 1);
    setFooterState({ ...footerState, usefulLinks: updated });
  };

  // --- Gestion des Réseaux Sociaux ---
  const addSocialLink = () => {
    setFooterState({
      ...footerState,
      socialLinks: [...(footerState.socialLinks || []), { platform: 'Nouveau', url: '' }]
    });
  };
  const updateSocialLink = (index: number, field: 'platform' | 'url', value: string) => {
    const updated = [...footerState.socialLinks];
    updated[index][field] = value;
    setFooterState({ ...footerState, socialLinks: updated });
  };
  const removeSocialLink = (index: number) => {
    const updated = [...footerState.socialLinks];
    updated.splice(index, 1);
    setFooterState({ ...footerState, socialLinks: updated });
  };

  return (
    <div className={`space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header with Lang switcher */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div>
           <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{lang === 'ar' ? 'إدارة أسفل الصفحة (Footer)' : 'Gestionnaire Pied de Page'}</h2>
           <p className="text-slate-400 text-sm mt-1">{lang === 'ar' ? 'تعديل المعلومات، الروابط والشهادات' : 'Modifier les informations, liens et certifications'}</p>
        </div>
        <div className="flex gap-4 items-center">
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
            <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-[#002b5c] text-white font-black px-8 py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
                <CheckCircle2 size={16} />
                {lang === 'ar' ? 'حفظ التعديلات' : 'Sauvegarder'}
            </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
          {/* Text informations */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6">
              <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight mb-4 border-b border-slate-100 pb-2">Informations Générales ({editLang})</h3>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
                <textarea
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30 min-h-[100px]"
                  value={footerState.description[editLang] || ''}
                  onChange={(e) => handleChange('description', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Adresse</label>
                <input
                  type="text"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30"
                  value={footerState.address[editLang] || ''}
                  onChange={(e) => handleChange('address', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Téléphone (International)</label>
                   <input
                     type="text"
                     className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30"
                     value={footerState.phone || ''}
                     onChange={(e) => handleChange('phone', e.target.value, false)}
                   />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email de contact</label>
                   <input
                     type="email"
                     className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30"
                     value={footerState.email || ''}
                     onChange={(e) => handleChange('email', e.target.value, false)}
                   />
                 </div>
              </div>
          </div>

          {/* Certifications / Images */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6 h-fit">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight">Images & Certifications</h3>
                  <button onClick={addCertification} className="text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg text-xs font-black uppercase flex items-center gap-1 transition-all"><Plus size={14}/> Ajouter</button>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                 {(footerState.certifications || []).map((cert: any, idx: number) => (
                    <div key={cert.id || idx} className="space-y-3 relative group">
                        <button 
                            onClick={() => removeCertification(idx)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 shadow-lg"
                        >
                            <X size={14} />
                        </button>

                        <div className="relative group w-full aspect-square border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center p-4 overflow-hidden bg-slate-50">
                            <img src={cert.url} alt="Logo" className="w-full h-full object-contain" />
                            <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                               <label className="cursor-pointer bg-white text-[#002b5c] p-3 rounded-full hover:scale-110 transition-transform">
                                  {uploading ? <Loader2 size={20} className="animate-spin" /> : <Upload size={20} />}
                                  <input type="file" className="hidden" accept="image/*" disabled={uploading} onChange={(e) => e.target.files && handleUploadImage(e.target.files[0], idx)} />
                               </label>
                            </div>
                        </div>
                        <div className="space-y-2">
                           <div className="flex items-center justify-between px-1">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Libellé ({editLang.toUpperCase()})</label>
                              <div className="flex gap-1">
                                 {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                                    <TranslateButton 
                                      key={target}
                                      text={cert.label?.[editLang] || ''}
                                      sourceLang={editLang}
                                      targetLang={target}
                                      onTranslated={(val) => updateCertLabel(idx, val, target)}
                                    />
                                 ))}
                              </div>
                           </div>
                           <input 
                               type="text"
                               placeholder="ISO, QR, Partenaire..."
                               className="w-full bg-white border border-slate-200 rounded-lg p-2 text-[10px] font-bold text-center outline-none focus:border-blue-300"
                               value={cert.label?.[editLang] || ''}
                               onChange={(e) => updateCertLabel(idx, e.target.value)}
                           />
                        </div>
                    </div>
                 ))}
                 {(footerState.certifications || []).length === 0 && (
                   <p className="col-span-2 text-center text-xs text-slate-400 italic py-8">Aucune certification définie.</p>
                 )}
              </div>
          </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
          {/* Useful links */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight">Liens Utiles ({editLang})</h3>
                  <button onClick={addUsefulLink} className="text-emerald-600 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg text-xs font-black uppercase flex items-center gap-1 transition-all"><Plus size={14}/> Ajouter</button>
              </div>
              <div className="space-y-4">
                 {footerState.usefulLinks?.map((link: any, idx: number) => (
                    <div key={idx} className="flex gap-4 items-start bg-slate-50 p-4 rounded-xl border border-slate-100 relative group">
                        <div className="space-y-3 flex-1">
                            <input 
                                type="text"
                                placeholder="Titre du lien"
                                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm font-bold outline-none"
                                value={link.label[editLang] || ''}
                                onChange={(e) => updateUsefulLink(idx, 'label', e.target.value)}
                            />
                            <div className="flex gap-2 items-center text-slate-400">
                                <LinkIcon size={14} />
                                <input 
                                    type="text"
                                    placeholder="https://..."
                                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm font-code outline-none text-[#002b5c]"
                                    value={link.url}
                                    onChange={(e) => updateUsefulLink(idx, 'url', e.target.value)}
                                />
                            </div>
                        </div>
                        <button onClick={() => removeUsefulLink(idx)} className="text-red-400 hover:text-red-600 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                        </button>
                    </div>
                 ))}
                 {(footerState.usefulLinks||[]).length === 0 && <p className="text-center text-sm text-slate-400 font-bold p-4">Aucun lien défini.</p>}
              </div>
          </div>

          {/* Social links */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-4">
                  <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight">Réseaux Sociaux (Global)</h3>
                  <button onClick={addSocialLink} className="text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-lg text-xs font-black uppercase flex items-center gap-1 transition-all"><Plus size={14}/> Ajouter</button>
              </div>
              <div className="space-y-4">
                 {footerState.socialLinks?.map((social: any, idx: number) => (
                    <div key={idx} className="flex gap-4 items-start bg-slate-50 p-4 rounded-xl border border-slate-100 relative group">
                        <div className="space-y-3 flex-1">
                            <select 
                                className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm font-bold outline-none text-[#002b5c] capitalize"
                                value={social.platform}
                                onChange={(e) => updateSocialLink(idx, 'platform', e.target.value)}
                            >
                                <option value="Facebook">Facebook</option>
                                <option value="Twitter">Twitter (X)</option>
                                <option value="Linkedin">LinkedIn</option>
                                <option value="Youtube">YouTube</option>
                                <option value="Instagram">Instagram</option>
                            </select>
                            <div className="flex gap-2 items-center text-slate-400">
                                <LinkIcon size={14} />
                                <input 
                                    type="text"
                                    placeholder="https://..."
                                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-sm font-code outline-none text-[#002b5c]"
                                    value={social.url}
                                    onChange={(e) => updateSocialLink(idx, 'url', e.target.value)}
                                />
                            </div>
                        </div>
                        <button onClick={() => removeSocialLink(idx)} className="text-red-400 hover:text-red-600 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                        </button>
                    </div>
                 ))}
                 {(footerState.socialLinks||[]).length === 0 && <p className="text-center text-sm text-slate-400 font-bold p-4">Aucun réseau défini.</p>}
              </div>
          </div>
      </div>

      {/* Weather Configuration */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-4">
              <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight">Widget Météo Dynamique</h3>
              <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{footerState.weather?.visible ? 'Activé' : 'Désactivé'}</span>
                  <button 
                    onClick={() => setFooterState({ ...footerState, weather: { ...footerState.weather, visible: !footerState.weather?.visible } })}
                    className={`w-12 h-6 rounded-full transition-all relative ${footerState.weather?.visible ? 'bg-blue-600' : 'bg-slate-200'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${footerState.weather?.visible ? (isRtl ? 'right-7' : 'left-7') : (isRtl ? 'right-1' : 'left-1')}`}></div>
                  </button>
              </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-end">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ville (Affichée)</label>
                <input
                  type="text"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 text-sm text-[#002b5c] font-bold outline-none focus:border-[#002b5c]/30"
                  value={footerState.weather?.city || 'Tunis'}
                  onChange={(e) => setFooterState({ ...footerState, weather: { ...footerState.weather, city: e.target.value } })}
                  placeholder="Tunis, Ariana, Sfax..."
                />
              </div>
              <p className="text-[10px] text-slate-400 italic">
                Ce widget utilise l'API Open-Meteo pour afficher la météo en temps réel de la Tunisie.
              </p>
          </div>
      </div>

      {/* NEW: Dynamic Footer Images */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-4">
              <h3 className="text-[#002b5c] font-black text-sm uppercase tracking-tight">
                  {lang === 'ar' ? 'الصور الديناميكية لأسفل الصفحة' : 'Images Dynamiques du Pied de Page'}
              </h3>
              <button 
                onClick={() => {
                  const newImages = [...(siteData.footerImages || []), { id: Date.now().toString(), url: '', label: { fr: '', ar: '', en: '' } }];
                  onUpdateSiteData({ ...siteData, footerImages: newImages });
                }} 
                className="text-amber-600 hover:text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg text-xs font-black uppercase flex items-center gap-1 transition-all"
              >
                <Plus size={14}/> Ajouter Image
              </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {(siteData.footerImages || []).map((img, idx) => (
              <div key={img.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4 relative group">
                <button 
                  onClick={() => {
                    const newImages = (siteData.footerImages || []).filter(i => i.id !== img.id);
                    onUpdateSiteData({ ...siteData, footerImages: newImages });
                  }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
                >
                  <X size={14} />
                </button>
                
                <div className="aspect-square bg-white rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center relative">
                  {img.url ? <img src={img.url} className="w-full h-full object-contain p-2" /> : <ImageIcon size={24} className="text-slate-300" />}
                  <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                    {uploading ? <Loader2 className="text-white animate-spin" /> : <Upload className="text-white" />}
                    <input 
                      type="file" 
                      className="hidden" 
                      disabled={uploading}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        let url = null;
                        try {
                          if (handleFileUpload) {
                            url = await handleFileUpload(file);
                          } else {
                            const { uploadFile } = await import('../../../src/utils/api');
                            const result = await uploadFile(file);
                            if (result.ok) url = result.url;
                            else alert(result.error);
                          }
                          if (url) {
                            const newImages = (siteData.footerImages || []).map(i => i.id === img.id ? { ...i, url } : i);
                            onUpdateSiteData({ ...siteData, footerImages: newImages });
                          }
                        } catch (err) {}
                      }} 
                    />
                  </label>
                </div>
                
                <input 
                  type="text"
                  placeholder="Label (fr)"
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-[10px] font-bold outline-none"
                  value={img.label[editLang] || ''}
                  onChange={(e) => {
                    const newImages = (siteData.footerImages || []).map(i => i.id === img.id ? { ...i, label: { ...i.label, [editLang]: e.target.value } } : i);
                    onUpdateSiteData({ ...siteData, footerImages: newImages });
                  }}
                />
              </div>
            ))}
            {(siteData.footerImages || []).length === 0 && (
              <div className="col-span-full py-10 text-center text-slate-400 italic text-sm">
                Aucune image dynamique ajoutée.
              </div>
            )}
          </div>
      </div>
    </div>
  );
};

export default GestionnairePiedDePage;
