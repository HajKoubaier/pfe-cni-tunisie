import React from 'react'; // Importation de React
import { ImageIcon, Plus, FileEdit, X, Video } from 'lucide-react'; // Importation des icônes
import { Language, SiteData, MediaItem } from '../../types'; // Importation des types

/**
 * Interface pour les propriétés du composant MediaManager
 * Gère la galerie multimédia (Images et Vidéos)
 */
interface MediaManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Traductions
  openMediaEditor: (media?: MediaItem) => void; // Fonction pour ouvrir l'éditeur de média
  handleDeleteMedia: (id: string) => void; // Fonction pour supprimer un média
}

/**
 * Composant MediaManager : Gestionnaire de la galerie photos et vidéos
 */
const MediaManager: React.FC<MediaManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openMediaEditor,
  handleDeleteMedia
}) => {
  return (
    /* Conteneur principal avec design premium */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif en fond */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête : Titre et Bouton Ajouter */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
            {t.dashboard.media}
          </h2>
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة محتوى الوسائط والترويج البصري.' : 'Manage visual and promotional media assets.'}
          </p>
        </div>
        
        {/* Bouton pour ajouter un nouveau média (Image ou Vidéo) */}
        <button
          onClick={() => openMediaEditor()}
          className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} /> {t.dashboard.common.add_media}
        </button>
      </div>

      {/* Grille d'affichage des médias */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
        {(siteData.media || []).map(m => (
          <div key={m.id} className="group relative aspect-square rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm hover:border-blue-600/40 transition-all bg-slate-50">
            {/* Image de fond ou miniature */}
            <img src={m.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
            
            {/* Overlay d'actions apparaissant au survol */}
            <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-5 ${isRtl ? 'text-right' : 'text-left'}`}>
              <p className="text-white text-[12px] font-black truncate">
                {typeof m.title === 'string' ? m.title : (m.title[lang] || m.title.fr)}
              </p>
              
              <div className={`flex justify-between items-center mt-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span className="text-[9px] text-blue-400 font-black uppercase tracking-widest">{m.type}</span>
                
                <div className="flex gap-2">
                  {/* Bouton Éditer */}
                  <button
                    onClick={() => openMediaEditor(m)}
                    className="p-2 bg-white/10 text-white rounded-xl hover:bg-blue-600 hover:text-white transition-all border border-white/10"
                  >
                    <FileEdit size={14} />
                  </button>
                  {/* Bouton Supprimer avec confirmation */}
                  <button
                    onClick={() => {
                      if (!confirm(t.dashboard.common.confirm_delete)) return;
                      handleDeleteMedia(m.id);
                    }}
                    className="p-2 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all border border-red-500/10"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Badge icône si c'est une vidéo */}
            {m.type === 'video' && (
              <div className="absolute top-4 right-4 w-9 h-9 bg-white/60 backdrop-blur-md rounded-xl border border-slate-200 flex items-center justify-center text-blue-600">
                <Video size={16} />
              </div>
            )}
          </div>
        ))}
        
        {/* Affichage si aucun média n'est présent */}
        {(siteData.media || []).length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <ImageIcon size={48} className="mx-auto text-blue-600/20 mb-4 animate-pulse" />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px]">
              {t.dashboard.common.no_data}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MediaManager; // Exportation
