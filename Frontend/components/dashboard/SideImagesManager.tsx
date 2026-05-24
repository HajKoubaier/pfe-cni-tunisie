import React from 'react'; // Importation de React
import { ImageIcon, Plus, FileEdit, X } from 'lucide-react'; // Importation des icônes
import { Language, SiteData, MediaItem } from '../../types'; // Importation des types

/**
 * Interface pour les propriétés du composant SideImagesManager
 * Gère les images flottantes sur les côtés du portail
 */
interface SideImagesManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Traductions
  openSideImageEditor: (image?: any) => void; // Fonction pour ouvrir l'éditeur d'image latérale
  handleDeleteSideImage: (id: string) => void; // Fonction pour supprimer une image latérale
}

/**
 * Composant SideImagesManager : Administration des bannières flottantes latérales
 */
const SideImagesManager: React.FC<SideImagesManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openSideImageEditor,
  handleDeleteSideImage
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
            {lang === 'ar' ? 'الصور الجانبية' : 'IMAGES LATÉRALES'}
          </h2>
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إدارة الصور والروابط الجانبية التي تظهر على حواف الموقع.' : 'Manage floating banners displayed on the portal edges.'}
          </p>
        </div>
        
        {/* Bouton pour ajouter une nouvelle image latérale */}
        <button
          onClick={() => openSideImageEditor()}
          className={`flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <Plus size={18} /> {lang === 'ar' ? 'إضافة صورة' : 'ADD SIDE IMAGE'}
        </button>
      </div>

      {/* Grille d'affichage des bannières latérales */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 relative z-10">
        {(siteData.sideImages || []).map(p => (
          <div key={p.id} className="p-4 bg-slate-50 border border-slate-100 rounded-3xl group flex flex-col items-center gap-4 relative shadow-sm hover:bg-white hover:shadow-md transition-all">
            
            {/* Miniature de l'image */}
            <div className="w-16 h-16 rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm flex-shrink-0">
              {p.url ? (
                <img 
                  src={p.url} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  alt="" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                  <ImageIcon size={24} />
                </div>
              )}
            </div>
            
            {/* Libellé (nom) de l'image */}
            <div className={`text-center flex-1 w-full truncate`}>
              <h4 className="font-bold text-slate-900 text-xs truncate">
                {p.label[lang] || p.label.fr}
              </h4>
            </div>
            
            {/* Actions (Éditer / Supprimer) */}
            <div className="flex gap-2 w-full mt-2">
              <button 
                onClick={() => openSideImageEditor(p)} 
                className="p-2 bg-white text-slate-600 rounded-xl hover:bg-slate-100 shadow-sm transition-all border border-slate-100 flex-1 flex justify-center"
              >
                <FileEdit size={14} />
              </button>
              <button 
                onClick={() => handleDeleteSideImage(p.id)} 
                className="p-2 bg-white text-red-600 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all border border-slate-100 flex-1 flex justify-center"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}
        
        {/* Affichage si aucune image latérale n'est trouvée */}
        {(siteData.sideImages || []).length === 0 && (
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

export default SideImagesManager; // Exportation
