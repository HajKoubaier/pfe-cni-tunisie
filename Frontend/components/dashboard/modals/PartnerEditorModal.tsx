import React from 'react';
import { ImageIcon, Loader2 } from 'lucide-react';
import { Partner, Language } from '../../../types';

interface PartnerEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingPartner: Partner;
  setEditingPartner: (partner: Partner) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
  uploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: any) => void;
}

const PartnerEditorModal: React.FC<PartnerEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingPartner,
  setEditingPartner,
  lang,
  editLang,
  setEditLang,
  isRtl,
  t,
  uploading,
  handleFileUpload
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-2xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative max-h-[90vh] overflow-y-auto custom-scrollbar`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل بيانات الشريك' : 'PARTNER DETAILS'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Logo URL</label>
              <div className="flex gap-2">
                <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={editingPartner.logo} onChange={e => setEditingPartner({ ...editingPartner, logo: e.target.value })} />
                <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center">
                  {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'partner')} />
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Website URL</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={editingPartner.url} onChange={e => setEditingPartner({ ...editingPartner, url: e.target.value })} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Partner Name ({editLang})</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={editingPartner.name[editLang] || ''} onChange={e => setEditingPartner({ ...editingPartner, name: { ...editingPartner.name, [editLang]: e.target.value } })} />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Address ({editLang})</label>
            <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600 min-h-[80px]" value={editingPartner.address[editLang] || ''} onChange={e => setEditingPartner({ ...editingPartner, address: { ...editingPartner.address, [editLang]: e.target.value } })} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Phone</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={editingPartner.phone} onChange={e => setEditingPartner({ ...editingPartner, phone: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Fax</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={editingPartner.fax} onChange={e => setEditingPartner({ ...editingPartner, fax: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Email</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={editingPartner.email} onChange={e => setEditingPartner({ ...editingPartner, email: e.target.value })} />
            </div>
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">{lang === 'ar' ? 'حفظ' : 'SAVE PARTNER'}</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">{lang === 'ar' ? 'إلغاء' : 'CANCEL'}</button>
        </div>
      </div>
    </div>
  );
};

export default PartnerEditorModal;
