
import React, { useState, useEffect } from 'react';
import { Layout, Save, Image as ImageIcon, Type, Globe, Loader2, CheckCircle, Shield, Upload } from 'lucide-react';
import { SiteData, Language } from '../../types';

interface HeaderManagerProps {
  siteData: SiteData;
  onUpdateSiteData: (newData: SiteData) => void;
  lang: Language;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
}

const GestionnaireEnTete: React.FC<HeaderManagerProps> = ({ siteData, onUpdateSiteData, lang, handleFileUpload, uploading }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [localSettings, setLocalSettings] = useState(siteData.globalSettings || {
    siteTitle: { fr: 'CNI', ar: 'المركز الوطني للإعلامية', en: 'CNI' },
    siteSubtitle: { fr: 'Tunisie', ar: 'تونس', en: 'Tunisia' },
    siteLogo: '/assets/images/logo/cni_logo.png',
    contactPhone: '',
    contactEmail: '',
    address: { fr: '', ar: '', en: '' },
    republiqueTunisienne: { fr: 'République Tunisienne', ar: 'الجمهورية التونسية', en: 'Republic of Tunisia' },
    ministereTechnologie: { fr: 'Ministère des Technologies de la Communication', ar: 'وزارة تكنولوجيات الاتصال', en: 'Ministry of Communication Technologies' },
    drapeauUrl: '/assets/images/partenaire/tunisia-flag.svg'
  });
  
  const [editLang, setEditLang] = useState<Language>(lang);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (siteData.globalSettings) {
      setLocalSettings(siteData.globalSettings);
    }
  }, [siteData.globalSettings]);

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus('idle');
    
    try {
      const updatedData = {
        ...siteData,
        globalSettings: localSettings
      };
      
      await onUpdateSiteData(updatedData);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  const updateText = (field: 'siteTitle' | 'siteSubtitle' | 'address' | 'republiqueTunisienne' | 'ministereTechnologie', val: string) => {
    setLocalSettings({
      ...localSettings,
      [field]: {
        ...(localSettings[field] || { fr: '', ar: '', en: '' }),
        [editLang]: val
      }
    });
  };

  const isRtl = editLang === 'ar';

  return (
    <div className="space-y-8 animate-reveal">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-inner">
            <Layout size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Gestion de l'En-tête</h2>
            <p className="text-slate-400 font-medium mt-1">Configurez l'identité visuelle et les infos de contact globales</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['fr', 'en', 'ar'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setEditLang(l)}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {l}
              </button>
            ))}
          </div>
          
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`btn-premium !py-3 !px-6 flex items-center gap-2 ${saveStatus === 'success' ? 'bg-emerald-600' : ''}`}
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : saveStatus === 'success' ? <CheckCircle size={18} /> : <Save size={18} />}
            <span>{isSaving ? 'Enregistrement...' : saveStatus === 'success' ? 'Enregistré' : 'Enregistrer'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Identity Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-primary/10 transition-colors"></div>

            {/* ── Section Identité Institutionnelle ── */}
            <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-5">
              <Shield className="text-primary" size={22} />
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Bandeau Officiel (Top Bar)</h3>
            </div>

            <div className="space-y-6 mb-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    République ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={localSettings.republiqueTunisienne?.[editLang] || ''}
                    onChange={(e) => updateText('republiqueTunisienne', e.target.value)}
                    className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none ${isRtl ? 'text-right' : ''}`}
                    placeholder="Ex: République Tunisienne"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Ministère ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={localSettings.ministereTechnologie?.[editLang] || ''}
                    onChange={(e) => updateText('ministereTechnologie', e.target.value)}
                    className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none ${isRtl ? 'text-right' : ''}`}
                    placeholder="Ex: Ministère des Technologies..."
                  />
                </div>
              </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    <ImageIcon size={13} /> Photo du Drapeau
                  </label>
                  <div className="flex gap-3 items-center">
                    <input
                      type="text"
                      value={localSettings.drapeauUrl || ''}
                      onChange={(e) => setLocalSettings({ ...localSettings, drapeauUrl: e.target.value })}
                      className="flex-1 bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none"
                      placeholder="/assets/images/partenaire/tunisia-flag.svg"
                    />
                    {handleFileUpload && (
                      <label className={`cursor-pointer flex items-center gap-2 px-5 py-4 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all shrink-0 ${isUploading ? 'bg-slate-100 text-slate-400' : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'}`}>
                        {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                        {isUploading ? 'Upload...' : 'Upload'}
                        <input
                          type="file"
                          className="hidden"
                          accept="image/*"
                          disabled={isUploading}
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setIsUploading(true);
                            const url = await handleFileUpload(file);
                            setIsUploading(false);
                            if (url) setLocalSettings({ ...localSettings, drapeauUrl: url });
                          }}
                        />
                      </label>
                    )}
                    <div className="w-16 h-10 bg-slate-100 rounded-xl border-2 border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                      {localSettings.drapeauUrl
                        ? <img src={localSettings.drapeauUrl} alt="Drapeau" className="w-full h-full object-cover" />
                        : <ImageIcon className="text-slate-300" size={18} />}
                    </div>
                  </div>
                  
                  {/* Taille du Drapeau */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-[9px] font-black text-slate-400 uppercase">Largeur Drapeau: {localSettings.drapeauWidth || 24}px</label>
                      </div>
                      <input 
                        type="range" min="10" max="100" 
                        value={localSettings.drapeauWidth || 24} 
                        onChange={e => setLocalSettings({...localSettings, drapeauWidth: parseInt(e.target.value)})}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" 
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-[9px] font-black text-slate-400 uppercase">Hauteur Drapeau: {localSettings.drapeauHeight || 16}px</label>
                      </div>
                      <input 
                        type="range" min="10" max="100" 
                        value={localSettings.drapeauHeight || 16} 
                        onChange={e => setLocalSettings({...localSettings, drapeauHeight: parseInt(e.target.value)})}
                        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" 
                      />
                    </div>
                  </div>
                </div>
            </div>

            {/* ── Section Identité du Site ── */}
            <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-5">
              <Type className="text-primary" size={22} />
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Identité du Site</h3>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    Titre du Site ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={localSettings.siteTitle?.[editLang] || ''}
                    onChange={(e) => updateText('siteTitle', e.target.value)}
                    className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none ${isRtl ? 'text-right' : ''}`}
                    placeholder="Ex: CNI Tunisie"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    Sous-titre ({editLang.toUpperCase()})
                  </label>
                  <input
                    type="text"
                    value={localSettings.siteSubtitle?.[editLang] || ''}
                    onChange={(e) => updateText('siteSubtitle', e.target.value)}
                    className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none ${isRtl ? 'text-right' : ''}`}
                    placeholder="Ex: National Center"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <ImageIcon size={14} /> URL du Logo du Site
                </label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={localSettings.siteLogo || ''}
                    onChange={(e) => setLocalSettings({...localSettings, siteLogo: e.target.value})}
                    className="flex-1 bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 px-6 text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none"
                    placeholder="https://example.com/logo.png"
                  />
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl border border-slate-200 flex items-center justify-center overflow-hidden">
                    {localSettings.siteLogo ? (
                      <img src={localSettings.siteLogo} alt="Preview" className="w-full h-full object-contain" />
                    ) : (
                      <ImageIcon className="text-slate-300" />
                    )}
                  </div>
                </div>
                
                {/* Taille du Logo */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-[9px] font-black text-slate-400 uppercase">Largeur Logo: {localSettings.logoWidth || 56}px</label>
                    </div>
                    <input 
                      type="range" min="20" max="300" 
                      value={localSettings.logoWidth || 56} 
                      onChange={e => setLocalSettings({...localSettings, logoWidth: parseInt(e.target.value)})}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" 
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-[9px] font-black text-slate-400 uppercase">Hauteur Logo: {localSettings.logoHeight || 56}px</label>
                    </div>
                    <input 
                      type="range" min="20" max="300" 
                      value={localSettings.logoHeight || 56} 
                      onChange={e => setLocalSettings({...localSettings, logoHeight: parseInt(e.target.value)})}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Preview Card */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl sticky top-8 text-white">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-8 flex items-center gap-2">
                <Globe size={14} /> Aperçu de l'identité
              </h4>
              
              <div className="flex flex-col items-center gap-6 py-10 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-md">
                <div className="w-24 h-24 bg-white rounded-[2rem] p-4 shadow-2xl flex items-center justify-center">
                   {localSettings.siteLogo ? (
                     <img src={localSettings.siteLogo} alt="Logo" className="w-full h-full object-contain" />
                   ) : (
                     <ImageIcon size={40} className="text-slate-200" />
                   )}
                </div>
                <div className="text-center space-y-2">
                  <h5 className="text-3xl font-black tracking-tighter uppercase italic">{localSettings.siteTitle?.[lang] || 'CNI'}</h5>
                  <p className="text-xs font-black uppercase tracking-[0.4em] text-primary">{localSettings.siteSubtitle?.[lang] || 'Tunisie'}</p>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 text-center">
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">Ces informations seront visibles par tous les utilisateurs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionnaireEnTete;
