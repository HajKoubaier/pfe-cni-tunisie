import React from 'react';
import { History, Target, Users, ShieldCheck, Award, Building2, CheckCircle2, ChevronRight, ArrowRight, TrendingUp, Activity } from 'lucide-react';
import { Language, PageSection } from '../../types';
import { translations } from '../../translations';
import { aboutMissions, aboutDepts, aboutHeaderData, aboutHistoryData, aboutMissionsHeader, aboutOrgData } from '../../src/data/aboutData';
import MotifGeometrique from '../ui/MotifGeometrique';

const ICON_MAP = {
  Target: <Target />,
  ShieldCheck: <ShieldCheck />,
  Award: <Award />
};

interface AboutPageProps {
  lang?: Language;
  presentationData?: {
    title: Record<Language, string>;
    content: Record<Language, string>;
  };
  sections?: PageSection[];
}

const PageAPropos: React.FC<AboutPageProps> = ({ lang = 'fr', presentationData, sections = [] }) => {
  const t = translations[lang as Language];
  const isRtl = t.dir === 'rtl';

  const displayTitle = presentationData?.title?.[lang] || t.about_sec.title;
  const displayContent = presentationData?.content?.[lang] || t.about_sec.p1;

  // --- MISSIONS STRATÉGIQUES ---
  const missions = (aboutMissions[lang] || aboutMissions.fr).map(m => ({
    ...m,
    icon: ICON_MAP[m.iconName as keyof typeof ICON_MAP] || <History />
  }));

  // --- DÉPARTEMENTS ET DIRECTIONS ---
  const depts = aboutDepts[lang] || aboutDepts.fr;

  return (
    <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900 font-sans" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Premium Hero Header */}
      <section className="relative pt-40 pb-20 bg-white overflow-hidden">
        {/* Background Decorative Elements */}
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
                    {aboutHeaderData[lang]?.label || aboutHeaderData.fr.label}
                </span>
                <div className="w-12 h-[1px] bg-slate-200"></div>
            </div>
            
            <div className="space-y-6 max-w-4xl">
              <h1 className="text-5xl md:text-7xl lg:text-[90px] font-black text-[#003d7a] tracking-tighter leading-[0.9] uppercase italic">
                {displayTitle}
              </h1>
              
              <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-1.5 h-16 bg-[#003d7a]/20 rounded-full"></div>
                <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed italic max-w-2xl">
                  {presentationData?.content?.[lang] || t.about_sec.p2}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-32 space-y-64 relative z-20">
        {/* Dynamic Sections Engine (Moved to Top) */}
        {sections && sections.length > 0 && (
          <div className="space-y-48">
            {sections.map((section, idx) => {
              const lTitle = (section.title as any)?.[lang] || (section.title as any)?.['fr'] || '';
              const style = section.style || {};
              
              const commonProps = {
                  style: {
                      backgroundColor: style.backgroundColor,
                      color: style.color,
                  },
                  className: `transition-all duration-700 relative overflow-hidden mx-auto ${style.borderRadius || 'rounded-[3rem]'} ${style.width || 'w-full'} ${style.textAlign === 'center' ? 'text-center' : style.textAlign === 'right' ? 'text-right' : ''} ${style.padding || ''}`
              };

              switch (section.type) {
                case 'title':
                  return (
                    <div key={section.id} className={`flex flex-col gap-6 mb-16 ${isRtl ? 'items-end text-right' : 'items-start text-left'} animate-reveal`}>
                      <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
                      <h3 className="text-4xl md:text-6xl font-black text-[#00152b] uppercase tracking-tighter italic">
                        {lTitle}
                      </h3>
                    </div>
                  );

                case 'stats':
                  return (
                      <div key={section.id} {...commonProps} className={`${commonProps.className} grid grid-cols-2 md:grid-cols-4 gap-12 p-16 premium-card border-none shadow-2xl animate-reveal`}>
                          {(section.items || []).map((stat, i) => (
                              <div key={i} className="text-center space-y-6 group">
                                  <div className="w-24 h-24 bg-slate-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm border border-blue-50 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                                      <TrendingUp size={48} />
                                  </div>
                                  <div className="space-y-2">
                                      <div className="text-6xl font-black tracking-tighter text-[#1a365d] group-hover:scale-110 transition-transform text-glow">
                                          {stat.value}
                                      </div>
                                      <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
                                          {(stat.title as any)?.[lang] || (stat.title as any)?.['fr']}
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  );

                case 'grid':
                  return (
                      <section key={section.id} {...commonProps} className={`${commonProps.className} space-y-24 animate-reveal`}>
                          <div className={`space-y-6 ${style.textAlign === 'center' ? 'text-center' : isRtl ? 'text-right' : 'text-left'}`}>
                              <div className={`flex items-center gap-6 ${style.textAlign === 'center' ? 'justify-center' : isRtl ? 'justify-end' : ''}`}>
                                  <div className="w-12 h-[2px] bg-blue-600"></div>
                                  <h2 className="text-5xl font-black uppercase tracking-tight text-[#1a365d] text-glow">{lTitle}</h2>
                              </div>
                          </div>
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                              {(section.items || []).map((mission, i) => {
                                  return (
                                      <div key={i} className="premium-card p-12 group hover:translate-y-[-12px] transition-all duration-500">
                                          <div className="w-24 h-24 bg-slate-50 text-slate-400 rounded-3xl flex items-center justify-center mb-12 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                                              <Target size={48} />
                                          </div>
                                          <h3 className="text-3xl font-black mb-8 uppercase tracking-tight leading-tight text-[#1a365d] relative z-10 group-hover:text-blue-600 transition-colors">
                                            {(mission.title as any)?.[lang] || (mission.title as any)?.['fr']}
                                          </h3>
                                          <p className="text-xl font-medium leading-relaxed text-slate-500 relative z-10 opacity-80">
                                            {(mission.content as any)?.[lang] || (mission.content as any)?.['fr']}
                                          </p>
                                      </div>
                                  );
                              })}
                          </div>
                      </section>
                  );

                case 'methodology':
                  return (
                      <section key={section.id} {...commonProps} className={`${commonProps.className} rounded-[5rem] p-16 lg:p-32 shadow-2xl bg-[#00152b] border-none text-white relative overflow-hidden animate-reveal`}>
                          <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                          <div className="relative z-10 space-y-32">
                              <h2 className="text-5xl font-black text-center uppercase tracking-tight text-glow text-white">{lTitle}</h2>
                              <div className="grid md:grid-cols-4 gap-16">
                                  {(section.items || []).map((milestone, i) => {
                                      return (
                                          <div key={i} className="space-y-12 group">
                                              <div className="flex items-center gap-8">
                                                  <div className="w-24 h-24 bg-white/5 backdrop-blur-md rounded-[2.5rem] flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all duration-500 shadow-2xl">
                                                      <History size={48} />
                                                  </div>
                                                  <div className="h-[2px] flex-1 bg-gradient-to-r from-blue-500/50 to-transparent"></div>
                                              </div>
                                              <div className="space-y-6">
                                                  <div className="text-6xl font-black text-blue-400 group-hover:text-white transition-colors opacity-30">{milestone.value || (i + 1)}</div>
                                                  <h3 className="text-lg font-black uppercase tracking-[0.3em] text-white">
                                                    {(milestone.title as any)?.[lang] || (milestone.title as any)?.['fr']}
                                                  </h3>
                                                  <p className="text-lg font-medium leading-relaxed text-blue-100/40 group-hover:text-blue-100 transition-colors italic">
                                                    {(milestone.content as any)?.[lang] || (milestone.content as any)?.['fr']}
                                                  </p>
                                              </div>
                                          </div>
                                      );
                                  })}
                              </div>
                          </div>
                      </section>
                  );

                case 'text':
                  return (
                    <div key={section.id} {...commonProps} className={`${commonProps.className} max-w-5xl mx-auto glass-morphism rounded-[5rem] p-24 shadow-2xl animate-reveal border-none relative`}>
                      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>
                      <Activity size={100} className="mx-auto text-blue-600/10 mb-12" />
                      {lTitle && <h2 className="text-4xl font-black mb-12 text-center uppercase tracking-tight text-[#1a365d] text-glow">{lTitle}</h2>}
                      <div className={`text-3xl text-[#00152b]/70 leading-relaxed font-medium italic border-l-8 border-blue-600/20 pl-16 py-4 bg-white/50 rounded-r-3xl ${isRtl ? 'text-right border-l-0 border-r-8 pr-16 pl-0 rounded-r-none rounded-l-3xl' : 'text-left'}`}>
                         {(section.content as any)?.[lang] || (section.content as any)?.['fr']}
                      </div>
                    </div>
                  );

                case 'list_item':
                  return (
                    <div key={section.id} {...commonProps} className={`${commonProps.className} flex items-center gap-10 p-12 premium-card hover:bg-blue-600 transition-all duration-700 group border-none animate-reveal ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                      <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-white group-hover:text-blue-600 transition-all duration-700 shadow-sm group-hover:rotate-6">
                          <CheckCircle2 size={40} strokeWidth={1.5} />
                      </div>
                      <span className="text-3xl font-black text-[#00152b] uppercase tracking-tighter group-hover:text-white transition-colors duration-700">
                          {lTitle}
                      </span>
                    </div>
                  );

                case 'image':
                  return (
                      <div key={section.id} {...commonProps} className={`${commonProps.className} max-w-5xl mx-auto premium-card rounded-[5rem] group border-none shadow-2xl animate-reveal`}>
                          <img 
                              src={section.imageUrl || '/assets/images/placeholder.jpg'} 
                              alt={lTitle} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]" 
                          />
                          {lTitle && (
                              <div className="p-12 bg-white border-t border-slate-50 text-center relative z-10">
                                  <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">{lTitle}</p>
                              </div>
                          )}
                      </div>
                  );

                default:
                  return null;
              }
            })}
          </div>
        )}
        {/* History Section */}
        <section className={`grid lg:grid-cols-2 gap-32 items-center ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
          <div className={`space-y-12 animate-reveal ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-6 text-blue-600 font-black uppercase tracking-[0.4em] text-[11px] ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-16 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.3)]"></div>
              <span>{aboutHistoryData[lang]?.label || aboutHistoryData.fr.label}</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-[#00152b] uppercase tracking-tighter leading-none">
              <span className="text-blue-600 block mb-4">{(aboutHistoryData[lang]?.title || aboutHistoryData.fr.title)[0]}</span>
              <span className="block italic text-glow">{(aboutHistoryData[lang]?.title || aboutHistoryData.fr.title)[1]}</span>
            </h2>
            <div className="space-y-10 text-slate-500 text-2xl leading-relaxed font-medium">
              <p className="opacity-80">{displayContent}</p>
              <p className="border-l-8 border-blue-600/20 pl-12 italic text-slate-400 font-bold bg-slate-50/50 py-10 rounded-r-3xl">
                " {aboutHistoryData[lang]?.quote || aboutHistoryData.fr.quote} "
              </p>
            </div>
            <div className={`flex flex-wrap gap-12 pt-10 ${isRtl ? 'justify-end' : ''}`}>
              <div className="space-y-4">
                <span className="block text-7xl font-black text-[#00152b] tracking-tighter text-glow">1975</span>
                <span className="text-[11px] font-black text-blue-600 uppercase tracking-[0.4em] block">
                  {aboutHistoryData[lang]?.fondation || aboutHistoryData.fr.fondation}
                </span>
              </div>
              <div className="w-[1px] h-24 bg-slate-200 hidden md:block"></div>
              <div className="space-y-4">
                <span className="block text-7xl font-black text-[#00152b] tracking-tighter text-glow italic">ISO</span>
                <span className="text-[11px] font-black text-blue-600 uppercase tracking-[0.4em] block">
                  {aboutHistoryData[lang]?.excellence || aboutHistoryData.fr.excellence}
                </span>
              </div>
            </div>
          </div>
          
          <div className="relative group animate-reveal">
            <div className="absolute -inset-10 bg-blue-600/5 -z-10 rounded-[5rem] rotate-3 group-hover:rotate-0 transition-all duration-[2s] blur-2xl"></div>
            <div className="premium-card !p-6 rounded-[5rem] overflow-hidden aspect-square border-slate-100/50">
              <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200" alt="CNI Office" className="w-full h-full object-cover rounded-[4rem] group-hover:scale-110 group-hover:rotate-2 transition-transform duration-[4s]" />
              <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
            </div>
            {/* Experience Badge */}
            <div className={`absolute -bottom-10 ${isRtl ? '-left-10' : '-right-10'} bg-[#00152b] text-white p-12 rounded-[3rem] shadow-2xl animate-float border border-white/10`}>
               <span className="block text-5xl font-black text-glow">50+</span>
               <span className="text-[10px] uppercase font-black tracking-[0.4em] text-blue-400">ANNÉES D'EXCELLENCE</span>
            </div>
          </div>
        </section>

        {/* Missions Section */}
        <section className="space-y-32">
          <div className={`flex flex-col md:flex-row items-center gap-10 ${isRtl ? 'md:flex-row-reverse' : ''} animate-reveal`}>
            <div className="w-24 h-24 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-600/30">
               <Target size={40} />
            </div>
            <div className={`${isRtl ? 'text-right' : 'text-left'}`}>
              <h2 className="text-5xl md:text-7xl font-black text-[#00152b] uppercase tracking-tighter leading-none">
                {aboutMissionsHeader[lang] || aboutMissionsHeader.fr}
              </h2>
              <div className={`w-32 h-2 bg-blue-600 rounded-full mt-6 ${isRtl ? 'ml-auto mr-0' : ''}`}></div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {missions.map((m, i) => (
              <div key={i} className="premium-card p-12 group hover:translate-y-[-20px] transition-all duration-700 animate-reveal" style={{ animationDelay: `${0.1 * i}s` }}>
                <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-5 transition-opacity duration-1000"></div>
                
                <div className="w-24 h-24 bg-slate-50 text-slate-400 rounded-[2.5rem] flex items-center justify-center mb-12 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shadow-sm group-hover:shadow-2xl">
                  {React.isValidElement(m.icon) && React.cloneElement(m.icon as React.ReactElement<any>, { size: 44, strokeWidth: 1.5 })}
                </div>
                
                <h3 className="text-3xl font-black text-[#00152b] mb-8 uppercase tracking-tight group-hover:text-blue-600 transition-colors">{m.title}</h3>
                <p className="text-xl font-medium leading-relaxed text-slate-500 italic opacity-80 group-hover:opacity-100 transition-opacity">{m.desc}</p>
                
                <div className="absolute bottom-0 right-0 p-10 opacity-0 group-hover:opacity-5 transition-all duration-1000 translate-y-10 group-hover:translate-y-0">
                    {React.isValidElement(m.icon) && React.cloneElement(m.icon as React.ReactElement<any>, { size: 160, strokeWidth: 1 })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Organisation Section */}
        <section className={`grid lg:grid-cols-2 gap-40 items-center ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
          <div className="relative group animate-reveal">
            <div className="absolute -inset-10 bg-[#00152b]/5 -z-10 rounded-[5rem] -rotate-3 group-hover:rotate-0 transition-all duration-[2s] blur-2xl"></div>
            <div className="premium-card !p-6 rounded-[5rem] overflow-hidden aspect-square bg-[#00152b] border-none shadow-[0_60px_120px_rgba(0,21,43,0.3)]">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200" alt="Meeting" className="w-full h-full object-cover rounded-[4rem] group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-[4s] opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00152b] to-transparent opacity-60"></div>
            </div>
            
            {/* Experts Badge */}
            <div className={`absolute -bottom-10 ${isRtl ? '-right-10' : '-left-10'} glass-morphism !bg-white/95 text-[#00152b] p-12 rounded-[3.5rem] shadow-2xl animate-bounce-slow border border-blue-100`}>
              <span className="block text-6xl font-black tracking-tighter text-blue-600">450+</span>
              <span className="text-[11px] uppercase font-black tracking-[0.4em] text-slate-400">
                {aboutOrgData[lang]?.experts || aboutOrgData.fr.experts}
              </span>
            </div>
          </div>

          <div className={`space-y-16 animate-reveal ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`flex items-center gap-6 text-blue-600 font-black uppercase tracking-[0.5em] text-[11px] ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-16 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.3)]"></div>
              <span>{aboutOrgData[lang]?.label || aboutOrgData.fr.label}</span>
            </div>
            
            <div className="space-y-8">
              <h2 className="text-5xl md:text-7xl font-black text-[#00152b] uppercase tracking-tighter leading-tight italic">
                {aboutOrgData[lang]?.title || aboutOrgData.fr.title}
              </h2>
              <p className="text-2xl text-slate-500 font-medium leading-relaxed italic border-l-4 border-blue-600/30 pl-10">
                {aboutOrgData[lang]?.desc || aboutOrgData.fr.desc}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-10">
              {depts.map((d, i) => (
                <div key={i} className="flex items-center gap-6 p-8 bg-slate-50 hover:bg-blue-600 border border-slate-100 hover:border-blue-500 rounded-[2rem] group transition-all duration-700 cursor-default shadow-sm hover:shadow-2xl hover:translate-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                    <Users size={20} />
                  </div>
                  <span className="text-[11px] font-black text-[#00152b] uppercase tracking-widest group-hover:text-white transition-colors">{d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Modern Contact CTA */}
      <section className="py-32 bg-[#00152b] relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-10"></div>
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-12">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight uppercase text-glow">
                PRÊT À CONSTRUIRE VOTRE AVENIR DIGITAL ?
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto italic font-medium">
                Rejoignez les centaines d'institutions publiques qui font confiance au CNI pour leur transformation.
            </p>
            <button className="group px-12 py-6 bg-white text-[#00152b] rounded-2xl font-black text-sm uppercase tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all duration-700 shadow-2xl flex items-center gap-6 mx-auto">
                CONTACTER NOS EXPERTS
                <ArrowRight className="group-hover:translate-x-3 transition-transform duration-500" />
            </button>
        </div>
      </section>
    </div>
  );
};

export default PageAPropos;
