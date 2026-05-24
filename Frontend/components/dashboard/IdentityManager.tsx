import React from 'react'; // Importation de React
import { Image as ImageIcon, Loader2 } from 'lucide-react'; // Importation des icônes pour le logo et le chargement
import { Language, SiteData } from '../../types'; // Importation des types personnalisés

/**
 * Interface pour les propriétés du composant IdentityManager
 * Gère les paramètres globaux comme les couleurs de la marque et le logo
 */
interface IdentityManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue actuelle de l'interface
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Objet de traductions
  onUpdateSiteData: (data: SiteData) => void; // Fonction pour mettre à jour les données du site
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>, target: 'logo') => void; // Fonction pour uploader le logo
  uploading: boolean; // État de chargement du fichier en cours
}

/**
 * Composant IdentityManager : Contrôle l'identité visuelle (couleurs, logo) du portail
 */
const IdentityManager: React.FC<IdentityManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  onUpdateSiteData,
  handleFileUpload,
  uploading
}) => {
  return (
    /* Conteneur principal avec design premium, bordures arrondies et fond blanc */
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10 relative overflow-hidden" dir={t.dir}>
      
      {/* Motif décoratif en arrière-plan */}
      <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none"></div>
      
      {/* En-tête de la section : Titre et description */}
      <div className={`relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
        <h2 className="text-[22px] font-black text-slate-900 uppercase tracking-tight">
          {lang === 'ar' ? 'الإعدادات العامة' : 'GLOBAL SETTINGS'}
        </h2>
        <p className="amiri-font text-slate-400 text-sm mt-1">
          {lang === 'ar' ? 'تخصيص الهوية البصرية والألوان العامة للموقع.' : 'Customize global branding, colors and identity.'}
        </p>
      </div>

      {/* Grille divisée en deux colonnes : Couleurs et Logo */}
      <div className="grid md:grid-cols-2 gap-10 relative z-10">
        
        {/* Colonne de gauche : Gestion des couleurs de la marque */}
        <div className="space-y-6 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-4">Brand Colors</h3>

          {/* Couleur Primaire (Bleu CNI) */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Primary Color (CNI Blue)</label>
              {/* Sélecteur de couleur visuel */}
              <input 
                type="color" 
                className="w-10 h-10 rounded-xl cursor-pointer border-2 border-white shadow-sm" 
                value={siteData.globalSettings?.primaryColor || '#0055a4'} 
                onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), primaryColor: e.target.value } })} 
              />
            </div>
            {/* Champ texte pour le code Hexadécimal */}
            <input 
              type="text" 
              className="w-full bg-white border border-slate-200 rounded-xl p-4 text-xs font-mono" 
              value={siteData.globalSettings?.primaryColor || '#0055a4'} 
              onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), primaryColor: e.target.value } })} 
            />
          </div>

          {/* Couleur Secondaire (Rouge) */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-red-600 uppercase tracking-widest">Secondary Color (Red)</label>
              {/* Sélecteur de couleur visuel */}
              <input 
                type="color" 
                className="w-10 h-10 rounded-xl cursor-pointer border-2 border-white shadow-sm" 
                value={siteData.globalSettings?.secondaryColor || '#e70013'} 
                onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), secondaryColor: e.target.value } })} 
              />
            </div>
            {/* Champ texte pour le code Hexadécimal */}
            <input 
              type="text" 
              className="w-full bg-white border border-slate-200 rounded-xl p-4 text-xs font-mono" 
              value={siteData.globalSettings?.secondaryColor || '#e70013'} 
              onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), secondaryColor: e.target.value } })} 
            />
          </div>
        </div>

        {/* Colonne de droite : Gestion du Logo du site */}
        <div className="space-y-6 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-4">Site Identity</h3>
          
          {/* Global Logo */}
          <div className="space-y-4">
            <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Global Site Logo URL</label>
            <div className="flex gap-4">
              {/* Champ pour l'URL directe du logo */}
              <input 
                type="text" 
                className="flex-1 bg-white border border-slate-200 rounded-xl p-4 text-xs" 
                value={siteData.globalSettings?.siteLogo || '/assets/images/cni_logo.png'} 
                onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), siteLogo: e.target.value } })} 
              />
              {/* Bouton d'upload pour changer le logo par un fichier local */}
              <label className="cursor-pointer bg-blue-50 text-blue-600 p-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center shadow-sm shrink-0">
                {uploading ? <Loader2 size={24} className="animate-spin" /> : <ImageIcon size={24} />}
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
              </label>
            </div>
            
            {/* Logo Dimensions */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400">Width: {siteData.globalSettings?.logoWidth || 56}px</label>
                <input type="range" min="20" max="300" value={siteData.globalSettings?.logoWidth || 56} onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), logoWidth: parseInt(e.target.value) } })} className="w-full h-1 bg-blue-200 rounded-lg appearance-none cursor-pointer" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400">Height: {siteData.globalSettings?.logoHeight || 56}px</label>
                <input type="range" min="20" max="300" value={siteData.globalSettings?.logoHeight || 56} onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), logoHeight: parseInt(e.target.value) } })} className="w-full h-1 bg-blue-200 rounded-lg appearance-none cursor-pointer" />
              </div>
            </div>

            {/* Aperçu en direct du logo sélectionné */}
            {siteData.globalSettings?.siteLogo && (
              <div className="p-4 bg-white rounded-2xl border border-slate-200 flex items-center justify-center shadow-inner">
                <img 
                  src={siteData.globalSettings.siteLogo} 
                  style={{ 
                    width: siteData.globalSettings.logoWidth ? `${siteData.globalSettings.logoWidth}px` : '3rem',
                    height: siteData.globalSettings.logoHeight ? `${siteData.globalSettings.logoHeight}px` : 'auto'
                  }} 
                  className="object-contain" 
                  alt="Preview Logo" 
                />
              </div>
            )}
          </div>

          <div className="h-[1px] bg-slate-200 my-4"></div>

          {/* Tunisia Flag */}
          <div className="space-y-4">
            <label className="text-[10px] font-black text-red-600 uppercase tracking-widest">Tunisia Flag URL</label>
            <input 
              type="text" 
              className="w-full bg-white border border-slate-200 rounded-xl p-4 text-xs" 
              value={siteData.globalSettings?.drapeauUrl || '/assets/images/drapeau-tn.svg'} 
              onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), drapeauUrl: e.target.value } })} 
            />
            
            {/* Flag Dimensions */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400">Width: {siteData.globalSettings?.drapeauWidth || 24}px</label>
                <input type="range" min="10" max="100" value={siteData.globalSettings?.drapeauWidth || 24} onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), drapeauWidth: parseInt(e.target.value) } })} className="w-full h-1 bg-red-200 rounded-lg appearance-none cursor-pointer" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400">Height: {siteData.globalSettings?.drapeauHeight || 16}px</label>
                <input type="range" min="10" max="100" value={siteData.globalSettings?.drapeauHeight || 16} onChange={e => onUpdateSiteData({ ...siteData, globalSettings: { ...(siteData.globalSettings || {}), drapeauHeight: parseInt(e.target.value) } })} className="w-full h-1 bg-red-200 rounded-lg appearance-none cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdentityManager; // Exportation du composant
