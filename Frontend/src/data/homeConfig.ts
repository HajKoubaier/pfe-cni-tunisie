import { HomeConfig } from '../../types';
import { aboutCheckItems } from './aboutData';

export const initialHomeConfig: HomeConfig = {
  about: {
    title: {
      fr: "À Propos du CNI",
      ar: "حول المركز الوطني للإعلامية",
      en: "About CNI"
    },
    p1: {
      fr: "Créé en 1975, le Centre National de l'Informatique (CNI) est un établissement public placé sous la tutelle du Ministère des Technologies de la Communication.",
      ar: "تأسس المركز الوطني للإعلامية في عام 1975، وهو مؤسسة عمومية تخضع لإشراف لوزارة تكنولوجيات الاتصال.",
      en: "Created in 1975, the National IT Center (CNI) is a public institution under the supervision of the Ministry of Communication Technologies."
    },
    p2: {
      fr: "Le CNI accompagne les départements ministériels et les entreprises publiques dans leur transformation digitale.",
      ar: "يواكب المركز الدوائر الوزارية والمؤسسات العمومية في تحولها الرقمي.",
      en: "CNI accompanies ministerial departments and public enterprises in their digital transformation."
    },
    checkItems: aboutCheckItems,
    stats: [
      { 
        label: { fr: "Années d'expertise", ar: "سنة من الخبرة", en: "Years of expertise" }, 
        value: "50+", 
        description: { fr: "Depuis 1975", ar: "منذ عام 1975", en: "Since 1975" },
        color: 'cyan' 
      },
      { 
        label: { fr: "Projets réalisés", ar: "مشروع منجز", en: "Realized projects" }, 
        value: "500+", 
        description: { fr: "Nationaux", ar: "وطنية", en: "National" },
        color: 'gold' 
      },
      { 
        label: { fr: "Experts qualifiés", ar: "خبير مؤهل", en: "Qualified experts" }, 
        value: "230+", 
        description: { fr: "Ingénieurs", ar: "مهندس", en: "Engineers" },
        color: 'amber' 
      },
      { 
        label: { fr: "Qualité ISO 9001", ar: "شهادة الجودة", en: "ISO 9001 Quality" }, 
        value: "100%", 
        description: { fr: "Certifié", ar: "معتمد", en: "Certified" },
        color: 'blue' 
      }
    ]
  },
  statsSection: {
    title: { fr: 'CNI en chiffres', ar: 'المركز في أرقام', en: 'CNI in figures' },
    visible: true
  },
  sectionOrder: ['about', 'services', 'news', 'partners', 'articles', 'stats']
};
