
import React, { useState } from 'react';
import { Save, Globe, Phone, Mail, MapPin, Clock, AlertCircle } from 'lucide-react';
import { SiteData, Language, ContactPageData } from '../../types';

interface GestionnaireContactProps {
  siteData: SiteData;
  lang: Language;
  onUpdateSiteData: (data: Partial<SiteData>) => void;
  t: any;
}

const GestionnaireContact: React.FC<GestionnaireContactProps> = ({ siteData, lang, onUpdateSiteData, t }) => {
  const [contactForm, setContactForm] = useState<ContactPageData>(siteData.contactPage || {
    heroTitle: { fr: "", ar: "", en: "" },
    heroSubtitle: { fr: "", ar: "", en: "" },
    description: { fr: "", ar: "", en: "" },
    phone: { label: { fr: "", ar: "", en: "" }, value: "", hours: { fr: "", ar: "", en: "" } },
    email: { label: { fr: "", ar: "", en: "" }, value: "", support: { fr: "", ar: "", en: "" } },
    address: { label: { fr: "", ar: "", en: "" }, value: { fr: "", ar: "", en: "" } },
    workingHours: { label: { fr: "", ar: "", en: "" }, value: { fr: "", ar: "", en: "" } },
    googleMapsUrl: "",
    mapsLink: "https://maps.app.goo.gl/Z41cvkJRXMjEire56"
  });

  const [activeTab, setActiveTab] = useState<'hero' | 'contact' | 'address'>('hero');

  const handleSave = () => {
    onUpdateSiteData({ contactPage: contactForm });
    alert(lang === 'ar' ? 'تم حفظ التغييرات بنجاح!' : 'Changements enregistrés avec succès !');
  };

  const updateField = (category: keyof ContactPageData, field: string, value: string, isLang: boolean = false) => {
    setContactForm(prev => {
      const updated = { ...prev };
      if (isLang) {
        (updated[category] as any)[field][lang] = value;
      } else {
        (updated[category] as any)[field] = value;
      }
      return updated;
    });
  };

  const updateRootField = (category: keyof ContactPageData, field: string, value: string) => {
      setContactForm(prev => ({
          ...prev,
          [category]: {
              ...(prev[category] as any),
              [field]: value
          }
      }));
  };

  const updateLangField = (category: keyof ContactPageData, field: string, value: string) => {
    setContactForm(prev => {
        const cat = { ...(prev[category] as any) };
        cat[field] = { ...cat[field], [lang]: value };
        return { ...prev, [category]: cat };
    });
  };

  return (
    <div className="space-y-8 animate-reveal">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Gestion de la Page Contact</h2>
          <p className="text-slate-500 text-sm mt-1 font-medium italic">Personnalisez les informations de contact et la carte Google Maps</p>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
        >
          <Save size={20} />
          {lang === 'ar' ? 'حفظ التغييرات' : 'Enregistrer'}
        </button>
      </div>

      <div className="flex gap-4 p-2 bg-slate-100 rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab('hero')}
          className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'hero' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          En-tête (Hero)
        </button>
        <button 
          onClick={() => setActiveTab('contact')}
          className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'contact' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Coordonnées
        </button>
        <button 
          onClick={() => setActiveTab('address')}
          className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'address' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Adresse & Carte
        </button>
      </div>

      <div className="grid gap-8">
        {activeTab === 'hero' && (
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-8">
            <div className="flex items-center gap-4 border-b border-slate-50 pb-6">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Section Héro</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Titre (Héro)</label>
                <input 
                  type="text" 
                  value={contactForm.heroTitle[lang] || ''}
                  onChange={(e) => setContactForm(prev => ({ ...prev, heroTitle: { ...prev.heroTitle, [lang]: e.target.value } }))}
                  className="w-full bg-slate-50 border-none rounded-xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-600/5 focus:bg-white outline-none transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Sous-titre (Badge)</label>
                <input 
                  type="text" 
                  value={contactForm.heroSubtitle[lang] || ''}
                  onChange={(e) => setContactForm(prev => ({ ...prev, heroSubtitle: { ...prev.heroSubtitle, [lang]: e.target.value } }))}
                  className="w-full bg-slate-50 border-none rounded-xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-600/5 focus:bg-white outline-none transition-all"
                />
              </div>
              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Description</label>
                <textarea 
                  rows={3}
                  value={contactForm.description[lang] || ''}
                  onChange={(e) => setContactForm(prev => ({ ...prev, description: { ...prev.description, [lang]: e.target.value } }))}
                  className="w-full bg-slate-50 border-none rounded-xl py-4 px-6 text-sm font-bold text-slate-900 focus:ring-4 focus:ring-blue-600/5 focus:bg-white outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Phone */}
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <h3 className="font-black text-slate-900 uppercase tracking-tight">Téléphone</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Libellé</label>
                  <input type="text" value={contactForm.phone.label[lang] || ''} onChange={(e) => updateLangField('phone', 'label', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Numéro</label>
                  <input type="text" value={contactForm.phone.value || ''} onChange={(e) => updateRootField('phone', 'value', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Disponibilité</label>
                  <input type="text" value={contactForm.phone.hours[lang] || ''} onChange={(e) => updateLangField('phone', 'hours', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <h3 className="font-black text-slate-900 uppercase tracking-tight">E-mail</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Libellé</label>
                  <input type="text" value={contactForm.email.label[lang] || ''} onChange={(e) => updateLangField('email', 'label', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Adresse Email</label>
                  <input type="text" value={contactForm.email.value || ''} onChange={(e) => updateRootField('email', 'value', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Support / Info</label>
                  <input type="text" value={contactForm.email.support[lang] || ''} onChange={(e) => updateLangField('email', 'support', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'address' && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Address */}
                <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-6">
                  <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                    <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                      <MapPin size={20} />
                    </div>
                    <h3 className="font-black text-slate-900 uppercase tracking-tight">Adresse Physique</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Libellé</label>
                      <input type="text" value={contactForm.address.label[lang] || ''} onChange={(e) => updateLangField('address', 'label', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Adresse complète</label>
                      <textarea rows={2} value={contactForm.address.value[lang] || ''} onChange={(e) => updateLangField('address', 'value', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold resize-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Lien Google Maps (clic adresse)</label>
                      <input
                        type="url"
                        value={contactForm.mapsLink || ''}
                        onChange={(e) => setContactForm((prev) => ({ ...prev, mapsLink: e.target.value }))}
                        className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold"
                        placeholder="https://maps.app.goo.gl/..."
                      />
                      <p className="text-[10px] text-slate-400 italic">Lien court partagé depuis Google Maps (ouvre l&apos;application au clic).</p>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-6">
                  <div className="flex items-center gap-4 border-b border-slate-50 pb-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      <Clock size={20} />
                    </div>
                    <h3 className="font-black text-slate-900 uppercase tracking-tight">Horaires</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Libellé</label>
                      <input type="text" value={contactForm.workingHours.label[lang] || ''} onChange={(e) => updateLangField('workingHours', 'label', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Plages horaires</label>
                      <input type="text" value={contactForm.workingHours.value[lang] || ''} onChange={(e) => updateLangField('workingHours', 'value', e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-5 text-sm font-bold" />
                    </div>
                  </div>
                </div>
            </div>

            {/* Google Maps URL */}
            <div className="bg-[#00152b] p-10 rounded-[3rem] shadow-xl space-y-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[100px] rounded-full"></div>
                <div className="flex items-center gap-4 border-b border-white/10 pb-4 relative z-10">
                  <div className="w-10 h-10 bg-white/10 text-white rounded-xl flex items-center justify-center">
                    <Globe size={20} />
                  </div>
                  <h3 className="font-black uppercase tracking-tight">Lien Google Maps (Embed)</h3>
                </div>
                
                <div className="space-y-4 relative z-10">
                  <div className={`flex items-start gap-4 p-6 rounded-2xl border transition-all ${contactForm.googleMapsUrl && !contactForm.googleMapsUrl.includes('/embed') ? 'bg-red-500/10 border-red-500/30 animate-pulse' : 'bg-blue-600/20 border-blue-500/20'}`}>
                    {contactForm.googleMapsUrl && !contactForm.googleMapsUrl.includes('/embed') ? (
                        <AlertCircle className="text-red-400 shrink-0" size={24} />
                    ) : (
                        <AlertCircle className="text-blue-400 shrink-0" size={24} />
                    )}
                    <div className="space-y-2">
                        <p className={`text-xs font-black uppercase tracking-widest ${contactForm.googleMapsUrl && !contactForm.googleMapsUrl.includes('/embed') ? 'text-red-400' : 'text-blue-400'}`}>
                            {contactForm.googleMapsUrl && !contactForm.googleMapsUrl.includes('/embed') ? 'LIEN INVALIDE !' : 'INSTRUCTION'}
                        </p>
                        <p className="text-[10px] text-slate-300 italic leading-relaxed">
                            {contactForm.googleMapsUrl && !contactForm.googleMapsUrl.includes('/embed') 
                                ? "ATTENTION : Vous avez collé un lien 'Place'. Cela ne marchera pas. Cliquez sur Partager > Intégrer une carte et copiez le lien 'src'."
                                : "Utilisez uniquement le lien 'Intégrer une carte' de Google Maps. Copiez l'URL contenue dans l'attribut src de l'iframe."
                            }
                        </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">URL IFRAME (SRC)</label>
                    <input 
                      type="text" 
                      value={contactForm.googleMapsUrl || ''}
                      onChange={(e) => {
                        let val = e.target.value;
                        if (val.includes('google.com/maps/place/')) {
                            alert(lang === 'ar' ? 'يرجى استخدام رابط "تضمين خريطة" (Embed) من خرائط جوجل.' : 'Veuillez utiliser un lien "Intégrer une carte" (Embed) depuis Google Maps.');
                        }
                        setContactForm(prev => ({ ...prev, googleMapsUrl: val }));
                      }}
                      className="w-full bg-white border-none rounded-xl py-4 px-6 text-sm font-bold text-slate-900"
                      placeholder="https://www.google.com/maps/embed?..."
                    />
                  </div>

                  {contactForm.googleMapsUrl && contactForm.googleMapsUrl.includes('/embed') && (
                    <div className="pt-4 space-y-3">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Aperçu de la carte</label>
                        <div className="w-full h-[300px] rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl bg-white/5">
                            <iframe 
                                src={contactForm.googleMapsUrl} 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy" 
                            />
                        </div>
                    </div>
                  )}
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GestionnaireContact;
