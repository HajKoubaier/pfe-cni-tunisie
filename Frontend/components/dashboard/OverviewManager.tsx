import React from 'react'; // Importation de React
import { TrendingUp, Monitor, Activity, FileText, Layers, ImageIcon, GraduationCap } from 'lucide-react'; // Importation des icônes
import { Language, SiteData, User } from '../../types'; // Importation des types

/**
 * Interface pour les propriétés du composant OverviewManager
 * Gère l'affichage des statistiques rapides sur la page d'accueil de l'admin
 */
interface OverviewManagerProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface admin
  isRtl: boolean; // Direction du texte (RTL pour l'arabe)
  t: any; // Traductions
  user: User; // Utilisateur connecté
  isAdmin: boolean; // Si l'utilisateur est admin
}

/**
 * Composant OverviewManager : Tableaux de bord synthétiques (Admin & Staff)
 */
const OverviewManager: React.FC<OverviewManagerProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  user,
  isAdmin
}) => {
  
  /**
   * Affichage pour l'Administrateur (Statistiques Globales)
   */
  const renderAdminOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { label: t.dashboard.common.overview_stats.visits, value: '12,582', icon: <TrendingUp className="text-blue-600" />, bg: 'bg-slate-100' },
        { label: t.dashboard.common.overview_stats.services, value: (siteData.services?.length || 0).toString(), icon: <Monitor className="text-blue-600" />, bg: 'bg-slate-100' },
        { label: t.dashboard.common.overview_stats.uptime, value: '99.9%', icon: <Activity className="text-blue-600" />, bg: 'bg-slate-100' },
      ].map((stat, i) => (
        <div 
          key={i} 
          className={`bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex items-center justify-between hover:border-blue-600/30 hover:shadow-md transition-all group overflow-hidden relative ${isRtl ? 'flex-row-reverse' : ''}`}
        >
          <div className="absolute inset-0 geometric-pattern opacity-5 group-hover:opacity-10 pointer-events-none transition-opacity"></div>
          <div className={`space-y-2 relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
          </div>
          <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center border border-slate-200 shadow-sm relative z-10 group-hover:bg-blue-600 group-hover:text-white transition-all`}>
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );

  /**
   * Affichage pour le Staff (Statistiques Spécifiques au Rôle)
   */
  const renderStaffOverview = () => {
    const isComm = user.role === 'responsable_communication';
    const stats = isComm ? [
      { label: lang === 'ar' ? 'إجمالي الأخبار' : 'Total Actualités', value: siteData.news?.length || 0, icon: <FileText className="text-blue-600" />, bg: 'bg-blue-50' },
      { label: lang === 'ar' ? 'المقالات' : 'Articles', value: siteData.articles?.length || 0, icon: <Layers className="text-purple-600" />, bg: 'bg-purple-50' },
      { label: lang === 'ar' ? 'الوسائط' : 'Médias', value: siteData.media?.length || 0, icon: <ImageIcon className="text-emerald-600" />, bg: 'bg-emerald-50' },
    ] : [
      { label: lang === 'ar' ? 'إجمالي التكوينات' : 'Total Formations', value: siteData.trainings?.length || 0, icon: <GraduationCap className="text-emerald-600" />, bg: 'bg-emerald-50' },
      { label: lang === 'ar' ? 'الخدمات' : 'Services', value: siteData.services?.length || 0, icon: <Monitor className="text-blue-600" />, bg: 'bg-blue-50' },
      { label: lang === 'ar' ? 'ملفات PDF' : 'Fichiers PDF', value: siteData.pdfDocuments?.length || 0, icon: <FileText className="text-amber-600" />, bg: 'bg-amber-50' },
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className={`bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex items-center justify-between hover:border-primary/30 hover:shadow-md transition-all group overflow-hidden relative ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <div className="absolute inset-0 geometric-pattern opacity-5 group-hover:opacity-10 pointer-events-none transition-opacity"></div>
            <div className={`space-y-2 relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900">{stat.value}</p>
            </div>
            <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center border border-slate-200 shadow-sm relative z-10 group-hover:scale-110 transition-all`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return isAdmin ? renderAdminOverview() : renderStaffOverview();
};

export default OverviewManager; // Exportation
