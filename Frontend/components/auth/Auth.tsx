import React, { useState, useEffect } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, Info, AlertCircle, Loader2, Eye, EyeOff, Globe, User, CheckCircle2 } from 'lucide-react';
import { AppView, User as UserType, Language } from '../../types';
import { translations } from '../../translations';

interface AuthProps {
  setView: (view: AppView) => void;
  onLogin: (user: UserType) => void;
  lang: Language;
  onLangChange?: (lang: Language) => void;
}

const Auth: React.FC<AuthProps> = ({ setView, onLogin, lang, onLangChange }) => {
  // Common states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  // Registration specific states
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'citizen' | 'enterprise'>('citizen');

  // Security states
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);

  const t = translations[lang];
  const authT = t.auth;

  const sanitizeStr = (str: string) => str.replace(/[<>]/g, '').trim();

  // Load stored users from localStorage or initialize with demo users
  const getStoredUsers = (): (UserType & { password?: string })[] => {
    const stored = localStorage.getItem('cni_users_db');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    return [];
  };

  const demoUsers = [
    {
      id: 'admin-1',
      email: 'admin@cni.tn',
      password: 'admin123',
      fullName: 'Administrateur CNI',
      role: 'admin' as const,
      status: 'approved' as const,
      joinedDate: new Date().toLocaleDateString('fr-FR')
    },
    {
      id: 'user-1',
      email: 'citoyen@example.com',
      password: 'citoyen123',
      fullName: 'Citoyen Test',
      role: 'citizen' as const,
      status: 'approved' as const,
      joinedDate: new Date().toLocaleDateString('fr-FR')
    },
    {
      id: 'enterprise-1',
      email: 'entreprise@example.com',
      password: 'entreprise123',
      fullName: 'Entreprise Test',
      role: 'enterprise' as const,
      status: 'approved' as const,
      joinedDate: new Date().toLocaleDateString('fr-FR')
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (isRegisterMode) {
      handleRegister();
    } else {
      handleLogin();
    }
  };

  const handleLogin = async () => {
    // Rate Limiting Check (Local)
    if (lockoutTime && Date.now() < lockoutTime) {
      const remainingSeconds = Math.ceil((lockoutTime - Date.now()) / 1000);
      setError(`${authT.too_many_attempts || 'Trop de tentatives'}. ${remainingSeconds}s.`);
      return;
    }

    setIsLoading(true);

    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const cleanEmail = sanitizeStr(email).toLowerCase();
      const cleanPassword = password;

      // Check demo users first, then stored users
      const allUsers = [...demoUsers, ...getStoredUsers()];
      
      // Find matching user
      const matchedUser = allUsers.find(
        u => u.email === cleanEmail && u.password === cleanPassword
      );

      if (!matchedUser) {
        const newAttempts = loginAttempts + 1;
        setLoginAttempts(newAttempts);

        if (newAttempts >= 5) {
          setLockoutTime(Date.now() + 30000); // 30 second lockout
          setError(authT.lockout_msg || "Trop de tentatives infructueuses. Accès bloqué pendant 30 secondes.");
          setLoginAttempts(0);
        } else {
          setError(authT.invalid_creds || "Identifiants invalides.");
        }
        setIsLoading(false);
        return;
      }

      // Success - create user object without password
      const { password: _, ...userWithoutPassword } = matchedUser;

      localStorage.setItem('cni_user', JSON.stringify(userWithoutPassword));
      onLogin(userWithoutPassword);
      setLoginAttempts(0);
      setLockoutTime(null);
    } catch (err) {
      setError("Erreur de connexion.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setError(authT.pwd_mismatch || "Les mots de passe ne correspondent pas.");
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1200));

    try {
      const cleanEmail = sanitizeStr(email).toLowerCase();
      const storedUsers = getStoredUsers();

      // Check if email already exists (demo or stored)
      const emailExists = [...demoUsers, ...storedUsers].some(u => u.email === cleanEmail);
      if (emailExists) {
        setError("Cet email est déjà utilisé.");
        setIsLoading(false);
        return;
      }

      const newUser = {
        id: `user-${Date.now()}`,
        email: cleanEmail,
        password: password,
        fullName: sanitizeStr(fullName),
        role: role as any,
        status: 'approved' as const, // For demo purposes, we approve immediately
        joinedDate: new Date().toLocaleDateString('fr-FR')
      };

      const updatedUsers = [...storedUsers, newUser];
      localStorage.setItem('cni_users_db', JSON.stringify(updatedUsers));

      setSuccess(authT.reg_success || "Compte créé avec succès !");
      setIsRegisterMode(false);
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError("Erreur lors de la création du compte.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode);
    setError(null);
    setSuccess(null);
    setEmail('');
    setPassword('');
    setFullName('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col lg:flex-row font-sans overflow-hidden" dir={t.dir}>
      {/* Floating Language Switcher */}
      <div className={`absolute top-6 ${t.dir === 'rtl' ? 'left-6' : 'right-6'} z-50 flex gap-2 bg-white/40 backdrop-blur-xl p-1.5 rounded-2xl shadow-lg border border-white/40 hover:bg-white/60 transition-all`}>
        {(['fr', 'ar', 'en'] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => onLangChange?.(l)}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${lang === l ? 'bg-gradient-to-r from-cni-blue to-blue-600 text-white shadow-lg shadow-blue-500/30 ring-2 ring-blue-400/20' : 'text-slate-500 hover:text-cni-blue hover:bg-white/50'}`}
          >
            {l === 'ar' ? 'العربية' : l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Left Side: Info & Brand */}
      <div className="lg:w-1/2 relative overflow-hidden flex flex-col justify-between p-12 text-white min-h-[400px] lg:min-h-screen">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-cni-blue via-blue-700 to-blue-900 z-0"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] z-0 mix-blend-overlay"></div>

        {/* Orbs */}
        <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] bg-blue-400/20 rounded-full blur-[120px] animate-pulse z-0 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-[100px] animate-pulse delay-1000 z-0 pointer-events-none"></div>

        <div className="relative z-10 animate-in fade-in slide-in-from-left-4 duration-700 h-full flex flex-col justify-between">
          <div className={`flex items-center gap-5 cursor-pointer group w-fit`} onClick={() => setView('home')}>
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/10 rounded-3xl p-3 border border-white/20 flex items-center justify-center shadow-2xl backdrop-blur-md group-hover:scale-105 group-hover:bg-white/20 transition-all duration-500">
              <img src="/assets/images/cni_logo.png" alt="CNI Logo" className="w-full h-full object-contain drop-shadow-md" />
            </div>
            <div className={`flex flex-col ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
              <span className="text-2xl lg:text-3xl font-black tracking-tight leading-none mb-1 drop-shadow-sm">{authT.portal_name}</span>
              <span className="text-[10px] lg:text-xs font-bold uppercase tracking-[0.3em] text-blue-200">{authT.portal_hub}</span>
            </div>
          </div>

          <div className="max-w-lg space-y-8 lg:space-y-12 my-12 lg:my-auto">
            <h2 className="text-4xl lg:text-7xl font-black leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-200 drop-shadow-sm">
              {isRegisterMode ? authT.register_title : authT.left_title}
            </h2>
            <div className="space-y-6 lg:space-y-8">
              <div className={`flex gap-6 group ${t.dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl lg:rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/10 group-hover:border-white/30 group-hover:bg-white/15 transition-all shadow-lg">
                  <ShieldCheck size={28} className="text-cyan-300 drop-shadow-glow" />
                </div>
                <div className={`space-y-1 lg:space-y-2 ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                  <p className="text-xl lg:text-2xl font-black text-white leading-tight">{authT.security_trust}</p>
                  <p className="text-sm lg:text-base text-blue-100/70 leading-relaxed font-medium max-w-xs">{authT.left_desc1}</p>
                </div>
              </div>
              <div className={`flex gap-6 group ${t.dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl lg:rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/10 group-hover:border-white/30 group-hover:bg-white/15 transition-all shadow-lg">
                  <Globe size={28} className="text-cyan-300 drop-shadow-glow" />
                </div>
                <div className={`space-y-1 lg:space-y-2 ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                  <p className="text-xl lg:text-2xl font-black text-white leading-tight">{authT.instant_services}</p>
                  <p className="text-sm lg:text-base text-blue-100/70 leading-relaxed font-medium max-w-xs">{authT.left_desc2}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] text-blue-200/40">
            {authT.copyright}
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="lg:w-1/2 relative bg-[#f8fafc] flex items-center justify-center p-6 lg:p-12 overflow-y-auto min-h-screen">
        {/* Subtle Background Pattern for Form Side */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 top-0 w-full h-full bg-gradient-to-br from-white/0 via-white/50 to-white/0 pointer-events-none"></div>

        <div className="w-full max-w-md space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000 relative z-10 py-12 lg:py-0">
          <div className={`space-y-2 lg:space-y-4 ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>
            <h3 className="text-3xl lg:text-5xl font-black text-[#002951] tracking-tight mb-2">
              {isRegisterMode ? authT.register_title : authT.title}
            </h3>
            <p className="text-slate-500 text-sm lg:text-base font-medium leading-relaxed">
              {isRegisterMode ? authT.register_subtitle : authT.subtitle}
            </p>
          </div>

          {!isRegisterMode && (
            <div className={`bg-white/60 backdrop-blur-sm p-4 lg:p-5 rounded-3xl border border-blue-100 flex items-start gap-4 transition-all hover:bg-white hover:shadow-lg hover:shadow-blue-500/5 group ${t.dir === 'rtl' ? 'flex-row-reverse text-right' : ''}`}>
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-blue-500/30 shadow-lg shrink-0">
                <Info size={18} />
              </div>
              <div className="space-y-1">
                <p className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-blue-400">Information</p>
                <p className="text-[11px] lg:text-xs text-slate-600 font-medium leading-relaxed">
                  <strong>{authT.demo_hint.split(':')[0]}:</strong> <span className="text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-100">{authT.demo_hint.split(':')[1]}</span>
                </p>
              </div>
            </div>
          )}

          {/* Messages Display */}
          {error && (
            <div className={`bg-red-50 border-l-4 border-red-500 p-4 lg:p-5 rounded-r-2xl flex gap-4 items-start animate-in zoom-in-95 duration-300 shadow-lg shadow-red-500/10 ${t.dir === 'rtl' ? 'flex-row-reverse text-right' : ''}`}>
              <div className="p-2 bg-red-100 text-red-600 rounded-full shrink-0">
                <AlertCircle size={18} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-red-900 uppercase tracking-widest">{authT.error_title}</p>
                <p className="text-xs lg:text-sm text-red-700/80 leading-relaxed font-medium">{error}</p>
              </div>
            </div>
          )}

          {success && (
            <div className={`bg-emerald-50 border-l-4 border-emerald-500 p-4 lg:p-5 rounded-r-2xl flex gap-4 items-start animate-in zoom-in-95 duration-300 shadow-lg shadow-emerald-500/10 ${t.dir === 'rtl' ? 'flex-row-reverse text-right' : ''}`}>
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-full shrink-0">
                <CheckCircle2 size={18} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-emerald-900 uppercase tracking-widest">Succès</p>
                <p className="text-xs lg:text-sm text-emerald-700/80 leading-relaxed font-medium">{success}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6 bg-white/40 backdrop-blur-sm p-6 lg:p-8 rounded-[2.5rem] border border-white/50 shadow-xl shadow-slate-200/50">
            {isRegisterMode && (
              <>
                <div className="space-y-2">
                  <label className={`text-[10px] lg:text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ${t.dir === 'rtl' ? 'mr-2 text-right' : 'ml-2 text-left'} block`}>{authT.full_name_label}</label>
                  <div className="relative group">
                    <div className={`absolute ${t.dir === 'rtl' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-focus-within:bg-blue-500 group-focus-within:text-white transition-all duration-300`}>
                      <User size={18} />
                    </div>
                    <input
                      required
                      type="text"
                      disabled={isLoading}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-white border-2 border-slate-100 rounded-2xl lg:rounded-3xl py-4 lg:py-5 ${t.dir === 'rtl' ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6 text-left'} text-sm font-bold text-[#002951] placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all disabled:opacity-50 hover:border-slate-300`}
                      placeholder={authT.full_name_placeholder}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={`text-[10px] lg:text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ${t.dir === 'rtl' ? 'mr-2 text-right' : 'ml-2 text-left'} block`}>{authT.role_label}</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setRole('citizen')}
                      className={`py-3 lg:py-4 rounded-2xl lg:rounded-3xl text-xs font-black uppercase tracking-widest border-2 transition-all ${role === 'citizen' ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-md' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}
                    >
                      {authT.role_citizen}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('enterprise')}
                      className={`py-3 lg:py-4 rounded-2xl lg:rounded-3xl text-xs font-black uppercase tracking-widest border-2 transition-all ${role === 'enterprise' ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-md' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}
                    >
                      {authT.role_enterprise}
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2">
              <label className={`text-[10px] lg:text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ${t.dir === 'rtl' ? 'mr-2 text-right' : 'ml-2 text-left'} block`}>{authT.email_label}</label>
              <div className="relative group">
                <div className={`absolute ${t.dir === 'rtl' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-focus-within:bg-blue-500 group-focus-within:text-white transition-all duration-300`}>
                  <Mail size={18} />
                </div>
                <input
                  required
                  type="email"
                  disabled={isLoading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-white border-2 border-slate-100 rounded-2xl lg:rounded-3xl py-4 lg:py-5 ${t.dir === 'rtl' ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6 text-left'} text-sm font-bold text-[#002951] placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all disabled:opacity-50 hover:border-slate-300`}
                  placeholder={authT.email_placeholder}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className={`flex justify-between items-center px-2 ${t.dir === 'rtl' ? 'flex-row-reverse text-right' : ''}`}>
                <label className="text-[10px] lg:text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">{authT.pwd_label}</label>
                {!isRegisterMode && (
                  <button type="button" className="text-[9px] lg:text-[10px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors hover:underline decoration-2 underline-offset-4">{authT.forgot_pwd}</button>
                )}
              </div>
              <div className="relative group">
                <div className={`absolute ${t.dir === 'rtl' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-focus-within:bg-blue-500 group-focus-within:text-white transition-all duration-300`}>
                  <Lock size={18} />
                </div>
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  disabled={isLoading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-white border-2 border-slate-100 rounded-2xl lg:rounded-3xl py-4 lg:py-5 ${t.dir === 'rtl' ? 'pr-14 pl-12 text-right' : 'pl-14 pr-12 text-left'} text-sm font-bold text-[#002951] placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all disabled:opacity-50 hover:border-slate-300`}
                  placeholder={authT.pwd_placeholder}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute ${t.dir === 'rtl' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 text-slate-300 hover:text-blue-600 transition-colors p-2 hover:bg-blue-50 rounded-xl`}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {isRegisterMode && (
              <div className="space-y-2">
                <label className={`text-[10px] lg:text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] ${t.dir === 'rtl' ? 'mr-2 text-right' : 'ml-2 text-left'} block`}>{authT.confirm_pwd_label}</label>
                <div className="relative group">
                  <div className={`absolute ${t.dir === 'rtl' ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-focus-within:bg-blue-500 group-focus-within:text-white transition-all duration-300`}>
                    <Lock size={18} />
                  </div>
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    disabled={isLoading}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full bg-white border-2 border-slate-100 rounded-2xl lg:rounded-3xl py-4 lg:py-5 ${t.dir === 'rtl' ? 'pr-14 pl-6 text-right' : 'pl-14 pr-6 text-left'} text-sm font-bold text-[#002951] placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all disabled:opacity-50 hover:border-slate-300`}
                    placeholder={authT.pwd_placeholder}
                  />
                </div>
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full h-14 lg:h-16 bg-gradient-to-r from-[#0055a4] to-[#003f7a] text-white font-black rounded-2xl lg:rounded-3xl shadow-xl shadow-blue-900/20 hover:shadow-2xl hover:shadow-blue-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:scale-100 disabled:bg-slate-200 disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none flex items-center justify-center gap-3 group border border-white/20 ${t.dir === 'rtl' ? 'flex-row-reverse' : ''}`}
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    <span className="uppercase tracking-[0.2em] text-[10px] lg:text-xs">{isRegisterMode ? authT.register_btn : authT.login_btn}</span>
                    <ArrowRight size={18} className={`transition-transform ${t.dir === 'rtl' ? 'rotate-180 group-hover:-translate-x-2' : 'group-hover:translate-x-2'}`} />
                  </>
                )}
              </button>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={toggleMode}
                className="text-[10px] lg:text-[11px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-all hover:tracking-[0.15em]"
              >
                {isRegisterMode ? authT.login_link : authT.register_link}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Auth;
