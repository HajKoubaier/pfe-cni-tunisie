import { Language } from '../../types';

export interface SocialLink {
  platform: string;
  url: string;
}

export interface FooterLink {
  label: Record<Language, string>;
  url?: string;
  view?: string;
}

export interface FooterDataStructure {
  description: Record<Language, string>;
  address: Record<Language, string>;
  mapsLink?: string;
  phone: string;
  email: string;
  socialLinks: SocialLink[];
  usefulLinks: FooterLink[];
  resourceLinks: FooterLink[];
  uiStrings: Record<string, any>;
  brand: {
    title: Record<Language, string>;
    slogan: Record<Language, string>;
  };
  weather?: {
    visible: boolean;
    city: string;
  };
}

export const footerData: FooterDataStructure = {
  description: {
    fr: "L'institution nationale de référence dédiée à l'implémentation des stratégies numériques et à la souveraineté informationnelle de l'État Tunisien.",
    ar: "المؤسسة الوطنية المرجعية المكلفة بتنفيذ الاستراتيجيات الرقمية والسيادة المعلوماتية للدولة التونسية.",
    en: "The national reference institution dedicated to implementing digital strategies and the informational sovereignty of the Tunisian State."
  },
  address: {
    fr: "17, rue Belhassen Ben Chaâbane 1005 El Omrane, Tunis",
    ar: "17 نهج بلحسن بن شعبان 1005 العمران ، تونس",
    en: "17, Belhassen Ben Chaabane Street 1005 El Omrane, Tunis"
  },
  mapsLink: "https://maps.app.goo.gl/Z41cvkJRXMjEire56",
  phone: "+216 71 783 055",
  email: "contact@cni.tn",
  socialLinks: [
    { platform: "Facebook", url: "https://www.facebook.com/CNI.Tunisie" },
    { platform: "Twitter", url: "https://twitter.com/CNI_Tunisie" },
    { platform: "Linkedin", url: "https://www.linkedin.com/company/centre-national-de-l'informatique" },
    { platform: "Youtube", url: "https://www.youtube.com/user/cnitunisie" }
  ],
  usefulLinks: [
    { label: { fr: "MTC", ar: "وزارة تكنولوجيات الاتصال", en: "MTC" }, url: "https://www.mtc.gov.tn" },
    { label: { fr: "Administration.tn", ar: "بوابة الإدارة", en: "Administration.tn" }, url: "http://www.administration.tn" },
    { label: { fr: "ANSI", ar: "الوكالة الوطنية للسلامة المعلوماتية", en: "ANSI" }, url: "https://www.ansi.tn" },
    { label: { fr: "Portail Open Data", ar: "بوابة البيانات المفتوحة", en: "Open Data Portal" }, url: "http://www.data.gov.tn" }
  ],
  resourceLinks: [
    { label: { fr: "MTC", ar: "وزارة تكنولوجيات الاتصال", en: "MTC" }, url: "https://www.mtc.gov.tn" },
    { label: { fr: "Administration.tn", ar: "بوابة الإدارة", en: "Administration.tn" }, url: "http://www.administration.tn" },
    { label: { fr: "ANSI", ar: "الوكالة الوطنية للسلامة المعلوماتية", en: "ANSI" }, url: "https://www.ansi.tn" }
  ],
  uiStrings: {
    quickLinks: { fr: "Liens Rapides", ar: "روابط سريعة", en: "Quick Links" },
    dedicatedSpaces: { fr: "Espaces Dédiés", ar: "فضاءات مخصصة", en: "Dedicated Spaces" },
    usefulLinks: { fr: "Liens Utiles", ar: "روابط مفيدة", en: "Useful Links" },
    resources: { fr: "Ressources", ar: "موارد", en: "Resources" },
    presence: { fr: "Présence", ar: "حضورنا", en: "Presence" },
    confidentiality: { fr: "Confidentialité", ar: "الخصوصية", en: "Confidentiality" },
    accessibility: { fr: "Accessibilité", ar: "سهولة الاستخدام", en: "Accessibility" },
    quickAccess: { fr: "Accès Rapide", ar: "ولوج سريع", en: "Quick Access" },
    scanToLocate: {
      fr: "Scannez pour localiser le Centre National de l'Informatique.",
      ar: "امسح الرمز لتحديد موقع المركز الوطني للإعلامية.",
      en: "Scan to locate the National IT Center."
    },
    copyright: {
      fr: "© 2026 Centre National de l'Informatique",
      ar: "© 2026 المركز الوطني للإعلامية",
      en: "© 2026 National IT Center"
    },
    republic: {
      fr: "République Tunisienne",
      ar: "الجمهورية التونسية",
      en: "Republic of Tunisia"
    }
  },
  brand: {
    title: { fr: "CNI TUNISIE", ar: "المركز الوطني للإعلامية", en: "CNI TUNISIA" },
    slogan: { fr: "SOUVERAINETÉ NUMÉRIQUE", ar: "السيادة الرقمية", en: "DIGITAL SOVEREIGNTY" }
  },
  weather: {
    visible: true,
    city: "Tunis"
  }
};

