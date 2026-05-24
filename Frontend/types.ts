
export type Language = 'fr' | 'ar' | 'en';

export type AppView =
  | 'home' | 'login' | 'dashboard' | 'dashboard-comm' | 'dashboard-form' | 'dashboard-global' | 'about' | 'services' | 'documents'
  | 'tenders' | 'contact' | 'news-detail' | 'article-detail' | 'news-list' | 'partners'
  | 'presentation' | 'missions' | 'history' | 'resources' | 'references' | 'international'
  | 'consulting' | 'project-management' | 'development' | 'hosting' | 'interoperability'
  | 'business-continuity' | 'deployment' | 'training' | 'domain-name' | 'intranet-services';

export interface PdfFile {
  title: Record<Language, string>;
  url: string;
}

export interface Service {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
  view?: AppView;
  sections?: PageSection[];
  imageUrl?: string;
  items?: Record<Language, string[]>;
  fullContent?: Record<Language, string>;
}

export interface NewsItem {
  id: string;
  title: Record<Language, string>;
  date: string;
  category?: string;
  summary: Record<Language, string>;
  imageUrl: string;
  videoUrl?: string;
  pdfUrl?: string;
  pdfFiles?: PdfFile[];
  content?: Record<Language, string>;
  style?: {
    backgroundColor?: string;
    textColor?: string;
    fontSize?: string;
  };
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: Record<Language, string>;
  description?: Record<Language, string>;
  date: string;
}

export interface Article {
  id: string;
  title: Record<Language, string>;
  author: string;
  date: string;
  category: string;
  content: Record<Language, string>;
  imageUrl: string;
  videoUrl?: string;
  status: 'draft' | 'published';
  style?: {
    backgroundColor?: string;
    textColor?: string;
  };
}

export interface HeroSlide {
  id: string;
  badge: { fr: string, ar: string, en: string };
  title: { fr: string, ar: string, en: string };
  subtitle: { fr: string, ar: string, en: string };
  description: { fr: string, ar: string, en: string };
  imageUrl: string;
  ctaLink?: string;
  ctaText?: { fr: string, ar: string, en: string };
  style?: {
    titleColor?: string;
    subtitleColor?: string;
    descriptionColor?: string;
    backgroundColor?: string;
    overlayOpacity?: number;
    textAlign?: 'left' | 'center' | 'right';
    height?: 'small' | 'medium' | 'large';
    fontFamily?: 'jakarta' | 'cairo' | 'tajawal' | 'amiri' | 'plex';
    titleSize?: 'sm' | 'md' | 'lg' | 'xl';
    subtitleSize?: 'sm' | 'md' | 'lg';
    imageLayout?: 'background' | 'side';
    imageFit?: 'cover' | 'contain';
  };
  pdfFiles?: PdfFile[];
}

export interface FeatureItem {
  id: string;
  iconName: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
}

export interface PdfDocument {
  id: string;
  title: Record<Language, string>;
  url: string;
  category: string;
}

export interface Project {
  id: string;
  title: Record<Language, string>;
  description?: Record<Language, string>;
  image: string;
  pdf?: string;
  color?: string;
  category?: string;
  visible?: boolean;
}

export interface Partner {
  id: string;
  name: Record<Language, string>;
  logo: string;
  url: string;
  address: Record<Language, string>;
  phone: string;
  fax?: string;
  email: string;
  visible?: boolean;
}

export interface Stat {
  id: string;
  label: Record<Language, string>;
  value: string;
  description?: Record<Language, string>;
  icon: string;
  color: string;
}

export interface Tender {
  id: string;
  title: Record<Language, string>;
  reference: string;
  deadline: string;
  category: string;
  status: 'open' | 'closed';
  pdfUrl?: string;
}

export interface Training {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  duration: string;
  price: string;
  category: string;
  pdfUrl?: string;
  pdfFiles?: PdfFile[];
}

export interface Trainer {
  id: string;
  name: string;
  specialty: Record<Language, string>;
  image?: string;
}

export interface TrainingSession {
  id: string;
  trainingId: string;
  trainerId?: string;
  startDate: string;
  endDate: string;
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
}

export interface MenuItem {
  id: string;
  label: Record<Language, string>;
  view?: AppView;
  subItems?: MenuItem[];
  sections?: PageSection[];
  iconName?: string;
}

