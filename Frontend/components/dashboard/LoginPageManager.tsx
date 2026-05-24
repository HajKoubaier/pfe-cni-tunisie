
import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Globe, 
  Image as ImageIcon, 
  Type, 
  Check, 
  Save, 
  Eye, 
  EyeOff,
  Layout,
  Smartphone,
  Monitor,
  CheckCircle
} from 'lucide-react';
import { Language, SiteData, LoginConfig } from '../../types';

interface Props {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  handleFileUpload?: (file: File) => Promise<string | null>;
  uploading?: boolean;
}

const DEFAULT_CONFIG: LoginConfig = {
  title: { fr: 'Connexion', ar: 'تسجيل الدخول', en: 'Login' },
  subtitle: { fr: 'Accédez à votre espace sécurisé', ar: 'الولوج إلى فضاءكم المؤمن', en: 'Access your secure space' },
  welcomeTitle: { fr: 'Bon retour parmi nous', ar: 'مرحباً بعودتكم', en: 'Welcome back' },
  welcomeText: { fr: 'Votre point d\'accès unifié pour les services administratifs numériques.', ar: 'بوابتكم الموحدة للولوج الآمن إلى الخدمات الإدارية الرقمية.', en: 'Your unified access point for digital administrative services.' },
  brandName: 'E-CNI Portal',
  logo: '/assets/images/cni_logo.png',
  showRegister: true
};

