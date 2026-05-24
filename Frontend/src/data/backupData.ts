import { Language } from '../../types';

export const backupHeaderData = {
  badge: { fr: "Continuité", ar: "استمرارية", en: "Continuity" },
  title: { fr: "Continuité d'Activité", ar: "استمرارية النشاط", en: "Business Continuity" },
  subtitle: {
    fr: "Un dispositif robuste pour garantir la disponibilité permanente des services de l'État.",
    ar: "جهاز قوي لضمان التوفر الدائم لخدمات الدولة.",
    en: "A robust system to guarantee the permanent availability of State services."
  }
};

export const backupSectionsData = {
  history: {
    title: { fr: "Contexte & Evolution", ar: "السياق والتطور", en: "Context & Evolution" },
    desc: {
      fr: "Face aux défis de la transformation digitale, le CNI a mis en place un Centre de Secours National. Ce centre est stratégiquement situé pour assurer une reprise rapide en cas de sinistre majeur affectant le site principal.",
      ar: "في ظل تحديات التحول الرقمي، أنشأ المركز الوطني للإعلامية مركزًا وطنيًا للإغاثة. يقع هذا المركز استراتيجياً لضمان الاستئناف السريع للنشاط في حالة حدوث كارثة كبرى تؤثر على الموقع الرئيسي.",
      en: "Facing the challenges of digital transformation, CNI has set up a National Backup Center. This center is strategically located to ensure rapid recovery in the event of a major disaster affecting the main site."
    }
  },
  stats: {
    availability: { fr: "Disponibilité 99.9%", ar: "توفر بنسبة 99.9%", en: "99.9% Availability" },
    replication: { fr: "Réplication Temps Réel", ar: "نسخ متماثل في الوقت الفعلي", en: "Real-time Replication" }
  },
  services: {
    title: { fr: "Solutions de Secours", ar: "حلول الإغاثة", en: "Relief Solutions" },
    items: [
      {
        title: { fr: "Back-up National", ar: "النسخ الاحتياطي الوطني", en: "National Back-up" },
        desc: {
          fr: "Sauvegarde sécurisée des données critiques de toutes les grandes applications de l'état.",
          ar: "نسخ احتياطي آمن للبيانات الحساسة لجميع التطبيقات الكبرى للدولة.",
          en: "Secure backup of critical data for all major state applications."
        }
      },
      {
        title: { fr: "Plan de Reprise (PRA)", ar: "مخطط استئناف النشاط (PRA)", en: "Recovery Plan (PRA)" },
        desc: {
          fr: "Procédures automatisées de basculement vers le site de secours en cas d'incident.",
          ar: "إجراءات آلية للتحول إلى موقع الإغاثة في حالة وقوع حادث.",
          en: "Automated failover procedures to the backup site in case of an incident."
        }
      },
      {
        title: { fr: "Hébergement de Secours", ar: "استضافة الإغاثة", en: "Backup Hosting" },
        desc: {
          fr: "Infrastructure redondante disponible pour l'hébergement d'urgence des systèmes vitaux.",
          ar: "بنية تحتية احتياطية متاحة للاستضافة الطارئة للأنظمة الحيوية.",
          en: "Redundant infrastructure available for emergency hosting of vital systems."
        }
      },
      {
        title: { fr: "Audit & Conseil PCA", ar: "تدقيق واستشارة PCA", en: "Audit & Advice PCA" },
        desc: {
          fr: "Accompagnement des ministères dans la définition de leurs plans de continuité.",
          ar: "مرافقة الوزارات في تحديد مخططات استمرارية النشاط الخاصة بها.",
          en: "Support for ministries in defining their continuity plans."
        }
      }
    ]
  }
};
