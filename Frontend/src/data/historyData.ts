import { Language } from '../../types';

export interface Milestone {
  year: string;
  title: Record<Language, string>;
  content: Record<Language, string>;
}

export const historyTimelineData: Milestone[] = [
  {
    year: "1975",
    title: { fr: "Création", ar: "التأسيس", en: "Creation" },
    content: {
      fr: "Créé par la Loi n° 75-83 en tant qu’Établissement Public à caractère Industriel et Commercial (EPIC).",
      ar: "تم إنشاؤه بموجب القانون رقم 75-83 كمؤسسة عمومية ذات صبغة صناعية وتجارية.",
      en: "Created by Law No. 75-83 as a Public Industrial and Commercial Establishment (EPIC)."
    }
  },
  {
    year: "1992",
    title: { fr: "Formation", ar: "التكوين", en: "Training" },
    content: {
      fr: "Institution d’un cycle de formation pour l’initiation au travail dans les administrations publiques.",
      ar: "إرساء دورة تكوينية للإدماج في العمل بالإدارات العمومية.",
      en: "Establishment of a training cycle for initiation into work in public administrations."
    }
  },
  {
    year: "1997",
    title: { fr: "Reclassement", ar: "إعادة التصنيف", en: "Reclassification" },
    content: {
      fr: "Reclassé Établissement Public à caractère Non Administratif (EPNA).",
      ar: "تمت إعادة تصنيفه كمؤسسة عمومية ذات صبغة غير إدارية.",
      en: "Reclassified as a Non-Administrative Public Establishment (EPNA)."
    }
  },
  {
    year: "2007",
    title: { fr: "Nouvelle Ère e-Gov", ar: "عهد جديد للحوكمة الإلكترونية", en: "New e-Gov Era" },
    content: {
      fr: "Nouvelles missions fixées par décret (e-Administration, MOA, RNIA, Centre de Backup).",
      ar: "تحديد مهام جديدة بموجب مرسوم (الإدارة الإلكترونية، صاحب المشروع، الشبكة الوطنية المترابطة، مركز النسخ الاحتياطي).",
      en: "New missions fixed by decree (e-Administration, Project Management, RNIA, Backup Center)."
    }
  }
];

export const historyHeaderData = {
  badge: { fr: "Expertise Reconnue", ar: "خبرة معترف بها", en: "Recognized Expertise" },
  title: { fr: "Historique & Évolution", ar: "التاريخ والتطور", en: "History & Evolution" },
  subtitle: {
    fr: "Depuis 1975, le CNI façonne le paysage numérique de la Tunisie.",
    ar: "منذ عام 1975، والمركز الوطني للإعلامية يساهم في تشكيل المشهد الرقمي في تونس.",
    en: "Since 1975, CNI has been shaping the digital landscape of Tunisia."
  }
};

export const historyEvolutionData = {
  title: { fr: "Évolution des missions", ar: "تطور المهام", en: "Evolution of Missions" },
  items: {
    fr: [
      "Formation certifiante pour le personnel de l'État",
      "Mise en œuvre de l’e-Administration",
      "Gestion du RNIA et de l’Intranet gouvernemental",
      "Responsable de la continuité via le centre de Backup",
      "Fixation des normes d’ingénierie"
    ],
    ar: [
      "تكوين إشهادي لفائدة أعوان الدولة",
      "تنفيذ الإدارة الإلكترونية",
      "التصرف في الشبكة الوطنية المترابطة والإنترانت الحكومية",
      "المسؤول عن استمرارية النشاط عبر مركز النسخ الاحتياطي",
      "ضبط معايير الهندسة"
    ],
    en: [
      "Certification training for state personnel",
      "Implementation of e-Administration",
      "Management of RNIA and Government Intranet",
      "Responsible for continuity via the Backup Center",
      "Setting engineering standards"
    ]
  }
};
