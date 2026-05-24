import { Language } from '../types';

export const documentsUIStrings = {
    badge: { fr: "E-Documents", ar: "الوثائق الإلكترونية", en: "E-Documents" },
    title: { fr: "Bibliothèque Numérique", ar: "المكتبة الرقمية", en: "Digital Library" },
    subtitle: {
        fr: "Accédez à l'ensemble des documents officiels, rapports et guides du CNI.",
        ar: "الولوج إلى كافة الوثائق الرسمية، التقارير والأدلة الخاصة بالمركز الوطني للإعلامية.",
        en: "Access all official documents, reports and guides of the CNI."
    },
    search_placeholder: {
        fr: "Rechercher un document...",
        ar: "البحث عن وثيقة...",
        en: "Search for a document..."
    },
    sort_by: { fr: "Trier par:", ar: "ترتيب حسب:", en: "Sort by:" },
    sort_title: { fr: "Titre", ar: "العنوان", en: "Title" },
    sort_category: { fr: "Catégorie", ar: "الفئة", en: "Category" },
    sort_size: { fr: "Taille", ar: "الحجم", en: "Size" },
    order_asc: { fr: "Croissant", ar: "تصاعدي", en: "Ascending" },
    order_desc: { fr: "Décroissant", ar: "تنازلي", en: "Descending" },
    loading: { fr: "Téléchargement en cours...", ar: "جاري التحميل...", en: "Downloading..." }
};

export const getDocumentCategories = (lang: Language) => {
    return lang === 'ar'
        ? ["الكل", "تقارير سنوية", "نصوص قانونية", "استمارات", "أدلة", "تكوين", "إعلانات"]
        : ["Tous", "Rapports Annuels", "Textes Juridiques", "Formulaires", "Guides", "Formation", "Annonces"];
};

export const getDocuments = (lang: Language) => {
    const CATEGORIES = getDocumentCategories(lang);

    return [
        // Annual Reports
        { id: 12, title: "CBB Final", category: CATEGORIES[1], size: "4.2 MB", type: "PDF", isImage: false, path: "/assets/documents/CBB_FR_Final.pdf" },
        { id: 13, title: "GRB", category: CATEGORIES[1], size: "1.5 MB", type: "PDF", isImage: false, path: "/assets/documents/GRB_FR.pdf" },
        { id: 14, title: "Insaf", category: CATEGORIES[1], size: "2.3 MB", type: "PDF", isImage: false, path: "/assets/documents/Insaf_FR.pdf" },
        { id: 16, title: "Rached2", category: CATEGORIES[1], size: "2.7 MB", type: "PDF", isImage: false, path: "/assets/documents/Rached2_FR.pdf" },
        { id: 17, title: "RNIA", category: CATEGORIES[1], size: "3.1 MB", type: "PDF", isImage: false, path: "/assets/documents/RNIA_FR.pdf" },
        { id: 18, title: "Madania", category: CATEGORIES[1], size: "2.5 MB", type: "PDF", isImage: false, path: "/assets/documents/Madania_FR.pdf" },

        // Training and Formation Documents
        { id: 9, title: lang === 'ar' ? "دليل التكوين 2025" : "Catalogue de Formation 2025", category: CATEGORIES[5], size: "3.5 MB", type: "PDF", isImage: false, path: "/assets/documents/Catalogue_Formation_2025.pdf" },
        { id: 11, title: lang === 'ar' ? "مطوية متابعة المشاريع" : "Dépliant Suivi des Projets", category: CATEGORIES[4], size: "1.8 MB", type: "PDF", isImage: false, path: "/assets/documents/Depliant_Projets.pdf" },

        // Guides & Acquisitions
        { id: 15, title: lang === 'ar' ? "قائمة المقتنيات الجديدة 2016" : "Liste des nouvelles acquisitions 2016", category: CATEGORIES[4], size: "1.9 MB", type: "PDF", isImage: false, path: "/assets/documents/Acquisitions_2016.pdf" },
        { id: 4, title: lang === 'ar' ? "إعلان البيع" : "Avis de vente", category: CATEGORIES[6], size: "1.2 MB", type: "PDF", isImage: false, path: "/assets/documents/Avis_Vente.pdf" },

        // Annonces et Appels d'Offre (PDFs)
        { id: 19, title: lang === 'ar' ? "كراس الشروط AO 08/2025" : "Cahier des Charges AO 08/2025", category: CATEGORIES[6], size: "3.2 MB", type: "PDF", isImage: false, path: "/assets/documents/CC_AO_08_2025.pdf" },
        { id: 20, title: lang === 'ar' ? "نشر نتائج AO 02/2025" : "Publication des résultats AO 02/2025", category: CATEGORIES[6], size: "2.8 MB", type: "PDF", isImage: false, path: "/assets/documents/Publication_Resultats_AO_02_2025.pdf" },
        { id: 21, title: lang === 'ar' ? "نشر نتائج C 15/2025" : "Publication des résultats C 15/2025", category: CATEGORIES[6], size: "1.5 MB", type: "PDF", isImage: false, path: "/assets/documents/Publication_Resultats_C_15_2025.pdf" },
        { id: 22, title: lang === 'ar' ? "نشر نتائج ITOC" : "Publication des résultats ITOC", category: CATEGORIES[6], size: "2.1 MB", type: "PDF", isImage: false, path: "/assets/documents/Publication_Resultats_ITOC.pdf" },
        { id: 23, title: lang === 'ar' ? "نتيجة استشارة 2025-15" : "Résultat Consultation 2025-15", category: CATEGORIES[6], size: "1.7 MB", type: "PDF", isImage: false, path: "/assets/documents/RES_2025_15.pdf" },

        // Image-based results (Previews that can be converted to PDF)
        { id: 24, title: lang === 'ar' ? "إعلان انتداب محامي 2025/08" : "Avis de recrutement avocat 2025/08", category: CATEGORIES[6], size: "1.9 MB", type: "PNG/PDF", isImage: true, path: "/assets/documents/avis_recrutement_avocat_2025_08.png" },
        { id: 25, title: lang === 'ar' ? "نتيجة استشارة 02/2025 - إعلان" : "Avis Consultation 02/2025", category: CATEGORIES[6], size: "1.6 MB", type: "PNG/PDF", isImage: true, path: "/assets/documents/resultat_consultation_2025_02_avis.png" },
        { id: 26, title: lang === 'ar' ? "نتيجة استشارة 02/2025 - تدقيق" : "Résultat Consultation 02/2025 Audit", category: CATEGORIES[6], size: "1.8 MB", type: "PNG/PDF", isImage: true, path: "/assets/documents/resultat_consultation_2025_02_audit.png" },
    ];
};
