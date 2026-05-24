import { Language } from '../../types';

export interface SidebarItem {
  id: string;
  iconName: string;
  label: Record<Language, string>;
}

export const sidebarItemsData: SidebarItem[] = [

  { id: 'overview', iconName: 'LayoutDashboard', label: { fr: "Vue d'ensemble", ar: "لوحة قيادة شاملة", en: "Overview" } },
  { id: 'hero', iconName: 'Monitor', label: { fr: "Bannières (Accueil)", ar: "اللافتات الإعلانية", en: "Hero Banners" } },
  { id: 'navigation', iconName: 'Menu', label: { fr: "Navigation & Menus", ar: "إدارة القوائم", en: "Menu Management" } },
  { id: 'tenders', iconName: 'FileText', label: { fr: "Appels d'offres", ar: "طلبات العروض", en: "Tenders" } },
  { id: 'pdf-docs', iconName: 'FileText', label: { fr: "Documents Généraux", ar: "الوثائق العامة", en: "General Documents" } },
  { id: 'projects', iconName: 'Monitor', label: { fr: "Nos derniers projets", ar: "إضافة آخر المشاريع", en: "Latest Projects" } },
  { id: 'services', iconName: 'Activity', label: { fr: "Nos Services", ar: "إدارة الخدمات", en: "Services" } },
  { id: 'news', iconName: 'FileText', label: { fr: "Actualités", ar: "الأخبار", en: "News" } },
  { id: 'partners', iconName: 'Users', label: { fr: "Nos Partenaires", ar: "إضافة الشركاء", en: "Our Partners" } },
  { id: 'espace-formation', iconName: 'GraduationCap', label: { fr: "Espace Formation", ar: "فضاء التكوين", en: "Training Space" } },
  { id: 'users', iconName: 'Shield', label: { fr: "Responsables & Rôles", ar: "إدارة المسؤولين", en: "User Management" } },
  { id: 'footer', iconName: 'Settings', label: { fr: "Pied de page", ar: "إضافة التذييل", en: "Footer" } },

  { id: 'contact', iconName: 'Phone', label: { fr: "Page Contact", ar: "صفحة الاتصال", en: "Contact Page" } },
  { id: 'control', iconName: 'Activity', label: { fr: "Visibilité Sections", ar: "الظهور", en: "Visibility" } },
  { id: 'login-page', iconName: 'Lock', label: { fr: "Page Login", ar: "إعدادات الدخول", en: "Login Page" } },
  { id: 'header', iconName: 'Monitor', label: { fr: "En-tête & Identité", ar: "إدارة الهوية والبصرية", en: "Header & Identity" } },
];
