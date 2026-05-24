import React from 'react'; // Importation de React
import { Plus, Users, FileEdit, X } from 'lucide-react'; // Importation des icônes pour le design
import { Partner, Language, SiteData } from '../../types'; // Importation des types personnalisés
import { resolveFileUrl } from '../../src/utils/fileUtils';

/**
 * Interface pour les propriétés du composant PartnersManager
 * Permet de gérer la liste des institutions partenaires
 */
interface PartnersManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue d'affichage
  isRtl: boolean; // Direction du texte
  t: any; // Traductions
  openPartnerEditor: (partner?: Partner) => void; // Fonction pour ouvrir le modal d'édition
  handleDeletePartner: (id: string) => void; // Fonction pour supprimer un partenaire
}

/**
 * Composant PartnersManager : Gère l'affichage et l'administration des partenaires du CNI
 */
const PartnersManager: React.FC<PartnersManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  openPartnerEditor,
  handleDeletePartner
}) => {
  return (
    /* Conteneur principal avec design premium et bords arrondis */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif zellige en arrière-plan */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête : Titre et bouton Ajouter */}
      <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          {/* Titre de la section */}
          <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
            {lang === 'ar' ? 'إدارة الشركاء' : 'PARTNERS MANAGEMENT'}
          </h2>
          {/* Texte de description */}
          <p className="amiri-font text-slate-400 text-sm mt-1">
            {lang === 'ar' ? 'إضافة وتعديل شركاء المركز.' : 'Manage partner institutions and organizations.'}
          </p>
        </div>
        
        {/* Bouton pour ajouter un nouveau partenaire */}
        <button
          onClick={() => openPartnerEditor()} // Déclenche l'éditeur de partenaire vide
          className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl text-[11px] font-black shadow-lg hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
        >
          <Plus size={18} /> {lang === 'ar' ? 'إضافة شريك' : 'ADD PARTNER'}
        </button>
      </div>

      {/* Grille des cartes partenaires */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10">
        {(siteData.partners || []).map(p => (
          /* Carte partenaire individuelle */
          <div key={p.id} className="group bg-white border border-slate-100 rounded-[2.5rem] flex flex-col overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            
            {/* Haut de la carte : Titre sur fond bleu */}
            <div className="bg-blue-600 text-white p-6 text-center">
              <h4 className="font-black text-[11px] uppercase tracking-[0.2em] line-clamp-2 min-h-[32px] flex items-center justify-center">
                {p.name[lang] || p.name.fr}
              </h4>
            </div>

            {/* Zone centrale : Logo sur fond blanc */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white min-h-[160px]">
              <img src={resolveFileUrl(p.logo)} className="max-w-[80%] max-h-[100px] object-contain group-hover:scale-110 transition-transform" alt="Logo" />
            </div>

            {/* Zone basse : Informations de contact sur fond sombre */}
            <div className="bg-[#1a2b3c] text-white p-6 space-y-3">
              {/* Adresse */}
              <div className="flex items-start gap-3 text-[9px]">
                <span className="font-black text-blue-400 uppercase tracking-widest min-w-[60px]">ADRESSE :</span>
                <span className="text-slate-300 line-clamp-2">{(p.address?.[lang] || p.address?.fr) || '---'}</span>
              </div>
              {/* Téléphone */}
              <div className="flex items-center gap-3 text-[9px]">
                <span className="font-black text-blue-400 uppercase tracking-widest min-w-[60px]">TEL :</span>
                <span className="text-slate-300">{p.phone || '---'}</span>
              </div>
              {/* E-mail */}
              <div className="flex items-center gap-3 text-[9px]">
                <span className="font-black text-blue-400 uppercase tracking-widest min-w-[60px]">EMAIL :</span>
                <span className="text-slate-300 truncate">{p.email || '---'}</span>
              </div>

              {/* Boutons d'actions en bas de carte */}
              <div className="flex gap-2 pt-4 border-t border-white/10 mt-4">
                {/* Modifier le partenaire */}
                <button 
                  onClick={() => openPartnerEditor(p)} 
                  className="flex-1 py-3 bg-white/10 hover:bg-blue-600 text-white rounded-xl transition-all flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-widest"
                >
                  <FileEdit size={14} /> EDIT
                </button>
                {/* Supprimer le partenaire */}
                <button 
                  onClick={() => handleDeletePartner(p.id)} 
                  className="flex-1 py-3 bg-white/10 hover:bg-red-600 text-white rounded-xl transition-all flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-widest"
                >
                  <X size={14} /> DELETE
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Message si aucun partenaire n'existe */}
        {(siteData.partners || []).length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
            <Users size={48} className="mx-auto text-blue-600/20 mb-4" />
            <p className="text-slate-400 font-black uppercase tracking-widest text-[11px]">{t.dashboard.common.no_data}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PartnersManager; // Exportation
