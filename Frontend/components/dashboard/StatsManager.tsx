import React from 'react'; // Importation de React
import { Plus, TrendingUp, FileEdit, X } from 'lucide-react'; // Importation des icônes pour le design
import { Stat, Language, SiteData } from '../../types'; // Importation des types personnalisés

/**
 * Interface pour les propriétés du composant StatsManager
 * Gère les compteurs et statistiques affichés sur la page d'accueil
 */
interface StatsManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue d'affichage
  isRtl: boolean; // Direction du texte
  t: any; // Traductions
  openStatEditor: (stat?: Stat) => void; // Fonction pour ouvrir le modal d'édition de stats
  handleDeleteStat: (id: string) => void; // Fonction pour supprimer une statistique
}

/**
 * Composant StatsManager : Administration des chiffres clés (ex: nombre d'utilisateurs, projets réalisés)
 */
const StatsManager: React.FC<StatsManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openStatEditor,
  handleDeleteStat
}) => {
  return (
    /* Conteneur principal avec design premium */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif en arrière-plan */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête : Titre et bouton Ajouter */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre de la section */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
            {lang === 'ar' ? 'إدارة الإحصائيات' : 'STATS MANAGEMENT'}
          </h2>
          {/* Texte de description */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة الأرقام والإحصائيات المعروضة في الصفحة الرئيسية.' : 'Manage statistics shown in the home about section.'}
          </p>
        </div>
        
        {/* Bouton pour ajouter une nouvelle statistique */}
        <button
          onClick={() => openStatEditor()} // Ouvre l'éditeur vide
          className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} /> {lang === 'ar' ? 'إضافة إحصائية' : 'ADD STAT'}
        </button>
      </div>

      {/* Grille d'affichage des statistiques existantes */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        {(siteData.stats || []).map(s => (
          /* Carte pour chaque statistique */
          <div key={s.id} className="p-8 bg-slate-50 border border-slate-100 rounded-[2rem] flex flex-col items-center text-center space-y-4 group hover:bg-white hover:shadow-md transition-all relative overflow-hidden">
            
            {/* Barre de couleur latérale pour l'esthétique */}
            <div className="absolute top-0 left-0 w-2 h-full" style={{ backgroundColor: s.color }}></div>
            
            {/* Valeur numérique de la statistique */}
            <span className="text-4xl font-black text-slate-900">{s.value}</span>
            
            {/* Label de la statistique (nommé selon la langue sélectionnée) */}
            <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: s.color }}>
              {s.label[lang] || s.label.fr}
            </span>
            
            {/* Boutons d'actions pour la stat spécifique */}
            <div className="flex gap-2 pt-2">
              {/* Modifier la stat */}
              <button 
                onClick={() => openStatEditor(s)} 
                className="p-2 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm transition-all"
              >
                <FileEdit size={14} />
              </button>
              
              {/* Supprimer la stat */}
              <button 
                onClick={() => handleDeleteStat(s.id)} 
                className="p-2 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}

        {/* Message affiché si aucune statistique n'est configurée */}
        {(siteData.stats || []).length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <TrendingUp size={48} className="mx-auto text-blue-600/20 mb-4" />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px]">{t.dashboard.common.no_data}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsManager; // Exportation
