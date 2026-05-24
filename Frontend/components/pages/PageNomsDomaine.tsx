
import React from 'react';
import { Language } from '../../types';
import { Globe, FileCheck, UserPlus, Info } from 'lucide-react';
import { domainHeaderData, domainConditionsData, domainRequiredData, domainFooterNote } from '../../src/data/domainData';

interface DomainNamePageProps {
    lang?: Language;
}

const PageNomsDomaine: React.FC<DomainNamePageProps> = ({ lang = 'fr' }) => {
    const isRtl = lang === 'ar';

    return (
        <div className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* Premium Hero Header */}
            <div className="bg-[#00152b] text-white py-40 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-mesh opacity-20"></div>
                <div className="absolute inset-0 bg-grid-white/[0.03] [mask-image:linear-gradient(0deg,white,transparent)]"></div>
                
                <div className={`max-w-7xl mx-auto relative z-10 animate-reveal space-y-10 ${isRtl ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-center gap-4 ${isRtl ? 'justify-end' : ''}`}>
                        <div className="w-12 h-[2px] bg-blue-500"></div>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                            {domainHeaderData.badge[lang] || domainHeaderData.badge.fr}
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tight leading-none text-glow">
                        {domainHeaderData.title[lang] || domainHeaderData.title.fr}
                    </h1>
                    <p className="text-xl md:text-3xl text-blue-100/70 max-w-4xl font-medium leading-relaxed border-l-4 border-blue-600 pl-10 italic">
                        {domainHeaderData.subtitle[lang] || domainHeaderData.subtitle.fr}
                    </p>
                </div>
                <Globe size={500} className={`absolute ${isRtl ? '-left-20' : '-right-20'} -bottom-20 text-white/5 opacity-10`} />
            </div>

            <div className="max-w-7xl mx-auto px-6 py-32 space-y-48">
                {/* Conditions Section */}
                <div className="p-16 premium-card border-none shadow-2xl animate-reveal relative overflow-hidden">
                    <div className="absolute inset-0 bg-mesh opacity-5 pointer-events-none"></div>
                    <div className="relative z-10 space-y-16">
                        <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                                <FileCheck size={32} />
                            </div>
                            <h2 className="text-4xl font-black uppercase tracking-tight text-[#1a365d] text-glow">
                                {domainConditionsData.title[lang] || domainConditionsData.title.fr}
                            </h2>
                        </div>
                        
                        <p className="text-2xl text-slate-500 leading-relaxed font-medium italic border-l-4 border-blue-600 pl-8">
                            {domainConditionsData.desc[lang] || domainConditionsData.desc.fr}
                        </p>

                        <div className="grid md:grid-cols-2 gap-10">
                            {domainConditionsData.cards.map((card, i) => (
                                <div key={i} className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-6 group hover:translate-y-[-8px] transition-all duration-500">
                                    <h3 className="text-2xl font-black text-[#1a365d] uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                                        {card.title[lang] || card.title.fr}
                                    </h3>
                                    <p className="text-lg text-slate-500 font-medium leading-relaxed opacity-80">
                                        {card.desc[lang] || card.desc.fr}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Required Documents Section */}
                <div className="space-y-24 animate-reveal">
                    <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                        <div className="w-12 h-[2px] bg-blue-600"></div>
                        <h2 className="text-5xl font-black uppercase tracking-tight text-[#1a365d] text-glow flex items-center gap-6">
                            <UserPlus size={48} className="text-blue-600" />
                            {domainRequiredData.title[lang] || domainRequiredData.title.fr}
                        </h2>
                    </div>

                    <div className="grid gap-8">
                        {(domainRequiredData.items[lang] || domainRequiredData.items.fr).map((text, i) => (
                            <div key={i} className="flex items-center gap-10 p-12 premium-card hover:bg-slate-50 group border-none animate-reveal shadow-xl">
                                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-sm text-3xl font-black">
                                    {i + 1}
                                </div>
                                <span className="text-2xl font-black text-[#1a365d] uppercase tracking-tight">
                                    {text}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Note */}
                <div className="max-w-5xl mx-auto glass-morphism rounded-[5rem] p-24 shadow-2xl animate-reveal border-none relative overflow-hidden">
                    <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none"></div>
                    <div className={`flex items-start gap-10 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                        <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-xl">
                            <Info size={32} />
                        </div>
                        <p className="text-3xl text-slate-600 leading-relaxed font-medium italic border-l-8 border-blue-600 pl-16 inline-block">
                            {domainFooterNote[lang] || domainFooterNote.fr}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageNomsDomaine;
