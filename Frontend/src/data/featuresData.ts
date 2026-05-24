import { Language } from '../../types';

export interface Feature {
  id: string;
  iconName: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export const featuresData: Feature[] = [
  {
    id: 'f1',
    iconName: "Shield",
    title: { fr: "Secured", ar: "مؤمن", en: "Secured" },
    subtitle: { fr: "ISO CERTIFIED", ar: "شهادة ISO", en: "ISO CERTIFIED" }
  },
  {
    id: 'f2',
    iconName: "Globe",
    title: { fr: "National", ar: "وطني", en: "National" },
    subtitle: { fr: "G-CLOUD NETWORK", ar: "شبكة G-CLOUD", en: "G-CLOUD NETWORK" }
  },
  {
    id: 'f3',
    iconName: "Award",
    title: { fr: "50 Years", ar: "50 سنة", en: "50 Years" },
    subtitle: { fr: "OF EXCELLENCE", ar: "من التميز", en: "OF EXCELLENCE" }
  }
];
