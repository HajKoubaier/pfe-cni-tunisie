import React from 'react'; // Importation de React
import { Plus, Monitor, FileEdit, X } from 'lucide-react'; // Importation des icônes nécessaires
import { Service, Language, SiteData } from '../../types'; // Importation des types pour la validation

/**
 * Interface pour les propriétés du composant ServicesManager
 * Ce composant permet de lister et gérer les services numériques
 */
interface ServicesManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue d'affichage
  isRtl: boolean; // Direction du texte
  t: any; // Traductions
  openServiceEditor: (service?: Service) => void; // Fonction pour ouvrir le modal d'édition
  handleDeleteService: (id: string) => void; // Fonction pour supprimer un service
}

/**
 * Composant ServicesManager : Gère la grille des prestations et services de l'institution
 */
const ServicesManager: React.FC<ServicesManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openServiceEditor,
  handleDeleteService
}) => {
  return (
    /* Conteneur principal avec design premium */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif de fond */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête avec titre et bouton d'ajout */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre de la section */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.services_mgr}</h2>
          {/* Description dynamique */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة الخدمات الرقمية المعروضة.' : 'Manage published digital services.'}
          </p>
        </div>
        
        {/* Bouton pour créer un nouveau service */}
        <button
          onClick={() => openServiceEditor()} // Ouvre le modal vide
          className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} /> {t.dashboard.common.add_service}
        </button>
      </div>

      {/* Grille d'affichage des services existants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {(siteData.services || []).map(s => (
          /* Carte pour chaque service */
          <div key={s.id} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-blue-50 transition-all">
            
            {/* Infos du service : Icône et Titre */}
            <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {/* Conteneur de l'icône */}
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-slate-200">
                <Monitor size={20} />
              </div>
              
              {/* Textes : Titre (selon langue) et ID */}
              <div className={isRtl ? 'text-right' : 'text-left'}>
                <h4 className="font-bold text-slate-900 text-sm">
                  {s.title[lang] || s.title.fr}
                </h4>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Service ID: {s.id}</p>
              </div>
            </div>

            {/* Boutons d'action pour le service spécifique */}
            <div className="flex gap-2">
              {/* Modifier le service */}
              <button 
                onClick={() => openServiceEditor(s)} 
                className="p-2 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm transition-all"
              >
                <FileEdit size={16} />
              </button>
              
              {/* Supprimer le service */}
              <button 
                onClick={() => handleDeleteService(s.id)} 
                className="p-2 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesManager; // Exportation
