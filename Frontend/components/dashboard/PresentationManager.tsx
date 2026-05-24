import React from 'react'; // Importation de React
import { Language, SiteData } from '../../types'; // Importation des types personnalisés

/**
 * Interface pour les propriétés du composant PresentationManager
 * Gère le bloc de texte de présentation du CNI sur la page d'accueil
 */
interface PresentationManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Traductions
  editLang: Language; // Langue en cours d'édition (FR, AR ou EN)
  setEditLang: (lang: Language) => void; // Fonction pour changer la langue d'édition
  handleUpdatePresentation: (field: 'title' | 'content', nestedLang: Language, value: string) => void; // Fonction de mise à jour du contenu
}

/**
 * Composant PresentationManager : Administration du texte d'introduction
 */
const PresentationManager: React.FC<PresentationManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  editLang,
  setEditLang,
  handleUpdatePresentation
}) => {
  return (
    /* Conteneur principal avec design premium */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif zellige décoratif en fond */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête : Titre et sélecteur de langue d'édition */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre de la section */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
            {lang === 'ar' ? 'إدارة عرض المركز' : 'PRÉSENTATION CNI'}
          </h2>
          {/* Description dynamique */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'تعديل المحتوى التعريفي في الصفحة الرئيسية.' : 'Edit the introductory content on the home page.'}
          </p>
        </div>
        
        {/* Sélecteur de langue pour choisir quel texte traduire (FR, AR ou EN) */}
        <div className="flex gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
          {(['fr', 'ar', 'en'] as Language[]).map(l => (
            <button 
              key={l} 
              onClick={() => setEditLang(l)} 
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${editLang === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:bg-white'}`}
            >
              {l === 'ar' ? 'عربي' : l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Formulaire d'édition du texte de présentation */}
      <div className="space-y-8 relative z-10">
        
        {/* Champ : Titre principal de la présentation */}
        <div className="space-y-4">
          <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
            {lang === 'ar' ? 'العنوان الرئيسي' : 'MAIN TITLE'} ({editLang.toUpperCase()})
          </label>
          <input
            type="text"
            className={`w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-[13px] font-black text-slate-900 outline-none focus:bg-white focus:border-blue-600 transition-all ${isRtl ? 'text-right' : 'text-left'}`}
            value={siteData.presentation?.title[editLang] || ''}
            onChange={(e) => handleUpdatePresentation('title', editLang, e.target.value)}
          />
        </div>

        {/* Champ : Corps du texte (Textarea) */}
        <div className="space-y-4">
          <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
            {lang === 'ar' ? 'المحتوى النصي' : 'CONTENT BODY'} ({editLang.toUpperCase()})
          </label>
          <textarea
            className={`w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 text-lg text-slate-600 outline-none focus:bg-white focus:border-blue-600 transition-all amiri-font leading-relaxed min-h-[200px] ${isRtl ? 'text-right' : 'text-left'}`}
            value={siteData.presentation?.content[editLang] || ''}
            onChange={(e) => handleUpdatePresentation('content', editLang, e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default PresentationManager; // Exportation
