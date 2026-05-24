import { Language } from '../../types';

export const missionsHeaderData = {
  label: { fr: "Engagement National", ar: "التزام وطني", en: "National Engagement" }
};

export const missionsFooterData = {
  label: { fr: "MISSION RÉGALIENNE", ar: "مهمة سيادية", en: "REVERED MISSION" }
};

export interface PageSection {
  id: string;
  title: Record<Language, string>;
  content: Record<Language, string>;
  iconName?: string;
}

export const missionsData: PageSection[] = [
  {
    id: "moa",
    iconName: "UserCheck",
    title: {
      fr: "I/ Maîtrise d’ouvrage déléguée",
      ar: "I/ صاحب المشروع المنتدب",
      en: "I/ Delegated Project Management"
    },
    content: {
      fr: "Maîtrise d’ouvrage déléguée et Pilotage de projet.",
      ar: "صاحب المشروع المنتدب وقيادة المشاريع.",
      en: "Delegated project management and project steering."
    }
  },
  {
    id: "conseil",
    iconName: "Target",
    title: {
      fr: "II/ Etudes & Conseil",
      ar: "II/ الدراسات والاستشارة",
      en: "II/ Studies & Consulting"
    },
    content: {
      fr: "Audit de SI, Étude d'opportunité, Schémas Directeurs Informatiques (SDI), Assistance au dépouillement.",
      ar: "تدقيق نظم المعلومات، دراسة الجدوى، المخططات المديرية للإعلامية، المساعدة في فرز العروض.",
      en: "IS Audit, Opportunity Study, IT Master Plans (SDI), Assistance in bid evaluation."
    }
  },
  {
    id: "developpement",
    iconName: "Code",
    title: {
      fr: "III/ Développement",
      ar: "III/ التطوير",
      en: "III/ Development"
    },
    content: {
      fr: "Développement et Maintenance des systèmes d’Information, Formation sur les SI développés.",
      ar: "تطوير وصيانة نظم المعلومات، التكوين على النظم المطورة.",
      en: "Development and maintenance of Information Systems, training on developed IS."
    }
  },
  {
    id: "hosting",
    iconName: "Database",
    title: {
      fr: "IV/ Hébergement",
      ar: "IV/ الاستضافة",
      en: "IV/ Hosting"
    },
    content: {
      fr: "Hébergement des serveurs, des applications et des données avec ou sans exploitation.",
      ar: "استضافة الخوادم والتطبيقات والبيانات مع أو بدون استغلال.",
      en: "Hosting of servers, applications, and data with or without operation."
    }
  },
  {
    id: "backup",
    iconName: "Shield",
    title: {
      fr: "V/ Backup & Continuité",
      ar: "V/ النسخ الاحتياطي والاستمرارية",
      en: "V/ Backup & Continuity"
    },
    content: {
      fr: "Assurer la continuité de fonctionnement en cas de sinistre, Plans de Continuité d’Activité (PCA).",
      ar: "ضمان استمرارية التشغيل في حالة الكوارث، مخططات استمرارية النشاط (PCA).",
      en: "Ensuring operational continuity in case of disaster, Business Continuity Plans (BCP)."
    }
  },
  {
    id: "formation",
    iconName: "Book",
    title: {
      fr: "VI/ Formation & Certification",
      ar: "VI/ التكوين والإشهاد",
      en: "VI/ Training & Certification"
    },
    content: {
      fr: "Formation sur applications nationales, séminaires d'expertise, formation certifiante.",
      ar: "التكوين على التطبيقات الوطنية، سمنارات الخبرة، التكوين الإشهادي.",
      en: "Training on national applications, expertise seminars, certification training."
    }
  },
  {
    id: "deploiement",
    iconName: "Laptop",
    title: {
      fr: "VII/ Déploiement & Assistance",
      ar: "VII/ النشر والمساعدة",
      en: "VII/ Deployment & Assistance"
    },
    content: {
      fr: "Déploiement des applications sur site ou locaux CNI, assistance et accompagnement des utilisateurs.",
      ar: "نشر التطبيقات في الموقع أو في مقرات المركز، مساعدة ومرافقة المستخدمين.",
      en: "Deployment of applications on-site or at CNI premises, assistance and user support."
    }
  }
];

