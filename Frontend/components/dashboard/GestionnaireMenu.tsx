import React, { useState } from 'react';
import { Menu, Plus, X, ChevronRight, FileEdit, Trash2, Save, PlusCircle, Layers, GripVertical, ChevronDown, Layout } from 'lucide-react';
import { MenuItem, Language, SiteData, AppView } from '../../types';
import TranslateButton from './TranslateButton';

interface GestionnaireMenuProps {
  menu: MenuItem[];
  t: any;
  onUpdateMenu: (newMenu: MenuItem[], deletedViews?: string[]) => void;
  onRefreshMenus: () => void;
  lang: Language;
  siteData: SiteData;
  onEditPageContent?: (view: string) => void;
  notifyAction?: (action: string, target: string, details: string) => void;
}

const GestionnaireMenu: React.FC<GestionnaireMenuProps> = ({ menu, lang, t, onUpdateMenu, onRefreshMenus, onEditPageContent, siteData, notifyAction }) => {
  const isRtl = lang === 'ar';
  const [isSaving, setIsSaving] = useState(false);
  const [editLang, setEditLang] = useState<Language>(lang);

  const deleteItem = (id: string) => {
    const itemToDelete = menu.find(m => m.id === id);
    const label = itemToDelete?.label[lang] || 'Module';
    if (window.confirm(`${isRtl ? 'هل أنت متأكد من حذف' : 'Voulez-vous supprimer'} "${label}" ?`)) {
      console.log(`🗑️ Deleting main menu item: ${id}`);
      
      // Collect views to delete from pageContent
      const deletedViews: string[] = [];
      if (itemToDelete?.view) deletedViews.push(itemToDelete.view);
      if (itemToDelete?.subItems) {
        itemToDelete.subItems.forEach(sub => {
          if (sub.view) deletedViews.push(sub.view);
        });
      }

      const newMenu = menu.filter(item => item.id !== id);
      onUpdateMenu(newMenu, deletedViews);
      if (notifyAction) notifyAction('delete', 'Menu', `a supprimé le module: ${label}`);
    }
  };

  const addItem = () => {
    const id = Math.random().toString(36).substr(2, 9);
    const label = { fr: "NOUVEAU MODULE", ar: "وحدة جديدة", en: "NEW MODULE" };
    const newItem: MenuItem = {
      id: id,
      label: label,
      view: `dynamic-${id}` as AppView,
      subItems: []
    };
    onUpdateMenu([...menu, newItem]);
    if (notifyAction) notifyAction('add', 'Menu', `a ajouté un nouveau module: ${label.fr}`);
  };

  const addSubItem = (parentId: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newSubItem: MenuItem = {
      id: id,
      label: { fr: "Nouvelle Sous-page", ar: "صفحة فرعية جديدة", en: "New Sub-page" },
      view: `dynamic-${id}` as AppView
    };

    const newMenu = menu.map(item => {
      if (item.id === parentId) {
        return {
          ...item,
          subItems: [...(item.subItems || []), newSubItem]
        };
      }
      return item;
    });
    onUpdateMenu(newMenu);
  };

  const deleteSubItem = (parentId: string, subId: string) => {
    if (!window.confirm(isRtl ? 'هل تريد حذف هذه الصفحة الفرعية؟' : 'Supprimer cette sous-page ?')) return;
    console.log(`🗑️ Deleting sub-menu item: ${subId} from parent: ${parentId}`);
    
    let deletedView = '';

    const newMenu = menu.map(item => {
      if (item.id === parentId) {
        const subToDelete = item.subItems?.find(s => s.id === subId);
        if (subToDelete && subToDelete.view) deletedView = subToDelete.view;
        
        return {
          ...item,
          subItems: (item.subItems || []).filter(s => s.id !== subId)
        };
      }
      return item;
    });
    
    onUpdateMenu(newMenu, deletedView ? [deletedView] : undefined);
    if (notifyAction) notifyAction('delete', 'Menu', `a supprimé une sous-page`);
  };

  const updateItemLabel = (id: string, newLabel: string, targetLang: Language) => {
    const newMenu = menu.map(item => {
      if (item.id === id) return { ...item, label: { ...item.label, [targetLang]: newLabel } };
      if (item.subItems) {
        return {
          ...item,
          subItems: item.subItems.map(sub => sub.id === id ? { ...sub, label: { ...sub.label, [targetLang]: newLabel } } : sub)
        };
      }
      return item;
    });
    onUpdateMenu(newMenu);
  };

  const autoTranslateItem = async (id: string, sourceLang: Language, targetLang: Language, text: string) => {
    if (!text) return;
    const { translateText } = await import('../../src/utils/translator');
    const result = await translateText(text, sourceLang, targetLang);
    updateItemLabel(id, result, targetLang);
  };

  // Remarque: La sauvegarde est maintenant automatique via handleUpdateMenu

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-40" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black text-[#002b5c] uppercase tracking-tighter leading-none">
            {isRtl ? 'إدارة الهيكلة والصفحات' : 'Navigation & Pages'}
          </h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">
            {isRtl ? 'بناء التسلسل الهرمي للموقع والوحدات' : 'Architect the global navigation hierarchy and site modules.'}
          </p>
        </div>
        <div className="flex gap-4 relative z-10 items-center">
           <div className={`flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200 ${isRtl ? 'ml-4' : 'mr-4'}`}>
              {(['fr', 'ar', 'en'] as Language[]).map(l => (
                <button 
                  key={l} 
                  onClick={() => setEditLang(l)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:bg-slate-100'}`}
                >
                  {l === 'fr' ? 'FR' : l === 'ar' ? 'عربي' : 'EN'}
                </button>
              ))}
           </div>
           <button onClick={addItem} className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-primary/20">
              <Plus size={16} /> {isRtl ? 'إضافة وحدة' : 'ADD MODULE'}
           </button>
        </div>
      </div>

      {/* TREE LIST */}
      <div className="space-y-6">
        {menu.map((item) => (
          <div key={item.id} className="space-y-3">
            {/* PARENT ROW */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-5 flex items-center justify-between shadow-sm hover:border-primary/20 transition-all">
              <div className="flex items-center gap-6 flex-1">
                 <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-primary">
                    <Menu size={20} />
                 </div>
                 <div className="flex-1">
                    <div className="flex items-center gap-2">
                       <input 
                         type="text"
                         value={item.label[editLang] || ''}
                         onChange={(e) => updateItemLabel(item.id, e.target.value, editLang)}
                         className={`bg-transparent border-b border-transparent focus:border-primary/20 outline-none font-black text-[#002b5c] text-base w-full max-w-xs ${editLang === 'ar' ? 'text-right' : 'text-left'}`}
                         placeholder={item.label.fr || '...'}
                       />
                       <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                           <TranslateButton 
                             key={target}
                             text={item.label[editLang] || ''}
                             sourceLang={editLang}
                             targetLang={target}
                             onTranslated={(val) => updateItemLabel(item.id, val, target)}
                           />
                         ))}
                       </div>
                    </div>
                    <p className="text-[9px] text-slate-300 font-bold uppercase tracking-widest mt-1">MODULE ID: {item.id} • {editLang.toUpperCase()}</p>
                 </div>
              </div>

              <div className="flex items-center gap-2">
                 <button 
                   onClick={() => addSubItem(item.id)}
                   className="flex items-center gap-2 px-5 py-3 bg-blue-50 text-blue-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                 >
                    <PlusCircle size={14} /> {isRtl ? 'إضافة فرع' : 'ADD SUBITEM'}
                 </button>
                 
                 <button 
                   onClick={() => onEditPageContent?.(item.view)}
                   className="flex items-center gap-2 px-5 py-3 bg-emerald-50 text-emerald-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all"
                 >
                    <Layout size={14} /> {isRtl ? 'تعديل المحتوى' : 'EDIT CONTENT'}
                 </button>

                 <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteItem(item.id); }} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 size={18} />
                 </button>
              </div>
            </div>

            {/* CHILDREN ROWS - INDENTED */}
            {item.subItems && item.subItems.length > 0 && (
              <div className={`space-y-2 ${isRtl ? 'mr-12' : 'ml-12'}`}>
                {item.subItems.map(sub => (
                  <div key={sub.id} className="bg-white/40 border border-slate-100 rounded-2xl p-4 flex items-center justify-between hover:bg-white hover:shadow-md transition-all group">
                     <div className="flex items-center gap-4">
                        <div className="text-slate-200">
                           <ChevronRight size={16} className={isRtl ? 'rotate-180' : ''} />
                        </div>
                        <input 
                          type="text"
                          value={sub.label[editLang] || ''}
                          onChange={(e) => updateItemLabel(sub.id, e.target.value, editLang)}
                          className={`bg-transparent border-b border-transparent focus:border-primary/20 outline-none font-bold text-slate-600 text-sm min-w-[200px] ${editLang === 'ar' ? 'text-right' : 'text-left'}`}
                          placeholder={sub.label.fr || '...'}
                        />
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                           {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                             <TranslateButton 
                               key={target}
                               text={sub.label[editLang] || ''}
                               sourceLang={editLang}
                               targetLang={target}
                               onTranslated={(val) => updateItemLabel(sub.id, val, target)}
                             />
                           ))}
                        </div>
                     </div>
                     
                     <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                           onClick={() => onEditPageContent?.(sub.view)}
                           className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-all"
                           title="Modifier le contenu"
                        >
                           <FileEdit size={16} />
                        </button>
                        <button 
                           onClick={(e) => { e.preventDefault(); e.stopPropagation(); deleteSubItem(item.id, sub.id); }}
                           className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-all"
                        >
                           <Trash2 size={16} />
                        </button>
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {menu.length === 0 && (
          <div className="py-40 text-center bg-white rounded-[4rem] border border-dashed border-slate-200">
             <Layers size={64} className="mx-auto text-slate-100 mb-6" />
             <p className="text-slate-300 font-black uppercase tracking-[0.3em]">{isRtl ? 'لا توجد هيكلة حالية' : 'No navigation modules defined'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GestionnaireMenu;
