import { Language } from '../../types';

export const projectManagementHeaderData = {
  subtitle: { fr: "Savoir-faire Méthodologique", ar: "خبرة منهجية", en: "Methodological Expertise" },
  title: { fr: "Gestion de Projets & MOA", ar: "تصرف في المشاريع ومساندة صاحب المشروع", en: "Project Management & MOA" },
  description: {
    fr: "Une méthodologie rigoureuse pour garantir la réussite de vos projets de transformation digitale.",
    ar: "منهجية صارمة لضمان نجاح مشاريع التحول الرقمي الخاصة بكم.",
    en: "A rigorous methodology to guarantee the success of your digital transformation projects."
  }
};

export const projectManagementStats = [
  { id: "success", number: "95%", label: { fr: "Taux de Réussite", ar: "نسبة النجاح", en: "Success Rate" } },
  { id: "projects", number: "30+", label: { fr: "Projets Actifs", ar: "مشروع نشط", en: "Active Projects" } },
  { id: "delays", number: "100%", label: { fr: "Respect des Délais", ar: "احترام الآجال", en: "On-time Delivery" } },
  { id: "support", number: "24/7", label: { fr: "Support Expertise", ar: "دعم الخبراء", en: "Expert Support" } }
];

export const projectManagementServices = {
  moa: {
    title: { fr: "MOA Déléguée", ar: "مساندة صاحب المشروع المفوضة", en: "Delegated MOA" },
    desc: {
      fr: "Le CNI assure pour le compte de l'administration la gestion globale du projet, de la conception à la réception.",
      ar: "يتولى المركز الوطني للإعلامية لفائدة الإدارة التصرف الشامل في المشروع، من التصميم إلى الاستلام.",
      en: "CNI ensures the overall management of the project on behalf of the administration, from design to reception."
    },
    items: {
      fr: [
        "Définition des besoins et objectifs",
        "Élaboration des cahiers des charges",
        "Pilotage et coordination des acteurs",
        "Suivi budgétaire et planning"
      ],
      ar: [
        "تحديد الاحتياجات والأهداف",
        "إعداد كراسات الشروط",
        "قيادة وتنسيق الأطراف المتدخلة",
        "متابعة الميزانية والجدول الزمني"
      ],
      en: [
        "Definition of needs and objectives",
        "Preparation of specifications",
        "Steering and coordination of stakeholders",
        "Budget and schedule monitoring"
      ]
    }
  },
  amoa: {
    title: { fr: "Assistance (AMOA)", ar: "المساعدة (AMOA)", en: "Assistance (AMOA)" },
    desc: {
      fr: "Conseil et assistance technique pour aider le maître d'ouvrage à prendre les bonnes décisions.",
      ar: "تقديم الاستشارة والمساعدة الفنية لمساعدة صاحب المشروع على اتخاذ القرارات الصحيحة.",
      en: "Technical advice and assistance to help the project owner make the right decisions."
    },
    items: {
      fr: [
        "Expertise technique et fonctionnelle",
        "Aide au choix des solutions",
        "Recette des livrables",
        "Audit de conformité"
      ],
      ar: [
        "خبرة فنية ووظيفية",
        "المساعدة في اختيار الحلول",
        "استلام المخرجات",
        "تدقيق المطابقة"
      ],
      en: [
        "Technical and functional expertise",
        "Help in choosing solutions",
        "Deliverables acceptance",
        "Compliance audit"
      ]
    }
  }
};

export const projectProcessData = {
  title: { fr: "Notre Processus de Gestion", ar: "مسار التصرف لدينا", en: "Our Management Process" },
  steps: [
    {
      title: { fr: "Cadrage", ar: "التأطير", en: "Scoping" },
      desc: { fr: "Définition du périmètre et des objectifs.", ar: "تحديد النطاق والأهداف.", en: "Scope and objectives definition." }
    },
    {
      title: { fr: "Conception", ar: "التصميم", en: "Design" },
      desc: { fr: "Spécifications et architecture solution.", ar: "المواصفات وهيكلة الحل.", en: "Specifications and solution architecture." }
    },
    {
      title: { fr: "Réalisation", ar: "الإنجاز", en: "Realization" },
      desc: { fr: "Développement et intégration continue.", ar: "التطوير والدمج المستمر.", en: "Development and continuous integration." }
    },
    {
      title: { fr: "Validation", ar: "المصادقة", en: "Validation" },
      desc: { fr: "Tests rigoureux et recette utilisateur.", ar: "اختبارات صارمة واستلام من قبل المستخدم.", en: "Rigorous testing and user acceptance." }
    },
    {
      title: { fr: "Clôture", ar: "الإغلاق", en: "Closure" },
      desc: { fr: "Bilan et transfert de compétences.", ar: "التقييم ونقل المهارات.", en: "Review and skills transfer." }
    }
  ]
};

export const projectTypesData = {
  title: { fr: "Types de Projets Accompagnés", ar: "أنواع المشاريع المرافقة", en: "Types of Supported Projects" },
  categories: [
    {
      title: { fr: "Systèmes Métiers", ar: "الأنظمة المهنية", en: "Business Systems" },
      items: {
        fr: ["Finance & Fiscalité", "Ressources Humaines", "Gestion Administrative"],
        ar: ["المالية والجباية", "الموارد البشرية", "التصرف الإداري"],
        en: ["Finance & Taxation", "Human Resources", "Administrative Management"]
      }
    },
    {
      title: { fr: "Datacenter & Cloud", ar: "مركز البيانات والسحابة", en: "Datacenter & Cloud" },
      items: {
        fr: ["Consolidation Serveurs", "Migration G-Cloud", "Plans de Secours"],
        ar: ["تجميع الخوادم", "الهجرة إلى G-Cloud", "مخططات الإغاثة"],
        en: ["Server Consolidation", "G-Cloud Migration", "Backup Plans"]
      }
    },
    {
      title: { fr: "Portails & E-Gov", ar: "البوابات والحكومة الإلكترونية", en: "Portals & E-Gov" },
      items: {
        fr: ["Open Data", "Services aux Citoyens", "Inter-administration"],
        ar: ["البيانات المفتوحة", "الخدمات للمواطنين", "الترابط بين الإدارات"],
        en: ["Open Data", "Citizen Services", "Inter-administration"]
      }
    }
  ]
};

export const projectManagementCTA = {
  title: { fr: "Prêt à lancer votre projet ?", ar: "مستعد لإطلاق مشروعك؟", en: "Ready to launch your project?" },
  desc: {
    fr: "Contactez nos experts pour une étude personnalisée de vos besoins.",
    ar: "اتصل بخبراءنا للحصول على دراسة شخصية لاحتياجاتك.",
    en: "Contact our experts for a personalized study of your needs."
  },
  btn: { fr: "Nous Contacter", ar: "اتصل بنا", en: "Contact Us" }
};
