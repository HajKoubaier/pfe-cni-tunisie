import { Language } from '../../types';

export interface ProjectData {
  id: string;
  title: Record<Language, string>;
  image: string;
  pdf: string;
  color: string;
}

export const projectsTranslations = {
  sectionTitle: {
    fr: "Nos derniers projets",
    ar: "أحدث مشاريعنا",
    en: "Our Latest Projects"
  },
  seeMore: {
    fr: "Voir le projet",
    ar: "عرض المشروع",
    en: "View Project"
  }
};

export const projectsData: ProjectData[] = [
  {
    id: 'tracking',
    title: {
      fr: "Suivi des projets",
      ar: "متابعة المشاريع",
      en: "Project Tracking"
    },
    image: "/assets/images/portal/suivi-projets.png",
    pdf: "/documents/suivi-projets.pdf",
    color: "#5f8e67" // Sage Green
  },
  {
    id: 'tuneps',
    title: {
      fr: "TUNEPS",
      ar: "TUNEPS",
      en: "TUNEPS"
    },
    image: "/assets/images/portal/tuneps.png",
    pdf: "/documents/tuneps-services.pdf",
    color: "#e69a2d" // Warm Orange
  },
  {
    id: 'intranet',
    title: {
      fr: "Intranet pour l'administration",
      ar: "الإنترانت للإدارة",
      en: "Intranet for Administration"
    },
    image: "/assets/images/portal/intranet.png",
    pdf: "/documents/intranet-services.pdf",
    color: "#1a6b8a" // Deep Teal
  },
  {
    id: 'interop',
    title: {
      fr: "Solutions Interopérabilité",
      ar: "التبادل البيني",
      en: "Interoperability Solutions"
    },
    image: "/assets/images/portal/interop.png",
    pdf: "/documents/interop-services.pdf",
    color: "#fbc000" // Amber Gold
  }
];
