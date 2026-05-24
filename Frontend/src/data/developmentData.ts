import { Language } from '../../types';

export interface DevStat {
  id: string;
  value: string;
  label: Record<Language, string>;
  iconName: string;
}

export interface DevProject {
  title: Record<Language, string>;
  desc: Record<Language, string>;
  techs: string[];
  iconName: string;
}

export interface DevMeth {
  title: Record<Language, string>;
  desc: Record<Language, string>;
  iconName: string;
}

export const devTitleData: Record<Language, string> = {
  fr: "Développement de Solutions Numériques",
  ar: "تطوير الحلول الرقمية",
  en: "Digital Solutions Development"
};

export const devSubtitleData: Record<Language, string> = {
  fr: "Conception et réalisation d'applications innovantes, performantes et sécurisées pour moderniser l'administration tunisienne.",
  ar: "تصميم وإنجاز تطبيقات مبتكرة، فعالة وآمنة لتحديث الإدارة التونسية.",
  en: "Design and implementation of innovative, high-performance and secure applications to modernize the Tunisian administration."
};

export const devStatsData: DevStat[] = [
  { id: "projects", value: "40+", label: { fr: "Projets Actifs", ar: "مشاريع نشطة", en: "Active Projects" }, iconName: "Code2" },
  { id: "users", value: "1M+", label: { fr: "Utilisateurs", ar: "مستخدم", en: "Users" }, iconName: "Users" },
  { id: "perf", value: "99.9%", label: { fr: "Performance", ar: "الأداء", en: "Performance" }, iconName: "Zap" },
  { id: "iso", value: "ISO 9001", label: { fr: "Certification", ar: "شهادة الجودة", en: "Certification" }, iconName: "Award" }
];

export const devProjectsData: DevProject[] = [
  {
    title: { fr: "Portails Gouvernementaux", ar: "البوابات الحكومية", en: "Government Portals" },
    desc: {
      fr: "Développement de portails web hautement sécurisés pour les ministères.",
      ar: "تطوير بوابات ويب عالية الأمان للوزارات.",
      en: "Development of highly secure web portals for ministries."
    },
    techs: ["React", "Liferay", "PostgreSQL"],
    iconName: "Globe2"
  },
  {
    title: { fr: "Systèmes Métier", ar: "نظم العمل", en: "Business Systems" },
    desc: {
      fr: "Applications critiques pour la gestion des données étatiques.",
      ar: "تطبيقات حيوية لإدارة بيانات الدولة.",
      en: "Critical applications for state data management."
    },
    techs: [".NET", "Java", "Oracle"],
    iconName: "Layers"
  },
  {
    title: { fr: "Mobile Gouvernement", ar: "تطبيقات الجوال", en: "Mobile Government" },
    desc: {
      fr: "Solutions mobiles m-Government pour faciliter l'accès aux services.",
      ar: "حلول الجوال لتبسيط الوصول إلى الخدمات.",
      en: "Mobile m-Government solutions for easier service access."
    },
    techs: ["Flutter", "React Native", "Swift"],
    iconName: "Smartphone"
  }
];

export const devMethodsData: DevMeth[] = [
  {
    title: { fr: "Agile Scum", ar: "أجايل", en: "Agile Scrum" },
    desc: { fr: "Cycles courts et itératifs.", ar: "دورات قصيرة ومتكررة.", en: "Short and iterative cycles." },
    iconName: "GitBranch"
  },
  {
    title: { fr: "DevSecOps", ar: "ديف سيك أوبس", en: "DevSecOps" },
    desc: { fr: "Sécurité intégrée dès le code.", ar: "أمان مدمج منذ البداية.", en: "Built-in security." },
    iconName: "Shield"
  },
  {
    title: { fr: "CI/CD", ar: "تكامل مستمر", en: "CI/CD" },
    desc: { fr: "Déploiement automatisé.", ar: "نشر آلي.", en: "Automated deployment." },
    iconName: "Zap"
  },
  {
    title: { fr: "Qualité Code", ar: "جودة الكود", en: "Code Quality" },
    desc: { fr: "Tests et revues rigoureux.", ar: "اختبارات ومراجعات صارمة.", en: "Rigorous testing." },
    iconName: "CheckCircle"
  }
];
export const devUIStrings = {
  stack_title: { fr: "Stack Technique", ar: "المخزون التقني", en: "Technical Stack" },
  badge: { fr: "Développement", ar: "تطوير", en: "Development" }
};
