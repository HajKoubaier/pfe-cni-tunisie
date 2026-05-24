import React, { useState } from 'react';
import { HeroSlide, Language, SiteData } from '../../types';
import { Trash2, Plus, Image as ImageIcon, Link2, CheckCircle2, FileText, ChevronUp, ChevronDown } from 'lucide-react';

interface Props {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  handleFileUpload: (file: File) => Promise<string | null>;
  uploading: boolean;
}

const GestionnaireHero: React.FC<Props> = ({ siteData, lang, onUpdateSiteData, handleFileUpload, uploading }) => {
  const isRtl = lang === 'ar';
  const [slides, setSlides] = useState<HeroSlide[]>(siteData.hero || []);
  const [editLang, setEditLang] = useState<Language>(lang);

  const saveToDb = (newSlides: HeroSlide[]) => {
    setSlides(newSlides);
    onUpdateSiteData({ ...siteData, hero: newSlides });
  };

  const addSlide = () => {
    const newSlide: HeroSlide = {
      id: Date.now().toString(),
      title: { fr: '', ar: '', en: '' },
      subtitle: { fr: '', ar: '', en: '' },
      description: { fr: '', ar: '', en: '' },
      badge: { fr: '', ar: '', en: '' },
      ctaText: { fr: '', ar: '', en: '' },
      imageUrl: '',
      ctaLink: '',
      style: {
        textAlign: 'center',
        height: 'large',
        fontFamily: 'jakarta',
        titleSize: 'lg',
        subtitleSize: 'lg'
      },
      pdfFiles: []
    };
    saveToDb([...slides, newSlide]);
  };

  const removeSlide = (id: string) => {
    if (window.confirm(isRtl ? 'هل أنت متأكد من حذف هذه اللافتة؟' : 'Supprimer cette bannière ?')) {
      saveToDb(slides.filter(s => s.id !== id));
    }
  };

  const updateSlide = (id: string, updates: Partial<HeroSlide>) => {
    saveToDb(slides.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const updateSlideText = (id: string, field: keyof HeroSlide, value: string) => {
    saveToDb(slides.map(s => {
      if (s.id === id) {
        const currentField = s[field] as Record<Language, string> || { fr: '', ar: '', en: '' };
        return { ...s, [field]: { ...currentField, [editLang]: value } };
      }
      return s;
    }));
  };

  const updateAlign = (id: string, align: 'left' | 'center' | 'right') => {
    saveToDb(slides.map(s => {
      if (s.id === id) {
        const currentStyle = s.style || {};
        return { ...s, style: { ...currentStyle, textAlign: align } };
      }
      return s;
    }));
  };

  const updateStyleKey = (id: string, key: 'height' | 'fontFamily' | 'titleSize' | 'subtitleSize' | 'imageLayout' | 'imageFit' | 'backgroundColor', value: string) => {
    saveToDb(slides.map(s => {
      if (s.id === id) {
        const currentStyle = s.style || {};
        return { ...s, style: { ...currentStyle, [key]: value } };
      }
      return s;
    }));
  };

  const moveSlide = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === slides.length - 1)) return;
    const newSlides = [...slides];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newSlides[index], newSlides[targetIndex]] = [newSlides[targetIndex], newSlides[index]];
    saveToDb(newSlides);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
        <div className={`flex items-center justify-between ${isRtl ? 'flex-row-reverse' : ''}`}>
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h2 className="text-2xl font-black text-[#002b5c] uppercase tracking-tight">
              {isRtl ? 'إدارة اللافتات (Bannière Automatique)' : 'Gestion des Bannières (Hero Slider)'}
            </h2>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              {isRtl ? 'أضف صور، نصوص وروابط PDF لتظهر في أعلى الصفحة الرئيسية' : 'Gérez les images, textes et liens (PDF) affichés en haut de la page d\'accueil.'}
            </p>
          </div>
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
        </div>
      </div>

      <div className="space-y-6">
        {slides.map((slide, index) => (
          <div key={slide.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 relative group overflow-hidden">
            <div className={`flex justify-between items-center mb-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <h3 className="font-black text-slate-800 text-lg">
                {isRtl ? `اللافتة ${index + 1}` : `Bannière ${index + 1}`}
              </h3>
              <div className="flex gap-2">
                <button onClick={() => moveSlide(index, 'up')} disabled={index === 0} className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-30">
                  <ChevronUp size={20} />
                </button>
                <button onClick={() => moveSlide(index, 'down')} disabled={index === slides.length - 1} className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-30">
                  <ChevronDown size={20} />
                </button>
                <button onClick={() => removeSlide(slide.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                  <Trash2 size={20} />
                </button>
              </div>
            </div>

            <div className={`grid md:grid-cols-2 gap-8 ${isRtl ? 'text-right' : 'text-left'}`}>
              
              {/* LEFT SIDE: Text properties and Alignment */}
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'محاذاة النص' : 'Alignement du texte'}</label>
                  <div className={`flex gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    {(['left', 'center', 'right'] as const).map(align => (
                      <button
                        key={align}
                        onClick={() => updateAlign(slide.id, align)}
                        className={`flex-1 py-3 px-4 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                          (slide.style?.textAlign || 'center') === align
                            ? 'bg-[#002b5c] text-white border-[#002b5c] shadow-md shadow-blue-900/10'
                            : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-700'
                        }`}
                      >
                        {align === 'left' ? (isRtl ? 'يسار' : 'Gauche') : align === 'right' ? (isRtl ? 'يمين' : 'Droite') : (isRtl ? 'وسط' : 'Centré')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom styling & dimensions section */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#002b5c] block mb-2">
                    {isRtl ? 'أبعاد وتصميم اللافتة' : 'Design & Dimensions'}
                  </span>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {/* Banner Height */}
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'ارتفاع اللافتة' : 'Hauteur de la lisière'}
                      </label>
                      <select
                        value={slide.style?.height || 'large'}
                        onChange={(e) => updateStyleKey(slide.id, 'height', e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold focus:border-blue-300 outline-none text-xs"
                      >
                        <option value="small">{isRtl ? 'صغير (55vh)' : 'Petite (55vh)'}</option>
                        <option value="medium">{isRtl ? 'متوسط (75vh)' : 'Moyenne (75vh)'}</option>
                        <option value="large">{isRtl ? 'كبير (90vh)' : 'Grande (90vh)'}</option>
                      </select>
                    </div>

                    {/* Font Family */}
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'نوع خط الكتابة' : 'Police de caractères'}
                      </label>
                      <select
                        value={slide.style?.fontFamily || 'jakarta'}
                        onChange={(e) => updateStyleKey(slide.id, 'fontFamily', e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold focus:border-blue-300 outline-none text-xs"
                      >
                        <option value="jakarta">Plus Jakarta Sans (Latin)</option>
                        <option value="cairo">Cairo (عربي حديث)</option>
                        <option value="tajawal">Tajawal (عربي أنيق)</option>
                        <option value="amiri">Amiri (عربي أصيل)</option>
                        <option value="plex">IBM Plex Sans (تقني محترف)</option>
                      </select>
                    </div>

                    {/* Title Size */}
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'حجم العنوان الرئيسي' : 'Taille du Titre'}
                      </label>
                      <select
                        value={slide.style?.titleSize || 'lg'}
                        onChange={(e) => updateStyleKey(slide.id, 'titleSize', e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold focus:border-blue-300 outline-none text-xs"
                      >
                        <option value="sm">{isRtl ? 'صغير' : 'Petit'}</option>
                        <option value="md">{isRtl ? 'متوسط' : 'Moyen'}</option>
                        <option value="lg">{isRtl ? 'كبير' : 'Grand'}</option>
                        <option value="xl">{isRtl ? 'ضخم جداً' : 'Très Grand'}</option>
                      </select>
                    </div>

                    {/* Subtitle Size */}
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'حجم العنوان الفرعي' : 'Taille du Sous-titre'}
                      </label>
                      <select
                        value={slide.style?.subtitleSize || 'lg'}
                        onChange={(e) => updateStyleKey(slide.id, 'subtitleSize', e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold focus:border-blue-300 outline-none text-xs"
                      >
                        <option value="sm">{isRtl ? 'صغير' : 'Petit'}</option>
                        <option value="md">{isRtl ? 'متوسط' : 'Moyen'}</option>
                        <option value="lg">{isRtl ? 'كبير' : 'Grand'}</option>
                      </select>
                    </div>

                    {/* Image Layout */}
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'عرض وموضع الصورة' : 'Disposition de l\'image'}
                      </label>
                      <select
                        value={slide.style?.imageLayout || 'background'}
                        onChange={(e) => updateStyleKey(slide.id, 'imageLayout', e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold focus:border-blue-300 outline-none text-xs"
                      >
                        <option value="background">{isRtl ? 'خلفية كاملة (Arrière-plan)' : 'Arrière-plan complet'}</option>
                        <option value="side">{isRtl ? 'بجانب النص (Côte-à-côte)' : 'À côté du texte (Side)'}</option>
                      </select>
                    </div>

                    {/* Image Fit */}
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'حجم وتمدد الصورة' : 'Ajustement de l\'image'}
                      </label>
                      <select
                        value={slide.style?.imageFit || 'cover'}
                        onChange={(e) => updateStyleKey(slide.id, 'imageFit', e.target.value)}
                        className="w-full p-3 bg-white border border-slate-200 rounded-xl font-bold focus:border-blue-300 outline-none text-xs"
                      >
                        <option value="cover">{isRtl ? 'تمديد لتغطية المساحة (Cover)' : 'Couvrir tout (Cover)'}</option>
                        <option value="contain">{isRtl ? 'احتواء كامل دون قص (Contain)' : 'Ajuster et conserver (Contain)'}</option>
                      </select>
                    </div>

                    {/* Custom Background Color */}
                    <div className="col-span-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">
                        {isRtl ? 'لون خلفية اللافتة (مفيد عند اختيار احتواء أو صورة جانبية)' : 'Couleur d\'arrière-plan (Utile en mode Side / Contain)'}
                      </label>
                      <div className={`flex gap-2 items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <input
                          type="color"
                          value={slide.style?.backgroundColor || '#00152b'}
                          onChange={(e) => updateStyleKey(slide.id, 'backgroundColor', e.target.value)}
                          className="w-12 h-10 border border-slate-200 rounded-xl cursor-pointer bg-white p-1"
                        />
                        <input
                          type="text"
                          value={slide.style?.backgroundColor || ''}
                          placeholder="#00152b"
                          onChange={(e) => updateStyleKey(slide.id, 'backgroundColor', e.target.value)}
                          className={`flex-1 p-2.5 bg-white border border-slate-200 rounded-xl font-bold text-xs outline-none focus:border-blue-300 ${isRtl ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'شعار اللافتة (البادج)' : 'Badge de la lisière'}</label>
                  <input
                    type="text"
                    value={slide.badge?.[editLang] || ''}
                    onChange={(e) => updateSlideText(slide.id, 'badge', e.target.value)}
                    placeholder={isRtl ? 'مثال: إعلان، مسابقة، بلاغ' : 'Ex: ANNONCE, CONCOURS'}
                    className={`w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:bg-white focus:border-blue-300 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'العنوان الرئيسي' : 'Titre Principal'}</label>
                  <input
                    type="text"
                    value={slide.title?.[editLang] || ''}
                    onChange={(e) => updateSlideText(slide.id, 'title', e.target.value)}
                    className={`w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold focus:bg-white focus:border-blue-300 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'العنوان الفرعي' : 'Sous-titre'}</label>
                  <input
                    type="text"
                    value={slide.subtitle?.[editLang] || ''}
                    onChange={(e) => updateSlideText(slide.id, 'subtitle', e.target.value)}
                    className={`w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-300 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'النص التعريفي' : 'Description'}</label>
                  <textarea
                    value={slide.description?.[editLang] || ''}
                    onChange={(e) => updateSlideText(slide.id, 'description', e.target.value)}
                    className={`w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-300 outline-none resize-none h-24 ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                </div>
              </div>

              {/* RIGHT SIDE: Action Buttons, Upload backgrounds */}
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'زر الاتصال الرئيسي (الرابط)' : 'Bouton d\'action principal (Lien)'}</label>
                  <div className={`flex gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <input
                      type="text"
                      value={slide.ctaText?.[editLang] || ''}
                      onChange={(e) => updateSlideText(slide.id, 'ctaText', e.target.value)}
                      placeholder={isRtl ? 'نص زر التفاعل' : 'Texte du bouton'}
                      className={`flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:border-blue-300 outline-none ${isRtl ? 'text-right' : 'text-left'}`}
                    />
                    <label className="flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-xl cursor-pointer hover:bg-blue-600 hover:text-white transition-all">
                      {uploading ? <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div> : <FileText size={20} />}
                      <input 
                        type="file" 
                        accept=".pdf" 
                        className="hidden" 
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = await handleFileUpload(file);
                            if (url) updateSlide(slide.id, { ctaLink: url });
                          }
                        }} 
                      />
                    </label>
                  </div>
                  {slide.ctaLink && (
                    <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1 font-bold">
                      <CheckCircle2 size={12} /> {isRtl ? 'ملف مرفق بنجاح للزر الرئيسي' : 'Fichier lié au bouton principal'}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{isRtl ? 'صورة الخلفية' : 'Image de fond'}</label>
                  <div className="relative group/image">
                    {slide.imageUrl ? (
                      <div className="h-[360px] w-full rounded-2xl overflow-hidden border-2 border-slate-200 relative">
                        <img src={slide.imageUrl} className="w-full h-full object-cover" alt="" />
                        <label className="absolute inset-0 bg-black/50 flex items-center justify-center text-white opacity-0 group-hover/image:opacity-100 cursor-pointer transition-opacity">
                          <span className="text-xs font-bold uppercase">{isRtl ? 'تغيير الصورة' : 'Changer l\'image'}</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = await handleFileUpload(file);
                                if (url) updateSlide(slide.id, { imageUrl: url });
                              }
                            }} 
                          />
                        </label>
                      </div>
                    ) : (
                      <label className="h-[360px] w-full rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 hover:border-blue-400 hover:text-blue-600 cursor-pointer transition-all">
                        {uploading ? <div className="animate-spin h-6 w-6 border-2 border-slate-400 border-t-transparent rounded-full"></div> : <ImageIcon size={24} className="mb-2" />}
                        <span className="text-xs font-bold uppercase">{isRtl ? 'رفع صورة' : 'Uploader une image'}</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file);
                              if (url) updateSlide(slide.id, { imageUrl: url });
                            }
                          }} 
                        />
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* FULL WIDTH: Multiple Associated PDF documents list manager */}
              <div className="border-t border-slate-100 pt-6 col-span-2 space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                  {isRtl ? 'وثائق الـ PDF المرفقة والمصاحبة للافتة (يمكنك رفع وثيقة أو أكثر)' : 'Documents PDF associés à la bannière (Ajoutez une ou plusieurs pièces jointes)'}
                </label>
                
                <div className="grid gap-3">
                  {(slide.pdfFiles || []).map((pdf, pIdx) => (
                    <div key={pIdx} className={`flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 ${isRtl ? 'flex-row-reverse' : ''}`}>
                      <div className="flex-1">
                        <input
                          type="text"
                          value={pdf.title?.[editLang] || ''}
                          placeholder={isRtl ? 'اسم الملف المرفق (مثال: شروط المشاركة، قائمة المقبولين)' : 'Titre du fichier joint (Ex: Conditions, Candidats)'}
                          onChange={(e) => {
                            const newPdfFiles = [...(slide.pdfFiles || [])];
                            newPdfFiles[pIdx] = {
                              ...newPdfFiles[pIdx],
                              title: {
                                ...(newPdfFiles[pIdx].title || { fr: '', ar: '', en: '' }),
                                [editLang]: e.target.value
                              }
                            };
                            updateSlide(slide.id, { pdfFiles: newPdfFiles });
                          }}
                          className={`w-full p-2.5 bg-white border border-slate-200 rounded-xl font-bold outline-none focus:border-blue-300 ${isRtl ? 'text-right' : 'text-left'}`}
                        />
                      </div>
                      
                      <div className={`flex gap-2 items-center ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <label className="flex items-center justify-center w-11 h-11 bg-blue-50 text-blue-600 rounded-xl cursor-pointer hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                          {uploading ? <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div> : <FileText size={18} />}
                          <input 
                            type="file" 
                            accept=".pdf" 
                            className="hidden" 
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = await handleFileUpload(file);
                                if (url) {
                                  const newPdfFiles = [...(slide.pdfFiles || [])];
                                  newPdfFiles[pIdx] = { ...newPdfFiles[pIdx], url };
                                  updateSlide(slide.id, { pdfFiles: newPdfFiles });
                                }
                              }
                            }} 
                          />
                        </label>
                        
                        {pdf.url && (
                          <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-100">
                            {isRtl ? 'جاهز' : 'Prêt'}
                          </span>
                        )}
                        
                        <button 
                          onClick={() => {
                            const newPdfFiles = (slide.pdfFiles || []).filter((_, idx) => idx !== pIdx);
                            updateSlide(slide.id, { pdfFiles: newPdfFiles });
                          }}
                          className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <button
                    onClick={() => {
                      const newPdfFiles = [...(slide.pdfFiles || []), { title: { fr: '', ar: '', en: '' }, url: '' }];
                      updateSlide(slide.id, { pdfFiles: newPdfFiles });
                    }}
                    className={`flex items-center gap-2 text-blue-600 hover:text-blue-700 font-black text-[10px] uppercase tracking-widest mt-2 p-3 hover:bg-blue-50 rounded-xl transition-all w-fit ${isRtl ? 'flex-row-reverse ml-auto' : 'mr-auto'}`}
                  >
                    <Plus size={16} />
                    {isRtl ? 'إضافة مرفق PDF جديد' : 'Ajouter un PDF joint'}
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}

        <button
          onClick={addSlide}
          className="w-full p-6 border-2 border-dashed border-blue-200 rounded-3xl flex flex-col items-center justify-center text-blue-400 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 transition-all font-black text-[10px] uppercase tracking-widest gap-2"
        >
          <Plus size={24} />
          {isRtl ? 'إضافة لافتة جديدة' : 'Ajouter une bannière'}
        </button>
      </div>
    </div>
  );
};

export default GestionnaireHero;
