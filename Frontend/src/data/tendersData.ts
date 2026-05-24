import { Language } from '../../types';

export interface Tender {
  id: string;
  title: Record<Language, string>;
  dateLimit: string;
  type: Record<Language, string>;
  statusKey: string; // To be mapped to translations.common[statusKey]
}

export interface TenderResult {
  id: string;
  title: Record<Language, string>;
  date: string;
  image: string; // Preview image
  pdfUrl?: string; // Actual PDF link if isPdf is true
  type: string;
  isPdf?: boolean;
}

export const tendersData: Tender[] = [
  {
    id: "AO-2024-012",
    title: {
      fr: "Acquisition de serveurs haute performance pour le Cloud National",
      ar: "اقتناء خوادم عالية الأداء للسحابة الوطنية",
      en: "Acquisition of high performance servers for the National Cloud"
    },
    dateLimit: "15 Mai 2024",
    type: {
      fr: "National",
      ar: "وطني",
      en: "National"
    },
    statusKey: "open"
  },
  {
    id: "AO-2024-015",
    title: {
      fr: "Prestations de maintenance préventive des onduleurs du data center",
      ar: "خدمات الصيانة الوقائية لمراكز البيانات",
      en: "Preventive maintenance services for data center UPS"
    },
    dateLimit: "22 Mai 2024",
    type: {
      fr: "National",
      ar: "وطني",
      en: "National"
    },
    statusKey: "open"
  }
];

export const resultsData: TenderResult[] = [
  {
    id: "RES-2025-02",
    title: {
      fr: "Résultats de la consultation N°02/2025 : Commissaire aux comptes",
      ar: "نتائج الاستشارة عدد 2025/02 متعلقة بمهمة مراقبة حسابات المركز",
      en: "Results of consultation No. 02/2025: Auditor"
    },
    date: "17 Nov 2025",
    image: "/assets/documents/resultat_consultation_2025_02_resultat.png",
    type: "Result"
  },
  {
    id: "RES-2025-16",
    title: {
      fr: "Résultats de la consultation N°16/2025 : Choix d'un organisme certificateur ISO27001",
      ar: "نتائج الاستشارة عدد 2025/16 : اختيار هيكل اشهاد",
      en: "Results of consultation No. 16/2025: Choice of an ISO27001 certification body"
    },
    date: "08 Jan 2026",
    image: "/assets/documents/resultat_consultation_2025_16_iso27001.png",
    type: "Result"
  },
  {
    id: "RES-2025-15",
    title: {
      fr: "Résultats de l'appel d'offres N°15/2025 : Acquisition solution video surveillance",
      ar: "نتائج طلب العروض عدد 2025/15",
      en: "Results of tender No. 15/2025: Acquisition of video surveillance solution"
    },
    date: "05 Dec 2025",
    image: "/assets/documents/resultat_consultation_2025_15_video.png",
    type: "Result"
  },
  {
    id: "RES-2025-08",
    title: {
      fr: "Avis d'appel d'offres N°08/2025 : Sélection d'un avocat ou cabinet d'avocats",
      ar: "اعلان عن طلب عروض عدد 2025/08 : اختيار محامي",
      en: "Tender notice No. 08/2025: Selection of a lawyer or law firm"
    },
    date: "Jan 2026",
    image: "/assets/documents/avis_recrutement_avocat_2025_08.png",
    type: "Avis"
  },
  {
    id: "CC-AO-08-2025",
    title: {
      fr: "Cahier des Charges AO 08/2025",
      ar: "كراس الشروط AO 08/2025",
      en: "Specifications AO 08/2025"
    },
    date: "Jan 2026",
    image: "/assets/documents/cahier_charges_preview.png",
    pdfUrl: "/assets/documents/CC_AO_08_2025.pdf",
    type: "Cahier des Charges",
    isPdf: true
  },
  {
    id: "PUB-AO-02-2025",
    title: {
      fr: "Publication des résultats AO 02/2025",
      ar: "نشر نتائج AO 02/2025",
      en: "Publication of results AO 02/2025"
    },
    date: "2025",
    image: "/assets/documents/pub_ao_02_preview.png",
    pdfUrl: "/assets/documents/Publication_Resultats_AO_02_2025.pdf",
    type: "Publication",
    isPdf: true
  },
  {
    id: "PUB-C-15-2025",
    title: {
      fr: "Publication des résultats C 15/2025",
      ar: "نشر نتائج C 15/2025",
      en: "Publication of results C 15/2025"
    },
    date: "2025",
    image: "/assets/documents/cahier_charges_preview.png", // Generic fallback
    pdfUrl: "/assets/documents/Publication_Resultats_C_15_2025.pdf",
    type: "Publication",
    isPdf: true
  },
  {
    id: "PUB-ITOC",
    title: {
      fr: "Publication des résultats ITOC",
      ar: "نشر نتائج ITOC",
      en: "Publication of results ITOC"
    },
    date: "2025",
    image: "/assets/documents/pub_ao_02_preview.png", // Generic fallback
    pdfUrl: "/assets/documents/Publication_Resultats_ITOC.pdf",
    type: "Publication",
    isPdf: true
  },
  {
    id: "RES-15-2025-PDF",
    title: {
      fr: "Résultats 2025-15",
      ar: "نتائج 2025-15",
      en: "Results 2025-15"
    },
    date: "2025",
    image: "/assets/documents/resultat_consultation_2025_15_video.png", // Use existing png
    pdfUrl: "/assets/documents/RES_2025_15.pdf",
    type: "Result",
    isPdf: true
  },
  {
    id: "AVIS-VENTE",
    title: {
      fr: "Avis de vente",
      ar: "إعلان البيع",
      en: "Sales notice"
    },
    date: "2026",
    image: "/assets/documents/cahier_charges_preview.png", // Generic fallback
    pdfUrl: "/assets/documents/Avis_Vente.pdf",
    type: "Avis",
    isPdf: true
  }
];

export const tendersUIStrings = {
    badge: { fr: "Marchés Publics", ar: "الصفقات العمومية", en: "Public Tenders" },
    results_title: { fr: "Résultats & Avis", ar: "النتائج و الإعلانات", en: "Results & Notices" },
    download: { fr: "Télécharger", ar: "تحميل", en: "Download" },
    download_pdf: { fr: "Télécharger PDF", ar: "تحميل PDF", en: "Download PDF" },
    email_placeholder: { fr: "votre@email.com", ar: "بريدك@الإلكتروني.com", en: "your@email.com" },
    ok: { fr: "OK", ar: "موافق", en: "OK" }
};
