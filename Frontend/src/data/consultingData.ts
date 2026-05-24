import { Language } from '../../types';

export interface ConsultingStat {
  value: string;
  label: Record<Language, string>;
  iconName: string;
}

export interface ConsultingService {
  title: Record<Language, string>;
  items: Record<Language, string[]>;
  iconName: string;
}

export interface ConsultingMeth {
  title: Record<Language, string>;
  desc: Record<Language, string>;
}

export const consultingTitleData: Record<Language, string> = {
  fr: "Conseil & Accompagnement Stratégique",
  ar: "الاستشارة والمرافقة الاستراتيجية",
  en: "Strategic Consulting & Support"
};

export const consultingSubtitleData: Record<Language, string> = {
  fr: "Expertise de pointe pour la transformation digitale et l'optimisation des systèmes d'information de l'État.",
  ar: "خبرة متطورة للتحول الرقمي وتحسين نظم معلومات الدولة.",
  en: "Cutting-edge expertise for the digital transformation and optimization of state information systems."
};

export const consultingStatsData: ConsultingStat[] = [
  { value: "15+", label: { fr: "Années d'Expérience", ar: "سنوات الخبرة", en: "Years of Experience" }, iconName: "Award" },
  { value: "50+", label: { fr: "Experts Certifiés", ar: "خبراء معتمدون", en: "Certified Experts" }, iconName: "TrendingUp" },
  { value: "100%", label: { fr: "Taux de Satisfaction", ar: "نسبة الرضا", en: "Satisfaction Rate" }, iconName: "CheckCircle2" },
  { value: "24/7", label: { fr: "Support Stratégique", ar: "دعم استراتيجي", en: "Strategic Support" }, iconName: "Users" }
];

export const consultingServicesData: Record<string, ConsultingService> = {
  isi: {
    title: { fr: "Audit & Conseil ISI", ar: "تدقيق واستشارات سلامة النظم", en: "ISI Audit & Consulting" },
    iconName: "FileSearch",
    items: {
      fr: [
        "Audit de sécurité des systèmes d'information",
        "Élaboration de schémas directeurs",
        "Assistance à la maîtrise d'ouvrage (AMO)",
        "Gouvernance des données étatiques"
      ],
      ar: [
        "تدقيق سلامة نظم المعلومات",
        "إعداد المخططات المديرية",
        "المساندة في قيادة المشاريع",
        "حوكمة البيانات الحكومية"
      ],
      en: [
        "Information systems security audit",
        "Development of master plans",
        "Project management assistance",
        "State data governance"
      ]
    }
  },
  ns: {
    title: { fr: "Normes & Standards", ar: "المعايير والمقاييس", en: "Norms & Standards" },
    iconName: "ShieldAlert",
    items: {
      fr: [
        "Accompagnement certification ISO",
        "Veille technologique et normative",
        "Mise en place de PMO",
        "Optimisation des processus IT"
      ],
      ar: [
        "المرافقة للحصول على شهادات ISO",
        "اليقظة التكنولوجية والمعيارية",
        "تركيز مكتب إدارة المشاريع",
        "تحسين العمليات المعلوماتية"
      ],
      en: [
        "ISO certification support",
        "Technological and normative watch",
        "PMO implementation",
        "IT process optimization"
      ]
    }
  }
};

export const consultingMethData: ConsultingMeth[] = [
  {
    title: { fr: "Diagnostic", ar: "التشخيص", en: "Diagnosis" },
    desc: { fr: "Analyse approfondie de l'existant.", ar: "تحليل معمق للوضع الحالي.", en: "Deep analysis of existing state." }
  },
  {
    title: { fr: "Stratégie", ar: "الاستراتيجية", en: "Strategy" },
    desc: { fr: "Définition de la feuille de route.", ar: "تحديد خارطة الطريق.", en: "Roadmap definition." }
  },
  {
    title: { fr: "Exécution", ar: "التنفيذ", en: "Execution" },
    desc: { fr: "Mise en œuvre des recommandations.", ar: "تطبيق التوصيات.", en: "Implementation of recommendations." }
  },
  {
    title: { fr: "Suivi", ar: "المتابعة", en: "Follow-up" },
    desc: { fr: "Mesure de l'impact et ajustements.", ar: "قياس الأثر والتعديلات.", en: "Impact measurement and adjustments." }
  }
];

export const consultingQuoteData: Record<Language, string> = {
  fr: "Le conseil est le levier fondamental pour une transformation digitale réussie et sécurisée de l'administration.",
  ar: "الاستشارة هي الرافعة الأساسية للتحول الرقمي الناجح والآمن للإدارة.",
  en: "Consulting is the fundamental lever for a successful and secure digital transformation of the administration."
};
export const consultingUIStrings = {
  badge: { fr: "Conseil", ar: "استشارة", en: "Consulting" },
  brand_name: { fr: "Centre National de l'Informatique", ar: "المركز الوطني للإعلامية", en: "National IT Center" }
};
