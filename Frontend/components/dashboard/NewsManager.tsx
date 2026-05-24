import React from 'react'; // Importation de React
import { Plus, FileEdit, X, FileText } from 'lucide-react'; // Importation des icônes pour l'interface
import { NewsItem, Language, SiteData } from '../../types'; // Importation des types pour garantir la cohérence des données

/**
 * Interface pour les propriétés du composant NewsManager
 * Ce composant gère la liste et l'édition des actualités
 */
interface NewsManagerProps {
  siteData: SiteData; // Données globales contenant la liste des news
  lang: Language; // Langue d'affichage de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Objet de traductions
  openNewsEditor: (news?: NewsItem) => void; // Fonction pour ouvrir la fenêtre de modification d'une news
  handleDeleteNews: (id: string) => void; // Fonction pour supprimer une actualité
}

/**
 * Composant NewsManager : Affiche et permet de gérer les actualités du portail
 */
const NewsManager: React.FC<NewsManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openNewsEditor,
  handleDeleteNews
}) => {
  return (
    /* Conteneur principal blanc avec design moderne et bords très arrondis */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif zellige en arrière-plan pour l'esthétique */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête avec titre de la section et bouton "Ajouter" */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre dynamique selon la traduction */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">{t.dashboard.news_mgr}</h2>
          {/* Texte explicatif en arabe ou français */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة ونشر الأخبار والمستجدات.' : 'Curate and broadcast latest news.'}
          </p>
        </div>
        
        {/* Bouton pour créer une nouvelle actualité */}
        <button
          onClick={() => openNewsEditor()} // Appel de la fonction sans argument pour créer une nouvelle news
          className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} /> {t.dashboard.common.add_news}
        </button>
      </div>

      {/* Liste des actualités existantes */}
      <div className="space-y-6 relative z-10">
        {(siteData.news || []).map(n => (
          /* Carte individuelle pour chaque actualité */
          <div key={n.id} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-blue-50 transition-all">
            
            {/* Contenu de gauche : Image et Titre */}
            <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
              {/* Vignette de l'image de l'actualité */}
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img src={n.imageUrl} className="w-full h-full object-cover" alt={n.title.fr} />
              </div>
              
              {/* Titre et date de l'actualité */}
              <div className={isRtl ? 'text-right' : 'text-left'}>
                {/* Titre coupé sur une ligne pour garder l'alignement */}
                <h4 className="font-bold text-slate-900 text-sm line-clamp-1">
                  {n.title[lang] || n.title.fr}
                </h4>
                {/* Date de publication */}
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">{n.date}</p>
              </div>
            </div>

            {/* Boutons d'actions à droite : Editer et Supprimer */}
            <div className="flex gap-2">
              {/* Bouton Editer : ouvre le modal avec les données de la news */}
              <button 
                onClick={() => openNewsEditor(n)} 
                className="p-2 bg-white text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm transition-all"
              >
                <FileEdit size={16} />
              </button>
              
              {/* Bouton Supprimer : déclenche la fonction de suppression par ID */}
              <button 
                onClick={() => handleDeleteNews(n.id)} 
                className="p-2 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}

        {/* Message affiché si aucune actualité n'est disponible */}
        {(siteData.news || []).length === 0 && (
          <div className="py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <FileText size={48} className="mx-auto text-blue-600/20 mb-4" />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px]">{t.dashboard.common.no_data}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsManager; // Exportation du composant
