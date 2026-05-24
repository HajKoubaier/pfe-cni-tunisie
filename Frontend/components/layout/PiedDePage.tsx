
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Linkedin, Youtube, ExternalLink, Twitter, ChevronRight, X } from 'lucide-react';
import { AppView, Language } from '../../types';
import { translations } from '../../translations';
import { footerData } from '../../src/data/footerData';
import WeatherWidget from '../common/WeatherWidget';

const SOCIAL_ICON_MAP: Record<string, any> = {
  Facebook,
  Linkedin,
  Twitter,
  Youtube
};

interface FooterProps {
  setView?: (view: AppView) => void;
  lang?: Language;
  siteData?: any; // ou SiteData si le type est bien importé
}

const PiedDePage: React.FC<FooterProps> = ({ setView, lang = 'fr', siteData }) => {
  // --- ÉTATS POUR LES POPUPS (MODALS) ---
  const [selectedCert, setSelectedCert] = React.useState<any>(null); // Modal de certification dynamique
  const t = translations[lang as Language] || translations['fr'];
  const isRtl = t.dir === 'rtl';

  const dynamicFooter = siteData?.footer ? { ...footerData, ...siteData.footer } : footerData;
  // Fallback direct for weather if not in merged object
  const weatherConfig = dynamicFooter.weather || footerData.weather;
  const uiStrings = footerData.uiStrings;
  const brand = footerData.brand;

  // --- LOGIQUE DE NAVIGATION ---
  const handleNav = (view: AppView) => {
    if (setView) setView(view); // Change la vue
    window.scrollTo(0, 0); // Remonte en haut de la page
  };

  return (
    <footer className="w-full bg-[#00152b] text-slate-400 pt-24 pb-16 font-sans relative overflow-hidden selection:bg-blue-100 selection:text-blue-900 border-t border-white/5">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 bg-mesh opacity-20"></div>
      <div className="absolute inset-0 bg-grid-white/[0.02] [mask-image:linear-gradient(0deg,white,transparent)]"></div>

      {/* Glow Accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] translate-y-1/2"></div>

      <div className="w-full px-6 md:px-12 lg:px-20 relative z-10">
        <div className={`grid md:grid-cols-2 lg:grid-cols-12 gap-24 mb-32 ${isRtl ? 'direction-rtl' : ''}`}>
          {/* Brand & Address */}
          <div className={`lg:col-span-4 space-y-12 ${isRtl ? 'text-right' : 'text-left'}`}>
            {/* Gallery Images Above Logo */}
            {siteData?.footerImages && siteData.footerImages.length > 0 && (
              <div className="space-y-8 mb-8">
                <h4 className="text-[11px] font-black text-white uppercase tracking-[0.4em] relative inline-block text-glow">
                  {lang === 'ar' ? 'صور إضافية' : 'IMAGES'}
                  <div className={`absolute -bottom-4 ${isRtl ? 'right-0' : 'left-0'} w-10 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]`}></div>
                </h4>
                <div className="grid grid-cols-4 gap-3 max-w-[280px]">
                  {siteData.footerImages.map((img: any) => (
                    <button
                      key={img.id}
                      onClick={() => setSelectedCert(img)}
                      className="aspect-square w-full rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/80 p-0.5 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(59,130,246,0.15)] transition-all group overflow-hidden relative shadow-2xl"
                    >
                      <img
                        src={img.url}
                        alt={img.label?.[lang] || img.label?.fr || 'Image'}
                        className="w-full h-full object-cover rounded-lg relative z-10 group-hover:scale-110 transition-transform duration-500 contrast-[1.03] saturate-[1.03] brightness-[1.01]"
                        style={{ 
                          imageRendering: 'auto',
                          transform: 'translateZ(0)',
                          backfaceVisibility: 'hidden'
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className={`flex items-start gap-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
              <div className="w-24 h-24 bg-white rounded-[2rem] p-5 shadow-2xl relative group overflow-hidden border border-white/10 shrink-0 flex items-center justify-center">
                <div className="absolute inset-0 bg-mesh opacity-10 group-hover:opacity-30 transition-opacity"></div>
                <img
                  src={siteData?.globalSettings?.siteLogo || "/assets/images/cni_logo.png"}
                  alt="CNI Logo"
                  className="object-contain relative z-10 group-hover:scale-110 transition-transform duration-700"
                  style={{
                    width: siteData?.globalSettings?.logoWidth ? `${Math.min(64, siteData.globalSettings.logoWidth)}px` : '100%',
                    height: siteData?.globalSettings?.logoHeight ? `${Math.min(64, siteData.globalSettings.logoHeight)}px` : '100%'
                  }}
                />
              </div>
              <div className="flex flex-col pt-3">
                <h4 className="text-3xl font-black tracking-tighter leading-none uppercase text-white text-glow">
                  {brand.title[lang] || brand.title.fr}
                </h4>
                <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.4em] mt-4 opacity-80">
                  {brand.slogan[lang] || brand.slogan.fr}
                </p>
              </div>
            </div>

            <p className="text-xl text-slate-200 leading-relaxed max-w-sm font-bold italic border-l-2 border-blue-500 pl-8">
              {dynamicFooter.description?.[lang] || footerData.description.fr}
            </p>

            <ul className="space-y-8">
              <li className={`flex items-start gap-6 ${isRtl ? 'flex-row-reverse' : ''} group`}>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-700 shadow-xl shrink-0">
                  <MapPin size={24} />
                </div>
                <a
                  href={dynamicFooter.mapsLink || footerData.mapsLink || 'https://maps.app.goo.gl/Z41cvkJRXMjEire56'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 leading-relaxed pt-2 flex-1 text-lg font-medium opacity-80 group-hover:opacity-100 group-hover:text-white transition-all hover:underline underline-offset-4"
                  title={lang === 'ar' ? 'افتح في خرائط جوجل' : 'Ouvrir dans Google Maps'}
                >
                  {dynamicFooter.address?.[lang] || footerData.address.fr}
                </a>
              </li>
              <li className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''} group cursor-pointer`}>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-700 shadow-xl">
                  <Phone size={24} />
                </div>
                <span className="text-white text-2xl font-black pt-1 tracking-widest text-glow">{dynamicFooter.phone || footerData.phone}</span>
              </li>
            </ul>

            {/* Weather Widget */}
            {weatherConfig?.visible && (
              <div className="mt-12 pt-8 border-t border-white/5">
                <WeatherWidget city={weatherConfig.city} lang={lang} />
              </div>
            )}
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
            {/* Quick Links */}
            <div className={isRtl ? 'text-right' : 'text-left'}>
              <h4 className="text-[11px] font-black mb-12 text-white uppercase tracking-[0.4em] relative inline-block text-glow">
                {uiStrings.quickLinks[lang] || uiStrings.quickLinks.fr}
                <div className={`absolute -bottom-4 ${isRtl ? 'right-0' : 'left-0'} w-10 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]`}></div>
              </h4>
              <ul className="space-y-6 text-sm font-black uppercase tracking-widest text-slate-200">
                <li><button onClick={() => handleNav('home')} className="hover:text-blue-400 transition-all flex items-center gap-4 group">{!isRtl && <div className="w-0 h-[2px] bg-blue-600 group-hover:w-4 transition-all"></div>}{t.nav.home}</button></li>
                <li><button onClick={() => handleNav('about')} className="hover:text-blue-400 transition-all flex items-center gap-4 group">{!isRtl && <div className="w-0 h-[2px] bg-blue-600 group-hover:w-4 transition-all"></div>}{t.nav.about}</button></li>
                <li><button onClick={() => handleNav('services')} className="hover:text-blue-400 transition-all flex items-center gap-4 group">{!isRtl && <div className="w-0 h-[2px] bg-blue-600 group-hover:w-4 transition-all"></div>}{t.nav.services}</button></li>
                <li><button onClick={() => handleNav('tenders')} className="hover:text-blue-400 transition-all flex items-center gap-4 group">{!isRtl && <div className="w-0 h-[2px] bg-blue-600 group-hover:w-4 transition-all"></div>}{t.nav.tenders}</button></li>
                <li><button onClick={() => handleNav('documents')} className="hover:text-blue-400 transition-all flex items-center gap-4 group">{!isRtl && <div className="w-0 h-[2px] bg-blue-600 group-hover:w-4 transition-all"></div>}{t.nav.documents}</button></li>
              </ul>
            </div>

            {/* Useful Links */}
            <div className={isRtl ? 'text-right' : 'text-left'}>
              <h4 className="text-[11px] font-black mb-12 text-white uppercase tracking-[0.4em] relative inline-block text-glow">
                {uiStrings.usefulLinks[lang] || uiStrings.usefulLinks.fr}
                <div className={`absolute -bottom-4 ${isRtl ? 'right-0' : 'left-0'} w-10 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]`}></div>
              </h4>
              <ul className="space-y-6 text-sm font-black uppercase tracking-widest text-slate-200">
                {(dynamicFooter.usefulLinks || footerData.usefulLinks).map((link: any, idx: number) => (
                  <li key={idx}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-all flex items-center gap-4 group">
                      {!isRtl && <ExternalLink size={12} className="opacity-60 group-hover:opacity-100 transition-all" />}
                      <span className="truncate">{link.label[lang] || link.label.fr}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Certs */}
            <div className={`flex flex-col gap-12 ${isRtl ? 'items-end' : 'items-start'}`}>
              <div className="space-y-8">
                <h4 className="text-[11px] font-black text-white uppercase tracking-[0.4em] relative inline-block text-glow">
                  SUIVEZ-NOUS
                  <div className={`absolute -bottom-4 ${isRtl ? 'right-0' : 'left-0'} w-10 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]`}></div>
                </h4>
                <div className={`flex gap-5 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  {(dynamicFooter.socialLinks || footerData.socialLinks).map((social: any, idx: number) => {
                    const Icon = SOCIAL_ICON_MAP[social.platform];
                    return (
                      <a key={idx} href={social.url} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-600 hover:scale-110 transition-all duration-700 shadow-2xl">
                        {Icon && <Icon size={24} />}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-8">
                <h4 className="text-[11px] font-black text-white uppercase tracking-[0.4em] relative inline-block text-glow">
                  CERTIFICATIONS
                  <div className={`absolute -bottom-4 ${isRtl ? 'right-0' : 'left-0'} w-10 h-[2px] bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)]`}></div>
                </h4>
                <div className="grid grid-cols-2 gap-4 max-w-[280px]">
                  {(dynamicFooter.certifications || []).map((logo: any, idx: number) => (
                    <button
                      key={logo.id || idx}
                      onClick={() => setSelectedCert(logo)}
                      className="aspect-square w-full rounded-2xl bg-white/5 border border-white/10 p-3 hover:bg-white/10 hover:border-blue-500/50 transition-all group overflow-hidden relative shadow-2xl"
                    >
                      <div className="absolute inset-0 bg-mesh opacity-10"></div>
                      <img
                        src={logo.url}
                        className="w-full h-full object-contain relative z-10 transition-all duration-500 group-hover:scale-105 contrast-[1.03] saturate-[1.03] brightness-[1.01]"
                        alt={logo.label?.[lang] || 'Certification'}
                        style={{ 
                          imageRendering: 'auto',
                          transform: 'translateZ(0)',
                          backfaceVisibility: 'hidden'
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>


            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className={`text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 ${isRtl ? 'md:order-2 text-right' : ''}`}>
            © {new Date().getFullYear()} {lang === 'ar' ? 'المركز الوطني للإعلامية' : 'CENTRE NATIONAL DE L\'INFORMATIQUE'}.
            <span className="text-blue-500/50 ml-2 block sm:inline">{lang === 'ar' ? 'جميع الحقوق محفوظة' : 'ALL RIGHTS RESERVED'}.</span>
          </div>

          <div className={`flex items-center flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] ${isRtl ? 'md:order-1' : ''}`}>
            <button className="hover:text-blue-400 transition-all opacity-60 hover:opacity-100">Mentions Légales</button>
            <button className="hover:text-blue-400 transition-all opacity-60 hover:opacity-100">Politique de Confidentialité</button>
            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shadow-[0_0_5px_rgba(37,99,235,0.8)]"></div>
            <div className="flex items-center gap-3">
              <span className="text-slate-600">DESIGNED BY</span>
              <span className="text-white text-glow">CNI CREATIVE</span>
            </div>
          </div>
        </div>
      </div>



      {/* Immersive High-Clarity Fullscreen Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-2xl cursor-pointer"
          onClick={() => setSelectedCert(null)}
          style={{ animation: 'fadeIn 0.25s ease' }}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white hover:scale-110 transition-all z-10 bg-white/10 backdrop-blur-md rounded-full p-3 border border-white/20 shadow-2xl"
            onClick={(e) => { e.stopPropagation(); setSelectedCert(null); }}
          >
            <X size={28} />
          </button>

          {/* Click hint */}
          <p className="absolute bottom-6 text-white/30 text-xs font-black uppercase tracking-[0.4em]">
            {lang === 'ar' ? 'اضغط في أي مكان للإغلاق' : lang === 'en' ? 'Click anywhere to close' : 'Cliquez pour fermer'}
          </p>

          <div
            className="relative w-full h-full flex flex-col items-center justify-center gap-6 p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedCert.url}
              alt={selectedCert.label?.[lang] || selectedCert.label?.fr || 'Certification'}
              className="max-w-[92vw] max-h-[85vh] w-auto h-auto rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.8)] border border-white/10 bg-[#00152b]/50 p-2 contrast-[1.03] saturate-[1.03] brightness-[1.01]"
              style={{ 
                objectFit: 'contain',
                imageRendering: 'auto',
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden'
              }}
            />
            <h3 className="text-white text-lg font-black uppercase tracking-[0.3em] text-center max-w-2xl text-glow">
              {selectedCert.label?.[lang] || selectedCert.label?.fr || (lang === 'ar' ? 'شهادة' : 'Certification')}
            </h3>
          </div>
        </div>
      )}
    </footer>
  );
};

export default PiedDePage;
