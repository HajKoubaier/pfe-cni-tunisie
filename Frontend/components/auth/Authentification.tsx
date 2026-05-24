import React, { useState, useEffect } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Info, AlertCircle, Loader2, Eye, EyeOff, Globe, User, CheckCircle2 } from 'lucide-react';
import { AppView, User as UserType, Language } from '../../types';
import { translations } from '../../translations';
import { ROLE_CREDENTIALS, demoUsers } from '../../src/data/authData';

interface AuthProps {
  setView: (view: AppView) => void;
  onLogin: (user: UserType) => void;
  lang: Language;
  onLangChange?: (lang: Language) => void;
  prefillRole?: string;
  siteData?: any;
}

const Authentification: React.FC<AuthProps> = ({ setView, onLogin, lang, onLangChange, prefillRole, siteData }) => {
  // --- ÉTATS ---
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const t = translations[lang];
  const authT = t.auth;
  const isRtl = lang === 'ar';

  const handleAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const body = mode === 'login' ? { email, password } : { fullName, email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (response.ok && (data.success || mode === 'register')) {
        if (mode === 'register') {
          setSuccess(lang === 'ar' ? 'تم إنشاء الحساب بنجاح! يمكنك الآن الدخول.' : 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
          setMode('login');
          setIsLoading(false);
        } else {
          localStorage.setItem('cni_user', JSON.stringify(data.user));
          localStorage.setItem('cni_token', data.token);
          onLogin(data.user);
        }
      } else {
        setError(data.error || (lang === 'ar' ? 'حدث خطأ ما' : 'Une erreur est survenue'));
        setIsLoading(false);
      }
    } catch (err) {
      setError(lang === 'ar' ? 'خطأ في الاتصال بالخادم' : 'Erreur de connexion au serveur');
      setIsLoading(false);
    }
  };

  const loginConfig = siteData?.loginConfig || {
    title: { fr: 'Connexion', ar: 'تسجيل الدخول', en: 'Login' },
    subtitle: { fr: 'Accédez à votre espace sécurisé', ar: 'الولوج إلى فضاءكم المؤمن', en: 'Access your secure space' },
    welcomeTitle: { fr: 'Bon retour parmi nous', ar: 'مرحباً بعودتكم', en: 'Welcome back' },
    welcomeText: { fr: 'Votre point d\'accès unifié pour les services administratifs numériques.', ar: 'بوابتكم الموحدة للولوج الآمن إلى الخدمات الإدارية الرقمية.', en: 'Your unified access point for digital administrative services.' },
    brandName: 'E-CNI Portal',
    logo: '/assets/images/cni_logo.png',
    showRegister: true
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 zellige-pattern opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-blue-900/20"></div>
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <div className="absolute top-8 right-8 z-50 flex gap-2 bg-white/5 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10">
        {(['fr', 'en'] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => onLangChange?.(l)}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${lang === l ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 shadow-2xl overflow-hidden relative z-10 animate-reveal">
        
        {/* Left Side: Branding & Welcome */}
        <div className="p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="absolute inset-0 geometric-pattern opacity-5"></div>
          
          <div className={`flex items-center gap-5 relative z-10 cursor-pointer group ${isRtl ? 'flex-row-reverse' : ''}`} onClick={() => setView('home')}>
            <div className="w-16 h-16 bg-white rounded-2xl p-2 shadow-xl group-hover:scale-110 transition-transform">
              <img src={loginConfig.logo || "/assets/images/cni_logo.png"} alt="CNI" className="w-full h-full object-contain" />
            </div>
            <div className={`flex flex-col ${isRtl ? 'text-right' : 'text-left'}`}>
              <span className="text-2xl font-black text-white tracking-tighter">{loginConfig.brandName || "E-CNI"}</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Portal Hub</span>
            </div>
          </div>

          <div className={`space-y-6 relative z-10 my-12 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
              {mode === 'login' 
                ? (loginConfig.welcomeTitle[lang] || (lang === 'ar' ? 'مرحباً بعودتكم' : 'Bon retour parmi nous'))
                : (lang === 'ar' ? 'انضم إلينا اليوم' : 'Rejoignez-nous aujourd\'hui')}
            </h1>
            <p className="amiri-font text-slate-400 text-lg leading-relaxed max-w-sm">
              {loginConfig.welcomeText[lang] || (lang === 'ar' 
                ? 'بوابتكم الموحدة للولوج الآمن إلى الخدمات الإدارية الرقمية بكل سهولة واحترافية.' 
                : 'Votre point d\'accès unifié pour les services administratifs numériques de pointe.')}
            </p>
          </div>

          <div className="flex items-center gap-4 text-white/40 text-[10px] font-black uppercase tracking-widest relative z-10">
            <ShieldCheck size={16} className="text-primary" />
            <span>Secured by CNI Intelligence</span>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-12 lg:p-16 bg-white flex flex-col justify-center">
          <div className="space-y-8">
            <div className={`flex justify-between items-end ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className={isRtl ? 'text-right' : 'text-left'}>
                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">
                  {mode === 'login' ? (loginConfig.title[lang] || authT.title) : (lang === 'ar' ? 'إنشاء حساب' : 'Créer un compte')}
                </h2>
                <p className="text-slate-400 font-medium mt-1">
                  {mode === 'login' ? (loginConfig.subtitle[lang] || authT.subtitle) : (lang === 'ar' ? 'أدخل بياناتك للبدء' : 'Entrez vos détails pour commencer')}
                </p>
              </div>
              {loginConfig.showRegister !== false && (
                <button 
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-primary font-black text-[10px] uppercase tracking-widest hover:underline pb-1"
                >
                  {mode === 'login' 
                    ? (lang === 'ar' ? 'تسجيل جديد' : 'S\'INSCRIRE')
                    : (lang === 'ar' ? 'لديك حساب؟' : 'DÉJÀ INSCRIT ?')}
                </button>
              )}
            </div>

            {error && (
              <div className={`bg-red-50 border-r-4 border-red-500 p-4 rounded-xl flex gap-3 items-center animate-shake ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <AlertCircle className="text-red-500 shrink-0" size={18} />
                <p className="text-xs font-bold text-red-700">{error}</p>
              </div>
            )}

            {success && (
              <div className={`bg-emerald-50 border-r-4 border-emerald-500 p-4 rounded-xl flex gap-3 items-center animate-bounce-in ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                <CheckCircle2 className="text-emerald-500 shrink-0" size={18} />
                <p className="text-xs font-bold text-emerald-700">{success}</p>
              </div>
            )}

            <form onSubmit={handleAction} className="space-y-5">
              {mode === 'register' && (
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : ''}`}>Nom Complet</label>
                  <div className="relative group">
                    <div className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors`}>
                      <User size={18} />
                    </div>
                    <input 
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-6 text-right' : 'pl-12 pr-6'} text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none`}
                      placeholder={lang === 'ar' ? 'الاسم واللقب' : 'Ex: Ahmed Ben Salah'}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block ${isRtl ? 'text-right' : ''}`}>{authT.email_label}</label>
                <div className="relative group">
                  <div className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors`}>
                    <Mail size={18} />
                  </div>
                  <input 
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-6 text-right' : 'pl-12 pr-6'} text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none`}
                    placeholder="email@cni.tn"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{authT.pwd_label}</label>
                  {mode === 'login' && <button type="button" className="text-[9px] font-black text-primary hover:underline">{authT.forgot_pwd}</button>}
                </div>
                <div className="relative group">
                  <div className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors`}>
                    <Lock size={18} />
                  </div>
                  <input 
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full bg-slate-50 border-2 border-slate-50 rounded-2xl py-4 ${isRtl ? 'pr-12 pl-12 text-right' : 'pl-12 pr-12'} text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none`}
                    placeholder="••••••••"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute ${isRtl ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-slate-300 hover:text-primary`}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-16 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl hover:bg-primary transition-all flex items-center justify-center gap-3 active:scale-95 disabled:bg-slate-200"
              >
                {isLoading ? <Loader2 className="animate-spin" size={20} /> : (
                  <>
                    {mode === 'login' ? authT.login_btn : (lang === 'ar' ? 'إنشاء حسابي' : 'CRÉER MON COMPTE')}
                    <ArrowRight size={18} className={isRtl ? 'rotate-180' : ''} />
                  </>
                )}
              </button>
            </form>

            <div className="pt-6 border-t border-slate-100 flex flex-col items-center gap-4">
               <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Connect with official ID</p>
               <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center grayscale hover:grayscale-0 cursor-pointer transition-all">
                    <img src="/assets/images/portal/tuntrust.png" className="w-6 h-6 object-contain" alt="TunTrust" onError={(e) => (e.currentTarget.style.display = 'none')} />
                    <ShieldCheck className="text-slate-200" size={20} />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center grayscale hover:grayscale-0 cursor-pointer transition-all">
                    <Globe className="text-slate-200" size={20} />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Authentification;
