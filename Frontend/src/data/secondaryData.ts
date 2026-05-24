import { Language } from '../../types';

export const referencesHeaderData = {
  badge: { fr: "Expertise Reconnue", ar: "خبرة معترف بها", en: "Recognized Expertise" },
  title: { fr: "Nos Références", ar: "مراجعنا", en: "Our References" },
  subtitle: {
    fr: "Un track-record de projets stratégiques à l'échelle nationale et internationale.",
    ar: "سجل حافل من المشاريع الاستراتيجية على المستويين الوطني والدولي.",
    en: "A track record of strategic projects on a national and international scale."
  }
};

export const internationalHeaderData = {
  label: { fr: "International", ar: "دولي", en: "International" },
  title: { fr: "Dimension Internationale", ar: "البعد الدولي", en: "International Dimension" },
  subtitle: {
    fr: "Le CNI, un partenaire de choix pour les projets de coopération euro-méditerranéens.",
    ar: "المركز الوطني للإعلامية، شريك مثالي لمشاريع التعاون الأورو-متوسطية.",
    en: "CNI, a partner of choice for Euro-Mediterranean cooperation projects."
  }
};

export interface HistoryInternational {
  title: Record<Language, string>;
  projects: {
    id: string;
    title: Record<Language, string>;
    content: Record<Language, string>;
    link?: string;
  }[];
}

export const historyInternationalData: HistoryInternational = {
  title: {
    fr: "Plan International",
    ar: "المستوى الدولي",
    en: "International Plan"
  },
  projects: [
    {
      id: "mosaic",
      title: {
        fr: "Coopération Européenne (Projet MOSAIC)",
        ar: "التعاون الأوروبي (مشروع MOSAIC)",
        en: "European Cooperation (MOSAIC Project)"
      },
      content: {
        fr: "Partenaire dans les projets MOSAIC et MED-DIALOGUE financés par la Commission Européenne pour renforcer la recherche et l'innovation autour d'Horizon 2020. Mise en place de plateformes technologiques TIC.",
        ar: "شريك في مشروعي MOSAIC و MED-DIALOGUE الممولين من المفوضية الأوروبية لتعزيز البحث والابتكار حول Horizon 2020. تركيز منصات تكنولوجية لتبادل المعلومات.",
        en: "Partner in the MOSAIC and MED-DIALOGUE projects funded by the European Commission to strengthen research and innovation around Horizon 2020. Implementation of ICT technology platforms."
      },
      link: "http://www.mosaic-med.eu"
    },
    {
      id: "expertise",
      title: {
        fr: "Expertise Exportée",
        ar: "تصدير الخبرات",
        en: "Exported Expertise"
      },
      content: {
        fr: "Exportation de services de formation et d'expertise dans plusieurs pays européens et africains. Partenariat avec la SAA Italie pour l'e-commerce.",
        ar: "تصدير خدمات التكوين والخبرة إلى عدة دول أوروبية وإفريقية. شراكة مع SAA إيطاليا في مجال التجارة الإلكترونية.",
        en: "Export of training and expertise services to several European and African countries. Partnership with SAA Italy for e-commerce."
      }
    }
  ]
};

