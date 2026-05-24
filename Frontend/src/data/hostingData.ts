import { Language } from '../../types';

export interface HostingStat {
  label: Record<Language, string>;
  value: string;
}

export interface HostingService {
  iconName: string;
  title: Record<Language, string>;
  desc: Record<Language, string>;
}

export interface SecurityCat {
  title: Record<Language, string>;
  iconName: string;
  items: Record<Language, string[]>;
}

export const hostingTitleData: Record<Language, string> = {
  fr: "Hébergement & Cloud Gouvernemental",
  ar: "الاستضافة والسحابة الحكومية",
  en: "Hosting & Government Cloud"
};

export const hostingSubtitleData: Record<Language, string> = {
  fr: "Infrastructure de classe mondiale garantissant la souveraineté numérique et la haute disponibilité des services de l'État.",
  ar: "بنية تحتية بمواصفات عالمية تضمن السيادة الرقمية والتوفر العالي لخدمات الدولة.",
  en: "World-class infrastructure ensuring digital sovereignty and high availability of state services."
};

export const hostingStatsData: HostingStat[] = [
  { value: "99.9%", label: { fr: "Disponibilité", ar: "التوفر", en: "Uptime" } },
  { value: "50+", label: { fr: "Data Centers", ar: "مراكز البيانات", en: "Data Centers" } },
  { value: "4500+", label: { fr: "Serveurs", ar: "خوادم", en: "Servers" } },
  { value: "24/7", label: { fr: "Support", ar: "الدعم التقني", en: "Support" } }
];

export const hostingServicesData: HostingService[] = [
  {
    iconName: "Server",
    title: { fr: "Hébergement Mutualisé", ar: "استضافة مشتركة", en: "Shared Hosting" },
    desc: {
      fr: "Solution économique pour les sites web à trafic modéré.",
      ar: "حل اقتصادي للمواقع ذات الحركة المتوسطة.",
      en: "Cost-effective solution for moderate traffic websites."
    }
  },
  {
    iconName: "Cloud",
    title: { fr: "Cloud Privé", ar: "سحابة خاصة", en: "Private Cloud" },
    desc: {
      fr: "Infrastructure dédiée pour une sécurité et performance optimales.",
      ar: "بنية تحتية مخصصة لأمان وأداء أمثل.",
      en: "Dedicated infrastructure for optimal security and performance."
    }
  },
  {
    iconName: "Database",
    title: { fr: "Hébergement Base de Données", ar: "استضافة قواعد البيانات", en: "Database Hosting" },
    desc: {
      fr: "Gestion optimisée de vos bases de données critiques.",
      ar: "إدارة محسنة لقواعد بياناتكم الحيوية.",
      en: "Optimized management of your critical databases."
    }
  },
  {
    iconName: "Activity",
    title: { fr: "Monitoring & Supervision", ar: "المراقبة والاشراف", en: "Monitoring" },
    desc: {
      fr: "Surveillance proactive 24/7 de vos services.",
      ar: "مراقبة استباقية لخدماتكم على مدار الساعة.",
      en: "24/7 proactive monitoring of your services."
    }
  },
  {
    iconName: "Settings2",
    title: { fr: "Backups Automatisés", ar: "نسخ احتياطي آلي", en: "Automated Backups" },
    desc: {
      fr: "Sauvegarde régulière de vos données stratégiques.",
      ar: "نسخ احتياطي منتظم لبياناتكم الاستراتيجية.",
      en: "Regular backup of your strategic data."
    }
  }
];

export const hostingSecurityData: SecurityCat[] = [
  {
    title: { fr: "Sécurité Physique", ar: "الأمن المادي", en: "Physical Security" },
    iconName: "Lock",
    items: {
      fr: ["Contrôle d'accès biométrique", "Vidéosurveillance 24/7", "Protection anti-incendie"],
      ar: ["مراقبة الدخول بالبصمة", "مراقبة بالكاميرات 24/7", "حماية من الحرائق"],
      en: ["Biometric access control", "24/7 Video surveillance", "Fire protection"]
    }
  },
  {
    title: { fr: "Sécurité Logique", ar: "الأمن المنطقي", en: "Logical Security" },
    iconName: "Shield",
    items: {
      fr: ["Firewalls nouvelle génération", "Protection Anti-DDoS", "IDS/IPS System"],
      ar: ["جدران حماية من الجيل الجديد", "حماية ضد DDoS", "نظام IDS/IPS"],
      en: ["Next-gen firewalls", "Anti-DDoS protection", "IDS/IPS System"]
    }
  },
  {
    title: { fr: "Conformité", ar: "الالتزام", en: "Compliance" },
    iconName: "Award",
    items: {
      fr: ["Certification ISO 27001", "Audit de sécurité régulier", "Respect de la RGPD"],
      ar: ["شهادة ISO 27001", "تدقيق أمني منتظم", "احترام حماية البيانات"],
      en: ["ISO 27001 Certification", "Regular security audit", "GDPR Compliance"]
    }
  }
];

export const hostingUIStrings = {
  badge: { fr: "Data Center État", ar: "مركز بيانات الدولة", en: "State Data Center" },
  feature1: { fr: "Haute Performance", ar: "أداء عالي", en: "High Performance" },
  feature2: { fr: "Sécurité Maximale", ar: "أمان أقصى", en: "Maximum Security" },
  users: { fr: "+4500 Utilisateurs", ar: "+4500 مستخدم", en: "+4500 Users" },
  services_title: { fr: "Services Hosting", ar: "خدمات الاستضافة", en: "Hosting Services" }
};

