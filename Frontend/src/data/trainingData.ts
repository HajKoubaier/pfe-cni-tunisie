import { Language } from '../../types';

export interface TrainingStat {
  label: Record<Language, string>;
  iconName: string;
}

export interface TrainingService {
  title: Record<Language, string>;
  desc: Record<Language, string>;
  iconName: string;
}

export const trainingStatsData: TrainingStat[] = [
  {
    label: { fr: "Milliers de stagiaires formés", ar: "آلاف المتكونين", en: "Thousands of trainees trained" },
    iconName: "Users"
  },
  {
    label: { fr: "Diplômes et certifications", ar: "شهادات معتمدة", en: "Diplomas and certifications" },
    iconName: "Award"
  }
];

export const trainingServicesData: TrainingService[] = [
  {
    title: { fr: "Formation Continue", ar: "التكوين المستمر", en: "Continuous Training" },
    desc: {
      fr: "Programmes adaptés aux besoins des administrations et des entreprises.",
      ar: "برامج تتناسب مع احتياجات الإدارات والمؤسسات.",
      en: "Programs adapted to the needs of administrations and businesses."
    },
    iconName: "GraduationCap"
  },
  {
    title: { fr: "Certifications Internationales", ar: "إشهادات دولية", en: "International Certifications" },
    desc: {
      fr: "Préparation et passage d'examens pour les standards mondiaux.",
      ar: "التحضير واجتياز الامتحانات للمعايير العالمية.",
      en: "Preparation and examination for global standards."
    },
    iconName: "Award"
  },
  {
    title: { fr: "E-learning", ar: "التعلم الإلكتروني", en: "E-learning" },
    desc: {
      fr: "Plateforme d'apprentissage à distance flexible et interactive.",
      ar: "منصة تعلم عن بعد مرنة وتفاعلية.",
      en: "Flexible and interactive distance learning platform."
    },
    iconName: "Repeat"
  },
  {
    title: { fr: "Centre de Documentation", ar: "مركز التوثيق", en: "Documentation Center" },
    desc: {
      fr: "Vaste bibliothèque technique et ressources spécialisées.",
      ar: "مكتبة تقنية واسعة وموارد متخصصة.",
      en: "Vast technical library and specialized resources."
    },
    iconName: "Library"
  }
];

export const trainingHeaderData = {
  label: { fr: "Formation & Certification", ar: "التكوين والإشهاد", en: "Training & Certification" },
  title: { fr: "Le Centre de Formation du CNI", ar: "مركز التكوين بالمركز الوطني للإعلامية", en: "CNI Training Center" },
  subtitle: {
    fr: "Développer les compétences numériques des agents de l'État pour une administration moderne.",
    ar: "تطوير الكفاءات الرقمية لأعوان الدولة من أجل إدارة حديثة.",
    en: "Developing digital skills of state employees for a modern administration."
  }
};

export const trainingSectionData = {
  offer: {
    title: { fr: "Notre Offre Pédagogique", ar: "عرضنا البيداغوجي", en: "Our Educational Offer" },
    p1: {
      fr: "Le centre de formation du CNI est un pôle d'excellence dédié au renforcement des capacités technologiques de l'administration publique.",
      ar: "يعد مركز التكوين التابع للمركز الوطني للإعلامية قطب تميز مخصص لتعزيز القدرات التكنولوجية للإدارة العامة.",
      en: "The CNI training center is a center of excellence dedicated to strengthening the technological capabilities of the public administration."
    },
    p2: {
      fr: "Nous proposons des cursus complets allant de l'initiation à l'expertise pointue dans les domaines du Cloud, de la Cyber-sécurité et du Développement.",
      ar: "نحن نقدم دورات تدريبية شاملة تتراوح من المبادئ الأساسية إلى الخبرة المتطورة في مجالات السحابة والأمن السيبراني والتطوير.",
      en: "We offer complete curricula ranging from initiation to advanced expertise in the fields of Cloud, Cyber-security and Development."
    }
  }
};
