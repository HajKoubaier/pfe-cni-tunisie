import React, { useState } from 'react'; // Importation de React et du hook useState pour la gestion d'état
import { Plus, X, FileEdit } from 'lucide-react'; // Importation des icônes depuis la bibliothèque lucide-react
import { HeroSlide, Language, SiteData } from '../../types'; // Importation des types personnalisés pour le TypeScript

/**
 * Interface définissant les propriétés attendues par le composant HeroManager
 * Ce composant gère les diapositives (slides) de la page d'accueil
 */
interface HeroManagerProps {
  siteData: SiteData; // Les données globales du site
  heroForm: HeroSlide[]; // L'état actuel des diapositives dans le formulaire
  setHeroForm: (slides: HeroSlide[]) => void; // Fonction pour mettre à jour les diapositives
  activeSlideIdx: number; // L'index de la diapositive actuellement sélectionnée
  setActiveSlideIdx: (idx: number) => void; // Fonction pour changer de diapositive sélectionnée
  editLang: Language; // La langue actuellement sélectionnée pour l'édition
  setEditLang: (lang: Language) => void; // Fonction pour changer la langue d'édition
  handleUpdateSlide: (field: keyof HeroSlide, value: any) => void; // Fonction générique de mise à jour d'un champ simple
  handleUpdateSlideNested: (field: 'badge' | 'title' | 'subtitle' | 'description' | 'ctaText', nestedLang: Language, value: string) => void; // Fonction pour les champs traduisibles
  handleSaveHero: () => void; // Fonction pour enregistrer toutes les modifications
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: 'hero') => void; // Fonction pour gérer l'upload d'images
  t: any; // Objet contenant les traductions
  lang: Language; // Langue actuelle de l'interface
  isRtl: boolean; // Indicateur si la direction est de droite à gauche (arabe)
}

/**
 * Composant HeroManager : Permet de gérer les images et textes de la bannière principale (Hero)
 */
