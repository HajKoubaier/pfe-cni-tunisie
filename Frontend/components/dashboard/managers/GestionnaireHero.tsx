
import React, { useState } from 'react';
import { Globe, Plus, ImageIcon } from 'lucide-react';
import { HeroSlide, Language, SiteData } from '../../../types';

interface GestionnaireHeroProps {
  heroForm: HeroSlide[];
  setHeroForm: (form: HeroSlide[]) => void;
  lang: Language;
  t: any;
  handleSaveHero: () => void;
}

const GestionnaireHero: React.FC<GestionnaireHeroProps> = ({ heroForm, setHeroForm, lang, t, handleSaveHero }) => {
  const [editLang, setEditLang] = useState<Language>(lang);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const isRtl = lang === 'ar';

  const currentSlide = heroForm[activeSlideIdx];

  const handleUpdateSlide = (field: keyof HeroSlide, value: any) => {
    const newForm = [...heroForm];
    newForm[activeSlideIdx] = { ...newForm[activeSlideIdx], [field]: value };
    setHeroForm(newForm);
  };

  const handleUpdateSlideNested = (field: 'badge' | 'title' | 'subtitle' | 'description' | 'ctaText', nestedLang: Language, value: string) => {
    const newForm = [...heroForm];
    const currentSlide = newForm[activeSlideIdx];
    newForm[activeSlideIdx] = {
      ...currentSlide,
      [field]: { ...((currentSlide[field] as any) || {}), [nestedLang]: value }
    };
    setHeroForm(newForm);
  };

  if (!currentSlide) return <div className="p-8 text-center text-slate-300 font-black uppercase tracking-widest">{t.dashboard.common.no_data}</div>;

  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl space-y-10 relative overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>

      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.hero_mgr}</h2>
          <p className="amiri-font text-slate-400 text-sm mt-1">{lang === 'ar' ? 'إدارة الصور والنصوص في الشريط الرئيسي.' : 'Architect the global entrance narrative.'}</p>
        </div>
        <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
          {(['fr', 'ar', 'en'] as Language[]).map(l => (
            <button
              key={l}
              onClick={() => setEditLang(l)}
              className={`px-5 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-primary text-white shadow-md' : 'text-slate-400 hover:bg-slate-100'}`}
            >
              {l === 'fr' ? 'FR' : l === 'ar' ? 'عربي' : 'EN'}
            </button>
          ))}
        </div>
      </div>

      <div className={`flex gap-4 overflow-x-auto pb-6 custom-scrollbar relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
        {heroForm.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setActiveSlideIdx(idx)}
            className={`flex-shrink-0 px-8 py-4 rounded-[2rem] border-2 transition-all text-[11px] font-black uppercase tracking-widest flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''} ${activeSlideIdx === idx ? 'border-primary bg-blue-50 text-primary shadow-md' : 'border-slate-100 text-slate-300 hover:border-slate-200'}`}
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img src={s.imageUrl} className="w-full h-full object-cover" alt="" />
            </div>
            SLIDE {idx + 1}
          </button>
        ))}
        <button
          onClick={() => {
            const newSlide: HeroSlide = {
              id: Math.random().toString(36).substr(2, 9),
              badge: { fr: "NOUVEAU", ar: "جديد", en: "NEW" },
              title: { fr: "Nouveau Slide", ar: "شريحة جديدة", en: "New Slide" },
              subtitle: { fr: "Sous-titre", ar: "عنوان فرعي", en: "Subtitle" },
              description: { fr: "", ar: "", en: "" },
              imageUrl: "/assets/images/hero_bg.jpg"
            };
            setHeroForm([...heroForm, newSlide]);
          }}
          className="flex-shrink-0 px-8 py-4 rounded-[2rem] border-2 border-dashed border-slate-200 text-slate-300 hover:border-primary hover:text-primary hover:bg-blue-50 transition-all text-[11px] font-black uppercase tracking-widest"
        >
          + {t.dashboard.common.add_slide}
        </button>
      </div>

      <div className="space-y-8 pt-6 border-t border-slate-100 relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>{t.dashboard.common.subtitle} ({editLang})</label>
            <input
              type="text"
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm font-black text-slate-900 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
              value={(currentSlide.subtitle as Record<Language, string>)[editLang]}
              onChange={(e) => handleUpdateSlideNested('subtitle', editLang, e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>{t.dashboard.common.title} ({editLang})</label>
            <input
              type="text"
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-xl font-black text-slate-900 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
              value={(currentSlide.title as Record<Language, string>)[editLang]}
              onChange={(e) => handleUpdateSlideNested('title', editLang, e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>{t.dashboard.common.description} ({editLang})</label>
          <textarea
            rows={4}
            className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-6 text-sm text-slate-700 outline-none resize-none amiri-font leading-relaxed focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
            value={(currentSlide.description as Record<Language, string>)[editLang]}
            onChange={(e) => handleUpdateSlideNested('description', editLang, e.target.value)}
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>Badge ({editLang})</label>
            <input
              type="text"
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-[11px] font-black text-blue-700 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
              value={(currentSlide.badge as Record<Language, string>)[editLang] || ''}
              onChange={(e) => handleUpdateSlideNested('badge', editLang, e.target.value)}
              placeholder="Ex: CONCOURS, NOUVEAU..."
            />
          </div>
          <div className="space-y-3">
            <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>Texte du bouton (CTA) ({editLang})</label>
            <input
              type="text"
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-[11px] font-black text-blue-700 outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
              value={(currentSlide.ctaText as Record<Language, string>)?.[editLang] || ''}
              onChange={(e) => handleUpdateSlideNested('ctaText', editLang, e.target.value)}
              placeholder="Ex: VOIR DÉTAILS, EN SAVOIR PLUS..."
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>{t.dashboard.common.url}</label>
            <input
              type="text"
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-[11px] font-black text-primary outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
              value={currentSlide.imageUrl}
              onChange={(e) => handleUpdateSlide('imageUrl', e.target.value)}
            />
          </div>
          <div className="space-y-3">
            <label className={`text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] block ${isRtl ? 'text-right' : 'text-left'}`}>{t.dashboard.common.cta_link}</label>
            <input
              type="text"
              className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-[11px] font-black text-primary outline-none focus:border-primary/50 shadow-sm ${isRtl ? 'text-right' : 'text-left'}`}
              value={currentSlide.ctaLink || ''}
              onChange={(e) => handleUpdateSlide('ctaLink', e.target.value)}
              placeholder="Ex: http://..."
            />
          </div>
        </div>

        <div className={`flex justify-between pt-8 gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button
            onClick={handleSaveHero}
            className="bg-primary text-white font-black px-12 py-5 rounded-[2rem] text-[11px] uppercase tracking-[0.3em] shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            {t.dashboard.common.save_all}
          </button>
          <button
            onClick={() => {
              if (heroForm.length <= 1) return;
              if (!confirm(t.dashboard.common.confirm_delete)) return;
              const newForm = heroForm.filter((_, i) => i !== activeSlideIdx);
              setHeroForm(newForm);
              setActiveSlideIdx(0);
            }}
            className="px-10 py-5 border border-red-200 text-red-600 hover:bg-red-600 hover:text-white rounded-[2rem] text-[11px] font-black uppercase tracking-[0.2em] transition-all"
          >
            {t.dashboard.common.delete_slide}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GestionnaireHero;
