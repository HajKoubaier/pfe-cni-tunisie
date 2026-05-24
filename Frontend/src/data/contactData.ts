import { Language } from '../../types';

export const contactUIStrings: Record<Language, { 
  badge: string;
  scanTitle: string;
  scanDesc: string;
}> = {
  fr: {
    badge: "Contact",
    scanTitle: "Scan & Save",
    scanDesc: "Scannez le code pour enregistrer nos coordonnées directement dans votre téléphone."
  },
  ar: {
    badge: "اتصال",
    scanTitle: "مسح وحفظ",
    scanDesc: "امسح الرمز لحفظ بيانات الاتصال مباشرة في هاتفك."
  },
  en: {
    badge: "Contact",
    scanTitle: "Scan & Save",
    scanDesc: "Scan the code to save our contact details directly to your phone."
  }
};

export interface ContactInfo {
  iconName: string;
  title: Record<Language, string>;
  info: string;
  sub: Record<Language, string>;
}

export interface DirectoryItem {
  dept: Record<Language, string>;
  tel: string;
  email: string;
  iconName: string;
}

export const contactInfosData: ContactInfo[] = [
  { 
    iconName: 'Phone', 
    title: { fr: 'Standard', ar: 'المقسم', en: 'Standard' }, 
    info: "+216 71 783 055", 
    sub: { fr: "Lun-Ven, 08h - 17h", ar: "الاثنين - الجمعة، 08:00 - 17:00", en: "Mon-Fri, 8am - 5pm" } 
  },
  { 
    iconName: 'Mail', 
    title: { fr: "Email", ar: "البريد الإلكتروني", en: "Email" }, 
    info: "webcni@cni.tn", 
    sub: { fr: "Support 24/7", ar: "دعم 24/7", en: "24/7 Support" } 
  },
  { 
    iconName: 'MapPin', 
    title: { fr: 'Siège Social', ar: 'المقر الاجتماعي', en: 'Headquarters' }, 
    info: "El Omrane, Tunis", 
    sub: { fr: "17, rue Belhassen Ben Chaâbane", ar: "17 شارع بلحسن بن شعبان", en: "17 Belhassen Ben Chaâbane St" } 
  },
  { 
    iconName: 'Clock', 
    title: { fr: "Fax", ar: "الفاكس", en: "Fax" }, 
    info: "+216 71 781 862", 
    sub: { fr: "Ligne directe", ar: "خط مباشر", en: "Direct line" } 
  }
];

export const directoryItemsData: DirectoryItem[] = [
  { 
    dept: { fr: "Direction Ressources Humaines", ar: 'إدارة الموارد البشرية', en: "Human Resources Department" }, 
    tel: "+216 71 783 055", 
    email: "drh@cni.tn", 
    iconName: 'Users' 
  },
  { 
    dept: { fr: "Support Technique G-Cloud", ar: 'الدعم الفني G-Cloud', en: "G-Cloud Technical Support" }, 
    tel: "+216 71 784 100", 
    email: "support.cloud@cni.tn", 
    iconName: 'Headphones' 
  },
  { 
    dept: { fr: "Bureau des Relations Citoyens", ar: 'مكتب العلاقات مع المواطن', en: "Citizen Relations Bureau" }, 
    tel: "+216 71 783 222", 
    email: "brc@cni.tn", 
    iconName: 'MessageSquare' 
  }
];
