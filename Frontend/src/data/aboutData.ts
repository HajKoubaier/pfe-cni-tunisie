import { Language } from '../../types';

export const aboutHeaderData: Record<Language, { label: string; }> = {
  fr: { label: "Institution de Référence" },
  ar: { label: "مؤسسة مرجعية" },
  en: { label: "Reference Institution" }
};

export const aboutHistoryData: Record<Language, { label: string; title: string[]; quote: string; fondation: string; excellence: string }> = {
  fr: {
    label: "NOTRE LEGACY",
    title: ["50 ans d'expertise", "technologique"],
    quote: "Depuis 1975, le CNI est l'architecte du paysage numérique tunisien, bâtissant des ponts entre l'administration et les citoyens.",
    fondation: "Fondation",
    excellence: "Excellence"
  },
  ar: {
    label: "تاريخنا",
    title: ["50 عامًا من الخبرة", "التكنولوجية"],
    quote: "منذ إنشائه، كان المركز الوطني للإعلامية الركيزة الأساسية لتطوير المعلوماتية في تونس.",
    fondation: "التأسيس",
    excellence: "التميز"
  },
  en: {
    label: "OUR LEGACY",
    title: ["50 years of", "tech expertise"],
    quote: "Since 1975, CNI has been the architect of the Tunisian digital landscape, building bridges between administration and citizens.",
    fondation: "Founding",
    excellence: "Excellence"
  }
};

export const aboutMissionsHeader: Record<Language, string> = {
  fr: "Nos Piliers Stratégiques",
  ar: "مهامنا الاستراتيجية",
  en: "Our Strategic Pillars"
};

export const aboutOrgData: Record<Language, { label: string; title: string; desc: string; experts: string }> = {
  fr: {
    label: "STRUCTURE AGILE",
    title: "L'excellence opérationnelle au service de l'État",
    desc: "Une gouvernance stratégique portée par une direction visionnaire et des équipes d'ingénierie multidisciplinaires.",
    experts: "Experts IT"
  },
  ar: {
    label: "التنظيم",
    title: "هيكل مرن وخبير",
    desc: "يدير المركز مدير عام بمساعدة مجلس إدارة يجمع نخبة من الكفاءات الوطنية.",
    experts: "خبير IT"
  },
  en: {
    label: "AGILE STRUCTURE",
    title: "Operational excellence serving the State",
    desc: "Strategic governance led by visionary management and multidisciplinary engineering teams.",
    experts: "IT Experts"
  }
};

export const aboutCheckItems: Record<Language, string[]> = {
  fr: [
    "Conseil en systèmes d'information",
    "Centre d'hébergement sécurisé",
    "Assistance technique 24/7",
    "Développement d'applications métiers",
    "Formation et certification",
    "Expertise reconnue depuis 1975"
  ],
  ar: [
    "استشارات في نظم المعلومات",
    "مركز استضافة مؤمن",
    "دعم فني 24/7",
    "تطوير تطبيقات مهنية",
    "تكوين وإشهاد",
    "خبرة معترف بها منذ 1975"
  ],
  en: [
    "IT Systems Consulting",
    "Secure Hosting Center",
    "24/7 Technical Support",
    "Business App Development",
    "Training & Certification",
    "Recognized expertise since 1975"
  ]
};

export const aboutMissions: Record<Language, { title: string; desc: string; iconName: string; color: string }[]> = {
  fr: [
    { title: "Études & Conseil", desc: "Conseiller les administrations dans le choix de leurs systèmes.", iconName: "Target", color: "text-blue-600" },
    { title: "Hébergement", desc: "Gérer le centre de calcul national et assurer la sécurité des données.", iconName: "ShieldCheck", color: "text-green-600" },
    { title: "Ingénierie", desc: "Concevoir et développer des solutions numériques pour l'e-gouvernance.", iconName: "Award", color: "text-secondary-600" }
  ],
  ar: [
    { title: "الدراسة والاستشارة", desc: "تقديم المشورة للإدارات في اختيار نظم المعلومات.", iconName: "Target", color: "text-blue-600" },
    { title: "الاستضافة", desc: "إدارة مركز الحوسبة الوطني وتأمين البيانات.", iconName: "ShieldCheck", color: "text-green-600" },
    { title: "الهندسة", desc: "تصميم وتطوير الحلول الرقمية للحوكمة الإلكترونية.", iconName: "Award", color: "text-secondary-600" }
  ],
  en: [
    { title: "Studies & Consulting", desc: "Advising administrations in choosing their systems.", iconName: "Target", color: "text-blue-600" },
    { title: "Hosting", desc: "Managing the national computing center and data security.", iconName: "ShieldCheck", color: "text-green-600" },
    { title: "Engineering", desc: "Designing and developing digital solutions for e-governance.", iconName: "Award", color: "text-secondary-600" }
  ]
};

export const aboutDepts: Record<Language, string[]> = {
  fr: ["Direction de l'Exploitation", "Direction des Projets Nationaux", "Direction de la Sécurité", "Direction du Conseil et Formation"],
  ar: ["إدارة الاستغلال", "إدارة المشاريع الوطنية", "إدارة الأمن", "إدارة الاستشارة والتكوين"],
  en: ["Operations Department", "National Projects Department", "Security Department", "Consulting & Training Department"]
};

