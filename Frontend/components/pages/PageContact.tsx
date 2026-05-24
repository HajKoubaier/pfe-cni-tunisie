
import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Headphones, Users, LucideIcon, ArrowRight } from 'lucide-react';
import { Language, ContactPageData } from '../../types';
import { translations } from '../../translations';
import { directoryItemsData, contactUIStrings } from '../../src/data/contactData';

const ICON_MAP: Record<string, LucideIcon> = {
  Phone,
  Mail,
  MapPin,
  Clock,
  Users,
  Headphones,
  MessageSquare
};

interface ContactPageProps {
  lang?: Language;
  contactData?: ContactPageData;
}

const PageContact: React.FC<ContactPageProps> = ({ lang = 'fr', contactData }) => {
  const t = translations[lang as Language];
  const isRtl = lang === 'ar';

  if (!contactData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-full"></div>
          <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Chargement...</p>
        </div>
      </div>
    );
  }

  const mapsOpenUrl =
    contactData.mapsLink ||
    'https://maps.app.goo.gl/Z41cvkJRXMjEire56';

  const contactInfos = [
    {
      icon: <Phone />,
      title: contactData.phone.label[lang] || contactData.phone.label.fr,
      info: contactData.phone.value,
      sub: contactData.phone.hours[lang] || contactData.phone.hours.fr
    },
    {
      icon: <Mail />,
      title: contactData.email.label[lang] || contactData.email.label.fr,
      info: contactData.email.value,
      sub: contactData.email.support[lang] || contactData.email.support.fr
    },
    {
      icon: <MapPin />,
      title: contactData.address.label[lang] || contactData.address.label.fr,
      info: contactData.address.value[lang] || contactData.address.value.fr,
      sub: lang === 'ar' ? 'اضغط لفتح خرائط جوجل' : 'Cliquez pour ouvrir Google Maps',
      href: mapsOpenUrl,
    },
    {
      icon: <Clock />,
      title: contactData.workingHours.label[lang] || contactData.workingHours.label.fr,
      info: contactData.workingHours.value[lang] || contactData.workingHours.value.fr,
      sub: ""
    }
  ];

  const directoryItems = directoryItemsData.map(item => ({
    ...item,
    dept: item.dept[lang] || item.dept.fr,
    icon: ICON_MAP[item.iconName] ? React.createElement(ICON_MAP[item.iconName], { size: 20 }) : <Users size={20} />
  }));

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Premium Header/Hero */}
      <section className="relative pt-40 pb-20 bg-white overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className={`grid lg:grid-cols-2 gap-24 items-center ${isRtl ? 'lg:flex-row-reverse' : ''}`}>
            <div className={`space-y-12 ${isRtl ? 'items-end text-right' : 'items-start text-left'} animate-reveal`}>
              <div className={`flex items-center gap-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <span className="px-6 py-2 rounded-full border border-blue-100 bg-blue-50/50 text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
                      {contactData.heroSubtitle[lang] || contactData.heroSubtitle.fr}
                  </span>
                  <div className="w-12 h-[1px] bg-slate-200"></div>
              </div>
              
              <div className="space-y-8">
                <h1 className="text-6xl md:text-8xl lg:text-[100px] font-black text-[#003d7a] tracking-tighter leading-[0.85] uppercase italic">
                  {contactData.heroTitle[lang] || contactData.heroTitle.fr}
                </h1>
                
                <div className={`flex items-start gap-6 pt-4 ${isRtl ? 'flex-row-reverse' : ''}`}>
                  <div className="w-1.5 h-16 bg-blue-600/30 rounded-full mt-1"></div>
                  <p className="text-lg md:text-2xl text-slate-500 font-medium leading-relaxed italic">
                    {contactData.description[lang] || contactData.description.fr}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 w-full">
                {contactInfos.map((item, i) => (
                  <div key={i} className="premium-card p-8 group hover:bg-blue-600 transition-all duration-700">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white transition-all duration-500">
                      {React.isValidElement(item.icon) && React.cloneElement(item.icon as React.ReactElement<any>, { size: 24 })}
                    </div>
                    <div>
                      <h4 className="text-[11px] font-black text-slate-400 group-hover:text-blue-200 uppercase tracking-widest mb-2">{item.title}</h4>
                      {'href' in item && item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xl font-black text-[#003d7a] group-hover:text-white tracking-tight block hover:underline underline-offset-4"
                          dir="ltr"
                        >
                          {item.info}
                        </a>
                      ) : (
                        <p className="text-xl font-black text-[#003d7a] group-hover:text-white tracking-tight" dir="ltr">{item.info}</p>
                      )}
                      {item.sub ? (
                        <p className="text-[11px] text-slate-400 group-hover:text-white font-black uppercase tracking-widest mt-2 opacity-80">{item.sub}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

            </div>


          </div>
        </div>
      </section>

      {/* Map & Directory Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-30 pb-32">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Map Container */}
            <div className="lg:col-span-2 premium-card !p-0 overflow-hidden h-[600px] relative group hover:shadow-[0_50px_100px_rgba(59,130,246,0.15)] transition-all duration-700">
                <iframe 
                    src={contactData.googleMapsUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale group-hover:grayscale-0 transition-all duration-1000"
                ></iframe>
                <div className={`absolute top-10 ${isRtl ? 'right-10' : 'left-10'} bg-white/95 backdrop-blur-xl px-6 py-3 rounded-full shadow-2xl border border-white/20 flex items-center gap-4`}>
                    <div className="w-3 h-3 bg-blue-600 rounded-full animate-ping"></div>
                    <span className="text-[10px] font-black text-[#00152b] uppercase tracking-[0.2em]">Live Headquarters</span>
                </div>
                
                {/* Floating Map Action */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4">
                    <a 
                      href={mapsOpenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#00152b] text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-blue-600 transition-all active:scale-95 no-underline block"
                    >
                        {isRtl ? 'فتح في خرائط جوجل' : 'OUVRIR DANS GOOGLE MAPS'}
                    </a>
                </div>
            </div>

            {/* Quick Directory Side Panel */}
            <div className="space-y-6">
                <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                        <Users size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-[#00152b] uppercase tracking-tight">{t.contact_page.directory}</h2>
                        <div className="w-12 h-[2px] bg-blue-600 mt-1"></div>
                    </div>
                </div>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {directoryItems.map((item, i) => (
                        <div key={i} className={`p-8 bg-white border border-slate-100 rounded-[2rem] hover:border-blue-200 hover:shadow-xl transition-all duration-500 group flex items-start gap-6 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 flex items-center justify-center shrink-0">
                                {React.isValidElement(item.icon) && React.cloneElement(item.icon as React.ReactElement<any>, { size: 24 })}
                            </div>
                            <div className="space-y-3">
                                <h3 className="font-black text-[#00152b] text-sm uppercase tracking-tight group-hover:text-blue-700 transition-colors">{item.dept}</h3>
                                <div className="space-y-1">
                                    <p className="text-slate-900 text-xs font-black font-mono tracking-tighter" dir="ltr">{item.tel}</p>
                                    <p className="text-blue-700 text-[11px] font-black hover:underline cursor-pointer">{item.email}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default PageContact;
