import React, { useState, useEffect } from 'react';
import { 
  Trash2, 
  Save, 
  ChevronDown, 
  ChevronUp, 
  Type, 
  Search,
  CheckCircle2,
  AlertCircle,
  Layout,
  Image as ImageIcon,
  Video,
  Sparkles,
  Palette,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Sliders
} from 'lucide-react';
import { Language, SiteData, PageSection, AppView } from '../../types';
import TranslateButton from './TranslateButton';

interface EditeurContenuProps {
  siteData: SiteData;
  lang: Language;
  t: any;
  onUpdateSiteData: (data: SiteData) => void;
  initialPage?: string | null;
}

const SECTION_TYPES = [
  { id: 'title', label: 'Titre / En-tête', icon: Type, color: 'text-blue-600' },

];

const EditeurContenu: React.FC<EditeurContenuProps> = ({ siteData, lang, t, onUpdateSiteData, initialPage }) => {
  const isRtl = lang === 'ar';
  const [selectedPageView, setSelectedPageView] = useState<AppView | ''>('');
  const [localSections, setLocalSections] = useState<PageSection[]>([]);
  const [expandedSectionIdx, setExpandedSectionIdx] = useState<number | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [editLang, setEditLang] = useState<Language>(lang);
  const [expandedStyleIdx, setExpandedStyleIdx] = useState<number | null>(null);

  // Sync editLang with site lang when it changes initially
  useEffect(() => {
    setEditLang(lang);
  }, [lang]);

  useEffect(() => {
    if (initialPage) {
      setSelectedPageView(initialPage as AppView);
    }
  }, [initialPage]);

  // Load existing sections for selected page
  useEffect(() => {
    if (selectedPageView) {
      const existing = siteData.pageContent?.[selectedPageView] || [];
      // Ensure each section has the basic structure to avoid runtime issues
      const sanitized = existing.map(s => ({
        ...s,
        title: s.title || { fr: '', ar: '', en: '' },
        subtitle: s.subtitle || { fr: '', ar: '', en: '' },
        content: s.content || { fr: '', ar: '', en: '' },
        items: s.items || []
      }));
      setLocalSections(sanitized);
    } else {
      setLocalSections([]);
    }
    setExpandedSectionIdx(null);
  }, [selectedPageView, siteData.pageContent]);

  const handleSave = () => {
    if (!selectedPageView) return;
    
    setSaveStatus('saving');
    const newPageContent = {
      ...(siteData.pageContent || {}),
      [selectedPageView]: localSections
    };

    onUpdateSiteData({
      ...siteData,
      pageContent: newPageContent
    });

    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }, 800);
  };

  const addSection = (type: any) => {
    const newSection: PageSection = {
      id: Math.random().toString(36).substr(2, 9),
      type: type as any,
      title: { fr: '', ar: '', en: '' },
      subtitle: { fr: '', ar: '', en: '' },
      content: { fr: '', ar: '', en: '' },
      imageUrl: '',
      videoUrl: '',
      items: []
    };
    setLocalSections([...localSections, newSection]);
    setExpandedSectionIdx(localSections.length); // Expand the newly added section
  };

  const removeSection = (idx: number) => {
    if (window.confirm(isRtl ? 'هل أنت متأكد من حذف هذا القسم؟' : 'Supprimer cette section ?')) {
      const newList = localSections.filter((_, i) => i !== idx);
      setLocalSections(newList);
      
      // Sauvegarde immédiate pour la réactivité
      if (selectedPageView) {
        const newPageContent = {
          ...(siteData.pageContent || {}),
          [selectedPageView]: newList
        };
        onUpdateSiteData({
          ...siteData,
          pageContent: newPageContent
        });
        console.log(`🗑️ Section deleted and saved for: ${selectedPageView}`);
      }
    }
  };

  const updateSection = (idx: number, updates: Partial<PageSection>) => {
    const newList = [...localSections];
    newList[idx] = { ...newList[idx], ...updates };
    setLocalSections(newList);
  };

  const updateSectionText = (idx: number, field: 'title' | 'subtitle' | 'content', text: string, targetLang?: Language) => {
    const newList = [...localSections];
    const section = newList[idx];
    if (!section) return;
    
    const currentVal = section[field] || { fr: '', ar: '', en: '' };
    // Handle cases where currentVal might be a string (legacy)
    const record = typeof currentVal === 'object' ? { ...currentVal } : { fr: currentVal as string, ar: '', en: '' };
    
    (record as any)[targetLang || editLang] = text;
    newList[idx] = { ...section, [field]: record };
    setLocalSections(newList);
  };

  const moveSection = (idx: number, direction: 'up' | 'down') => {
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === localSections.length - 1) return;

    const newList = [...localSections];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    [newList[idx], newList[targetIdx]] = [newList[targetIdx], newList[idx]];
    setLocalSections(newList);
    setExpandedSectionIdx(targetIdx);
  };

  // Get list of pages from menu to populate select
  const availablePages = (siteData.mainMenu || [])
    .flatMap(item => [item, ...(item.subItems || [])])
    .filter(item => item && item.view)
    .sort((a, b) => {
      const aLabel = (a.label && a.label[lang]) || (a.label && a.label.fr) || '';
      const bLabel = (b.label && b.label[lang]) || (b.label && b.label.fr) || '';
      return aLabel.localeCompare(bLabel);
    });

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Configuration Header */}
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10 ${isRtl ? 'md:flex-row-reverse' : ''}`}>
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h2 className="text-2xl font-black text-[#002b5c] uppercase tracking-tight">
              {isRtl ? 'محرر المحتوى المتقدم' : 'Éditeur de Contenu Avancé'}
            </h2>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              {isRtl ? 'إدارة أقسام الصفحات والنصوص والوسائط.' : 'Gérez les sections de page, les textes et les médias.'}
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Lang Switcher for Editing */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {(['fr', 'ar', 'en'] as Language[]).map(l => (
                <button 
                    key={l} 
                    onClick={() => setEditLang(l)}
                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-[#002b5c] text-white shadow-lg' : 'text-slate-400 hover:text-[#002b5c]'}`}
                >
                    {l === 'fr' ? 'FR' : l === 'ar' ? 'عربي' : 'EN'}
                </button>
                ))}
            </div>

            <div className="flex items-center gap-4">
              <select
                value={selectedPageView}
                onChange={(e) => setSelectedPageView(e.target.value as AppView)}
                className={`p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold min-w-[250px] focus:ring-4 ring-primary/10 transition-all outline-none ${isRtl ? 'text-right' : 'text-left'}`}
              >
                <option value="">-- {isRtl ? 'اختر صفحة للتعديل' : 'Sélectionnez une page'} --</option>
                {availablePages.map(page => (
                  <option key={page.id} value={page.view}>
                    {(page.label && page.label[editLang]) || (page.label && page.label.fr) || page.view}
                  </option>
                ))}
              </select>

              <button
                onClick={handleSave}
                disabled={!selectedPageView || saveStatus === 'saving'}
                className="flex items-center gap-2 bg-[#002b5c] text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-800 transition-all shadow-xl disabled:opacity-50"
              >
                {saveStatus === 'saving' ? (
                  <span className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full"></span>
                ) : saveStatus === 'success' ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <Save size={16} />
                )}
                {isRtl ? 'حفظ التغييرات' : t.dashboard.common.save}
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedPageView ? (
        <div className="grid lg:grid-cols-4 gap-8 h-full">
          {/* Sidebar: Section Management */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
              <h3 className={`text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ${isRtl ? 'text-right' : 'text-left'}`}>
                {isRtl ? 'أضف قسماً جديداً' : 'Ajouter une Section'}
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {SECTION_TYPES.map(type => (
                  <button
                    key={type.id}
                    onClick={() => addSection(type.id)}
                    className={`flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-primary/30 hover:shadow-md transition-all group ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                  >
                    <div className={`p-2 rounded-lg bg-white shadow-sm transition-colors group-hover:bg-primary/10 ${type.color}`}>
                      <type.icon size={16} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-700">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>


          </div>

          {/* Main Content: Section Editor */}
          <div className="lg:col-span-3 space-y-4">
            {localSections.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-[3rem] p-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                  <Layout size={32} />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold uppercase tracking-tight">{isRtl ? 'لا يوجد محتوى مخصص بعد' : 'Aucun contenu personnalisé'}</h4>
                  <p className="text-slate-400 text-xs mt-1">{isRtl ? 'ابدأ بإضافة قسم من القائمة اليمنى.' : 'Commencez par ajouter une section depuis le menu de gauche.'}</p>
                </div>
              </div>
            ) : (
              localSections.map((section, idx) => {
                const sectionType = SECTION_TYPES.find(t => t.id === section.type);
                const isExpanded = expandedSectionIdx === idx;
                
                return (
                  <div 
                    key={section.id} 
                    className={`bg-white border transition-all duration-500 overflow-hidden ${isExpanded ? 'rounded-[2.5rem] shadow-xl border-primary/20 ring-4 ring-primary/5' : 'rounded-2xl border-slate-200 shadow-sm hover:border-slate-300'}`}
                  >
                    {/* Section Header */}
                    <div 
                      className={`p-6 flex items-center justify-between cursor-pointer select-none bg-slate-50/30 ${isRtl ? 'flex-row-reverse' : ''}`}
                      onClick={() => setExpandedSectionIdx(isExpanded ? null : idx)}
                    >
                      <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <div className={`p-2 rounded-lg bg-white shadow-sm ${sectionType?.color}`}>
                          {sectionType ? <sectionType.icon size={16} /> : <div className="w-4 h-4 bg-slate-400" />}
                        </div>
                        <div>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Section {idx + 1} • {sectionType?.label}</span>
                          <span className="text-sm font-bold text-slate-900 truncate max-w-[300px]">
                            {section.title[lang] || section.title.fr || (isRtl ? 'بدون عنوان' : 'Sans titre')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button onClick={(e) => { e.stopPropagation(); moveSection(idx, 'up'); }} className="p-2 text-slate-400 hover:text-primary transition-colors disabled:opacity-30" disabled={idx === 0}>
                          <ChevronUp size={18} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); moveSection(idx, 'down'); }} className="p-2 text-slate-400 hover:text-primary transition-colors disabled:opacity-30" disabled={idx === localSections.length-1}>
                          <ChevronDown size={18} />
                        </button>
                        <div className="w-px h-6 bg-slate-200 mx-2"></div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeSection(idx); }} 
                          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Section Content */}
                    {isExpanded && (
                      <div className={`p-10 space-y-8 animate-in slide-in-from-top-4 duration-500 ${isRtl ? 'text-right' : 'text-left'}`}>
                        {/* Title Field */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                              {isRtl ? 'العنوان' : 'Titre'} ({editLang.toUpperCase()})
                            </label>
                            <div className="flex gap-1">
                               {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                                  <TranslateButton 
                                    key={target}
                                    text={section.title[editLang] || ''}
                                    sourceLang={editLang}
                                    targetLang={target}
                                    onTranslated={(val) => updateSectionText(idx, 'title', val, target)}
                                  />
                               ))}
                            </div>
                          </div>
                          <input
                            type="text"
                            value={section.title[editLang] || ''}
                            onChange={(e) => updateSectionText(idx, 'title', e.target.value)}
                            placeholder={isRtl ? 'أدخل العنوان هنا...' : 'Entrez le titre ici...'}
                            className={`w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold focus:bg-white focus:border-primary/50 outline-none transition-all ${isRtl ? 'text-right' : 'text-left'}`}
                          />
                        </div>

                        {/* Subtitle Field */}
                        <div className="space-y-3">
                           <div className="flex items-center justify-between">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                               {isRtl ? 'العنوان الفرعي' : 'Sous-titre'} ({editLang.toUpperCase()})
                            </label>
                            <div className="flex gap-1">
                               {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                                  <TranslateButton 
                                    key={target}
                                    text={section.subtitle?.[editLang] || ''}
                                    sourceLang={editLang}
                                    targetLang={target}
                                    onTranslated={(val) => updateSectionText(idx, 'subtitle', val, target)}
                                  />
                               ))}
                            </div>
                          </div>
                          <input
                            type="text"
                            value={section.subtitle?.[editLang] || ''}
                            onChange={(e) => updateSectionText(idx, 'subtitle', e.target.value)}
                            placeholder={isRtl ? 'أدخل العنوان الفرعي...' : 'Entrez le sous-titre...'}
                            className={`w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl font-medium focus:bg-white focus:border-primary/50 outline-none transition-all ${isRtl ? 'text-right' : 'text-left'}`}
                          />
                        </div>

                        {/* Content Field */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                              {isRtl ? 'المحتوى / النص' : 'Contenu / Texte'} ({editLang.toUpperCase()})
                            </label>
                            <div className="flex gap-1">
                               {(['fr', 'ar', 'en'] as Language[]).filter(l => l !== editLang).map(target => (
                                  <TranslateButton 
                                    key={target}
                                    text={section.content?.[editLang] || ''}
                                    sourceLang={editLang}
                                    targetLang={target}
                                    onTranslated={(val) => updateSectionText(idx, 'content', val, target)}
                                  />
                               ))}
                            </div>
                          </div>
                          <textarea
                            rows={5}
                            value={section.content?.[editLang] || ''}
                            onChange={(e) => updateSectionText(idx, 'content', e.target.value)}
                            placeholder={isRtl ? 'أدخل نص المحتوى هنا...' : 'Entrez le texte ici...'}
                            className={`w-full p-6 bg-slate-50 border border-slate-200 rounded-[2rem] font-medium leading-relaxed focus:bg-white focus:border-primary/50 outline-none transition-all resize-none ${isRtl ? 'text-right' : 'text-left'}`}
                          />
                        </div>

                        {/* Media Grid */}
                        <div className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                              <ImageIcon size={14} /> {isRtl ? 'رابط الصورة' : 'URL de l\'image'}
                            </label>
                            <input
                              type="text"
                              value={section.imageUrl || ''}
                              onChange={(e) => updateSection(idx, { imageUrl: e.target.value })}
                              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono outline-none focus:bg-white"
                            />
                            {section.imageUrl && (
                              <div className="mt-2 h-20 rounded-xl overflow-hidden border border-slate-100">
                                <img src={section.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                              <Video size={14} /> {isRtl ? 'رابط الفيديو' : 'URL de la vidéo'}
                            </label>
                            <input
                              type="text"
                              value={section.videoUrl || ''}
                              onChange={(e) => updateSection(idx, { videoUrl: e.target.value })}
                              placeholder="YouTube link, etc."
                              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono outline-none focus:bg-white"
                            />
                          </div>
                        </div>

                        {/* Collapsible Style and Typography Panel */}
                        <div className="border-t border-slate-100 pt-8 mt-8 space-y-4">
                          <button
                            type="button"
                            onClick={() => setExpandedStyleIdx(expandedStyleIdx === idx ? null : idx)}
                            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all duration-300 group"
                          >
                            <div className="flex items-center gap-3 text-slate-700">
                              <Sparkles size={16} className="text-amber-500 group-hover:animate-pulse" />
                              <span className="text-[11px] font-black uppercase tracking-wider">
                                {isRtl ? 'التنسيق والخطوط المتقدمة' : 'Style & Typographie Avancés'}
                              </span>
                            </div>
                            <ChevronDown
                              size={16}
                              className={`text-slate-400 transition-transform duration-300 ${
                                expandedStyleIdx === idx ? 'rotate-180 text-[#002b5c]' : ''
                              }`}
                            />
                          </button>

                          {expandedStyleIdx === idx && (
                            <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 space-y-6 animate-in slide-in-from-top-2 duration-300">
                              {/* Homepage Visibility Toggle */}
                              <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                                <div>
                                  <label className="text-[11px] font-bold text-slate-800 block">
                                    {isRtl ? 'عرض في الصفحة الرئيسية' : "Afficher sur la page d'accueil"}
                                  </label>
                                  <span className="text-[10px] text-slate-400 font-medium">
                                    {isRtl
                                      ? 'عرض هذا القسم ككتلة ديناميكية في أسفل الصفحة الرئيسية'
                                      : "Afficher cette section comme bloc dynamique en bas de l'accueil"}
                                  </span>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={section.showOnHomepage || false}
                                    onChange={(e) => updateSection(idx, { showOnHomepage: e.target.checked })}
                                    className="sr-only peer"
                                  />
                                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#002b5c]"></div>
                                </label>
                              </div>

                              {/* Typography Presets */}
                              <div className="grid md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'حجم عنوان القسم' : 'Taille Titre'}
                                  </label>
                                  <select
                                    value={section.style?.titleFontSize || ''}
                                    onChange={(e) =>
                                      updateSection(idx, {
                                        style: { ...section.style, titleFontSize: e.target.value },
                                      })
                                    }
                                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
                                  >
                                    <option value="">{isRtl ? 'افتراضي (كبير جداً)' : 'Par défaut (Très grand)'}</option>
                                    <option value="text-2xl">Petit (24px)</option>
                                    <option value="text-3xl">Moyen (30px)</option>
                                    <option value="text-4xl">Normal (36px)</option>
                                    <option value="text-5xl">Grand (48px)</option>
                                    <option value="text-6xl">Très Grand (60px)</option>
                                    <option value="text-7xl">Géant (72px)</option>
                                    <option value="text-8xl">Ultra (96px)</option>
                                  </select>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'حجم العنوان الفرعي' : 'Taille Sous-titre'}
                                  </label>
                                  <select
                                    value={section.style?.subtitleFontSize || ''}
                                    onChange={(e) =>
                                      updateSection(idx, {
                                        style: { ...section.style, subtitleFontSize: e.target.value },
                                      })
                                    }
                                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
                                  >
                                    <option value="">{isRtl ? 'افتراضي' : 'Par défaut'}</option>
                                    <option value="text-sm">Très Petit (14px)</option>
                                    <option value="text-base">Petit (16px)</option>
                                    <option value="text-lg">Normal (18px)</option>
                                    <option value="text-xl">Moyen (20px)</option>
                                    <option value="text-2xl">Grand (24px)</option>
                                    <option value="text-3xl">Très Grand (30px)</option>
                                  </select>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'حجم محتوى النص' : 'Taille du texte'}
                                  </label>
                                  <select
                                    value={section.style?.contentFontSize || ''}
                                    onChange={(e) =>
                                      updateSection(idx, {
                                        style: { ...section.style, contentFontSize: e.target.value },
                                      })
                                    }
                                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
                                  >
                                    <option value="">{isRtl ? 'افتراضي' : 'Par défaut'}</option>
                                    <option value="text-xs">Très Petit (12px)</option>
                                    <option value="text-sm">Petit (14px)</option>
                                    <option value="text-base">Moyen (16px)</option>
                                    <option value="text-lg">Grand (18px)</option>
                                    <option value="text-xl">Très Grand (20px)</option>
                                    <option value="text-2xl">Géant (24px)</option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid md:grid-cols-2 gap-6">
                                {/* Font Weight */}
                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'سمك الخط' : 'Épaisseur du texte'}
                                  </label>
                                  <select
                                    value={section.style?.fontWeight || ''}
                                    onChange={(e) =>
                                      updateSection(idx, {
                                        style: { ...section.style, fontWeight: e.target.value },
                                      })
                                    }
                                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
                                  >
                                    <option value="">{isRtl ? 'افتراضي (متوسط)' : 'Par défaut (Medium)'}</option>
                                    <option value="font-light">Fin (Light)</option>
                                    <option value="font-normal">Normal</option>
                                    <option value="font-medium">Moyen (Medium)</option>
                                    <option value="font-semibold">Demi-gras (Semibold)</option>
                                    <option value="font-bold">Gras (Bold)</option>
                                    <option value="font-black">Super gras (Black)</option>
                                  </select>
                                </div>

                                {/* Text Align */}
                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'محاذاة النص' : 'Alignement'}
                                  </label>
                                  <div className="flex bg-white p-1 rounded-xl border border-slate-200 gap-1">
                                    {(['left', 'center', 'right'] as const).map((align) => {
                                      const AlignIcon =
                                        align === 'left'
                                          ? AlignLeft
                                          : align === 'center'
                                          ? AlignCenter
                                          : AlignRight;
                                      return (
                                        <button
                                          key={align}
                                          type="button"
                                          onClick={() =>
                                            updateSection(idx, {
                                              style: { ...section.style, textAlign: align },
                                            })
                                          }
                                          className={`flex-1 py-2 rounded-lg flex items-center justify-center transition-all ${
                                            section.style?.textAlign === align
                                              ? 'bg-[#002b5c] text-white shadow-md'
                                              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                                          }`}
                                        >
                                          <AlignIcon size={16} />
                                        </button>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>

                              {/* Colors Config */}
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200/60">
                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'لون العنوان' : 'Couleur Titre'}
                                  </label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="color"
                                      value={section.style?.titleColor || '#00152b'}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, titleColor: e.target.value },
                                        })
                                      }
                                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer"
                                    />
                                    <input
                                      type="text"
                                      value={section.style?.titleColor || ''}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, titleColor: e.target.value },
                                        })
                                      }
                                      placeholder="#00152b"
                                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-[10px] font-mono text-slate-700 outline-none"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'لون العنوان الفرعي' : 'Couleur Sous-titre'}
                                  </label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="color"
                                      value={section.style?.subtitleColor || '#475569'}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, subtitleColor: e.target.value },
                                        })
                                      }
                                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer"
                                    />
                                    <input
                                      type="text"
                                      value={section.style?.subtitleColor || ''}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, subtitleColor: e.target.value },
                                        })
                                      }
                                      placeholder="#475569"
                                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-[10px] font-mono text-slate-700 outline-none"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                                    {isRtl ? 'لون النص' : 'Couleur Texte'}
                                  </label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="color"
                                      value={section.style?.contentColor || '#64748b'}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, contentColor: e.target.value },
                                        })
                                      }
                                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer"
                                    />
                                    <input
                                      type="text"
                                      value={section.style?.contentColor || ''}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, contentColor: e.target.value },
                                        })
                                      }
                                      placeholder="#64748b"
                                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-[10px] font-mono text-slate-700 outline-none"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block flex justify-between">
                                    <span>{isRtl ? 'لون الخلفية' : 'Couleur Fond'}</span>
                                    {section.style?.backgroundColor && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateSection(idx, {
                                            style: { ...section.style, backgroundColor: undefined },
                                          })
                                        }
                                        className="text-red-500 text-[9px] lowercase hover:underline"
                                      >
                                        {isRtl ? 'إزالة' : 'Reset'}
                                      </button>
                                    )}
                                  </label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="color"
                                      value={section.style?.backgroundColor || '#ffffff'}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, backgroundColor: e.target.value },
                                        })
                                      }
                                      className="w-10 h-10 border border-slate-200 rounded-lg cursor-pointer"
                                    />
                                    <input
                                      type="text"
                                      value={section.style?.backgroundColor || ''}
                                      onChange={(e) =>
                                        updateSection(idx, {
                                          style: { ...section.style, backgroundColor: e.target.value },
                                        })
                                      }
                                      placeholder="#ffffff"
                                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-[10px] font-mono text-slate-700 outline-none"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white p-20 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center space-y-6">
           <div className={`p-8 bg-blue-50 rounded-full text-blue-600 ${isRtl ? 'rotate-180' : ''}`}>
              <Search size={48} />
           </div>
           <div className="max-w-md">
              <h3 className="text-2xl font-black text-[#002b5c] uppercase tracking-tight">{isRtl ? 'ابدأ التحرير الآن' : 'Prête à l\'édition'}</h3>
              <p className="text-slate-500 text-sm mt-3 font-medium leading-relaxed">
                 {isRtl 
                   ? 'اختر الصفحة التي تريد تعديلها من القائمة أعلى يمين الشاشة. يمكنك تعديل النصوص والصور والفيديوهات الخاصة بكل صفحة.'
                   : 'Choisissez une page à modifier dans le menu déroulant ci-dessus. Vous pourrez ensuite ajouter et gérer les différentes sections de contenu.'}
              </p>
           </div>
        </div>
      )}
    </div>
  );
};

export default EditeurContenu;
