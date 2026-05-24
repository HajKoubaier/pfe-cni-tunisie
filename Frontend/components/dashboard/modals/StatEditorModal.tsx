import React from 'react';
import { Stat, Language } from '../../../types';

interface StatEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingStat: Stat;
  setEditingStat: (stat: Stat) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
}

const StatEditorModal: React.FC<StatEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingStat,
  setEditingStat,
  lang,
  editLang,
  setEditLang,
  isRtl,
  t
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل الإحصائية' : 'STAT CONFIG'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{lang === 'ar' ? 'التسمية' : 'Label'} ({editLang})</label>
            <input type="text" className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`} value={editingStat.label[editLang] || ''} onChange={e => setEditingStat({ ...editingStat, label: { ...editingStat.label, [editLang]: e.target.value } })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{lang === 'ar' ? 'القيمة' : 'Value'}</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm" placeholder="50+" value={editingStat.value} onChange={e => setEditingStat({ ...editingStat, value: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{lang === 'ar' ? 'اللون' : 'Color'}</label>
              <input type="color" className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl p-1 outline-none cursor-pointer" value={editingStat.color} onChange={e => setEditingStat({ ...editingStat, color: e.target.value })} />
            </div>
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">{lang === 'ar' ? 'حفظ' : 'SAVE STAT'}</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">{lang === 'ar' ? 'إلغاء' : 'CANCEL'}</button>
        </div>
      </div>
    </div>
  );
};

export default StatEditorModal;
