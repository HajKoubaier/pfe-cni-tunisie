
import React, { useState, useEffect } from 'react';
import { Menu, Plus, X, ArrowRight, ArrowLeft, ChevronRight, FileEdit, Trash2, CheckCircle2, FileText, Settings2, Type, Palette, AlignLeft, AlignCenter, AlignRight, Maximize, Activity, Grid, Workflow, Hash, Code } from 'lucide-react';
import { MenuItem, Language, SiteData, PageSection, AppView } from '../../../types';

interface GestionnaireMenuProps {
  menu: MenuItem[];
  t: any;
  onUpdateMenu: (newMenu: MenuItem[]) => void;
  lang: Language;
}

const GestionnaireMenu: React.FC<GestionnaireMenuProps> = ({ menu: initialMenu, lang, t, onUpdateMenu }) => {
  const isRtl = lang === 'ar';
  const [menu, setMenu] = useState<MenuItem[]>(initialMenu);
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [editLang, setEditLang] = useState<Language>(lang);
  const [showStylePanel, setShowStylePanel] = useState<string | null>(null);

  // Sync internal state when prop changes
  useEffect(() => {
    setMenu(initialMenu);
  }, [initialMenu]);

  const handleUpdate = (newMenu: MenuItem[]) => {
    setMenu(newMenu);
    onUpdateMenu(newMenu);
  };

  const updatePageSections = (pageId: string, newSections: PageSection[]) => {
    const newMenu = menu.map(item => {
      if (item.id === pageId) {
        return { ...item, sections: newSections };
      }
      if (item.subItems) {
        return {
          ...item,
          subItems: item.subItems.map(sub => sub.id === pageId ? { ...sub, sections: newSections } : sub)
        };
      }
      return item;
    });
    handleUpdate(newMenu);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newMenu = [...menu];
    const newIdx = direction === 'up' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= menu.length) return;
    [newMenu[index], newMenu[newIdx]] = [newMenu[newIdx], newMenu[index]];
    handleUpdate(newMenu);
  };

  const deleteItem = (id: string) => {
    if (confirm(t.dashboard.common.confirm_delete)) {
      handleUpdate(menu.filter(item => item.id !== id));
      if (editingPageId === id) setEditingPageId(null);
    }
  };

  const addItem = () => {
    const id = Math.random().toString(36).substr(2, 9);
    const newItem: MenuItem = {
      id,
      label: { fr: "Nouvelle Page", ar: "صفحة جديدة", en: "New Page" },
      view: id as AppView,
      sections: [],
      subItems: []
    };
    handleUpdate([...menu, newItem]);
  };

  const addSubItem = (parentId: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newSubItem: MenuItem = {
      id,
        label: { fr: "Sous-menu", ar: "قائمة فرعية", en: "Sub-menu" },
        view: id as AppView,
        iconName: 'filetext',
        sections: []
      };
    const newMenu = menu.map(item => {
      if (item.id === parentId) {
        return { ...item, subItems: [...(item.subItems || []), newSubItem] };
      }
      return item;
    });
    handleUpdate(newMenu);
  };

  const deleteSubItem = (parentId: string, subItemId: string) => {
    if (confirm(t.dashboard.common.confirm_delete)) {
      const newMenu = menu.map(item => {
        if (item.id === parentId) {
          return { ...item, subItems: (item.subItems || []).filter(s => s.id !== subItemId) };
        }
        return item;
      });
      handleUpdate(newMenu);
      if (editingPageId === subItemId) setEditingPageId(null);
    }
  };

  const updateItemLabel = (id: string, newLabel: string, language: Language) => {
    const newMenu = menu.map(item => {
      if (item.id === id) {
        return { ...item, label: { ...item.label, [language]: newLabel } };
      }
      if (item.subItems) {
        const updatedSubItems = item.subItems.map(sub => {
          if (sub.id === id) {
            return { ...sub, label: { ...sub.label, [language]: newLabel } };
          }
          return sub;
        });
        return { ...item, subItems: updatedSubItems };
      }
      return item;
    });
    handleUpdate(newMenu);
  };

  const renderPageEditor = () => {
    const page = menu.find(m => m.id === editingPageId) || 
                 menu.flatMap(m => m.subItems || []).find(s => s.id === editingPageId);

    if (!page) return null;

    return (
      <div className="space-y-10 animate-fade-in">
        <div className={`flex justify-between items-center bg-slate-50 p-8 rounded-[2rem] border border-slate-200 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
             <button onClick={() => setEditingPageId(null)} className="w-12 h-12 flex items-center justify-center bg-white hover:bg-primary hover:text-white border border-slate-200 rounded-xl transition-all shadow-sm">
                <ChevronRight size={24} className={isRtl ? '' : 'rotate-180'} />
             </button>
             <div>
                <h2 className="text-xl font-black text-slate-900">{lang === 'ar' ? 'محرر الصفحة:' : 'PAGE ENGINE:'} {(page.label as Record<Language, string>)[lang] || page.label.fr}</h2>
                <p className="amiri-font text-slate-500 text-xs">Architect the content layers</p>
             </div>
          </div>
        <div className="flex flex-wrap gap-4 items-center">
          {/* Page Switcher Dropdown */}
          <div className="relative group/switcher">
            <select 
              value={editingPageId || ''} 
              onChange={(e) => setEditingPageId(e.target.value)}
              className="appearance-none bg-white border border-slate-200 rounded-xl px-10 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-600 outline-none hover:border-primary transition-all shadow-sm cursor-pointer min-w-[200px]"
            >
              {menu.map(m => (
                <React.Fragment key={m.id}>
                  <option value={m.id}>{(m.label as any)[lang] || m.label.fr}</option>
                  {m.subItems?.map(s => (
                    <option key={s.id} value={s.id}>&nbsp;&nbsp;↳ {(s.label as any)[lang] || s.label.fr}</option>
                  ))}
                </React.Fragment>
              ))}
            </select>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Activity size={14} />
            </div>
          </div>

          {menu.some(m => m.id === page.id) && (
            <button 
              onClick={() => {
                const newId = Math.random().toString(36).substr(2, 9);
                const newSubItem: MenuItem = {
                  id: newId,
                  label: { fr: "Nouvelle Page", ar: "صفحة جديدة", en: "New Page" },
                  view: newId as AppView,
                  iconName: 'filetext',
                  sections: []
                };
                const newMenu = menu.map(item => {
                  if (item.id === page.id) {
                    return { ...item, subItems: [...(item.subItems || []), newSubItem] };
                  }
                  return item;
                });
                handleUpdate(newMenu);
                setEditingPageId(newId); 
              }} 
              className="px-6 py-2 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 shadow-md flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <Plus size={14} /> {lang === 'ar' ? 'إضافة صفحة فرعية' : 'ADD SUB-PAGE'}
            </button>
          )}
          
          <div className="flex bg-white rounded-xl p-1 border border-slate-200 shadow-sm ml-auto">
            {(['fr', 'ar', 'en'] as Language[]).map(l => (
                <button key={l} onClick={() => setEditLang(l)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-primary text-white shadow-md' : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-200'}`}>
                  {l.toUpperCase()}
                </button>
              ))}
          </div>
        </div>
        </div>

        {/* Sub-pages Management - Always shown for top-level items to allow adding subs */}
        {menu.some(m => m.id === page.id) && (
          <div className="bg-slate-50/50 p-8 rounded-[3rem] border border-slate-200/60 space-y-8">
            <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
               <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-sm">
                     <Activity size={24} />
                  </div>
                  <div>
                     <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">{lang === 'ar' ? 'إدارة الصفحات الفرعية' : 'MANAGE SUB-PAGES'}</h3>
                     <p className="amiri-font text-slate-400 text-xs mt-0.5">{lang === 'ar' ? 'تنظيم الصفحات التابعة لهذه الوحدة.' : 'Organize and structure child pages of this module.'}</p>
                  </div>
               </div>
               <button 
                  onClick={() => {
                    const newId = Math.random().toString(36).substr(2, 9);
                    const newSubItem: MenuItem = {
                      id: newId,
                      label: { fr: "Nouvelle Page", ar: "صفحة جديدة", en: "New Page" },
                      view: newId as AppView,
                      iconName: 'filetext',
                      sections: []
                    };
                    const newMenu = menu.map(m => m.id === page.id ? { ...m, subItems: [...(m.subItems || []), newSubItem] } : m);
                    handleUpdate(newMenu);
                  }}
                  className="px-6 py-3 bg-white text-emerald-600 border border-emerald-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all shadow-sm flex items-center gap-2"
               >
                  <Plus size={16} /> {lang === 'ar' ? 'أضف صفحة' : 'ADD SUB'}
               </button>
            </div>

            <div className="space-y-3">
              {(page.subItems || []).map((sub, sIdx) => (
                <div key={sub.id} className={`p-5 bg-white border border-slate-100 rounded-2xl flex justify-between items-center hover:border-primary/30 hover:shadow-xl transition-all group ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                      <Menu size={18} />
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <input 
                        type="text" 
                        className="bg-transparent border-none font-black text-slate-700 text-sm outline-none focus:text-primary p-0 h-auto leading-none"
                        value={(sub.label as any)[lang] || sub.label.fr}
                        onChange={(e) => updateItemLabel(sub.id, e.target.value, lang)}
                      />
                      <p className="text-[8px] text-slate-300 font-black uppercase tracking-[0.2em] mt-1">VIEW: {sub.view}</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className="flex bg-slate-50 rounded-lg p-1 border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => {
                          if (sIdx === 0) return;
                          const newSubs = [...(page.subItems || [])];
                          [newSubs[sIdx], newSubs[sIdx-1]] = [newSubs[sIdx-1], newSubs[sIdx]];
                          const newMenu = menu.map(m => m.id === page.id ? { ...m, subItems: newSubs } : m);
                          handleUpdate(newMenu);
                        }}
                        className="p-1.5 hover:text-primary text-slate-300 transition-colors"
                        disabled={sIdx === 0}
                      >
                        <ChevronRight size={14} className={isRtl ? '' : '-rotate-90'} />
                      </button>
                      <button 
                        onClick={() => {
                          if (sIdx === page.subItems!.length - 1) return;
                          const newSubs = [...(page.subItems || [])];
                          [newSubs[sIdx], newSubs[sIdx+1]] = [newSubs[sIdx+1], newSubs[sIdx]];
                          const newMenu = menu.map(m => m.id === page.id ? { ...m, subItems: newSubs } : m);
                          handleUpdate(newMenu);
                        }}
                        className="p-1.5 hover:text-primary text-slate-300 transition-colors"
                        disabled={sIdx === page.subItems!.length - 1}
                      >
                        <ChevronRight size={14} className={isRtl ? '' : 'rotate-90'} />
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <button onClick={() => setEditingPageId(sub.id)} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all border border-blue-100">
                        <FileEdit size={16} />
                      </button>
                      <button onClick={() => deleteSubItem(page.id, sub.id)} className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all border border-red-100">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6">
          {(page.sections || []).map((section) => (
            <div key={section.id} className="p-8 bg-white border border-slate-200 rounded-[2.5rem] space-y-6 relative overflow-hidden group shadow-sm">
               <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
               <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex-1 flex gap-5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                     <select 
                       className="bg-slate-50 border border-slate-200 rounded-xl px-4 text-[10px] font-black uppercase text-primary outline-none appearance-none cursor-pointer"
                       value={section.type}
                       onChange={(e) => {
                         const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, type: e.target.value as any } : s);
                         updatePageSections(page.id, newSections);
                       }}
                     >
                        <option value="title">HEADER</option>
                        <option value="list_item">BULLET</option>
                        <option value="text">PARAGRAPH</option>
                        <option value="image">IMAGE</option>
                        <option value="stats">STATS BAR</option>
                        <option value="grid">GRID CARDS</option>
                        <option value="methodology">PROCESS / METHOD</option>
                        <option value="person">PERSON / PROFILE</option>
                      </select>
                     <input 
                       type="text"
                       className={`flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-black text-slate-900 outline-none focus:border-primary/50 ${isRtl ? 'text-right' : 'text-left'}`}
                       value={section.title[editLang] || ''}
                       onChange={(e) => {
                         const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, title: { ...s.title, [editLang]: e.target.value } } : s);
                         updatePageSections(page.id, newSections);
                       }}
                     />
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setShowStylePanel(showStylePanel === section.id ? null : section.id)}
                      className={`p-3 rounded-xl transition-all border ${showStylePanel === section.id ? 'bg-primary text-white border-primary' : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'}`}
                      title="Configuration du style"
                    >
                      <Settings2 size={18} />
                    </button>
                    <button 
                      onClick={() => {
                        if (!confirm(t.dashboard.common.confirm_delete)) return;
                        const newSections = (page.sections || []).filter(s => s.id !== section.id);
                        updatePageSections(page.id, newSections);
                      }}
                      className={`p-3 text-red-600 hover:bg-red-600 hover:text-white rounded-xl transition-all border border-red-100`}
                    >
                      <X size={18} />
                    </button>
                  </div>
               </div>

               {/* Style Configuration Panel */}
               {showStylePanel === section.id && (
                 <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 animate-slide-down space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                       {/* Font Size & Weight */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                             <Type size={12} /> Taille & Graisse
                          </label>
                          <div className="flex gap-2">
                             <select 
                                className="flex-1 bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none"
                                value={section.style?.fontSize || 'text-lg'}
                                onChange={(e) => {
                                  const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), fontSize: e.target.value } } : s);
                                  updatePageSections(page.id, newSections);
                                }}
                             >
                                <option value="text-xs">Petit</option>
                                <option value="text-base">Normal</option>
                                <option value="text-xl">Grand</option>
                                <option value="text-3xl">Très Grand</option>
                                <option value="text-5xl">Gigantesque</option>
                             </select>
                             <select 
                                className="flex-1 bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none"
                                value={section.style?.fontWeight || 'font-normal'}
                                onChange={(e) => {
                                  const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), fontWeight: e.target.value } } : s);
                                  updatePageSections(page.id, newSections);
                                }}
                             >
                                <option value="font-light">Fin</option>
                                <option value="font-normal">Normal</option>
                                <option value="font-bold">Gras</option>
                                <option value="font-black">Extra Gras</option>
                             </select>
                          </div>
                       </div>

                       {/* Colors */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                             <Palette size={12} /> Couleurs
                          </label>
                          <div className="flex gap-2">
                             <div className="flex-1 flex flex-col gap-1">
                                <span className="text-[8px] font-bold text-slate-400 uppercase">Texte</span>
                                <input 
                                  type="color" 
                                  className="w-full h-8 bg-white border border-slate-200 rounded-lg cursor-pointer"
                                  value={section.style?.color || '#1e293b'}
                                  onChange={(e) => {
                                    const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), color: e.target.value } } : s);
                                    updatePageSections(page.id, newSections);
                                  }}
                                />
                             </div>
                             <div className="flex-1 flex flex-col gap-1">
                                <span className="text-[8px] font-bold text-slate-400 uppercase">Fond</span>
                                <input 
                                  type="color" 
                                  className="w-full h-8 bg-white border border-slate-200 rounded-lg cursor-pointer"
                                  value={section.style?.backgroundColor || '#ffffff'}
                                  onChange={(e) => {
                                    const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), backgroundColor: e.target.value } } : s);
                                    updatePageSections(page.id, newSections);
                                  }}
                                />
                             </div>
                          </div>
                       </div>

                       {/* Alignment */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                             <AlignLeft size={12} /> Alignement
                          </label>
                          <div className="flex bg-white border border-slate-200 rounded-lg p-1">
                             {(['left', 'center', 'right'] as const).map(align => (
                                <button
                                  key={align}
                                  onClick={() => {
                                    const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), textAlign: align } } : s);
                                    updatePageSections(page.id, newSections);
                                  }}
                                  className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition-all ${section.style?.textAlign === align ? 'bg-primary text-white shadow-sm' : 'text-slate-400 hover:bg-slate-50'}`}
                                >
                                   {align === 'left' && <AlignLeft size={14} />}
                                   {align === 'center' && <AlignCenter size={14} />}
                                   {align === 'right' && <AlignRight size={14} />}
                                </button>
                             ))}
                          </div>
                       </div>

                       {/* Width & Radius */}
                       <div className="space-y-3">
                          <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                             <Maximize size={12} /> Format
                          </label>
                          <div className="flex gap-2">
                             <select 
                                className="flex-1 bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none"
                                value={section.style?.width || 'w-full'}
                                onChange={(e) => {
                                  const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), width: e.target.value } } : s);
                                  updatePageSections(page.id, newSections);
                                }}
                             >
                                <option value="w-full">Plein écran</option>
                                <option value="max-w-5xl">Large</option>
                                <option value="max-w-3xl">Medium</option>
                                <option value="max-w-xl">Etroit</option>
                             </select>
                             <select 
                                className="flex-1 bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none"
                                value={section.style?.borderRadius || 'rounded-[3.5rem]'}
                                onChange={(e) => {
                                  const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, style: { ...(s.style || {}), borderRadius: e.target.value } } : s);
                                  updatePageSections(page.id, newSections);
                                }}
                             >
                                <option value="rounded-none">Carré</option>
                                <option value="rounded-xl">Adouci</option>
                                <option value="rounded-[3.5rem]">Très Arrondi</option>
                                <option value="rounded-full">Cercle</option>
                             </select>
                          </div>
                       </div>
                    </div>
                 </div>
               )}
               
               {section.type === 'text' && (
                 <textarea 
                   className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-6 text-sm text-slate-700 outline-none resize-none amiri-font leading-relaxed focus:border-primary/50 relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}
                   rows={4}
                   value={section.content?.[editLang] || ''}
                   onChange={(e) => {
                     const newContent = { ...(section.content || { fr: '', ar: '', en: '' }), [editLang]: e.target.value };
                     const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, content: newContent } : s);
                     updatePageSections(page.id, newSections);
                   }}
                 />
               )}
               
               {section.type === 'image' && (
                 <input 
                   type="text"
                   placeholder="https://example.com/image.jpg"
                   className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-6 text-sm text-slate-700 outline-none focus:border-primary/50 relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}
                   value={section.imageUrl || ''}
                   onChange={(e) => {
                     const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, imageUrl: e.target.value } : s);
                     updatePageSections(page.id, newSections);
                   }}
                 />
               )}

                {/* Editor for Complex Section Items (Stats, Grid, Methodology) */}
                {['stats', 'grid', 'methodology'].includes(section.type) && (
                  <div className="space-y-4 pt-4 border-t border-slate-100 relative z-10">
                    <div className="flex justify-between items-center">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          {section.type === 'stats' ? <Activity size={12} /> : section.type === 'grid' ? <Grid size={12} /> : <Workflow size={12} />}
                          {editLang === 'ar' ? 'العناصر الداخلية' : 'Internal Items'}
                       </label>
                       <button 
                         onClick={() => {
                           const newItem = {
                             id: Math.random().toString(36).substr(2, 9),
                             title: { fr: 'Nouvel élément', ar: 'عنصر جديد', en: 'New Item' } as Record<Language, string>,
                             content: { fr: 'Description ici...', ar: 'وصف هنا...', en: 'Description here...' } as Record<Language, string>,
                             value: section.type === 'stats' ? '100+' : '',
                             iconName: 'Activity'
                           };
                           const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, items: [...(s.items || []), newItem] } : s);
                           updatePageSections(page.id, newSections);
                         }}
                         className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase transition-all"
                       >
                         <Plus size={12} /> {editLang === 'ar' ? 'إضافة' : 'Add'}
                       </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {(section.items || []).map((item, itemIdx) => (
                         <div key={item.id} className="p-4 bg-slate-50/50 border border-slate-200 rounded-2xl space-y-3 group/item">
                            <div className="flex justify-between items-center">
                               <div className="flex items-center gap-2">
                                  <span className="w-5 h-5 bg-white border border-slate-200 rounded-md flex items-center justify-center text-[10px] font-bold text-slate-400">{itemIdx + 1}</span>
                                  <input 
                                    className="bg-transparent border-none text-[11px] font-black text-slate-800 outline-none w-32"
                                    placeholder="Icon (ex: Shield)"
                                    value={item.iconName || ''}
                                    onChange={(e) => {
                                      const newItems = (section.items || []).map(it => it.id === item.id ? { ...it, iconName: e.target.value } : it);
                                      const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, items: newItems } : s);
                                      updatePageSections(page.id, newSections);
                                    }}
                                  />
                               </div>
                               <button 
                                 onClick={() => {
                                   const newItems = (section.items || []).filter(it => it.id !== item.id);
                                   const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, items: newItems } : s);
                                   updatePageSections(page.id, newSections);
                                 }}
                                 className="p-1.5 text-red-400 hover:text-red-600 transition-colors opacity-0 group-hover/item:opacity-100"
                               >
                                  <Trash2 size={14} />
                               </button>
                            </div>
                            
                            <div className="flex gap-2">
                               {section.type === 'stats' && (
                                 <input 
                                   className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-black text-blue-600 outline-none"
                                   placeholder="99%"
                                   value={item.value || ''}
                                   onChange={(e) => {
                                      const newItems = (section.items || []).map(it => it.id === item.id ? { ...it, value: e.target.value } : it);
                                      const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, items: newItems } : s);
                                      updatePageSections(page.id, newSections);
                                   }}
                                 />
                               )}
                               <input 
                                 className={`flex-1 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-700 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                                 placeholder="Titre"
                                 value={item.title[editLang] || ''}
                                 onChange={(e) => {
                                    const newTitle = { ...(item.title || { fr: '', ar: '', en: '' }), [editLang]: e.target.value } as Record<Language, string>;
                                    const newItems = (section.items || []).map(it => it.id === item.id ? { ...it, title: newTitle } : it);
                                    const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, items: newItems } : s);
                                    updatePageSections(page.id, newSections);
                                 }}
                               />
                            </div>
                            
                            {section.type !== 'stats' && (
                               <textarea 
                                 className={`w-full bg-white border border-slate-200 rounded-lg p-2 text-[10px] text-slate-500 outline-none resize-none ${isRtl ? 'text-right' : 'text-left'}`}
                                 rows={2}
                                 placeholder="Description..."
                                 value={item.content?.[editLang] || ''}
                                 onChange={(e) => {
                                    const newContent = { ...(item.content || { fr: '', ar: '', en: '' }), [editLang]: e.target.value } as Record<Language, string>;
                                    const newItems = (section.items || []).map(it => it.id === item.id ? { ...it, content: newContent } : it);
                                    const newSections = (page.sections || []).map(s => s.id === section.id ? { ...s, items: newItems } : s);
                                    updatePageSections(page.id, newSections);
                                 }}
                               />
                            )}
                         </div>
                       ))}
                    </div>
                  </div>
                )}
            </div>
          ))}

          <button 
            onClick={() => {
              const id = Math.random().toString(36).substr(2, 9);
              const newSection: PageSection = {
                id,
                type: 'title',
                title: { fr: 'Nouveau titre', ar: 'عنوان جديد', en: 'New Title' }
              };
              const newSections = [...(page.sections || []), newSection];
              updatePageSections(page.id, newSections);
            }}
            className="w-full py-6 border-2 border-dashed border-slate-200 rounded-[2.5rem] text-slate-400 font-black text-[11px] uppercase tracking-widest hover:bg-slate-50 hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center gap-3"
          >
            <Plus size={18} /> {lang === 'ar' ? 'أضف قسمًا جديدًا' : 'ADD NEW SECTION'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      {editingPageId ? renderPageEditor() : (
        <>
          <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>

          <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <div>
              <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{lang === 'ar' ? 'إدارة القائمة' : 'GESTION DU MENU'}</h2>
              <p className="amiri-font text-slate-400 text-sm mt-1">{lang === 'ar' ? 'إدارة هيكل التنقل والصفحات الفرعية.' : 'Manage site navigation and submenus structure.'}</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={addItem}
                className={`flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
              >
                <Plus size={18} /> {lang === 'ar' ? 'أضف صفحة' : 'ADD MODULE'}
              </button>
            </div>
          </div>

          <div className="space-y-4 relative z-10">
            {menu.map((item, idx) => (
              <div key={item.id} className="space-y-3">
                <div className={`p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex justify-between items-center hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all group ${isRtl ? 'flex-row-reverse' : ''}`}>
                   <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                         <Menu size={20} />
                      </div>
                      <div>
                         <input 
                            type="text" 
                            className={`bg-transparent border-none font-black text-slate-900 text-base tracking-tight outline-none focus:text-primary ${isRtl ? 'text-right' : 'text-left'}`}
                            value={item.label[lang] || item.label.fr}
                            onChange={(e) => updateItemLabel(item.id, e.target.value, lang)}
                         />
                         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">VIEW: {item.view}</p>
                      </div>
                   </div>
                   
                   <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <button onClick={() => addSubItem(item.id)} className="p-3 bg-white text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all border border-slate-200 shadow-sm flex items-center gap-2">
                         <Plus size={16} /> <span className="text-[9px] font-black uppercase">Sub</span>
                      </button>
                      <div className="flex bg-white rounded-xl p-1 border border-slate-200 shadow-sm">
                         <button onClick={() => moveItem(idx, 'up')} className="p-2 hover:text-primary text-slate-300 transition-colors disabled:opacity-0" disabled={idx === 0}>
                            {isRtl ? <ArrowRight size={18} /> : <ArrowLeft size={18} className="rotate-90" />}
                         </button>
                         <button onClick={() => moveItem(idx, 'down')} className="p-2 hover:text-primary text-slate-300 transition-colors disabled:opacity-0" disabled={idx === menu.length - 1}>
                            {isRtl ? <ArrowLeft size={18} /> : <ArrowRight size={18} className="rotate-90" />}
                         </button>
                      </div>
                      <div className="flex gap-2">
                         <button onClick={() => setEditingPageId(item.id)} className="p-3 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all border border-slate-200 shadow-sm">
                            <FileEdit size={18} />
                         </button>
                         <button onClick={() => deleteItem(item.id)} className="p-3 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all border border-slate-200 shadow-sm">
                            <Trash2 size={18} />
                         </button>
                      </div>
                   </div>
                </div>
                
                {item.subItems && item.subItems.length > 0 && (
                   <div className={`space-y-2 ${isRtl ? 'pr-12' : 'pl-12'}`}>
                      {item.subItems.map((sub) => (
                         <div key={sub.id} className={`p-4 bg-white border border-slate-100 rounded-2xl flex justify-between items-center hover:border-primary/30 transition-all group ${isRtl ? 'flex-row-reverse' : ''}`}>
                            <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                               <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                                  <Menu size={14} />
                               </div>
                               <input 
                                  type="text" 
                                  className={`bg-transparent border-none font-bold text-slate-700 text-sm outline-none focus:text-primary ${isRtl ? 'text-right' : 'text-left'}`}
                                  value={sub.label[lang] || sub.label.fr}
                                  onChange={(e) => updateItemLabel(sub.id, e.target.value, lang)}
                               />
                               <input 
                                  type="text" 
                                  placeholder="Icon (e.g. cloud)"
                                  className="bg-slate-50 border border-slate-100 rounded px-2 py-0.5 text-[8px] font-black uppercase text-slate-400 focus:text-primary outline-none"
                                  value={sub.iconName || ''}
                                  onChange={(e) => {
                                    const newMenu = menu.map(m => {
                                      if (m.subItems) {
                                        return { ...m, subItems: m.subItems.map(s => s.id === sub.id ? { ...s, iconName: e.target.value } : s) };
                                      }
                                      return m;
                                    });
                                    handleUpdate(newMenu);
                                  }}
                               />
                            </div>
                            <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                               <button onClick={() => setEditingPageId(sub.id)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                  <FileEdit size={16} />
                               </button>
                               <button onClick={() => deleteSubItem(item.id, sub.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                  <X size={16} />
                               </button>
                            </div>
                         </div>
                      ))}
                   </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default GestionnaireMenu;
