import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay, Navigation } from 'swiper/modules';
import { partnersData as defaultPartners, partnersUIStrings } from '../../src/data/partners';
import { Language, Partner } from '../../types';
import { resolveFileUrl } from '../../src/utils/fileUtils';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

interface SectionPartenairesProps {
  lang: Language;
  partnersData?: Partner[];
}


// Translations moved to src/data/partners.ts

const SectionPartenaires: React.FC<SectionPartenairesProps> = ({ lang, partnersData: externalPartners }) => {
  const t = partnersUIStrings[lang] || partnersUIStrings.fr;
  const isRtl = lang === 'ar';

  const rawPartners = externalPartners && externalPartners.length > 0 ? externalPartners : defaultPartners;
  const partners = rawPartners.filter(p => p.visible !== false);

  return (
    <section className="py-32 bg-white relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className={`text-center mb-16 space-y-6 animate-reveal ${isRtl ? 'direction-rtl' : ''}`}>
           <div className="flex flex-col items-center gap-4">
             <h2 className="text-2xl md:text-3xl font-black text-[#002b5c] uppercase tracking-tight">
               {t.title || 'Nos Partenaires'}
             </h2>
             <div className="w-12 h-1 bg-[#e60000] rounded-full"></div>
           </div>
        </div>

        <div className="max-w-5xl mx-auto relative px-12" dir="ltr"> 
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            spaceBetween={30}
            loop={true}
            speed={1000}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
              slideShadows: false,
            }}
            navigation={true}
            modules={[EffectCoverflow, Autoplay, Navigation]}
            className="w-full py-20 partners-swiper overflow-visible"
          >
            {partners.map((partner) => {
              const partnerName = typeof partner.name === 'string' ? partner.name : (partner.name?.[lang] || partner.name?.fr || '---');
              
              return (
                <SwiperSlide key={partner.id || (typeof partner.name === 'string' ? partner.name : partner.name.fr)} className="!bg-transparent border-none shadow-none flex flex-col overflow-hidden group transition-all duration-700">
                  <a 
                    href={partner.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full h-full cursor-pointer group/card"
                    title={partnerName}
                  >
                    <div className="bg-white border border-slate-100 rounded-[2.5rem] flex flex-col overflow-hidden shadow-lg group-hover/card:shadow-2xl group-hover/card:border-blue-200 transition-all duration-500 w-full h-full relative">
                      {/* Haut de la carte : Titre sur fond bleu */}
                      <div className="bg-blue-600 text-white p-6 text-center group-hover/card:bg-blue-700 transition-colors">
                        <h4 className="font-black text-[10px] uppercase tracking-[0.2em] line-clamp-2 min-h-[32px] flex items-center justify-center">
                          {partnerName}
                        </h4>
                      </div>

                      {/* Zone centrale : Logo sur fond blanc */}
                      <div className="flex-1 flex items-center justify-center p-8 bg-white min-h-[160px]">
                        <img 
                          src={resolveFileUrl(partner.logo)} 
                          className="max-w-[80%] max-h-[100px] object-contain group-hover/card:scale-110 transition-transform duration-700" 
                          alt={partnerName}
                          onError={(e) => {
                            const img = e.currentTarget;
                            if (partner.logo?.endsWith('.png')) {
                              img.src = resolveFileUrl(partner.logo.replace(/\.png$/i, '.jpg'));
                            }
                          }}
                        />
                      </div>

                      {/* Zone basse : Informations de contact sur fond sombre */}
                      <div className="bg-[#1a2b3c] text-white p-6 space-y-3 group-hover/card:bg-[#152331] transition-colors">
                        {/* Adresse */}
                        <div className="flex items-start gap-3 text-[9px]">
                          <span className="font-black text-blue-400 uppercase tracking-widest min-w-[60px]">ADRESSE :</span>
                          <span className="text-slate-300 line-clamp-2">
                            {typeof partner.address === 'string' 
                              ? partner.address 
                              : (partner.address?.[lang] || (partner.address as any)?.fr || '---')}
                          </span>
                        </div>
                        {/* Téléphone */}
                        <div className="flex items-center gap-3 text-[9px]">
                          <span className="font-black text-blue-400 uppercase tracking-widest min-w-[60px]">TEL :</span>
                          <span className="text-slate-300">{partner.phone || '---'}</span>
                        </div>
                        {/* E-mail */}
                        <div className="flex items-center gap-3 text-[9px]">
                          <span className="font-black text-blue-400 uppercase tracking-widest min-w-[60px]">EMAIL :</span>
                          <span className="text-slate-300 truncate">{partner.email || '---'}</span>
                        </div>
                      </div>

                      {/* Overlay indicator */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover/card:opacity-100 transition-opacity">
                        <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                           <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                           </svg>
                        </div>
                      </div>
                    </div>
                  </a>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default SectionPartenaires;
