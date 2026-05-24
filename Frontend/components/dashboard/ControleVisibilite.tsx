
import React from 'react';
import { CreditCard, FileText, Database, Shield, Building2, Eye, EyeOff } from 'lucide-react';
import { Language } from '../../types';

interface ControleVisibiliteProps {
  visibility: Record<string, boolean>;
  toggleVisibility: (id: string) => void;
  lang: Language;
  t: any;
}

const getModulesConfig = (t: any) => [
  { id: 'fiscal', label: t.nav.tax || 'Dossier Fiscal', icon: <CreditCard size={18} />, defaultVisible: true },
  { id: 'rne', label: t.nav.rne || 'Extraction RNE', icon: <FileText size={18} />, defaultVisible: true },
  { id: 'cloud', label: t.nav.cloud || 'Hébergement Cloud', icon: <Database size={18} />, defaultVisible: false },
  { id: 'cert', label: t.nav.cert || 'Certificats Officiels', icon: <Shield size={18} />, defaultVisible: true },
  { id: 'building', label: t.nav.building || 'Accès Bâtiments', icon: <Building2 size={18} />, defaultVisible: false },
];

const ControleVisibilite: React.FC<ControleVisibiliteProps> = ({ visibility, toggleVisibility, lang, t }) => {
  const isRtl = lang === 'ar';

  return (
    <div className={`space-y-10 ${isRtl ? 'text-right' : 'text-left'} relative z-10`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight mb-2">{t.dashboard.visibility}</h2>
          <p className="amiri-font text-slate-400 text-sm mb-10">
            {lang === 'ar' ? 'تفعيل أو تعطيل الأقسام المرئية للزوار.' : 'Architect the modular display configuration for site visitors.'}
          </p>

          <div className="grid gap-6">
            {getModulesConfig(t).map((m) => (
              <div key={m.id} className={`flex items-center justify-between p-6 rounded-[2rem] border border-slate-100 bg-slate-50 hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all ${isRtl ? 'flex-row-reverse' : ''} group`}>
                <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-14 h-14 bg-white rounded-2xl border border-slate-200 shadow-sm group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all">
                    {m.icon}
                  </div>
                  <div>
                    <p className="font-black text-slate-900 text-base tracking-tight">{m.label}</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">NODE ID: {m.id}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleVisibility(m.id)}
                  className={`flex items-center gap-3 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-md ${isRtl ? 'flex-row-reverse' : ''} ${visibility[m.id] ? 'bg-primary text-white' : 'bg-red-50 text-red-600 border border-red-100'}`}
                >
                  {visibility[m.id] ? <><Eye size={16} /> {t.dashboard.common.visible}</> : <><EyeOff size={16} /> {t.dashboard.common.hidden}</>}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControleVisibilite;
