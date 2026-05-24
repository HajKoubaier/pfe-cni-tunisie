import { Language, Partner } from '../../types';

export type { Partner };

export const partnersData: Partner[] = [
  {
    id: 'ansi',
    name: {
      fr: 'Agence Nationale de la Sécurité Informatique',
      ar: 'الوكالة الوطنية للسلامة المعلوماتية',
      en: 'National Agency for Computer Security'
    },
    logo: '/assets/logos/ansi.png',
    url: 'https://www.ansi.tn/',
    address: {
      fr: '94, Avenue Jugurtha, Mutuelleville, 1082 Tunis',
      ar: '94، شارع يوغرطة، ميتيال فيل، 1082 تونس',
      en: '94, Jugurtha Avenue, Mutuelleville, 1082 Tunis'
    },
    phone: '(+216) 71 843 200',
    email: 'contact@ansi.tn',
    fax: '(+216) 71 846 363'
  },
  {
    id: 'ati',
    name: {
      fr: 'Agence Tunisienne d\'Internet',
      ar: 'الوكالة التونسية للإنترنت',
      en: 'Tunisian Internet Agency'
    },
    logo: '/assets/logos/ati.png',
    url: 'https://www.ati.tn/',
    address: {
      fr: '13 rue de Jeddah 1002, Tunis',
      ar: '13 نهج جدة 1002، تونس',
      en: '13 Jeddah Street 1002, Tunis'
    },
    phone: '(+216) 71 846 100',
    email: 'info@ati.tn'
  },
  {
    id: 'cert',
    name: {
      fr: 'Centre d\'Études et de Recherche des Télécommunications',
      ar: 'مركز الدراسات والبحوث للاتصالات',
      en: 'Telecommunications Study and Research Center'
    },
    logo: '/assets/logos/cert.png',
    url: 'https://www.cert.tn/fr',
    address: {
      fr: '42 Rue Asdrubal, Tunis 1002',
      ar: '42 نهج أسدربال، تونس 1002',
      en: '42 Asdrubal Street, Tunis 1002'
    },
    phone: '(+216) 71 835 000',
    email: 'contact@cert.mincom.tn'
  },
  {
    id: 'tuntrust',
    name: {
      fr: 'Agence Nationale de Certification Électronique',
      ar: 'الوكالة الوطنية للمصادقة الإلكترونية',
      en: 'National Agency for Electronic Certification'
    },
    logo: '/assets/logos/tuntrust.png',
    url: 'https://www.tuntrust.tn/',
    address: {
      fr: 'Parc Technologique des Communications, Route de Raoued Km 3.5 – 2088 Ariana',
      ar: 'القطب التكنولوجي للاتصالات، طريق رواد كلم 3.5 - 2088 أريانة',
      en: 'Communications Technology Park, Raoued Road Km 3.5 – 2088 Ariana'
    },
    phone: '(+216) 71 857 000',
    email: 'contact@tuntrust.tn'
  },
  {
    id: 'innorpi',
    name: {
      fr: 'Institut National de la Normalisation et de la Propriété Industrielle',
      ar: 'المعهد الوطني للمواصفات والملكية الصناعية',
      en: 'National Institute for Standardization and Industrial Property'
    },
    logo: '/assets/logos/innorpi.png',
    url: 'https://www.innorpi.tn/',
    address: {
      fr: 'Rue de l\'Assistance n° 8 par la rue Alain Savary B.P. 57 Cité El Khadra - 1003 Tunis',
      ar: 'نهج المساعدة عدد 8 عبر نهج آلان سافاري ص.ب. 57 حي الخضراء - 1003 تونس',
      en: 'Assistance Street No. 8 via Alain Savary Street B.P. 57 Cité El Khadra - 1003 Tunis'
    },
    phone: '(+216) 71 806 758',
    email: 'innorpi@innorpi.tn',
    fax: '(+216) 71 807 071'
  },
  {
    id: 'ancs',
    name: {
      fr: 'Agence Nationale de la Cybersécurité',
      ar: 'الوكالة الوطنية للأمن السيبراني',
      en: 'National Cybersecurity Agency'
    },
    logo: '/assets/logos/ansi.png',
    url: 'https://www.ancs.tn/fr',
    address: {
      fr: '94, Avenue Jugurtha Mutuelleville - 1082 Tunis - Tunisie',
      ar: '94، شارع يوغرطة ميتيال فيل - 1082 تونس - تونس',
      en: '94, Jugurtha Avenue Mutuelleville - 1082 Tunis - Tunisia'
    },
    phone: '(+216) 71 843 200',
    email: 'contact@ancs.tn',
    fax: '(+216) 71 846 363'
  },
  {
    id: 'telecom',
    name: {
      fr: 'Tunisie Télécom',
      ar: 'اتصالات تونس',
      en: 'Tunisia Telecom'
    },
    logo: '/assets/logos/tunisietelecom.png',
    url: 'https://www.tunisietelecom.tn/',
    address: {
      fr: 'Immeuble TT, Jardin du Lac 2, 1073 Tunis',
      ar: 'عمارة اتصالات تونس، حدائق البحيرة 2، 1073 تونس',
      en: 'TT Building, Jardin du Lac 2, 1073 Tunis'
    },
    phone: '(+216) 71 001 000',
    email: 'contact@tunisietelecom.tn'
  },
  {
    id: 'saa',
    name: {
      fr: 'SAA Assurances',
      ar: 'الشركة الجزائرية للتأمين',
      en: 'SAA Assurances'
    },
    logo: '/assets/logos/saa.svg',
    url: 'https://www.saa.dz/',
    address: {
      fr: 'Route de l\'Aéroport, Bab Ezzouar, Alger, Algérie',
      ar: 'طريق المطار، باب الزوار، الجزائر العاصمة، الجزائر',
      en: 'Airport Road, Bab Ezzouar, Algiers, Algeria'
    },
    phone: '(+213) 23 92 31 00',
    email: 'contact@saa.dz'
  },
  {
    id: 'sotetel',
    name: {
      fr: 'Société Tunisienne d\'Entreprises de Télécommunications',
      ar: 'الشركة التونسية للمقاولات والاتصالات',
      en: 'Tunisian Telecommunications Enterprises Company'
    },
    logo: '/assets/logos/sotetel.svg',
    url: 'https://www.sotetel.tn/fr/',
    address: {
      fr: 'Zone Industrielle Chotrana II BP No 2 La Marsa, Tunis 2083',
      ar: 'المنطقة الصناعية شطرانة 2 ص.ب. عدد 2 المرسى، تونس 2083',
      en: 'Chotrana II Industrial Zone BP No 2 La Marsa, Tunis 2083'
    },
    phone: '(+216) 71 855 000',
    email: 'contact@sotetel.tn',
    fax: '(+216) 71 855 855'
  },
  {
    id: 'cims',
    name: {
      fr: 'Centre de Calcul El Khawarizmi',
      ar: 'مركز الحساب الخوارزمي',
      en: 'El Khawarizmi Calculation Center'
    },
    logo: '/assets/logos/cims.svg', 
    url: 'https://www.cims.tn/',
    address: {
      fr: 'Campus Universitaire de la Manouba, 2010 Manouba',
      ar: 'المركب الجامعي بمنوبة، 2010 منوبة',
      en: 'Manouba University Campus, 2010 Manouba'
    },
    phone: '(+216) 71 600 833',
    email: 'contact@cims.rnu.tn',
    fax: '(+216) 71 600 220'
  },
  {
    id: 'cimf',
    name: {
      fr: 'Centre Informatique du Ministère des Finances',
      ar: 'المركز الإعلامي لوزارة المالية',
      en: 'Ministry of Finance IT Center'
    },
    logo: '/assets/logos/cimf.png',
    url: 'http://www.cimf.tn/',
    address: {
      fr: 'Place de la Monnaie, 1001 Tunis',
      ar: 'ساحة العملة، 1001 تونس',
      en: 'Place de la Monnaie, 1001 Tunis'
    },
    phone: '(+216) 71 332 555',
    email: 'contact@cimf.tn'
  },
  {
    id: 'mtc',
    name: {
      fr: 'Ministère des Technologies de la Communication',
      ar: 'وزارة تكنولوجيات الاتصال',
      en: 'Ministry of Communication Technologies'
    },
    logo: '/assets/logos/mtc.png',
    url: 'https://www.mtc.gov.tn/',
    address: {
      fr: 'Avenue Habib Bourguiba, Tunis 1001',
      ar: 'شارع الحبيب بورقيبة، تونس 1001',
      en: 'Habib Bourguiba Avenue, Tunis 1001'
    },
    phone: '(+216) 71 359 000',
    email: 'contact@mtc.gov.tn'
  },
  {
    id: 'ue',
    name: {
      fr: 'Union Européenne',
      ar: 'الاتحاد الأوروبي',
      en: 'European Union'
    },
    logo: '/assets/logos/ue.png',
    url: 'https://www.eeas.europa.eu/delegations/tunisia_fr',
    address: {
      fr: 'Rue du Lac Biwa, Les Berges du Lac, 1053 Tunis',
      ar: 'نهج بحيرة بيوا، ضفاف البحيرة، 1053 تونس',
      en: 'Biwa Lake Street, Les Berges du Lac, 1053 Tunis'
    },
    phone: '(+216) 71 960 330',
    email: 'DELEGATION-TUNISIA@eeas.europa.eu',
    fax: '(+216) 71 960 302'
  }
];

export const partnersUIStrings: Record<Language, { title: string; address: string; tel: string; fax: string; email: string }> = {
  fr: {
    title: "Nos Partenaires",
    address: "Adresse",
    tel: "Tél",
    fax: "Fax",
    email: "E-mail"
  },
  ar: {
    title: "شركاؤنا",
    address: "العنوان",
    tel: "الهاتف",
    fax: "الفاكس",
    email: "البريد الإلكتروني"
  },
  en: {
    title: "Our Partners",
    address: "Address",
    tel: "Phone",
    fax: "Fax",
    email: "Email"
  }
};


