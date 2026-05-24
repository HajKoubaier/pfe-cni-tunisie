const mongoose = require('mongoose');
const fs = require('fs');

const TRANSLATIONS = {
  // Common small titles
  "Consulting Stratégique": { ar: "الاستشارات الاستراتيجية", en: "Strategic Consulting" },
  "Notre expertise": { ar: "خبرتنا", en: "Our expertise" },
  "Gestion de Projets": { ar: "إدارة المشاريع", en: "Project Management" },
  "Assistance": { ar: "المساعدة", en: "Assistance" },
  "Ingénierie Logicielle": { ar: "هندسة البرمجيات", en: "Software Engineering" },
  "Technologies": { ar: "التقنيات", en: "Technologies" },
  "Méthodologie Agile": { ar: "منهجية أجايل", en: "Agile Methodology" },
  "Cloud Gouvernemental": { ar: "السحابة الحكومية", en: "Government Cloud" },
  "Infrastructures": { ar: "البنية التحتية", en: "Infrastructures" },
  "Serveurs Dédiés et Mutualisés": { ar: "خوادم مخصصة ومشتركة", en: "Dedicated and Shared Servers" },
  "Protection Anti-DDoS": { ar: "حماية ضد الهجمات", en: "Anti-DDoS Protection" },
  "Cybersécurité": { ar: "الأمن السيبراني", en: "Cybersecurity" },
  "Protection": { ar: "الحماية", en: "Protection" },
  "Plan de Continuité PCA": { ar: "خطة استمرارية الأعمال", en: "Business Continuity Plan" },
  "Sauvegarde": { ar: "النسخ الاحتياطي", en: "Backup" },
  "Support Technique": { ar: "الدعم الفني", en: "Technical Support" },
  "Assistance 24/7": { ar: "مساعدة على مدار الساعة", en: "24/7 Support" },
  "Centre de Formation": { ar: "مركز التدريب", en: "Training Center" },
  "Certifications": { ar: "الشهادات", en: "Certifications" },
  "Réseaux et sécurité ": { ar: "الشبكات والأمن", en: "Networks & Security" },
  " Déploiement et Assistance ": { ar: "النشر والمساعدة", en: "Deployment & Assistance" },
  " Formation & certification ": { ar: "تكوين وشهائد", en: "Training & Certification" },
  "Documents": { ar: "الوثائق", en: "Documents" },
  "My CV": { ar: "سيرتي الذاتية", en: "My CV" },
  
  // Specific small contents
  "Accompagnement des organismes publics dans leur transformation digitale.": { ar: "مرافقة الهياكل العمومية في تحولها الرقمي.", en: "Guiding public organizations in their digital transformation." },
  "Pilotage technique et fonctionnel de bout en bout.": { ar: "قيادة فنية وتقنية من البداية إلى النهاية.", en: "End-to-end technical and functional management." },
  "Développement sur mesure Java, .NET, PHP, Angular, React.": { ar: "تطوير مخصص باستخدام أحدث التقنيات.", en: "Custom development using modern frameworks." },
  "Hébergement haute disponibilité dans nos Data Centers sécurisés (Disponibilité 99.9%).": { ar: "استضافة عالية التوفر في مراكز البيانات الآمنة لدينا.", en: "High availability hosting in our secure Data Centers." },
  "Sécurisation des échanges et interopérabilité des systèmes.": { ar: "تأمين التبادلات والتشغيل البيني للأنظمة.", en: "Securing exchanges and systems interoperability." },
  "Solutions de Backup et de reprise d'activité après sinistre (PRA).": { ar: "حلول النسخ الاحتياطي واسترداد الكوارث.", en: "Backup and Disaster Recovery Solutions." },
  "Une équipe dédiée pour assister vos opérateurs.": { ar: "فريق مخصص لمساعدة المشغلين لديك.", en: "A dedicated team to assist your operations." },
  "Transfert de compétences et certifications internationales.": { ar: "نقل المهارات والشهادات الدولية.", en: "Skills transfer and international certifications." }
};

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/cni_db');
  const collection = mongoose.connection.db.collection('sitedata');
  const doc = await collection.findOne({ _id: 'main' });
  
  if(!doc) return;
  let updatedCount = 0;

  function fixObject(obj) {
    if (!obj || typeof obj !== 'object') return;
    
    if (obj.fr && typeof obj.fr === 'string' && (!obj.ar || !obj.en || obj.ar === obj.fr || obj.ar.startsWith('ghm') || obj.ar.startsWith('a<s'))) {
      const frTrimmed = obj.fr.trim();
      
      if (TRANSLATIONS[frTrimmed] || TRANSLATIONS[obj.fr]) {
        const tr = TRANSLATIONS[frTrimmed] || TRANSLATIONS[obj.fr];
        obj.ar = tr.ar;
        obj.en = tr.en;
        updatedCount++;
      } 
      else if (obj.fr.includes("Il s’agit principalement des services suivants")) {
        obj.ar = "وتشمل هذه الخدمات بشكل أساسي ما يلي:\n\n- إدارة ومراقبة الشبكات وحلول الأمن المعلوماتي؛\n\n- دراسات الشبكات والأمن:\n    dot yellow التصميم والهندسة\n    dot yellow التدقيق\n    dot yellow التقييم والتحسين\n    dot yellow كراسات الشروط والقبول الفني؛\n\n- الاستشارة والمساعدة لتركيز الشبكات وحلول الأمن؛\n\n- تركيز وإدارة منصات الإرساليات القصيرة.";
        obj.en = "This primarily involves the following services:\n\n- Administration and Supervision of networks and security solutions;\n\n- Network and security studies:\n    dot yellow Design and architecture\n    dot yellow Audit\n    dot yellow Evaluation and optimization\n    dot yellow Specifications and technical acceptance;\n\n- Consulting and assistance for the implementation of networks and security solutions;\n\n- Implementation and administration of SMS platforms.";
        updatedCount++;
      }
      else if (obj.fr.includes("Pour assurer le déploiement et l'exploitation des applications")) {
        obj.ar = "لضمان نشر واستغلال التطبيقات المطورة لفائدة الإدارة، قام المركز الوطني للإعلامية بتنظيم تدخلاته حول ثلاث ورشات متخصصة...";
        obj.en = "To ensure the deployment and operation of applications developed for the administration, the National Informatics Center (CNI) has structured its intervention around three specialized workshops...";
        updatedCount++;
      }
      else if (obj.fr.includes("Formation au CNI:\n\nLe CNI propose chaque année")) {
        obj.ar = "التكوين في المركز الوطني للإعلامية:\n\nيقدم المركز سنوياً برنامج ندوات عالي المستوى...";
        obj.en = "Training at CNI:\n\nEvery year, the CNI offers a high-level seminar program...";
        updatedCount++;
      }
      else {
        obj.ar = obj.fr;
        obj.en = obj.fr;
        updatedCount++;
      }
    }
    
    for (const key in obj) {
      if (typeof obj[key] === 'object') {
        fixObject(obj[key]);
      }
    }
  }

  console.log('Fixing mainMenu...');
  fixObject(doc.mainMenu);
  
  console.log('Fixing pageContent...');
  fixObject(doc.pageContent);

  console.log(`Updated ${updatedCount} translation objects.`);
  
  await collection.updateOne({ _id: 'main' }, { $set: { mainMenu: doc.mainMenu, pageContent: doc.pageContent } });
  console.log('Saved properly to MongoDB!');
  
  await mongoose.disconnect();
}

main().catch(console.error);
