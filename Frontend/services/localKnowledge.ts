
import { Language } from '../types';

interface KnowledgeItem {
    fr: string;
    ar: string;
    en: string;
}

export const localKnowledge = {
    about: {
        presentation: {
            fr: "Institué le 30 Décembre 1975, le CNI est un établissement public à caractère non administratif sous tutelle du Ministère des Technologies de la Communication, certifié ISO 9001:2015.",
            ar: "تأسس المركز الوطني للإعلامية في 30 ديسمبر 1975، وهو مؤسسة عمومية تحت إشراف وزارة تكنولوجيات الاتصال، وحاصل على شهادة ISO 9001:2015.",
            en: "Established on December 30, 1975, CNI is a non-administrative public establishment under the Ministry of Communication Technologies, ISO 9001:2015 certified."
        },
        missions: {
            fr: "Le CNI assure la maîtrise d'ouvrage déléguée, les études & conseil, le développement, l'hébergement, le backup et la formation pour l'administration.",
            ar: "يتولى المركز مهام إدارة المشاريع، الدراسات والاستشارات، التطوير، الاستضافة، وخدمات التكوين والنسخ الاحتياطي للإدارة.",
            en: "CNI provides delegated project management, studies & consulting, development, hosting, backup, and training services for the administration."
        },
        history: {
            fr: "1975: Création EPIC. 1997: Reclassement en EPNA. Depuis 2007: Nouvelles missions e-Administration (RNIA, Backup).",
            ar: "1975: التأسيس كمؤسسة عامة تجارية. 1997: إعادة التصنيف كمؤسسة عامة غير إدارية. منذ 2007: مهام جديدة للإدارة الإلكترونية.",
            en: "1975: Created as EPIC. 1997: Reclassified as EPNA. Since 2007: New e-Government missions (RNIA, Backup)."
        },
        resources: {
            fr: "232 experts qualifiés. Centre de Backup National, Data Center avec 50 serveurs, 7 salles de formation, amphithéâtre de 200 places.",
            ar: "232 خبيراً مؤهلاً. مركز وطني للنسخ الاحتياطي، مركز بيانات يضم 50 خادماً، 7 قاعات تدريب، ومدرج يسع 200 مقعد.",
            en: "232 qualified experts. National Backup Center, Data Center with 50 servers, 7 training rooms, 200-seat amphitheater."
        }
    },
    services: [
        {
            keywords: ["g-cloud", "hosting", "hébergement", "استضافة", "سحاب", "cloud"],
            fr: "Hébergement sécurisé pour l'administration (50+ serveurs, 4500 postes connectés).",
            ar: "استضافة مؤمنة للإدارة (أكثر من 50 خادماً، 4500 محطة عمل متصلة).",
            en: "Secure hosting for the administration (50+ servers, 4500 connected workstations)."
        },
        {
            keywords: ["insaf", "salaires", "paie", "إنصاف", "أجور", "payroll"],
            fr: "INSAF : Système national de gestion de la paie et du personnel de l'État.",
            ar: "إنصاف: النظام الوطني للتصرف في أجور وأعوان الدولة.",
            en: "INSAF: National system for state payroll and personnel management."
        },
        {
            keywords: ["madania", "état civil", "etat civil", "مدنية", "حالة مدنية", "civil status"],
            fr: "MADANIA : Gestion numérique de l'état civil national.",
            ar: "منظومة مدنية: التصرف الرقمي في الحالة المدنية الوطنية.",
            en: "MADANIA: Digital management of national civil status."
        },
        {
            keywords: ["backup", "continuité", "secours", "نسخ", "تواصل", "recovery"],
            fr: "Centre National de Backup : Garantit la résilience des applications critiques de l'état.",
            ar: "المركز الوطني للنسخ الاحتياطي: يضمن استمرارية التطبيقات الحيوية للدولة.",
            en: "National Backup Center: Guarantees the resilience of critical state applications."
        },
        {
            keywords: ["formation", "certification", "تكوين", "تدريب", "شهادة", "training"],
            fr: "Cycles certifiants (PMP, Java, Sécurité) et formation sur les applications nationales.",
            ar: "دورات تدريبية معتمدة (PMP، جافا، أمن المعلومات) وتدريب على التطبيقات الوطنية.",
            en: "Certification cycles (PMP, Java, Security) and training on national applications."
        }
    ]
};

export const searchLocalKnowledge = (query: string, lang: Language = 'fr'): string | null => {
    const q = query.toLowerCase();

    // Greeting detection
    const isArabic = q.match(/[ا-ي]/);
    const detectLang = isArabic ? 'ar' : lang;

    if (q.includes("aslema") || q.includes("bonjour") || q.includes("مرحبا") || q.includes("hello") || q.includes("hi")) {
        if (detectLang === 'ar') return "مرحباً! أنا المساعد الذكي للمركز الوطني للإعلامية. يمكنني إجابتك حول (المركز، المهام، الخدمات التقنية، التكوين، أو الاتصال).";
        if (detectLang === 'en') return "Hello! I am the CNI Smart Assistant. I can help you with information about (Presentation, Missions, Services, Training, or Contact).";
        return "Bonjour ! Je suis l'assistant intelligent du CNI. Je peux vous répondre sur (Présentation, Missions, Services, Formation, ou Contact).";
    }

    // Presentation
    if (q.includes("présentation") || q.includes("qui") || q.includes("cni") || q.includes("من نحن") || q.includes("عرض") || q.includes("about") || q.includes("who")) {
        return localKnowledge.about.presentation[detectLang];
    }

    // Missions
    if (q.includes("mission") || q.includes("مهام") || q.includes("دور") || q.includes("what does")) {
        return localKnowledge.about.missions[detectLang];
    }

    // History
    if (q.includes("histoire") || q.includes("historique") || q.includes("1975") || q.includes("تاريخ") || q.includes("history")) {
        return localKnowledge.about.history[detectLang];
    }

    // Resources
    if (q.includes("ressource") || q.includes("moyen") || q.includes("expert") || q.includes("موارد") || q.includes("resource")) {
        return localKnowledge.about.resources[detectLang];
    }

    // Specific Services via Keywords
    for (const service of localKnowledge.services) {
        if (service.keywords.some(k => q.includes(k))) {
            return service[detectLang];
        }
    }

    // Contact
    if (q.includes("contact") || q.includes("adresse") || q.includes("عنوان") || q.includes("address") || q.includes("phone") || q.includes("هاتف")) {
        if (detectLang === 'ar') return "العنوان: 17 نهج بلحسن بن شعبان، 1005 تونس. الهاتف: 055 783 71 216+";
        if (detectLang === 'en') return "Address: 17, rue Belhassen Ben Chaâbane, 1005 Tunis. Phone: +216 71 783 055.";
        return "Adresse: 17, rue Belhassen Ben Chaâbane, 1005 Tunis. Tél: +216 71 783 055.";
    }

    return null;
};
