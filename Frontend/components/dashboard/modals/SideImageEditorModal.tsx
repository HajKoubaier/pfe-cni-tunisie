import React from 'react';
import { ImageIcon, Loader2 } from 'lucide-react';
import { Language } from '../../../types';

import TranslateButton from '../TranslateButton';

interface SideImageEditorModalProps {
  onClose: () => void;
  onSave: () => void;
  image: any;
  onUpdateImage: (img: any) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  handleFileUpload: (file: File) => Promise<string | null>;
  uploading: boolean;
}

const SideImageEditorModal: React.FC<SideImageEditorModalProps> = ({
  onClose, onSave, image, onUpdateImage,
  lang, editLang, setEditLang, isRtl, uploading, handleFileUpload
}) => {

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={isRtl ? 'rtl' : 'ltr'} onClick={e => e.stopPropagation()}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل الصورة الجانبية' : 'SIDE IMAGE CONFIG'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Image URL</label>
            </div>
            <div className="flex gap-2">
              <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={image.url} onChange={e => onUpdateImage({ ...image, url: e.target.value })} />
              <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center">
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                   const file = e.target.files?.[0];
                   if (!file) return;
                   const url = await handleFileUpload(file);
                   if (url) onUpdateImage({ ...image, url });
                }} />
              </label>
            </div>
            {image.url && <img src={image.url} className="w-full h-32 object-cover rounded-xl mt-2 border border-slate-200" alt="preview" />}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
               <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Tooltip Label ({editLang.toUpperCase()})</label>
               <div className="flex gap-1">
                  {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                     <TranslateButton 
                       key={target}
                       text={image.label[editLang] || ''}
                       sourceLang={editLang}
                       targetLang={target}
                       onTranslated={(val) => onUpdateImage({ ...image, label: { ...image.label, [target]: val } })}
                     />
                  ))}
               </div>
            </div>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:bg-white focus:border-blue-600" value={image.label[editLang] || ''} onChange={e => onUpdateImage({ ...image, label: { ...image.label, [editLang]: e.target.value } })} />
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">SAVE IMAGE</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export default SideImageEditorModal;
