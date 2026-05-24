import React from 'react';
import { FeatureItem, Language } from '../../../types';

interface FeatureEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingFeature: FeatureItem;
  setEditingFeature: (feature: FeatureItem) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
}

const FeatureEditorModal: React.FC<FeatureEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingFeature,
  setEditingFeature,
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
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل النقطة المميزة' : 'FEATURE BADGE'}</h2>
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
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{lang === 'ar' ? 'اسم الأيقونة' : 'Icon Name (Lucide)'}</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm text-sm font-bold"
              value={editingFeature.iconName}
              onChange={e => setEditingFeature({ ...editingFeature, iconName: e.target.value })}
            >
              <option value="Shield">🛡️ Shield</option>
              <option value="Globe">🌍 Globe</option>
              <option value="Award">🏆 Award</option>
              <option value="TrendingUp">📈 TrendingUp</option>
              <option value="Users">👥 Users</option>
              <option value="Monitor">🖥️ Monitor</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{lang === 'ar' ? 'العنوان' : 'Title'} ({editLang})</label>
            <input type="text" className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`} value={editingFeature.title[editLang] || ''} onChange={e => setEditingFeature({ ...editingFeature, title: { ...editingFeature.title, [editLang]: e.target.value } })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{lang === 'ar' ? 'العنوان الفرعي' : 'Subtitle'} ({editLang})</label>
            <input type="text" className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`} value={editingFeature.subtitle[editLang] || ''} onChange={e => setEditingFeature({ ...editingFeature, subtitle: { ...editingFeature.subtitle, [editLang]: e.target.value } })} />
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">{lang === 'ar' ? 'حفظ' : 'SAVE FEATURE'}</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">{lang === 'ar' ? 'إلغاء' : 'CANCEL'}</button>
        </div>
      </div>
    </div>
  );
};

export default FeatureEditorModal;
