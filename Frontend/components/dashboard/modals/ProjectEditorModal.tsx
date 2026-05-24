import React from 'react';
import { ImageIcon, Loader2, FileText } from 'lucide-react';
import { Project, Language } from '../../../types';

interface ProjectEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingProject: Project;
  setEditingProject: (project: Project) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
  uploading: boolean;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: any) => void;
}

const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingProject,
  setEditingProject,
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
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل المشروع' : 'PROJECT CONFIG'}</h2>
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
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Project Title ({editLang})</label>
            <input type="text" className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`} value={editingProject.title[editLang] || ''} onChange={e => setEditingProject({ ...editingProject, title: { ...editingProject.title, [editLang]: e.target.value } })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Image URL</label>
              <div className="flex gap-2">
                <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm" value={editingProject.image} onChange={e => setEditingProject({ ...editingProject, image: e.target.value })} />
                <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center shadow-sm">
                  {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImageIcon size={18} />}
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'project')} />
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Brand Color</label>
              <input type="color" className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl p-1 outline-none cursor-pointer" value={editingProject.color || '#000000'} onChange={e => setEditingProject({ ...editingProject, color: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Project Description ({editLang})</label>
            <textarea 
              rows={4}
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`} 
              value={editingProject.description?.[editLang] || ''} 
              onChange={e => setEditingProject({ 
                ...editingProject, 
                description: { 
                  ...(editingProject.description || { fr: '', ar: '', en: '' }), 
                  [editLang]: e.target.value 
                } 
              })}
              placeholder={lang === 'ar' ? 'وصف المشروع...' : 'Description du projet...'}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">PDF URL (Cahier des charges)</label>
            <div className="flex gap-2">
              <input type="text" className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm" value={editingProject.pdf || ''} onChange={e => setEditingProject({ ...editingProject, pdf: e.target.value })} placeholder="https://..." />
              <label className="cursor-pointer bg-red-50 text-red-600 p-4 rounded-xl hover:bg-red-600 hover:text-white transition-all flex items-center justify-center shadow-sm">
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <FileText size={18} />}
                <input type="file" className="hidden" accept="application/pdf" onChange={(e) => handleFileUpload(e, 'pdf')} />
              </label>
            </div>
          </div>
        </div>

        <div className={`flex gap-4 pt-6 relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button onClick={onSave} className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all">SAVE PROJECT</button>
          <button onClick={onClose} className="px-8 py-4 border border-slate-200 text-slate-400 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all">CANCEL</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectEditorModal;