export interface PageSection {
  id: string;
  type: 'title' | 'list_item' | 'text' | 'image' | 'stats' | 'grid' | 'methodology' | 'person' | 'hero' | 'video';
  title: Record<Language, string>;
  subtitle?: Record<Language, string>;
  content?: Record<Language, string>;
  imageUrl?: string;
  videoUrl?: string;
  items?: any[];
  subSections?: PageSection[];
  showOnHomepage?: boolean;
  style?: {
    fontSize?: string;
    titleFontSize?: string;
    subtitleFontSize?: string;
    contentFontSize?: string;
    fontWeight?: string;
    titleColor?: string;
    subtitleColor?: string;
    contentColor?: string;
    color?: string;
    backgroundColor?: string;
    textAlign?: 'left' | 'center' | 'right';
    padding?: string;
    borderRadius?: string;
    width?: string;
  };
}

export interface HomeConfig {
  about: {
    title: Record<Language, string>;
    p1: Record<Language, string>;
    p2: Record<Language, string>;
    checkItems?: Record<Language, string[]>;
    stats: {
      label: Record<Language, string>;
      value: string;
      description?: Record<Language, string>;
      color: string;
    }[];
  };
  statsSection?: {
    title: Record<Language, string>;
    visible: boolean;
  };
  sectionOrder: string[];
}

export interface User {
  id?: string;
  _id?: string;
  fullName: string;
  email: string;
  password?: string;
  role: 'citizen' | 'enterprise' | 'admin' | 'responsable_communication' | 'responsable_formation' | 'super_admin' | 'user';
  status?: 'pending' | 'approved' | 'rejected';
  avatar?: string;
  joinedDate: string;
}

export interface SystemConfig {
  chatbotStatus: boolean;
  chatbotModel: 'gemini' | 'ollama' | 'openai';
  chatbotPrompt: string;
  chatbotTemperature: number;
}

export interface SiteData {
  hero: HeroSlide[];
  services: Service[];
  news: NewsItem[];
  media: MediaItem[];
  articles: Article[];
  visibility: Record<string, boolean>;
  systemConfig?: SystemConfig;
  mainMenu?: MenuItem[];
  tenders?: PdfDocument[];
  trainings?: Training[];
  partners?: Partner[];
  stats?: Stat[];
  features?: FeatureItem[];
  pdfDocuments?: PdfDocument[];
  presentation?: {
    title: Record<Language, string>;
    content: Record<Language, string>;
    imageUrl?: string;
    videoUrl?: string;
    checkItems?: Record<Language, string[]>;
  };
  loginConfig?: LoginConfig;
  homeDisposition?: string[];
  projects?: Project[];
  globalSettings?: {
    primaryColor?: string;
    secondaryColor?: string;
    submenuTextColor?: string;
    siteTitle?: Record<Language, string>;
    siteLogo?: string;
    siteSubtitle?: Record<Language, string>;
    contactPhone?: string;
    contactEmail?: string;
    address?: Record<Language, string>;
    republiqueTunisienne?: Record<Language, string>;
    ministereTechnologie?: Record<Language, string>;
    drapeauUrl?: string;
    logoWidth?: number;
    logoHeight?: number;
    drapeauWidth?: number;
    drapeauHeight?: number;
  };
  sideImages?: { id: string, url: string, label: Record<Language, string> }[];
  footer?: {
    description: Record<Language, string>;
    address: Record<Language, string>;
    phone: string;
    email: string;
    socialLinks: { platform: string; url: string }[];
    usefulLinks: { label: Record<Language, string>; url: string }[];
    certifications: { id: string; url: string; label?: Record<Language, string> }[];
    weather?: { visible: boolean; city: string; };
  };
  footerImages?: { id: string, url: string, label: Record<Language, string> }[];
  pageContent?: Record<string, PageSection[]>;
  homeConfig?: HomeConfig;
  trainers?: Trainer[];
  trainingSessions?: TrainingSession[];
  trainingCalendars?: {
    annual?: { title: string; url: string }[];
    monthly?: { title: string; url: string }[];
    others?: { title: string; url: string }[];
    lastUpdate?: string;
  };
  contactPage?: ContactPageData;
}

export interface ContactPageData {
  heroTitle: Record<Language, string>;
  heroSubtitle: Record<Language, string>;
  description: Record<Language, string>;
  phone: { label: Record<Language, string>; value: string; hours: Record<Language, string>; };
  email: { label: Record<Language, string>; value: string; support: Record<Language, string>; };
  address: { label: Record<Language, string>; value: Record<Language, string>; };
  workingHours: { label: Record<Language, string>; value: Record<Language, string>; };
  googleMapsUrl: string;
}

export interface LoginConfig {
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  welcomeTitle: Record<Language, string>;
  welcomeText: Record<Language, string>;
  logo?: string;
  backgroundImage?: string;
  brandName?: string;
  showRegister?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system' | 'model';
  content?: string;
  text?: string;
}
