import React from 'react'; // Importation de React
import { Plus, Briefcase, FileEdit, Trash2 } from 'lucide-react'; // Importation des icônes nécessaires
import { Project, Language, SiteData } from '../../types'; // Importation des types globaux

/**
 * Interface pour les propriétés du composant ProjectsManager
 * Gère la liste des projets mis en avant sur le site
 */
interface ProjectsManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue d'affichage
  isRtl: boolean; // Direction du texte
  t: any; // Traductions
  openProjectEditor: (project?: Project) => void; // Fonction pour ouvrir le modal d'édition
  handleDeleteProject: (id: string) => void; // Fonction pour supprimer un projet
}

/**
 * Composant ProjectsManager : Administration de la galerie des projets
 */
const ProjectsManager: React.FC<ProjectsManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openProjectEditor,
  handleDeleteProject
}) => {
  return (
    /* Conteneur principal avec design premium */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif de fond */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête : Titre et bouton Ajouter */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre de la section */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
            {lang === 'ar' ? 'إدارة المشاريع' : 'PROJECTS SHOWCASE'}
          </h2>
          {/* Texte explicatif */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة عرض المشاريع الكبرى في الصفحة الرئيسية.' : 'Manage major projects showcased on home.'}
          </p>
        </div>
        
        {/* Bouton pour ajouter un nouveau projet */}
        <button
          onClick={() => openProjectEditor()} // Ouvre l'éditeur de projet vide
          className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
        >
          <Plus size={18} /> {lang === 'ar' ? 'إضافة مشروع' : 'ADD PROJECT'}
        </button>
      </div>

      {/* Liste des projets existants */}
      <div className="space-y-6 relative z-10">
        {(siteData.projects || []).map(p => (
          /* Ligne individuelle pour chaque projet */
          <div key={p.id} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-[2rem] hover:bg-blue-50/50 transition-all">
            
            {/* Infos du projet : Image et Titre */}
            <div className="flex items-center gap-6">
              {/* Vignette de l'image du projet */}
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img src={p.image} className="w-full h-full object-cover" alt="Project" />
              </div>
              
              {/* Titre et indicateur de couleur */}
              <div>
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight">
                  {p.title[lang] || p.title.fr}
                </h4>
                <div className="flex items-center gap-3 mt-1">
                  {/* Petit cercle montrant la couleur associée au projet */}
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }}></div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{p.color}</span>
                </div>
              </div>
            </div>

            {/* Actions à droite */}
            <div className="flex gap-3">
              {/* Bouton Editer */}
              <button 
                onClick={() => openProjectEditor(p)} 
                className="p-3 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm transition-all"
              >
                <FileEdit size={16} />
              </button>
              
              {/* Bouton Supprimer */}
              <button 
                onClick={() => handleDeleteProject(p.id)} 
                className="p-3 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {/* Message si aucun projet n'est trouvé */}
        {(siteData.projects || []).length === 0 && (
          <div className="py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <Briefcase size={48} className="mx-auto text-blue-600/20 mb-4" />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px]">{t.dashboard.common.no_data}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsManager; // Exportation
