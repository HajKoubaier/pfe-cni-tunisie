import React from 'react';
import { MenuItem, Language, PageSection } from '../../types';
import MotifGeometrique from '../ui/MotifGeometrique';
import { translations } from '../../translations';
import { CheckCircle2, ChevronRight, FileText, LayoutGrid, Monitor, ShieldCheck, Target, Users, TrendingUp, Activity, History, ArrowRight } from 'lucide-react';

interface PageDynamiqueProps {
  page: MenuItem;
  lang: Language;
  hideHero?: boolean;
}

const ICON_MAP: Record<string, any> = {
  'presentation': <Target className="text-blue-600" />,
  'services': <LayoutGrid className="text-red-600" />,
  'training': <Monitor className="text-emerald-600" />,
  'security': <ShieldCheck className="text-purple-600" />,
  'history': <FileText className="text-amber-600" />,
  'resources': <Users className="text-cyan-600" />,
  'consulting': <TrendingUp className="text-blue-600" />,
  'project-management': <Activity className="text-orange-600" />
};

const PageDynamique: React.FC<PageDynamiqueProps> = ({ page, lang, hideHero = false }) => {
  const isRtl = lang === 'ar';
  const t = translations[lang];

  const getL = (obj: any) => (obj && obj[lang]) ? obj[lang] : (obj && obj.fr ? obj.fr : '');

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 font-sans" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Premium Hero Header */}
      {!hideHero && (
        <section className="relative pt-40 pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute top-10 right-10 w-64 h-64 opacity-5">
              <MotifGeometrique className="w-full h-full text-[#003d7a]" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'} gap-10 animate-reveal`}>
            <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <span className="px-6 py-2 rounded-full border border-blue-100 bg-blue-50/50 text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
                    {lang === 'ar' ? 'بوابة المركز الوطني للإعلامية' : 'PORTAIL E-CNI'}
                </span>
                <div className="w-12 h-[1px] bg-slate-200"></div>
            </div>
            <div className="space-y-8 max-w-5xl">
              <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black text-[#003d7a] tracking-tighter leading-[0.85] uppercase italic">
                {getL(page.label)}
              </h1>
              <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-1.5 h-16 bg-blue-600/30 rounded-full mt-1"></div>
                <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed italic">
                  {lang === 'ar' ? 'اكتشف التفاصيل والخدمات المتاحة لهذه الصفحة.' : 'Découvrez les détails et les services disponibles pour cette page.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Dynamic Content Engine */}
      <div className="max-w-7xl mx-auto px-6 py-32 relative z-20">
        <div className="space-y-32">
          {(!page.sections || page.sections.length === 0) ? (
            <div className="py-40 text-center bg-slate-50 rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden group">
              <div className="absolute inset-0 zellige-pattern opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity"></div>
              <p className="text-slate-400 font-bold italic amiri-font text-2xl relative z-10">
                {lang === 'ar' ? 'هذه الصفحة لا تزال قيد الإنشاء والتحيين.' : 'Cette page est en cours de construction et de mise à jour.'}
              </p>
            </div>
          ) : (
            page.sections.map((section: PageSection, idx: number) => {
              const sTitle = getL(section.title);
              const sSubtitle = getL(section.subtitle);
              const sContent = getL(section.content);

              // Extract dynamic styles
              const s = section.style || {};
              const titleStyle: React.CSSProperties = {
                ...(s.titleColor ? { color: s.titleColor } : {}),
                ...(s.textAlign ? { textAlign: s.textAlign } : {}),
              };
              const subtitleStyle: React.CSSProperties = {
                ...(s.subtitleColor ? { color: s.subtitleColor } : {}),
                ...(s.textAlign ? { textAlign: s.textAlign } : {}),
              };
              const contentStyle: React.CSSProperties = {
                ...(s.contentColor ? { color: s.contentColor } : {}),
                ...(s.textAlign ? { textAlign: s.textAlign } : {}),
              };
              const sectionWrapStyle: React.CSSProperties = {
                ...(s.backgroundColor ? { backgroundColor: s.backgroundColor, padding: '2.5rem', borderRadius: '2rem' } : {}),
              };
              const titleClass = `font-black tracking-tighter uppercase italic ${s.titleFontSize || 'text-4xl md:text-5xl'} ${s.fontWeight || ''}`;
              const subtitleClass = `font-medium leading-relaxed italic ${s.subtitleFontSize || 'text-lg md:text-2xl'}`;
              const contentClass = `leading-relaxed font-medium whitespace-pre-wrap ${s.contentFontSize || 'text-xl md:text-2xl'} ${s.fontWeight || ''}`;

              switch(section.type) {
                case 'stats':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                      {section.items?.map((item, i) => (
                        <div key={i} className="premium-card p-10 text-center group hover:bg-[#00152b] transition-all duration-700">
                          <div className="text-5xl font-black text-blue-600 mb-4 group-hover:text-white transition-colors">{item.value}</div>
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-blue-400 transition-colors">{getL(item.title)}</div>
                        </div>
                      ))}
                    </div>
                  );
                case 'grid':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="space-y-16">
                      {sTitle && (
                        <h2 className={`${titleClass} border-l-8 border-blue-600 pl-8`} style={titleStyle}>{sTitle}</h2>
                      )}
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {section.items?.map((item, i) => (
                          <div key={i} className="premium-card p-12 group hover:translate-y-[-10px] transition-all duration-500">
                            <div className="w-16 h-16 bg-slate-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all">
                              <Target size={28} />
                            </div>
                            <h3 className="text-2xl font-black text-[#00152b] mb-6 uppercase tracking-tight">{getL(item.title)}</h3>
                            <p className="text-slate-500 leading-relaxed font-medium italic">{getL(item.content)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                case 'methodology':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="space-y-16">
                      {sTitle && (
                         <div className="text-center max-w-3xl mx-auto">
                            <h2 className={titleClass} style={titleStyle}>{sTitle}</h2>
                            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mt-6"></div>
                         </div>
                      )}
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {section.items?.map((item, i) => (
                          <div key={i} className="relative p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all duration-700">
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#00152b] text-white rounded-full flex items-center justify-center font-black text-sm border-4 border-white">
                              {i + 1}
                            </div>
                            <h4 className="text-lg font-black text-[#00152b] mb-4 uppercase tracking-tight group-hover:text-blue-600 transition-colors">{getL(item.title)}</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium italic">{getL(item.content)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                case 'person':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="max-w-5xl mx-auto p-12 md:p-20 premium-card border-none shadow-2xl animate-reveal overflow-visible mt-20 relative bg-white">
                        <div className="absolute inset-0 bg-mesh opacity-[0.03] pointer-events-none"></div>
                        <div className={`flex flex-col md:flex-row gap-16 items-center ${isRtl ? 'md:flex-row-reverse' : ''} relative z-10`}>
                            <div className="relative shrink-0">
                                <div className="w-56 h-56 md:w-72 md:h-72 rounded-[4rem] overflow-hidden shadow-2xl border-4 border-white relative z-10">
                                    <img src={section.imageUrl || '/assets/images/user_placeholder.png'} alt={sTitle} className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 text-white rounded-3xl flex items-center justify-center shadow-2xl z-20 animate-bounce-slow">
                                    <Users size={32} />
                                </div>
                                <div className="absolute inset-0 bg-blue-600/10 blur-3xl -z-10 rounded-full scale-150"></div>
                            </div>
                            <div className={`flex-1 space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}>
                                <div className="space-y-4">
                                    <span className="inline-block text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 bg-blue-50 px-6 py-2.5 rounded-xl border border-blue-100">
                                        {section.items?.[0]?.value || (lang === 'ar' ? 'مسؤول التكوين' : 'RESPONSABLE FORMATION')}
                                    </span>
                                    <h2 className={`${titleClass} text-glow`} style={titleStyle}>{sTitle}</h2>
                                </div>
                                <p className={`${subtitleClass} border-l-8 border-blue-600/20 pl-10`} style={contentStyle}>{sContent}</p>
                                <div className={`flex flex-wrap gap-4 pt-8 ${isRtl ? 'justify-end' : ''}`}>
                                    <button className="group bg-[#00152b] text-white px-10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-blue-600 transition-all flex items-center gap-6 shadow-xl active:scale-95">
                                        {lang === 'ar' ? 'تواصل معنا' : 'CONTACTER LE RESPONSABLE'}
                                        <ArrowRight size={20} className={`transition-transform duration-500 group-hover:translate-x-2 ${isRtl ? 'rotate-180 group-hover:-translate-x-2' : ''}`} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                  );
                case 'image':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="space-y-12">
                      {sTitle && <h2 className={titleClass} style={titleStyle}>{sTitle}</h2>}
                      <div className="rounded-[3.5rem] overflow-hidden shadow-2xl border border-slate-100 relative group">
                        <img src={section.imageUrl} alt={sTitle} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-[2000ms]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#00152b]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                    </div>
                  );
                case 'video':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="space-y-12">
                      {sTitle && <h2 className={titleClass} style={titleStyle}>{sTitle}</h2>}
                      {sContent && <p className={`${contentClass} text-slate-500`} style={contentStyle}>{sContent}</p>}
                      {section.videoUrl && (
                        <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100">
                          <iframe src={section.videoUrl.replace('watch?v=', 'embed/')} className="w-full h-full" allowFullScreen title={sTitle} />
                        </div>
                      )}
                    </div>
                  );
                case 'hero':
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="relative rounded-[3rem] overflow-hidden shadow-2xl min-h-[40vh] flex items-center">
                      {section.imageUrl && <img src={section.imageUrl} alt={sTitle} className="absolute inset-0 w-full h-full object-cover" />}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00152b]/80 to-transparent"></div>
                      <div className={`relative z-10 p-16 max-w-2xl ${isRtl ? 'ml-auto text-right' : ''}`}>
                        {sTitle && <h2 className={`${titleClass} text-white mb-6`}>{sTitle}</h2>}
                        {sSubtitle && <p className={`${subtitleClass} text-white/80 mb-4`}>{sSubtitle}</p>}
                        {sContent && <p className={`${contentClass} text-white/70`}>{sContent}</p>}
                      </div>
                    </div>
                  );
                default:
                  return (
                    <div key={section.id} style={sectionWrapStyle} className="space-y-10">
                      {sTitle && (
                        <h2 className={`${titleClass} flex items-center gap-6`} style={titleStyle}>
                          <div className="w-12 h-1 bg-blue-600 rounded-full flex-shrink-0"></div>
                          {sTitle}
                        </h2>
                      )}
                      {sSubtitle && <p className={subtitleClass} style={subtitleStyle}>{sSubtitle}</p>}
                      <div className={`${contentClass} border-l-4 border-slate-100 pl-10`} style={contentStyle}>
                        {sContent}
                      </div>
                    </div>
                  );
              }
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default PageDynamique;
