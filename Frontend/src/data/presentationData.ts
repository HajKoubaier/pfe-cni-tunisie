import { Language } from '../../types';

export const presentationHeaderData = {
  badge: { fr: "Cinq Décennies d'Innovation", ar: "خمسة عقود من الابتكار", en: "Five Decades of Innovation" },
  title: { fr: "Présentation du CNI", ar: "تقديم المركز", en: "Presentation of CNI" }
};

export interface PresentationData {
  founded: Record<Language, string>;
  tutelle: {
    title: Record<Language, string>;
    desc: Record<Language, string>;
  };
  certification: {
    title: Record<Language, string>;
    desc: Record<Language, string>;
  };
}

export const presentationData: PresentationData = {
  founded: {
    fr: "Cinq Décennies d'Innovation. Pionnier du digital en Tunisie depuis 1975, le CNI est le partenaire stratégique de la transformation numérique de l'État.",
    ar: "خمسة عقود من الابتكار. كونه رائدًا في المجال الرقمي في تونس منذ عام 1975، يعد المركز الوطني للإعلامية الشريك الاستراتيجي للتحول الرقمي للدولة.",
    en: "Five Decades of Innovation. A digital pioneer in Tunisia since 1975, CNI is the strategic partner for the State's digital transformation."
  },
  tutelle: {
    title: {
      fr: "Tutelle & Gouvernance",
      ar: "الإشراف والحوكمة",
      en: "Oversight & Governance"
    },
    desc: {
      fr: "Le CNI est une entreprise publique à caractère non administratif, placée sous la tutelle du Ministère des Technologies de la Communication.",
      ar: "المركز الوطني للإعلامية هو مؤسسة عمومية ذات صبغة غير إدارية، تخضع لإشراف وزارة تكنولوجيات الاتصال.",
      en: "CNI is a public non-administrative enterprise under the oversight of the Ministry of Communication Technologies."
    }
  },
  certification: {
    title: {
      fr: "Qualité & Certification",
      ar: "الجودة والإشهاد",
      en: "Quality & Certification"
    },
    desc: {
      fr: "Engagé dans une démarche qualité rigoureuse, le CNI est certifié ISO 9001 et ISO 27001 pour garantir l'excellence et la sécurité de ses services.",
      ar: "يلتزم المركز الوطني للإعلامية بمنهجية جودة صارمة، وهو حاصل على شهادتي ISO 9001 و ISO 27001 لضمان تميز وأمن خدماته.",
      en: "Committed to a rigorous quality approach, CNI is ISO 9001 and ISO 27001 certified to guarantee the excellence and security of its services."
    }
  }
};
