
import React from 'react';
import { GraduationCap, Clock, CreditCard, ArrowRight, Download, Calendar as CalendarIcon, FileText } from 'lucide-react';
import { Training, Language, SiteData } from '../../types';

interface SectionFormationsProps {
  lang: Language;
  trainings: Training[];
  calendars?: {
    annual?: { title: string; url: string }[];
    monthly?: { title: string; url: string }[];
  };
}

const SectionFormations: React.FC<SectionFormationsProps> = ({ lang, trainings, calendars }) => {
  const isRtl = lang === 'ar';
  
  // Show only 3 featured trainings
  const featuredTrainings = (trainings || []).slice(0, 3);

  // On affiche la section si elle est active dans la disposition, même si elle est vide au début
  // if (featuredTrainings.length === 0 && !calendars?.annualUrl && !calendars?.monthlyUrl) return null;

  return (
    <section className="py-32 bg-white relative overflow-hidden" id="formations">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[120px] -mr-96 -mt-96 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-50/30 rounded-full blur-[100px] -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl text-center md:text-start">
            <div className={`flex items-center gap-4 mb-6 justify-center md:justify-start ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-12 h-[2px] bg-blue-600"></div>
              <span className="text-blue-600 font-black text-xs uppercase tracking-[0.4em]">
                {lang === 'ar' ? 'تطوير الكفاءات' : 'DÉVELOPPEMENT DES COMPÉTENCES'}
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-[#002b5c] uppercase tracking-tighter leading-[0.9] mb-8">
              {lang === 'ar' ? 'التكوين و المرافقة' : 'FORMATION & ACCOMPAGNEMENT'}
            </h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              {lang === 'ar' 
                ? 'نحن نرافق الإطارات العمومية في رحلتهم نحو التحول الرقمي من خلال برامج تكوينية متطورة ومعتمدة دولياً.' 
                : 'Nous accompagnons les cadres publics dans leur transition digitale à travers des parcours de formation innovants et certifiants.'}
            </p>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'نوع التقويم' : 'Type'}</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'ar' ? 'العنوان' : 'Titre'}</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">{lang === 'ar' ? 'تحميل' : 'Action'}</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {(calendars?.annual || []).map((cal, i) => (
                        <tr key={`ann-${i}`} className="hover:bg-blue-50/30 transition-colors group">
                           <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-[9px] font-black uppercase tracking-widest">Annuel</span>
                           </td>
                           <td className="px-6 py-4 text-sm font-bold text-slate-700">{cal.title}</td>
                           <td className="px-6 py-4 text-right">
                              <a href={cal.url} target="_blank" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                                 {lang === 'ar' ? 'تحميل' : 'Télécharger'} <Download size={14} />
                              </a>
                           </td>
                        </tr>
                     ))}
                     {(calendars?.monthly || []).map((cal, i) => (
                        <tr key={`mon-${i}`} className="hover:bg-emerald-50/30 transition-colors group">
                           <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest">Mensuel</span>
                           </td>
                           <td className="px-6 py-4 text-sm font-bold text-slate-700">{cal.title}</td>
                           <td className="px-6 py-4 text-right">
                              <a href={cal.url} target="_blank" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-800 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                                 {lang === 'ar' ? 'تحميل' : 'Télécharger'} <Download size={14} />
                              </a>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredTrainings.map((train, idx) => (
            <div 
              key={train.id}
              className="group bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-3 transition-all duration-700 flex flex-col relative overflow-hidden"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50/50 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-blue-100/50 transition-colors"></div>
              
              <div className={`w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-700 shadow-sm mb-10 relative z-10`}>
                <GraduationCap size={36} />
              </div>

              <div className="mb-6 relative z-10">
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest px-5 py-2 bg-blue-50 rounded-full border border-blue-100/50">
                  {train.category || (lang === 'ar' ? 'تكوين' : 'Formation')}
                </span>
              </div>

              <h3 className="font-black text-[#002b5c] text-2xl mb-6 leading-tight group-hover:text-blue-700 transition-colors relative z-10">
                {train.title[lang] || train.title.fr}
              </h3>

              <p className="text-slate-500 text-sm font-medium mb-10 line-clamp-3 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                {train.description[lang] || train.description.fr}
              </p>

              <div className="mt-auto pt-10 border-t border-slate-50 flex justify-between items-center relative z-10">
                <div className="flex flex-col gap-3">
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock size={14} className="text-blue-500" />
                      <span className="text-[10px] font-black uppercase tracking-wider">{train.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <CreditCard size={14} className="text-emerald-500" />
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700">{train.price} DT</span>
                    </div>
                  </div>
                  {train.pdfUrl && (
                    <a 
                      href={train.pdfUrl} 
                      target="_blank" 
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <Download size={12} />
                      <span className="text-[9px] font-black uppercase tracking-widest">Programme PDF</span>
                    </a>
                  )}
                </div>
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                  <ArrowRight size={18} className={`${isRtl ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </div>
          ))}


        </div>
      </div>
    </section>
  );
};

export default SectionFormations;
