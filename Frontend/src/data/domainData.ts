import { Language } from '../../types';

export const domainHeaderData = {
  badge: { fr: "Enregistrement .tn", ar: "تسجيل .tn", en: "Registration .tn" },
  title: { fr: "Noms de Domaine .tn", ar: "أسماء النطاقات .tn", en: "Domain Names .tn" },
  subtitle: {
    fr: "Bureau d'enregistrement officiel pour les établissements publics.",
    ar: "مكتب التسجيل الرسمي للمؤسسات العمومية.",
    en: "Official registration office for public institutions."
  }
};

export const domainConditionsData = {
  title: { fr: "Conditions d'Enregistrement", ar: "شروط التسجيل", en: "Registration Conditions" },
  desc: {
    fr: "Depuis janvier 2013, le CNI assure la fonction de Bureau d'enregistrement pour les établissements publics désirant enregistrer un nom de domaine \".tn\" ou \"تونس.\".",
    ar: "منذ جانفي 2013، يتولى المركز الوطني للإعلامية وظيفة مكتب التسجيل للمؤسسات العمومية الراغبة في تسجيل اسم نطاق \".tn\" أو \"تونس.\".",
    en: "Since January 2013, CNI has been the registration office for public institutions wishing to register a \".tn\" or \"تونس.\" domain name."
  },
  cards: [
    {
      title: { fr: "Charte de nommage", ar: "ميثاق التسمية", en: "Naming Charter" },
      desc: {
        fr: "Obligation de se conformer aux dispositions de la charte en vigueur pour le .tn et تونس.",
        ar: "الالتزام بأحكام الميثاق الجاري به العمل لـ .tn و تونس.",
        en: "Obligation to comply with the provisions of the current charter for .tn and تونس."
      }
    },
    {
      title: { fr: "Formulaire unique", ar: "استمارة موحدة", en: "Single Form" },
      desc: {
        fr: "Remplir en bonne et due forme le formulaire d'enregistrement avec toutes les coordonnées.",
        ar: "تعمير استمارة التسجيل حسب الأصول مع كافة البيانات.",
        en: "Duly fill out the registration form with all contact details."
      }
    }
  ]
};

export const domainRequiredData = {
  title: { fr: "Informations requises", ar: "المعلومات المطلوبة", en: "Required Information" },
  items: {
    fr: [
      "Nom du domaine demandé",
      "Identité et coordonnées du demandeur",
      "Identité et coordonnées du contact administratif",
      "Identité et coordonnées du contact technique",
      "Signature de la charte de nommage correspondante"
    ],
    ar: [
      "اسم النطاق المطلوب",
      "هوية وبيانات مقدم الطلب",
      "هوية وبيانات المسؤول الإداري",
      "هوية وبيانات المسؤول التقني",
      "التوقيع على ميثاق التسمية المقابل"
    ],
    en: [
      "Requested domain name",
      "Applicant identity and contact details",
      "Administrative contact identity and contact details",
      "Technical contact identity and contact details",
      "Signature of the corresponding naming charter"
    ]
  }
};

export const domainFooterNote = {
  fr: "Le demandeur est responsable de l'exactitude des informations fournies et du respect de la charte de nommage de l'ATI.",
  ar: "يتحمل صاحب الطلب المسؤولية عن دقة المعلومات المقدمة واحترام ميثاق التسمية الخاص بالوكالة التونسية للأنترنات.",
  en: "The applicant is responsible for the accuracy of the information provided and compliance with the ATI naming charter."
};
