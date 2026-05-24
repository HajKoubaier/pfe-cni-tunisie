import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { AppView, Language, HeroSlide } from '../../types';
import { translations } from '../../translations';
import MotifGeometrique from '../ui/MotifGeometrique';
import { heroSlidesData as defaultSlides } from '../../src/data/heroSlides';
import { resolveFileUrl } from '../../src/utils/fileUtils';

interface HeroProps {
  setView?: (view: any) => void;
  currentLang?: Language;
  heroData?: HeroSlide[];
}

const SectionHero: React.FC<HeroProps> = ({ setView, currentLang = 'fr', heroData }) => {
  const isRtl = currentLang === 'ar';
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = heroData && heroData.length > 0 ? heroData : defaultSlides;

  // Autoplay automatically slides every 5 seconds for a more dynamic feeling
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!slides || slides.length === 0) return null;

  const slide = slides[currentSlide];

  const getStr = (fieldObj: any, lang: Language, def: string = '') => {
    if (!fieldObj) return def;
    return fieldObj[lang] || fieldObj.fr || fieldObj.en || def;
  };

  const displayBadge = getStr(slide.badge, currentLang as Language, isRtl ? 'بوابة المركز الوطني للإعلامية' : 'PORTAIL E-CNI');
  const displayTitle = getStr(slide.title, currentLang as Language);
  const displaySubtitle = getStr(slide.subtitle, currentLang as Language);
  const displayDescription = getStr(slide.description, currentLang as Language);
  const displayCTA = getStr(slide.ctaText, currentLang as Language);

  const resolvedImageUrl = slide.imageUrl ? resolveFileUrl(slide.imageUrl) : '';
  const resolvedCtaLink = slide.ctaLink ? resolveFileUrl(slide.ctaLink) : '';
  const validPdfFiles = (slide.pdfFiles || []).filter(pdf => pdf.url);

  const handleCtaClick = () => {
    if (resolvedCtaLink) {
      window.open(resolvedCtaLink, '_blank');
    } else {
      setView?.('services');
    }
  };

  // Text Alignment styling classes
  const align = slide.style?.textAlign || 'center';
  const justifyClass = align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center';
  const flexAlignClass = align === 'left' ? 'items-start text-left' : align === 'right' ? 'items-end text-right' : 'items-center text-center';

  // Dynamic Height classes
  const heightClass = slide.style?.height === 'small' 
    ? 'min-h-[55vh]' 
    : slide.style?.height === 'medium' 
      ? 'min-h-[75vh]' 
      : 'min-h-[90vh]';

  // Dynamic Font Family classes (using !important overrides to guarantee visual styling)
  const font = slide.style?.fontFamily || 'jakarta';
  const fontClass = font === 'cairo' ? '!font-cairo'
    : font === 'tajawal' ? '!font-tajawal'
      : font === 'amiri' ? '!font-amiri'
        : font === 'plex' ? '!font-plex'
          : '!font-sans';

  // Dynamic Title sizes
  const titleSize = slide.style?.titleSize || 'lg';
  const titleSizeClass = titleSize === 'sm' ? 'text-3xl md:text-5xl lg:text-6xl'
    : titleSize === 'md' ? 'text-4xl md:text-6xl lg:text-7xl'
      : titleSize === 'lg' ? 'text-5xl md:text-7xl lg:text-8xl'
        : 'text-6xl md:text-8xl lg:text-9xl';

  // Dynamic Subtitle sizes
  const subtitleSize = slide.style?.subtitleSize || 'lg';
  const subtitleSizeClass = subtitleSize === 'sm' ? 'text-lg md:text-2xl'
    : subtitleSize === 'md' ? 'text-xl md:text-3xl'
      : 'text-2xl md:text-4xl';

  const customBgColor = slide.style?.backgroundColor || '';
  const bgStyle = customBgColor ? { backgroundColor: customBgColor } : {};
  const isSideLayout = resolvedImageUrl && slide.style?.imageLayout === 'side';
  const fitClass = slide.style?.imageFit === 'contain' ? 'object-contain max-h-[90%] max-w-[90%] m-auto' : 'object-cover w-full h-full';

  return (
    <section 
      style={bgStyle}
      className={`relative flex items-center justify-center overflow-hidden pt-20 transition-all duration-500 ${heightClass} ${fontClass}`}
    >
      {/* Background Image / Solid Background */}
      {resolvedImageUrl && !isSideLayout ? (
        <>
          <img 
            src={resolvedImageUrl} 
            className={`absolute inset-0 z-0 transition-all duration-1000 scale-105 ${fitClass}`} 
            alt="" 
          />
          {/* Neutral dark overlay to preserve original image colors while keeping text ultra-readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60 z-1"></div>
        </>
      ) : (
        <>
          {!customBgColor && <div className="absolute inset-0 bg-[#00152b] z-0"></div>}
          <div className="absolute inset-0 bg-mesh opacity-20 z-1"></div>
          {/* Geometric motif decoration only on solid color fallback */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-[0.05] animate-float z-2">
             <MotifGeometrique />
          </div>
        </>
      )}

      {/* Main Content Layout */}
      {isSideLayout ? (
        <div className="max-w-7xl mx-auto px-6 relative z-10 py-20 w-full">
          <div key={currentSlide} className="grid md:grid-cols-12 gap-12 items-center animate-reveal">
            
            {/* Column 1: Text details */}
            <div className={`md:col-span-7 flex flex-col space-y-12 ${flexAlignClass} ${isRtl ? 'md:order-last' : ''}`}>
               {/* Badge */}
               {displayBadge && (
                 <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full shadow-sm backdrop-blur-md">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></span>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-300">{displayBadge}</span>
                 </div>
               )}

               {/* Title & Subtitle */}
               <div className="space-y-4">
                  {displayTitle && (
                    <h1 className={`font-black text-white leading-[0.9] tracking-tighter uppercase ${titleSizeClass} ${isRtl ? 'not-italic' : 'italic'}`}>
                       {displayTitle}
                    </h1>
                  )}
                  {displaySubtitle && (
                    <p className={`font-black text-blue-300 uppercase tracking-tight ${subtitleSizeClass} ${isRtl ? 'not-italic' : 'italic'}`}>
                       {displaySubtitle}
                    </p>
                  )}
               </div>

               {/* Description */}
               {displayDescription && (
                 <p className="text-lg md:text-xl text-slate-300 font-medium max-w-3xl leading-relaxed border-t border-white/10 pt-10">
                    {displayDescription}
                 </p>
               )}

               {/* Actions */}
               {displayCTA && (
                 <div className={`flex flex-wrap items-center gap-6 pt-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <button onClick={handleCtaClick} className="btn-premium !bg-blue-600 hover:!bg-blue-700 !text-white border-none shadow-xl shadow-blue-600/30">
                       <span>{displayCTA}</span>
                       <ArrowRight size={18} className={isRtl ? 'rotate-180' : ''} />
                    </button>
                 </div>
               )}

               {/* PDFs list */}
               {validPdfFiles.length > 0 && (
                 <div className="w-full border-t border-white/10 pt-8 mt-4">
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-4">
                     {isRtl ? 'الوثائق والمرفقات المتاحة للتحميل:' : 'Documents et pièces jointes à télécharger :'}
                   </span>
                   <div className={`flex flex-wrap gap-4 ${justifyClass}`}>
                     {validPdfFiles.map((pdf, idx) => (
                       <a 
                         key={idx}
                         href={resolveFileUrl(pdf.url)}
                         rel="noopener noreferrer"
                         className="flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-md backdrop-blur-md group hover:border-blue-500/50 hover:scale-105"
                       >
                         <FileText size={16} className="text-red-400 group-hover:scale-110 transition-transform" />
                         <span>{getStr(pdf.title, currentLang as Language) || (isRtl ? 'وثيقة مرفقة' : 'Document joint')}</span>
                       </a>
                     ))}
                   </div>
                 </div>
               )}
            </div>

            {/* Column 2: Elegant Image box */}
            <div className="md:col-span-5 flex justify-center items-center pointer-events-auto z-20">
               <img 
                 src={resolvedImageUrl} 
                 className={`rounded-[2.5rem] shadow-2xl transition-all max-h-[480px] border border-white/10 ${
                   slide.style?.imageFit === 'contain' ? 'object-contain p-6 bg-white/5 backdrop-blur-md' : 'object-cover w-full h-full'
                 }`} 
                 alt="" 
               />
            </div>

          </div>
        </div>
      ) : (
        <div className={`max-w-7xl mx-auto px-6 relative z-10 py-20 w-full flex ${justifyClass}`}>
          <div key={currentSlide} className={`max-w-3xl flex flex-col space-y-12 animate-reveal ${flexAlignClass}`}>
             
             {/* Badge */}
             {displayBadge && (
               <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/5 border border-white/10 rounded-full shadow-sm backdrop-blur-md">
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-300">{displayBadge}</span>
               </div>
             )}

             {/* Massive Institutional Title */}
             <div className="space-y-4">
                {displayTitle && (
                  <h1 className={`font-black text-white leading-[0.9] tracking-tighter uppercase ${titleSizeClass} ${isRtl ? 'not-italic' : 'italic'}`}>
                     {displayTitle}
                  </h1>
                )}
                {displaySubtitle && (
                  <p className={`font-black text-blue-300 uppercase tracking-tight ${subtitleSizeClass} ${isRtl ? 'not-italic' : 'italic'}`}>
                     {displaySubtitle}
                  </p>
                )}
             </div>

             {/* Description */}
             {displayDescription && (
               <p className="text-lg md:text-xl text-slate-300 font-medium max-w-3xl mx-auto leading-relaxed border-t border-white/10 pt-10">
                  {displayDescription}
               </p>
             )}

             {/* Actions / Primary CTA Buttons - Only shown if explicitly configured by the Admin */}
             {displayCTA && (
               <div className={`flex flex-wrap items-center gap-6 pt-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <button onClick={handleCtaClick} className="btn-premium !bg-blue-600 hover:!bg-blue-700 !text-white border-none shadow-xl shadow-blue-600/30">
                     <span>{displayCTA}</span>
                     <ArrowRight size={18} className={isRtl ? 'rotate-180' : ''} />
                  </button>
               </div>
             )}

             {/* Dynamic PDF Documents download list */}
             {validPdfFiles.length > 0 && (
               <div className="w-full border-t border-white/10 pt-8 mt-4">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-4">
                   {isRtl ? 'الوثائق والمرفقات المتاحة للتحميل:' : 'Documents et pièces jointes à télécharger :'}
                 </span>
                 <div className={`flex flex-wrap gap-4 ${justifyClass}`}>
                   {validPdfFiles.map((pdf, idx) => (
                     <a 
                       key={idx}
                       href={resolveFileUrl(pdf.url)}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-md backdrop-blur-md group hover:border-blue-500/50 hover:scale-105"
                     >
                       <FileText size={16} className="text-red-400 group-hover:scale-110 transition-transform" />
                       <span>{getStr(pdf.title, currentLang as Language) || (isRtl ? 'وثيقة مرفقة' : 'Document joint')}</span>
                     </a>
                   ))}
                 </div>
               </div>
             )}
          </div>
        </div>
      )}

      {/* Slide Controls (Subtle Dots) */}
      {slides.length > 1 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-10 bg-blue-500' : 'w-4 bg-white/20'}`}
            />
          ))}
        </div>
      )}

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-10">
         <div className="w-[1px] h-12 bg-white"></div>
      </div>
    </section>
  );
};

export default SectionHero;