const LoginPageManager: React.FC<Props> = ({ siteData, lang, onUpdateSiteData, handleFileUpload, uploading }) => {
  const [config, setConfig] = useState<LoginConfig>(siteData.loginConfig || DEFAULT_CONFIG);
  const [isSaving, setIsSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);

  // Sync with MongoDB data when siteData is refreshed
  useEffect(() => {
    if (siteData.loginConfig) {
      setConfig(siteData.loginConfig);
    }
  }, [siteData.loginConfig]);

  const isRtl = lang === 'ar';

  const handleSave = async () => {
    setIsSaving(true);
    setSavedOk(false);
    await onUpdateSiteData({ ...siteData, loginConfig: config });
    setIsSaving(false);
    setSavedOk(true);
    setTimeout(() => setSavedOk(false), 3000);
  };

  return (
    <div className="space-y-12 animate-reveal" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="flex justify-between items-end gap-6 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 space-y-3">
          <h2 className="text-3xl font-black text-[#002b5c] uppercase tracking-tighter">
            {isRtl ? 'إعدادات صفحة الدخول' : 'Gestion Page Login'}
          </h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
            {isRtl ? 'تخصيص العبارات، الشعارات والمظهر البصري لصفحة الولوج.' : 'Personnalisez les textes, logos et visuels de la page d\'authentification.'}
          </p>
        </div>
        <button 
          onClick={handleSave} 
          disabled={isSaving}
          className={`relative z-10 text-white px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center gap-3 disabled:opacity-50 ${savedOk ? 'bg-emerald-600 shadow-emerald-600/20' : 'bg-primary shadow-primary/20'}`}
        >
          {isSaving 
            ? <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
            : savedOk ? <CheckCircle size={18} /> : <Save size={18} />
          }
          {savedOk ? (isRtl ? 'تم الحفظ!' : 'ENREGISTRÉ !') : (isRtl ? 'حفظ الإعدادات' : 'ENREGISTRER')}
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Settings Column */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Identity & Branding */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
              <Layout size={16} /> {isRtl ? 'الهوية والشعار' : 'Branding & Identité'}
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">Logo Login</label>
                <div className="aspect-square bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex items-center justify-center p-8 group relative overflow-hidden">
                   <img src={config.logo} alt="Logo" className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform" />
                   {handleFileUpload && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <label className="cursor-pointer p-3 bg-white text-primary rounded-xl hover:bg-primary hover:text-white transition-all">
                          <ImageIcon size={20} />
                          <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file);
                              if (url) setConfig({ ...config, logo: url });
                            }
                          }} />
                        </label>
                      </div>
                   )}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">Nom de la Marque</label>
                  <input 
                    type="text" 
                    value={config.brandName} 
                    onChange={e => setConfig({ ...config, brandName: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:bg-white"
                  />
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{isRtl ? 'إتاحة التسجيل' : 'Activer Inscription'}</p>
                      <p className="text-[9px] text-slate-400 uppercase">{isRtl ? 'إظهار زر إنشاء حساب' : 'Afficher bouton Register'}</p>
                   </div>
                   <button 
                    onClick={() => setConfig({ ...config, showRegister: !config.showRegister })}
                    className={`w-12 h-6 rounded-full transition-all relative ${config.showRegister ? 'bg-primary' : 'bg-slate-300'}`}
                   >
                     <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isRtl ? (config.showRegister ? 'left-1' : 'right-1') : (config.showRegister ? 'right-1' : 'left-1')}`} />
                   </button>
                </div>
              </div>
            </div>
          </div>

          {/* Texts & Multilingual */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-10">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
              <Type size={16} /> {isRtl ? 'النصوص والعبارات' : 'Textes & Messages'}
            </h3>

            <div className="space-y-8">
              {/* Login Title */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                   <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-black text-[10px]">FR</div>
                   <input 
                    type="text" 
                    placeholder="Titre Connexion (ex: Bienvenue)" 
                    value={config.title.fr} 
                    onChange={e => setConfig({ ...config, title: { ...config.title, fr: e.target.value }})}
                    className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:bg-white"
                   />
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-black text-[10px]">AR</div>
                   <input 
                    type="text" 
                    dir="rtl"
                    placeholder="العنوان (مثال: مرحباً بك)" 
                    value={config.title.ar} 
                    onChange={e => setConfig({ ...config, title: { ...config.title, ar: e.target.value }})}
                    className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm outline-none focus:bg-white text-right"
                   />
                </div>
              </div>

              <hr className="border-slate-50" />

              {/* Welcome Column Texts */}
              <div className="space-y-6">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">Message de Bienvenue (Colonne Gauche)</label>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <p className="text-[9px] font-black text-slate-300 uppercase ml-2">Français</p>
                    <input 
                      type="text" 
                      value={config.welcomeTitle.fr} 
                      onChange={e => setConfig({ ...config, welcomeTitle: { ...config.welcomeTitle, fr: e.target.value }})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-xs outline-none focus:bg-white"
                    />
                    <textarea 
                      rows={3}
                      value={config.welcomeText.fr} 
                      onChange={e => setConfig({ ...config, welcomeText: { ...config.welcomeText, fr: e.target.value }})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-medium text-xs outline-none focus:bg-white resize-none"
                    />
                  </div>
                  <div className="space-y-3">
                    <p className="text-[9px] font-black text-slate-300 uppercase mr-2 text-right">العربية</p>
                    <input 
                      type="text" 
                      dir="rtl"
                      value={config.welcomeTitle.ar} 
                      onChange={e => setConfig({ ...config, welcomeTitle: { ...config.welcomeTitle, ar: e.target.value }})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-black text-sm outline-none focus:bg-white text-right"
                    />
                    <textarea 
                      rows={3}
                      dir="rtl"
                      value={config.welcomeText.ar} 
                      onChange={e => setConfig({ ...config, welcomeText: { ...config.welcomeText, ar: e.target.value }})}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-medium text-sm outline-none focus:bg-white resize-none text-right"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-5">
           <div className="sticky top-8 space-y-6">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-3 ml-4">
                <Monitor size={14} /> Aperçu en temps réel
              </h3>
              
              <div className="bg-slate-900 rounded-[3.5rem] p-2 shadow-2xl border-4 border-slate-800 relative overflow-hidden">
                 <div className="aspect-[4/3] rounded-[3rem] bg-slate-900 overflow-hidden relative flex">
                    {/* Welcome Side */}
                    <div className="w-1/2 p-8 border-r border-white/5 flex flex-col justify-between">
                       <div className="flex items-center gap-2">
                          <img src={config.logo} className="w-8 h-8 bg-white rounded-lg p-1" />
                          <span className="text-white font-black text-xs">{config.brandName}</span>
                       </div>
                       <div className="space-y-2">
                          <h4 className="text-white font-black text-xl leading-tight">{config.welcomeTitle[lang]}</h4>
                          <p className="text-slate-400 text-[8px] leading-relaxed line-clamp-2">{config.welcomeText[lang]}</p>
                       </div>
                       <div className="h-1 w-10 bg-primary rounded-full"></div>
                    </div>
                    {/* Form Side */}
                    <div className="w-1/2 bg-white p-8 flex flex-col justify-center gap-6">
                       <div className="space-y-1">
                          <h4 className="text-slate-900 font-black text-sm uppercase">{config.title[lang]}</h4>
                          <p className="text-slate-400 text-[8px]">{config.subtitle[lang]}</p>
                       </div>
                       <div className="space-y-3">
                          <div className="h-8 bg-slate-50 rounded-lg"></div>
                          <div className="h-8 bg-slate-50 rounded-lg"></div>
                          <div className="h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                             <div className="h-1 w-12 bg-white/20 rounded-full"></div>
                          </div>
                       </div>
                       {config.showRegister && <p className="text-[6px] text-center text-primary font-black uppercase">S'INSCRIRE</p>}
                    </div>
                 </div>
              </div>

              <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex items-center gap-6">
                 <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                    <Lock size={20} />
                 </div>
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-blue-900 uppercase tracking-tight">{isRtl ? 'الأمان والسرية' : 'Sécurité & Confidentialité'}</p>
                    <p className="text-[9px] text-blue-600/70">{isRtl ? 'هذه الإعدادات محفوظة في قاعدة بيانات مشفرة.' : 'Ces paramètres sont persistés de manière sécurisée.'}</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPageManager;
