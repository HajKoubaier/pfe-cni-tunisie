
import React, { useState } from 'react';
import { Calendar, FileText, Upload, Trash2, Clock, CheckCircle2, AlertCircle, Plus, GraduationCap } from 'lucide-react';
import { SiteData, Language } from '../../types';

interface GestionnaireCalendrierProps {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: SiteData) => void;
  handleFileUpload: (file: File) => Promise<string | null>;
  uploading: boolean;
}

const GestionnaireCalendrier: React.FC<GestionnaireCalendrierProps> = ({ 
  siteData, 
  lang, 
  onUpdateSiteData, 
  handleFileUpload,
  uploading 
}) => {
  const isRtl = lang === 'ar';
  const [localCalendars, setLocalCalendars] = useState(siteData.trainingCalendars || { annual: [], monthly: [] });

  React.useEffect(() => {
    setLocalCalendars(siteData.trainingCalendars || { annual: [], monthly: [] });
  }, [siteData.trainingCalendars]);

  const calendars = localCalendars;

  const handleUpload = async (type: 'annual' | 'monthly', file: File) => {
    const url = await handleFileUpload(file);
    if (url) {
      const currentList = calendars[type] || [];
      const newCalendars = {
        ...calendars,
        [type]: [...currentList, { title: file.name.replace('.pdf', ''), url }],
        lastUpdate: new Date().toLocaleDateString()
      };
      onUpdateSiteData({ ...siteData, trainingCalendars: newCalendars });
    }
  };

  const removeCalendar = (type: 'annual' | 'monthly', index: number) => {
    if (!window.confirm(isRtl ? 'هل تريد حذف هذا التقويم؟' : 'Supprimer ce calendrier ?')) return;
    const currentList = [...(calendars[type] || [])];
    currentList.splice(index, 1);
    const newCalendars = { ...calendars, [type]: currentList };
    onUpdateSiteData({ ...siteData, trainingCalendars: newCalendars });
  };

  const updateTitle = (type: 'annual' | 'monthly', index: number, newTitle: string) => {
    const currentList = [...(calendars[type] || [])];
    currentList[index] = { ...currentList[index], title: newTitle };
    setLocalCalendars({ ...calendars, [type]: currentList });
  };

  const handleTitleBlur = () => {
    onUpdateSiteData({ ...siteData, trainingCalendars: localCalendars });
  };

  const renderCalendarList = (type: 'annual' | 'monthly') => (
    <div className="space-y-4">
      {(calendars[type] || []).map((cal, idx) => (
        <div key={idx} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${type === 'annual' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
             <FileText size={20} />
          </div>
          <div className="flex-1">
             <input 
               type="text" 
               value={cal.title} 
               onChange={(e) => updateTitle(type, idx, e.target.value)}
               onBlur={handleTitleBlur}
               className="bg-transparent border-none text-sm font-black text-slate-800 uppercase tracking-tight focus:ring-0 w-full p-0"
               placeholder={lang === 'ar' ? 'عنوان التقويم' : 'Titre du calendrier'}
             />
             <a href={cal.url} target="_blank" className="text-[10px] text-blue-500 font-bold hover:underline">
               {lang === 'ar' ? 'فتح الملف' : 'Ouvrir le fichier'}
             </a>
          </div>
          <button 
            onClick={() => removeCalendar(type, idx)}
            className="p-3 bg-red-50 text-red-600 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:text-white"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      {(calendars[type] || []).length === 0 && (
        <div className="border-2 border-dashed border-slate-100 rounded-3xl p-8 text-center">
           <AlertCircle className="mx-auto text-slate-200 mb-2" size={32} />
           <p className="text-[10px] text-slate-300 font-black uppercase tracking-widest">
             {lang === 'ar' ? 'لا توجد ملفات' : 'Aucun fichier'}
           </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="p-8 space-y-12 animate-in fade-in duration-700" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">
            {lang === 'ar' ? 'مواعيد التكوين' : 'Calendriers de Formation'}
          </h2>
          <p className="text-slate-400 text-sm font-medium italic">
            {lang === 'ar' ? 'إدارة ونشر جداول التكوين السنوية والشهرية المتعددة.' : 'Gérez et publiez plusieurs plannings de formation annuels et mensuels.'}
          </p>
        </div>
        <div className="flex items-center gap-3 bg-blue-50 px-6 py-3 rounded-2xl border border-blue-100">
          <Clock size={18} className="text-blue-600" />
          <span className="text-[10px] font-black text-blue-900 uppercase tracking-widest">
            {lang === 'ar' ? 'آخر تحديث: ' : 'Mise à jour: '} {calendars.lastUpdate || '---'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* --- CALENDRIERS ANNUELS --- */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Calendar size={28} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                {lang === 'ar' ? 'التقويمات السنوية' : 'Calendriers Annuels'}
              </h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Multi-fichiers PDF</p>
            </div>
          </div>

          {renderCalendarList('annual')}

          <label className={`w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer ${uploading ? 'bg-slate-100 text-slate-400' : 'bg-[#1e3a8a] text-white hover:bg-blue-800 shadow-xl shadow-blue-900/10'}`}>
            {uploading ? <Clock className="animate-spin" /> : <Plus size={18} />}
            <span>{lang === 'ar' ? 'إضافة تقويم سنوي' : 'Ajouter un calendrier annuel'}</span>
            <input 
              type="file" 
              className="hidden" 
              accept=".pdf"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload('annual', file);
              }} 
            />
          </label>
        </div>

        {/* --- CALENDRIERS MENSUELS --- */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200">
              <FileText size={28} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                {lang === 'ar' ? 'التقويمات الشهرية' : 'Calendriers Mensuels'}
              </h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Multi-fichiers PDF</p>
            </div>
          </div>

          {renderCalendarList('monthly')}

          <label className={`w-full flex items-center justify-center gap-3 px-8 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer ${uploading ? 'bg-slate-100 text-slate-400' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xl shadow-emerald-900/10'}`}>
            {uploading ? <Clock className="animate-spin" /> : <Plus size={18} />}
            <span>{lang === 'ar' ? 'إضافة تقويم شهري' : 'Ajouter un calendrier mensuel'}</span>
            <input 
              type="file" 
              className="hidden" 
              accept=".pdf"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUpload('monthly', file);
              }} 
            />
          </label>
        </div>
      </div>
      

    </div>
  );
};

export default GestionnaireCalendrier;
