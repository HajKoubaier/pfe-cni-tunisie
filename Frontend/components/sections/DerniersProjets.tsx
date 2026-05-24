import React, { useState } from 'react';
import { ArrowRight, X, FileText, Download, ExternalLink } from 'lucide-react';
import { Language, Project } from '../../types';
import { projectsData as defaultProjects, projectsTranslations } from '../../src/data/projectsData';
import { resolveFileUrl } from '../../src/utils/fileUtils';

interface DerniersProjetsProps {
  lang?: Language;
  projectsData?: Project[];
}

const DerniersProjets: React.FC<DerniersProjetsProps> = ({ lang = 'fr', projectsData: externalProjects }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const isRtl = lang === 'ar';

  const sectionTitle = projectsTranslations.sectionTitle[lang] || projectsTranslations.sectionTitle.fr;
  const seeMoreText = projectsTranslations.seeMore[lang] || projectsTranslations.seeMore.fr;

  const projects = externalProjects && externalProjects.length > 0 ? externalProjects : defaultProjects;

  const displayProjects = projects.map(p => ({
    ...p,
    title: p.title[lang] || p.title.fr
  }));

  return (
    <section className="py-24 bg-[#002b5c] relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-reveal">
           <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
              {sectionTitle}
           </h2>
           <div className="w-12 h-1 bg-blue-400/50 mx-auto rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayProjects.map((project, idx) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-500 group animate-reveal cursor-pointer"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Image Area */}
              <div className="aspect-video relative rounded-lg overflow-hidden bg-slate-800 mb-6 shadow-inner">
                <img 
                  src={project.image?.replace('/portal', '') || ''} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400&auto=format&fit=crop';
                  }}
                />
              </div>

              {/* Text Info */}
              <div className="space-y-4">
                <h3 className="text-white text-sm font-black leading-tight line-clamp-2">
                  {project.title}
                </h3>
                
                {project.description?.[lang] && (
                  <p className="text-blue-100/60 text-[11px] leading-relaxed line-clamp-3">
                    {project.description[lang]}
                  </p>
                )}
                
                <button 
                  className="inline-flex items-center gap-2 text-blue-400 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors"
                >
                  {seeMoreText || 'Voir projet'}
                  <ArrowRight size={14} className={isRtl ? 'rotate-180' : ''} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
           <div className="absolute inset-0 bg-[#00152b]/95 backdrop-blur-xl" onClick={() => setSelectedProject(null)}></div>
           
           <div className="relative w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-reveal flex flex-col md:flex-row max-h-[90vh]">
              {/* Left: Image Section */}
              <div className="md:w-1/2 h-64 md:h-auto bg-slate-100 relative group">
                 <img 
                    src={selectedProject.image?.replace('/portal', '') || ''} 
                    alt={selectedProject.title[lang]} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400&auto=format&fit=crop';
                    }}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                 <div className="absolute bottom-10 left-10 right-10">
                    <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest mb-4">PROJET CNI</span>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-tight">
                        {selectedProject.title[lang] || selectedProject.title.fr}
                    </h2>
                 </div>
              </div>

              {/* Right: Content Section */}
              <div className="md:w-1/2 p-10 md:p-16 overflow-y-auto bg-white flex flex-col">
                 <div className="flex justify-between items-center mb-10">
                    <div className="w-12 h-1.5 bg-blue-600 rounded-full"></div>
                    <button 
                        onClick={() => setSelectedProject(null)}
                        className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-all"
                    >
                        <X size={24} />
                    </button>
                 </div>

                 <div className={`space-y-8 flex-1 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">Description du projet</label>
                        <div className="text-lg md:text-xl text-[#00152b] leading-relaxed font-medium italic whitespace-pre-wrap amiri-font">
                           {selectedProject.description?.[lang] || (lang === 'ar' ? 'لا يوجد وصف متاح.' : 'Aucune description disponible.')}
                        </div>
                    </div>

                    {selectedProject.pdf && (
                        <div className="pt-10 border-t border-slate-100">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-6">Documents Attachés</label>
                           <a 
                             href={resolveFileUrl(selectedProject.pdf)}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="group flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:border-blue-200 hover:shadow-xl transition-all duration-500"
                           >
                              <div className="flex items-center gap-5">
                                 <div className="w-12 h-12 bg-white text-blue-600 rounded-xl flex items-center justify-center shadow-sm border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <FileText size={20} />
                                 </div>
                                 <div className={isRtl ? 'text-right' : 'text-left'}>
                                    <span className="block text-xs font-black text-[#00152b] uppercase tracking-tight">Cahier des charges</span>
                                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Format PDF • 2.4 MB</span>
                                 </div>
                              </div>
                              <Download size={20} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-y-1 transition-all" />
                           </a>
                        </div>
                    )}
                 </div>

                 <div className="mt-12 pt-10 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black text-xs">CNI</div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Solutions</span>
                    </div>
                    <button 
                        onClick={() => setSelectedProject(null)}
                        className="text-[11px] font-black text-blue-600 uppercase tracking-widest hover:underline"
                    >
                        {lang === 'ar' ? 'إغلاق' : 'Fermer'}
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </section>
  );
};

export default DerniersProjets;

