import { Language, AppView } from '../../types';

export interface ServiceCategory {
  id: string;
  view?: AppView;
  title: Record<Language, string>;
  iconName: string;
  imageUrl: string;
  items: Record<Language, string[]>;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "consulting",
    view: "consulting",
    title: {
      fr: "Conseil & Assistance",
      ar: "الاستشارة والمساندة",
      en: "Consulting & Support"
    },
    iconName: "Briefcase",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["Ingénierie des SI", "Audit & Conseil", "Schémas Directeurs"],
      ar: ["هندسة نظم المعلومات", "التدقيق والاستشارة", "المخططات المديرية"],
      en: ["IS Engineering", "Audit & Consulting", "Master Plans"]
    }
  },
  {
    id: "development",
    view: "development",
    title: {
      fr: "Ingénierie Logicielle",
      ar: "الهندسة البرمجية",
      en: "Software Engineering"
    },
    iconName: "Code",
    imageUrl: "/assets/images/portal/hero_recruitment.png",
    items: {
      fr: ["e-Gouvernement", "Maintenance Applicative", "Solutions Métiers"],
      ar: ["الإدارة الإلكترونية", "الصيانة التطبيقية", "الحلول المهنية"],
      en: ["e-Government", "Application Maintenance", "Business Solutions"]
    }
  },
  {
    id: "project-management",
    view: "project-management",
    title: {
      fr: "Maîtrise d'Ouvrage",
      ar: "متابعة المشاريع",
      en: "Project Management"
    },
    iconName: "Settings",
    imageUrl: "/assets/images/portal/suivi-projets.png",
    items: {
      fr: ["AMOA", "Gestion de projets", "Suivi & Planification"],
      ar: ["متابعة المشاريع", "إدارة المشاريع", "التخطيط والمتابعة"],
      en: ["PMA", "Project Management", "Planning & Monitoring"]
    }
  },
  {
    id: "hosting",
    view: "hosting",
    title: {
      fr: "Infrastructures & Cloud",
      ar: "البنية التحتية والسحابة",
      en: "Infrastructures & Cloud"
    },
    iconName: "Cloud",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["G-Cloud National", "Hébergement SI", "Disponibilité"],
      ar: ["السحابة الوطنية", "استضافة المنظومات", "التوفر العالي"],
      en: ["National G-Cloud", "IS Hosting", "High Availability"]
    }
  },
  {
    id: "interoperability",
    view: "interoperability",
    title: {
      fr: "Sécurité & Réseaux",
      ar: "السلامة والشبكات",
      en: "Security & Networks"
    },
    iconName: "Shield",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["PNAE", "Audit de sécurité", "Architectures sécurisées"],
      ar: ["الترابط البيني", "تدقيق السلامة", "بنى تحتية مؤمنة"],
      en: ["Interoperability", "Security Audit", "Secure Architectures"]
    }
  },
  {
    id: "business-continuity",
    view: "business-continuity",
    title: {
      fr: "Continuité d'Activité",
      ar: "استمرارية النشاط",
      en: "Business Continuity"
    },
    iconName: "Activity",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["PCA / PRA", "Gestion de crise", "Disponibilité critique"],
      ar: ["خطة استمرارية النشاط", "إدارة الأزمات", "التوفر الحرج"],
      en: ["BCP / DRP", "Crisis Management", "Critical Availability"]
    }
  },
  {
    id: "deployment",
    view: "deployment",
    title: {
      fr: "Déploiement et Assistance",
      ar: "النشر والمساندة",
      en: "Deployment and Support"
    },
    iconName: "Tool",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["Assistance de proximité", "Mise en œuvre", "Support technique"],
      ar: ["المساندة الميدانية", "التنفيذ والتركيب", "الدعم الفني"],
      en: ["Local Support", "Implementation", "Technical Support"]
    }
  },
  {
    id: "training",
    view: "training",
    title: {
      fr: "Formation & Certification",
      ar: "التكوين والإشهاد",
      en: "Training & Certification"
    },
    iconName: "GraduationCap",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["C-Num", "Développement compétences", "Certification"],
      ar: ["المركز الرقمي", "تطوير الكفاءات", "الإشهاد"],
      en: ["C-Num", "Skills Development", "Certification"]
    }
  },
  {
    id: "intranet",
    view: "intranet-services",
    title: {
      fr: "Services Intranet & Collaboratifs",
      ar: "خدمات الإنترانت والعمل التشاركي",
      en: "Intranet & Collaborative Services"
    },
    iconName: "Users",
    imageUrl: "/assets/images/portal/hero_workspace.png",
    items: {
      fr: ["Messagerie", "Portails collaboratifs", "Espace de travail"],
      ar: ["البريد الإلكتروني", "بوابات تشاركية", "مساحة عمل"],
      en: ["Email Services", "Collaborative Portals", "Workspace"]
    }
  }
];
