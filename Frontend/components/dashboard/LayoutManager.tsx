import React from 'react'; // Importation de React
import { ChevronRight, Eye, EyeOff } from 'lucide-react'; // Importation des icônes pour la visibilité et l'ordonnancement
import { Language, SiteData } from '../../types'; // Importation des types personnalisés

/**
 * Interface pour les propriétés du composant LayoutManager
 * Gère l'ordre et la visibilité des sections de la page d'accueil
 */
interface LayoutManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue d'affichage de l'interface
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Objet contenant les traductions
  handleMoveDisposition: (idx: number, direction: 'up' | 'down') => void; // Fonction pour déplacer une section
  toggleVisibility: (id: string) => void; // Fonction pour masquer/afficher une section
}

/**
 * Composant LayoutManager : Permet de réorganiser dynamiquement les blocs de la page d'accueil
 */
const LayoutManager: React.FC<LayoutManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  handleMoveDisposition,
  toggleVisibility
}) => {
  return (
    /* Conteneur principal avec design premium, bordures très arrondies et fond blanc */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif en arrière-plan pour l'esthétique tunisienne */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête de la section avec titre et description */}
      <div className={`relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
        <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
          {lang === 'ar' ? 'تنسيق الصفحة الرئيسية' : 'HOME LAYOUT'}
        </h2>
        <p className="amiri-font text-slate-400 text-sm mt-1">
          {lang === 'ar' ? 'التحكم في ترتيب وظهور أقسام الصفحة الرئيسية.' : 'Reorder and toggle sections on the home page.'}
        </p>
      </div>

      {/* Liste des sections ordonnables */}
      <div className="space-y-4 relative z-10">
        {(siteData.homeDisposition || []).map((sectionId, idx) => (
          /* Carte pour chaque section de la page d'accueil */
          <div key={sectionId} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:shadow-md transition-all group">
            
            {/* Infos de la section (Numéro et Nom) */}
            <div className="flex items-center gap-6">
              {/* Badge affichant la position actuelle de la section */}
              <div className="w-10 h-10 bg-blue-600/10 text-blue-600 rounded-xl flex items-center justify-center font-black text-xs">
                {idx + 1}
              </div>
              <div>
                {/* Identifiant unique de la section */}
                <p className="font-black text-slate-900 text-sm uppercase tracking-widest">{sectionId}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Section Component</p>
              </div>
            </div>

            {/* Contrôles d'ordonnancement (Haut/Bas) et de Visibilité */}
            <div className="flex items-center gap-4">
              {/* Groupe de boutons pour monter ou descendre la section */}
              <div className="flex gap-1">
                {/* Monter la section */}
                <button 
                  onClick={() => handleMoveDisposition(idx, 'up')} 
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  disabled={idx === 0} // Désactivé si c'est déjà la première
                >
                  <ChevronRight size={18} className="-rotate-90" />
                </button>
                {/* Descendre la section */}
                <button 
                  onClick={() => handleMoveDisposition(idx, 'down')} 
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  disabled={idx === (siteData.homeDisposition?.length || 0) - 1} // Désactivé si c'est la dernière
                >
                  <ChevronRight size={18} className="rotate-90" />
                </button>
              </div>

              {/* Bouton pour activer ou désactiver la visibilité sur le frontend */}
              <button
                onClick={() => toggleVisibility(sectionId)}
                className={`p-3 rounded-xl transition-all ${siteData.visibility?.[sectionId] ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'}`}
              >
                {siteData.visibility?.[sectionId] ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LayoutManager; // Exportation du composant
