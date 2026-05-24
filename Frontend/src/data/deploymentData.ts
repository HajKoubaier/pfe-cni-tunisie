import { Language } from '../../types';

export const deploymentHeaderData = {
  badge: { fr: "Assistance", ar: "مساعدة", en: "Assistance" },
  title: { fr: "Déploiement & Accompagnement", ar: "النشر والمرافقة", en: "Deployment & Support" },
  subtitle: {
    fr: "Une équipe dédiée pour vous accompagner dans la mise en production et l'exploitation de vos solutions.",
    ar: "فريق مخصص لمرافقتكم في دخول حلولكم حيز الاستغلال والتشغيل.",
    en: "A dedicated team to support you in the production and operation of your solutions."
  }
};

export const deploymentSectionsData = {
  ateliers: {
    title: { fr: "Ateliers & Mise en Service", ar: "الورشات ودخول حيز الخدمة", en: "Workshops & Commissioning" },
    items: [
      {
        title: { fr: "Ateliers Techniques", ar: "ورشات تقنية", en: "Technical Workshops" },
        list: {
          fr: "Paramétrage, configuration des environnements et tests de performance.",
          ar: "ضبط الخصائص، تهيئة البيئات واختبارات الأداء.",
          en: "Setting, environment configuration and performance tests."
        }
      },
      {
        title: { fr: "Accompagnement", ar: "المرافقة", en: "Support" },
        list: {
          fr: "Assistance au démarrage, conduite du changement et formation des utilisateurs.",
          ar: "المساعدة عند الانطلاق، إدارة التغيير وتدريب المستخدمين.",
          en: "Startup assistance, change management and user training."
        }
      },
      {
        title: { fr: "Mise en Production", ar: "الدخول في طور الاستغلال", en: "Go-Live" },
        list: {
          fr: "Migration des données, basculement et stabilisation du système.",
          ar: "ترحيل البيانات، التحول واستقرار النظام.",
          en: "Data migration, failover and system stabilization."
        }
      }
    ]
  },
  support: {
    title: { fr: "Support & Maintenance", ar: "الدعم والصيانة", en: "Support & Maintenance" },
    desc: {
      fr: "Notre centre de support assure un suivi rigoureux pour garantir la pérennité de vos applications.",
      ar: "يضمن مركز الدعم لدينا متابعة دقيقة لضمان ديمومة تطبيقاتكم.",
      en: "Our support center ensures rigorous monitoring to guarantee the durability of your applications."
    },
    items: {
      fr: [
        "Maintenance corrective et évolutive",
        "Hotline technique 24/7",
        "Suivi des indicateurs de performance",
        "Mises à jour de sécurité"
      ],
      ar: [
        "صيانة تصحيحية وتطورية",
        "خط مباشر تقني 24/7",
        "متابعة مؤشرات الأداء",
        "تحديثات أمنية"
      ],
      en: [
        "Corrective and evolutive maintenance",
        "24/7 technical hotline",
        "Performance indicator monitoring",
        "Security updates"
      ]
    }
  }
};
