import React from 'react';
import { X, Plus, Palette, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { Service, Language, PageSection } from '../../../types';

interface ServiceEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  editingService: Service;
  setEditingService: (service: Service) => void;
  lang: Language;
  editLang: Language;
  setEditLang: (lang: Language) => void;
  isRtl: boolean;
  t: any;
  editingSectionStyleId: string | null;
  setEditingSectionStyleId: (id: string | null) => void;
  handleUpdateSectionStyle: (sectionIdx: number, field: string, value: string) => void;
}

const ServiceEditorModal: React.FC<ServiceEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingService,
  setEditingService,
  lang,
  editLang,
  setEditLang,
  isRtl,
  t,
  editingSectionStyleId,
  setEditingSectionStyleId,
  handleUpdateSectionStyle
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-[2.5rem] shadow-xl border border-slate-200 w-full max-w-xl p-10 space-y-8 ${isRtl ? 'text-right' : 'text-left'} relative`} dir={t.dir}>
        <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
        <div className="flex justify-between items-center relative z-10">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{lang === 'ar' ? 'تعديل الخدمة' : 'SERVICE CONFIG'}</h2>
          <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
              <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 relative z-10 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Service Title ({editLang})</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 shadow-sm" value={editingService.title[editLang] || ''} onChange={e => setEditingService({ ...editingService, title: { ...editingService.title, [editLang]: e.target.value } })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Short Description ({editLang})</label>
            <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-600 min-h-[80px] shadow-sm" value={editingService.description[editLang] || ''} onChange={e => setEditingService({ ...editingService, description: { ...editingService.description, [editLang]: e.target.value } })} />
          </div>

          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Page Content (Detailed Sections)</label>
              <button
                onClick={() => {
                  const newSection: PageSection = {
                    id: Math.random().toString(36).substr(2, 9),
                    type: 'list_item',
                    title: { fr: 'Nouveau point', ar: 'نقطة جديدة', en: 'New point' }
                  };
                  setEditingService({ ...editingService, sections: [...(editingService.sections || []), newSection] });
                }}
                className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="space-y-4">
              {(editingService.sections || []).map((section, sIdx) => (
                <div key={section.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 hover:border-blue-600/30 transition-all shadow-sm">
                  <div className={`flex gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <select
                      className="bg-white border border-slate-200 rounded-lg px-3 text-[10px] font-black uppercase outline-none text-blue-600 shadow-sm"
                      value={section.type}
                      onChange={e => {
                        const newSections = [...(editingService.sections || [])];
                        newSections[sIdx] = { ...section, type: e.target.value as any };
                        setEditingService({ ...editingService, sections: newSections });
                      }}
                    >
                      <option value="title">HEADER</option>
                      <option value="list_item">POINT</option>
                      <option value="text">TEXT</option>
                      <option value="image">IMAGE</option>
                    </select>
                    <input
                      type="text"
                      className={`flex-1 bg-white border border-slate-200 rounded-lg p-3 text-xs font-bold outline-none focus:border-blue-600 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
                      placeholder="Section Title..."
                      value={section.title[editLang] || ''}
                      onChange={e => {
                        const newSections = [...(editingService.sections || [])];
                        newSections[sIdx] = { ...section, title: { ...section.title, [editLang]: e.target.value } };
                        setEditingService({ ...editingService, sections: newSections });
                      }}
                    />
                    <button
                      onClick={() => setEditingSectionStyleId(editingSectionStyleId === section.id ? null : section.id)}
                      className={`p-2 rounded-lg border transition-all shadow-sm ${editingSectionStyleId === section.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-blue-600 border-blue-50 hover:bg-blue-50'}`}
                      title="Modifier le style"
                    >
                      <Palette size={14} />
                    </button>
                    <button
                      onClick={() => {
                        const newSections = editingService.sections?.filter((_, i) => i !== sIdx);
                        setEditingService({ ...editingService, sections: newSections });
                      }}
                      className="p-2 bg-white text-red-500 rounded-lg border border-red-50 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {editingSectionStyleId === section.id && (
                    <div className="p-4 bg-white border border-blue-100 rounded-xl space-y-4 animate-in slide-in-from-top-2 duration-300">
                      <p className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                        <Palette size={10} /> {lang === 'ar' ? 'تنسيق القسم' : 'SECTION STYLING'}
                      </p>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'لون الخلفية' : 'Background'}</label>
                          <div className="flex gap-2">
                            <input
                              type="color"
                              className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200 p-0.5 bg-white"
                              value={section.style?.backgroundColor || '#ffffff'}
                              onChange={e => handleUpdateSectionStyle(sIdx, 'backgroundColor', e.target.value)}
                            />
                            <input
                              type="text"
                              className="flex-1 text-[10px] font-mono border border-slate-200 rounded-lg px-2 outline-none"
                              value={section.style?.backgroundColor || '#ffffff'}
                              onChange={e => handleUpdateSectionStyle(sIdx, 'backgroundColor', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'لون النص' : 'Text Color'}</label>
                          <div className="flex gap-2">
                            <input
                              type="color"
                              className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200 p-0.5 bg-white"
                              value={section.style?.color || '#000000'}
                              onChange={e => handleUpdateSectionStyle(sIdx, 'color', e.target.value)}
                            />
                            <input
                              type="text"
                              className="flex-1 text-[10px] font-mono border border-slate-200 rounded-lg px-2 outline-none"
                              value={section.style?.color || '#000000'}
                              onChange={e => handleUpdateSectionStyle(sIdx, 'color', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'المحاذاة' : 'Alignment'}</label>
                          <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-100">
                            <button
                              onClick={() => handleUpdateSectionStyle(sIdx, 'textAlign', 'left')}
                              className={`p-1.5 rounded flex-1 flex justify-center transition-all ${section.style?.textAlign === 'left' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                              <AlignLeft size={12} />
                            </button>
                            <button
                              onClick={() => handleUpdateSectionStyle(sIdx, 'textAlign', 'center')}
                              className={`p-1.5 rounded flex-1 flex justify-center transition-all ${section.style?.textAlign === 'center' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                              <AlignCenter size={12} />
                            </button>
                            <button
                              onClick={() => handleUpdateSectionStyle(sIdx, 'textAlign', 'right')}
                              className={`p-1.5 rounded flex-1 flex justify-center transition-all ${section.style?.textAlign === 'right' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                              <AlignRight size={12} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'حجم الخط' : 'Font Size'}</label>
                          <select
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-[10px] font-bold outline-none"
                            value={section.style?.fontSize || 'base'}
                            onChange={e => handleUpdateSectionStyle(sIdx, 'fontSize', e.target.value)}
                          >
                            <option value="xs">XS</option>
                            <option value="sm">SM</option>
                            <option value="base">BASE</option>
                            <option value="lg">LG</option>
                            <option value="xl">XL</option>
                            <option value="2xl">2XL</option>
                            <option value="4xl">4XL</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {section.type === 'image' && (
                    <div className="space-y-2 pt-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Image URL</label>
                      <input
                        type="text"
                        className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs outline-none focus:border-blue-600 shadow-sm"
                        value={section.imageUrl || ''}
                        onChange={e => {
                          const newSections = [...(editingService.sections || [])];
                          newSections[sIdx] = { ...section, imageUrl: e.target.value };
                          setEditingService({ ...editingService, sections: newSections });
                        }}
                        placeholder="https://..."
                      />
                    </div>
                  )}

                  {(section.type === 'text' || section.type === 'list_item') && (
                    <div className="space-y-2 pt-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Content ({editLang})</label>
                      <textarea
                        className={`w-full bg-white border border-slate-200 rounded-xl p-3 text-xs outline-none focus:border-blue-600 shadow-sm min-h-[60px] ${isRtl ? 'text-right' : 'text-left'}`}
                        value={section.content ? (section.content[editLang] || '') : ''}
                        onChange={e => {
                          const newSections = [...(editingService.sections || [])];
                          newSections[sIdx] = {
                            ...section,
                            content: { fr: '', ar: '', en: '', ...(section.content || {}), [editLang]: e.target.value } as Record<Language, string>
                          };
                          setEditingService({ ...editingService, sections: newSections });
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-6 border-t border-slate-100 relative z-10">
          <button onClick={onClose} className="flex-1 h-14 bg-slate-50 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all">
            {t.dashboard.common.cancel}
          </button>
          <button onClick={onSave} className="flex-1 h-14 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all">
            {t.dashboard.common.save}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceEditorModal;