export const nationalReferencesData = {
  title: {
    fr: "Sur le plan national",
    ar: "على المستوى الوطني",
    en: "On a National Level"
  },
  items: [
    {
      fr: "Réalisation des schémas directeurs des départements ministériels",
      ar: "إنجاز المخططات المديرية للوزارات",
      en: "Implementation of master plans for ministerial departments"
    },
    {
      fr: "Pilotage du SDI pour la MAE, CNSS, ONTT, et l'Agence Foncière Touristique",
      ar: "قيادة المخطط المديري للإعلامية لكل من وزارة الخارجية، الصندوق الوطني للضمان الاجتماعي، الديوان الوطني للسياحة والوكالة العقارية السياحية",
      en: "Steering of the IT Master Plan for MAE, CNSS, ONTT, and the Tourist Real Estate Agency"
    },
    {
      fr: "Assistance à la mise en place du Réseau National Inter-Administratif (RNIA)",
      ar: "المساعدة في تركيز الشبكة الوطنية المترابطة بين الإدارات (RNIA)",
      en: "Assistance in setting up the National Inter-Administrative Network (RNIA)"
    },
    {
      fr: "Participation au processus électoral 2011 et 2014",
      ar: "المشاركة في المسار الانتخابي لسنوات 2011 و 2014",
      en: "Participation in the 2011 and 2014 electoral process"
    },
    {
      fr: "Développement des plateformes d'échange (Madania, CNSS, INS, CNRPS)",
      ar: "تطوير منصات التبادل (مدنية، الصندوق الوطني للضمان الاجتماعي، المعهد الوطني للإحصاء، الصندوق الوطني للتقاعد والحيطة الاجتماعية)",
      en: "Development of exchange platforms (Madania, CNSS, INS, CNRPS)"
    },
    {
      fr: "Backup national pour les grandes applications de l’Etat",
      ar: "النسخ الاحتياطي الوطني للتطبيقات الكبرى للدولة",
      en: "National backup for major State applications"
    }
  ]
};

export const resourceStatsData = [
  {
    id: "experts",
    value: "450+",
    label: {
      fr: "Experts & Consultants",
      ar: "خبير ومستشار",
      en: "Experts & Consultants"
    }
  },
  {
    id: "engineers",
    value: "140+",
    label: {
      fr: "Ingénieurs",
      ar: "مهندس",
      en: "Engineers"
    }
  },
  {
    id: "certified",
    value: "90+",
    label: {
      fr: "Certifiés",
      ar: "متحصل على شهادات",
      en: "Certified"
    }
  }
];

export const internationalDetailsData = {
  mosaic: {
    title: { fr: "Projet MOSAIC", ar: "مشروع MOSAIC", en: "MOSAIC Project" },
    subtitle: { fr: "Innovation & Recherche", ar: "الابتكار والبحث", en: "Innovation & Research" },
    desc: {
      fr: "Initiative financée par la Commission Européenne visant à améliorer la coopération en Recherche Industrielle et Scientifique entre les Pays Partenaires Méditerranéens (PPM) et l’Union Européenne (UE) dans le domaine des TIC.",
      ar: "مبادرة ممولة من المفوضية الأوروبية تهدف إلى تحسين التعاون في البحث الصناعي والعلمي بين دول جنوب المتوسط والاتحاد الأوروبي في مجال تكنولوجيات المعلومات والاتصال.",
      en: "European Commission-funded initiative to improve Industrial and Scientific Research cooperation between Mediterranean Partner Countries (MPC) and the European Union (EU) in the ICT field."
    },
    detail: {
      fr: "Mise en place de deux plateformes technologiques, l’une au Maghreb et l’autre au Mashriq, à l’instar des plateformes européennes NESSI ou NEM.",
      ar: "تركيز منصتين تكنولوجيتين، واحدة في المغرب العربي والأخرى في المشرق، على غرار المنصات الأوروبية NESSI أو NEM.",
      en: "Implementation of two technology platforms, one in the Maghreb and the other in the Mashriq, similar to the European platforms NESSI or NEM."
    },
    link: "http://www.mosaic-med.eu"
  },
  medDialogue: {
    title: { fr: "Projet MED-DIALOGUE", ar: "مشروع MED-DIALOGUE", en: "MED-DIALOGUE Project" },
    subtitle: { fr: "Dialogue & Partenariat", ar: "الحوار والشراكة", en: "Dialogue & Partnership" },
    desc: {
      fr: "Soutien au dialogue entre l'UE et les pays partenaires méditerranéens (MPC) autour du programme Horizon 2020. Formation des spécialistes TIC à l'élaboration de propositions de recherche internationales.",
      ar: "دعم الحوار بين الاتحاد الأوروبي ودول جنوب المتوسط حول برنامج Horizon 2020. تكوين مختصين في تكنولوجيات المعلومات والاتصال في إعداد مقترحات بحثية دولية.",
      en: "Support for dialogue between the EU and Mediterranean partner countries (MPC) around the Horizon 2020 program. Training ICT specialists in developing international research proposals."
    }
  }
};

