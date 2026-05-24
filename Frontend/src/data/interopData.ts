import { Language } from '../../types';

export interface InteropPilot {
  title: Record<Language, string>;
  provider: Record<Language, string>;
  consumer: Record<Language, string>;
  iconName: string;
}

export interface InteropOrg {
  title: Record<Language, string>;
  desc: Record<Language, string>;
}

export const interopHeaderData = {
  label: { fr: "Interopérabilité X-ROAD", ar: "الترابط البيني X-ROAD", en: "X-ROAD Interoperability" },
  title: { fr: "Plateforme d’Échange Gouvernementale", ar: "المنصة الوطنية للترابط البيني", en: "Government Exchange Platform" },
  subtitle: {
    fr: "Garantir l'échange sécurisé et fluide des données entre les systèmes d'information de l'État.",
    ar: "ضمان التبادل الآمن والسلس للبيانات بين نظم معلومات الدولة.",
    en: "Ensuring secure and fluid data exchange between state information systems."
  }
};

export const interopSectionTitles = {
  pilots: { fr: "Les Services Pilotes", ar: "الخدمات النموذجية", en: "Pilot Services" },
  organization: { fr: "Organisation du SI National", ar: "تنظيم نظام المعلومات الوطني", en: "National IS Organization" },
  platform: { fr: "Plateforme XROAD", ar: "منصة XROAD", en: "XROAD Platform" },
  platformDesc: {
    fr: "Une architecture résiliente garantissant l'intégrité et la confidentialité des échanges gouvernementaux.",
    ar: "هندسة مرنة تضمن سلامة وسرية التبادلات الحكومية.",
    en: "A resilient architecture ensuring the integrity and confidentiality of government exchanges."
  },
  provider: { fr: "Fournisseur", ar: "المزود", en: "Provider" },
  consumer: { fr: "Consommateur", ar: "المستغِل", en: "Consumer" }
};

export const interopPilotsData: InteropPilot[] = [
  {
    title: { fr: "Consultation de la situation fiscale", ar: "الاطلاع على الجباية", en: "Tax Situation Consultation" },
    provider: { fr: "Centre Informatique du Ministère des Finances (RAFIC)", ar: "مركز الإعلامية بوزارة المالية (RAFIC)", en: "Ministry of Finance IT Center" },
    consumer: { fr: "ATTT", ar: "الوكالة الفنية للنقل البري", en: "ATTT" },
    iconName: "Building2"
  },
  {
    title: { fr: "Notification de décès", ar: "الإعلام بالوفاة", en: "Death Notification" },
    provider: { fr: "CNI (Base de données de l’Etat civil)", ar: "المركز الوطني للإعلامية (قاعدة بيانات الحالة المدنية)", en: "CNI (Civil Status Database)" },
    consumer: { fr: "Ministères des affaires sociales", ar: "وزارة الشؤون الاجتماعية", en: "Ministry of Social Affairs" },
    iconName: "UserCheck"
  },
  {
    title: { fr: "Consultation d’un bulletin de paie", ar: "الاطلاع على جذاذة المرتب", en: "Payroll Consultation" },
    provider: { fr: "Ministère concerné / CNI", ar: "الوزارة المعنية / المركز الوطني للإعلامية", en: "Relevant Ministry / CNI" },
    consumer: { fr: "Fonctionnaire authentifié", ar: "الموظف العمومي", en: "Authenticated Official" },
    iconName: "FileText"
  }
];

export const interopOrgData: InteropOrg[] = [
  {
    title: { fr: "Développement XROAD", ar: "تطوير XROAD", en: "XROAD Development" },
    desc: {
      fr: "Développement et intégration des services dans la plateforme XROAD pour une interconnexion totale.",
      ar: "تطوير ودمج الخدمات في منصة XROAD من أجل ربط شامل.",
      en: "Development and integration of services in the XROAD platform for full interconnection."
    }
  },
  {
    title: { fr: "Gestion de la Sécurité", ar: "إدارة الأمن", en: "Security Management" },
    desc: {
      fr: "Gestion rigoureuse de la sécurité d’accès aux services publiés par l’organisation.",
      ar: "إدارة صارمة لأمن الوصول إلى الخدمات المنشورة من قبل المنظمة.",
      en: "Rigorous management of access security to services published by the organization."
    }
  },
  {
    title: { fr: "Monitoring & Audit", ar: "المراقبة والتدقيق", en: "Monitoring & Audit" },
    desc: {
      fr: "Monitoring constant de l’utilisation des services pour garantir performance et traçabilité.",
      ar: "مراقبة مستمرة لاستخدام الخدمات لضمان الأداء والتتبع.",
      en: "Constant monitoring of service usage to guarantee performance and traceability."
    }
  }
];

export const interopTagsData: Record<Language, string[]> = {
  fr: ["Sécurité d’accès", "Gouvernance des données", "Audit centralisé"],
  ar: ["أمن الوصول", "حوكمة البيانات", "تدقيق مركزي"],
  en: ["Access security", "Data governance", "Centralized audit"]
};
