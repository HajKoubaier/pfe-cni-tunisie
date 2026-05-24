import React from 'react'; // Importation de React
import { Monitor, FileText, MessageSquare, Bell, ArrowRight } from 'lucide-react'; // Importation des icônes
import { Language, SiteData, User } from '../../types'; // Importation des types

/**
 * Interface pour les propriétés du composant UserDashboard
 * Gère l'interface simplifiée pour les citoyens et entreprises
 */
interface UserDashboardProps {
  siteData: SiteData; // Données globales du site
  lang: Language; // Langue de l'interface
  isRtl: boolean; // Direction du texte
  t: any; // Traductions
  user: User; // Utilisateur citoyen/entreprise connecté
}

/**
 * Composant UserDashboard : Tableau de bord pour les utilisateurs finaux (Citoyens/Entreprises)
 */
const UserDashboard: React.FC<UserDashboardProps> = ({
  siteData,
  lang,
  isRtl,
  t,
  user
}) => {
  return (
    <div className="space-y-10 animate-reveal">
      {/* SECTION 1 : BANNIÈRE D'ACCUEIL UTILISATEUR */}
      <div className="bg-slate-900 rounded-[3rem] p-10 lg:p-16 relative overflow-hidden text-white shadow-2xl">
        <div className="absolute inset-0 geometric-pattern opacity-20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

        <div className={`relative z-10 max-w-2xl space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-0.5 bg-blue-500"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">
              {lang === 'ar' ? 'البوابة المواطنية الرقمية' : 'CITIZEN DIGITAL GATEWAY'}
            </span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight">
            {lang === 'ar' ? `مرحباً بك، ${user.fullName}` : `Bienvenue, ${user.fullName}`}
          </h1>
          <p className="amiri-font text-slate-400 text-lg lg:text-xl leading-relaxed">
            {lang === 'ar'
              ? 'بوابتكم الموحدة للولوج إلى الخدمات الرقمية والوثائق الرسمية للمركز الوطني للإعلامية.'
              : 'Votre portail unifié pour accéder aux services numériques et documents officiels du CNI.'}
          </p>
          <div className={`flex flex-wrap gap-4 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all shadow-lg hover:scale-105 active:scale-95">
              {lang === 'ar' ? 'إستكشاف الخدمات' : 'EXPLORE SERVICES'}
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-white/10 transition-all">
              {lang === 'ar' ? 'دليل المستخدم' : 'USER GUIDE'}
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2 : ACTIONS RAPIDES (CARTES DE STATS) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: lang === 'ar' ? 'خدماتي' : 'Mes Services', icon: <Monitor size={24} />, count: '12', color: 'blue' },
          { label: lang === 'ar' ? 'وثائقي' : 'Mes Documents', icon: <FileText size={24} />, count: '05', color: 'emerald' },
          { label: lang === 'ar' ? 'الطلبات' : 'Mes Requêtes', icon: <MessageSquare size={24} />, count: '02', color: 'purple' },
          { label: lang === 'ar' ? 'الإشعارات' : 'Notifications', icon: <Bell size={24} />, count: '08', color: 'amber' },
        ].map((item, i) => (
          <div 
            key={i} 
            className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
          >
            <div className="absolute inset-0 zellige-pattern opacity-[0.03] group-hover:opacity-[0.06] transition-opacity"></div>
            <div className={`flex justify-between items-start relative z-10 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className={`w-14 h-14 rounded-2xl bg-${item.color}-50 text-${item.color}-600 flex items-center justify-center border border-${item.color}-100 shadow-sm group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <span className="text-3xl font-black text-slate-200 group-hover:text-slate-900 transition-colors">
                {item.count}
              </span>
            </div>
            <div className={`mt-6 space-y-1 relative z-10 ${isRtl ? 'text-right' : 'text-left'}`}>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                {item.label}
              </h3>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                {lang === 'ar' ? 'إدارة الكل' : 'MANAGE ALL'}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* SECTION 3 : LISTE DES SERVICES ACTIFS */}
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 relative overflow-hidden">
        <div className="absolute inset-0 geometric-pattern opacity-[0.02]"></div>
        <div className={`flex justify-between items-center relative z-10 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
          <div>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              {lang === 'ar' ? 'الخدمات المتاحة' : 'AVAILABLE SERVICES'}
            </h2>
            <p className="amiri-font text-slate-400 text-sm mt-1">
              {lang === 'ar' ? 'الخدمات الرقمية المتوفرة لحسابكم.' : 'Digital services available for your account.'}
            </p>
          </div>
          <button className="text-blue-600 font-black text-[10px] uppercase tracking-widest hover:underline">
            {lang === 'ar' ? 'عرض الكل' : 'VIEW ALL'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          {(siteData.services || []).slice(0, 4).map(s => (
            <div 
              key={s.id} 
              className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex justify-between items-center group hover:bg-blue-50 transition-all cursor-pointer"
            >
              <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-slate-200 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Monitor size={20} />
                </div>
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {s.title[lang] || s.title.fr}
                  </h4>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Status: Active</p>
                </div>
              </div>
              <ArrowRight size={18} className={`text-slate-300 group-hover:text-blue-600 transition-all ${isRtl ? 'rotate-180' : ''}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard; // Exportation