const HeroManager: React.FC<HeroManagerProps> = ({
  siteData,
  heroForm,
  setHeroForm,
  activeSlideIdx,
  setActiveSlideIdx,
  editLang,
  setEditLang,
  handleUpdateSlide,
  handleUpdateSlideNested,
  handleSaveHero,
  handleFileUpload,
  t,
  lang,
  isRtl
}) => {
  return (
    /* Conteneur principal avec design premium, bordures arrondies et fond blanc */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif en arrière-plan (Zellige) pour une touche esthétique tunisienne */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête de la section avec titre et bouton d'ajout */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre de la section récupéré depuis les traductions */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.hero_mgr}</h2>
          {/* Sous-titre explicatif en fonction de la langue */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة محتوى واجهة الاستقبال والشرائح.' : 'Manage hero section slides and visuals.'}
          </p>
        </div>
        
        {/* Bouton pour ajouter une nouvelle diapositive */}
        <button
          onClick={() => {
            const newSlide: HeroSlide = {
              id: Math.random().toString(36).substr(2, 9), // Génération d'un ID unique aléatoire
              badge: { fr: 'Nouveau', ar: 'جديد', en: 'New' }, // Valeurs par défaut traduisibles
              title: { fr: 'Titre', ar: 'عنوان', en: 'Title' },
              subtitle: { fr: 'Sous-titre', ar: 'عنوان فرعي', en: 'Subtitle' },
              description: { fr: 'Description', ar: 'وصف', en: 'Description' },
              imageUrl: '/assets/images/hero_bg.jpg', // Image par défaut
              ctaText: { fr: 'En savoir plus', ar: 'إكتشف المزيد', en: 'Learn More' },
              ctaLink: '#' // Lien par défaut
            };
            setHeroForm([...heroForm, newSlide]); // Mise à jour de la liste des slides
          }}
          className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} /> {lang === 'ar' ? 'إضافة شريحة' : 'ADD SLIDE'}
        </button>
      </div>

      {/* Barre de navigation entre les différentes diapositives existantes */}
      <div className="flex gap-4 relative z-10 overflow-x-auto pb-4 custom-scrollbar">
        {heroForm.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setActiveSlideIdx(idx)} // Sélectionner cette diapositive au clic
            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeSlideIdx === idx ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
          >
            Slide {idx + 1}
          </button>
        ))}
      </div>

      {/* Zone d'édition de la diapositive sélectionnée */}
      {heroForm[activeSlideIdx] && (
        <div className="grid lg:grid-cols-2 gap-10 relative z-10">
          
          {/* Colonne de gauche : Formulaires de texte */}
          <div className="space-y-8">
            
            {/* Sélecteur de langue pour l'édition des textes (FR, AR, EN) */}
            <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200 w-fit">
              {(['fr', 'ar', 'en'] as Language[]).map(l => (
                <button 
                  key={l} 
                  onClick={() => setEditLang(l)} 
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Champ de saisie pour le Badge (Petit texte au-dessus du titre) */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Badge ({editLang})</label>
              <input
                type="text"
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-black outline-none focus:border-blue-600 ${isRtl ? 'text-right' : 'text-left'}`}
                value={heroForm[activeSlideIdx].badge[editLang] || ''}
                onChange={(e) => handleUpdateSlideNested('badge', editLang, e.target.value)}
              />
            </div>

            {/* Champ de saisie pour le Titre principal */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Title ({editLang})</label>
              <input
                type="text"
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-black outline-none focus:border-blue-600 ${isRtl ? 'text-right' : 'text-left'}`}
                value={heroForm[activeSlideIdx].title[editLang] || ''}
                onChange={(e) => handleUpdateSlideNested('title', editLang, e.target.value)}
              />
            </div>

            {/* Gestion de l'image de fond de la diapositive */}
            <div className="space-y-4">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Image URL</label>
              <div className="flex gap-2">
                {/* Champ texte pour l'URL directe */}
                <input
                  type="text"
                  className={`flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-black outline-none focus:border-blue-600 ${isRtl ? 'text-right' : 'text-left'}`}
                  value={heroForm[activeSlideIdx].imageUrl}
                  onChange={(e) => handleUpdateSlide('imageUrl', e.target.value)}
                />
                {/* Bouton masqué pour l'upload de fichier local */}
                <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 p-4 rounded-xl transition-all flex items-center justify-center">
                  <Plus size={20} className="text-slate-600" />
                  <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'hero')} accept="image/*" />
                </label>
              </div>
            </div>
          </div>

          {/* Colonne de droite : Aperçu en direct et actions de sauvegarde/suppression */}
          <div className="space-y-8">
            {/* Boîte d'aperçu de l'image */}
            <div className="aspect-video bg-slate-100 rounded-[2rem] overflow-hidden border border-slate-200 shadow-md relative group">
              <img src={heroForm[activeSlideIdx].imageUrl} className="w-full h-full object-cover" alt="Preview" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white font-black text-xs uppercase tracking-widest">Live Preview</p>
              </div>
            </div>

            {/* Boutons d'action : Enregistrer ou Supprimer */}
            <div className="flex gap-4">
              {/* Bouton d'enregistrement global */}
              <button 
                onClick={handleSaveHero} 
                className="flex-1 bg-blue-600 text-white font-black py-4 rounded-xl text-[11px] uppercase tracking-widest shadow-lg hover:scale-105 transition-all"
              >
                SAVE ALL SLIDES
              </button>
              
              {/* Bouton de suppression de la diapositive courante */}
              <button
                onClick={() => {
                  if (heroForm.length <= 1) return; // Sécurité : garder au moins une slide
                  if (!confirm(t.dashboard.common.confirm_delete)) return; // Confirmation avant suppression
                  const newForm = heroForm.filter((_, i) => i !== activeSlideIdx); // Filtrer la slide à supprimer
                  setHeroForm(newForm); // Mettre à jour l'état
                  setActiveSlideIdx(0); // Revenir à la première slide
                }}
                className="px-8 py-4 border border-red-200 text-red-500 font-black rounded-xl text-[11px] uppercase tracking-widest hover:bg-red-50 transition-all"
              >
                DELETE SLIDE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroManager; // Exportation du composant pour utilisation dans Dashboard.tsx
