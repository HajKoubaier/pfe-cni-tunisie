import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2, Minimize2, Maximize2, Trash2 } from 'lucide-react';
import { Language } from '../../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatBotProps {
  lang: Language;
  siteData?: any;
}

const SUGGESTIONS = {
  fr: ['Quels sont vos services ?', 'Comment vous contacter ?', 'Appels d\'offres', 'Formations'],
  ar: ['ما هي خدماتكم؟', 'كيف أتصل بكم؟', 'طلبات العروض', 'التكوينات'],
  en: ['What are your services?', 'How to contact you?', 'Open tenders', 'Available training']
};

// ===== PROFESSIONAL LOCAL ANSWER ENGINE =====
// This answers common questions INSTANTLY from real site data.
// No AI needed = no hallucination, no delay.

const getStr = (val: any, lang?: string): string => {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (lang === 'fr' && val.fr) return val.fr;
  if (lang === 'ar' && val.ar) return val.ar;
  if (lang === 'en' && val.en) return val.en;
  return val.fr || val.ar || val.en || val.text || '';
};

function findLocalAnswer(query: string, lang: Language, siteData: any): string | null {
  if (!siteData) return null;
  const q = query.toLowerCase().trim();

  // --- DIRECT DOCUMENT/TENDER SEARCH MATCH (Highest Priority) ---
  const allDocsForSearch = [...(siteData.pdfDocuments || []), ...(siteData.tenders || [])];
  const matchedDoc = allDocsForSearch.find((d: any) => {
    const title = getStr(d.title, lang).toLowerCase();
    // Ignore generic short words so it doesn't accidentally match a document just because it has "cni" in its name
    if (['cni', 'tunisie', 'tunis', 'centre', 'national', 'informatique', 'المركز', 'الوطني', 'للإعلامية'].includes(q)) return false;
    return q.length >= 5 && (title.includes(q) || q.includes(title));
  });

  if (matchedDoc) {
    const title = getStr(matchedDoc.title, lang);
    const url = matchedDoc.url || matchedDoc.file;
    const cat = matchedDoc.category || (siteData.tenders?.find((t: any) => t.id === matchedDoc.id) ? "Appel d'offres" : "Document");
    if (url) {
      if (lang === 'ar') {
        return `### 📄 ${title}\n` +
               `_${cat === "Appel d'offres" ? 'طلب عروض' : 'وثيقة رسمية'}_\n\n` +
               `لقد عثرت على الملف المطلوب بنجاح! يمكنك عرضه أو تحميله مباشرة من هنا:\n\n` +
               `🔗 **[اضغط هنا لعرض وتحميل ملف الـ PDF](${url})**`;
      }
      return `### 📄 ${title}\n` +
             `_${cat === "Appel d'offres" ? "Appel d'offres" : "Document Officiel"}_\n\n` +
             `J'ai trouvé le document demandé avec succès ! Vous pouvez le consulter ou le télécharger directement d'ici :\n\n` +
             `🔗 **[CLIQUEZ ICI POUR VOIR ET TÉLÉCHARGER LE PDF](${url})**`;
    }
  }

  // --- DIRECT ID/NAME MATCH (High Priority) ---
  const directPartner = siteData.partners?.find((p: any) => 
    q === (p.id || "").toLowerCase() || q === getStr(p.name || p.title, lang).toLowerCase()
  );
  const directSvc = siteData.services?.find((s: any) => 
    q === (s.id || "").toLowerCase() || q === getStr(s.title || s.name, lang).toLowerCase()
  );

  const directMatch = directPartner || directSvc;

  if (directMatch) {
    const name = getStr(directMatch.name || directMatch.title, lang);
    const desc = getStr(directMatch.description || directMatch.content || directMatch.summary || directMatch.text, lang);
    const addr = getStr(directMatch.address, lang);
    
    let resp = `### 🏢 ${name}\n`;
    resp += `_${directPartner ? (lang === 'ar' ? 'شريك رسمي' : 'Partenaire Officiel') : (lang === 'ar' ? 'خدمة متوفرة' : 'Service Disponibles')}_\n\n`;
    
    if (desc) resp += `> ${desc}\n\n`;
    
    resp += `---\n`;
    if (addr) resp += `📍 **${lang === 'ar' ? 'العنوان' : 'Adresse'}:** ${addr}\n`;
    if (directMatch.phone) resp += `📞 **${lang === 'ar' ? 'الهاتف' : 'Tél'}:** ${directMatch.phone}\n`;
    if (directMatch.email) resp += `📧 **${lang === 'ar' ? 'البريد' : 'Email'}:** ${directMatch.email}\n`;
    if (directMatch.fax) resp += `📠 **${lang === 'ar' ? 'الفاكس' : 'Fax'}:** ${directMatch.fax}\n`;
    
    if (directMatch.url || directMatch.link) {
      resp += `\n🔗 [${lang === 'ar' ? 'زيارة الموقع' : 'Visiter le site'}](${directMatch.url || directMatch.link})\n`;
    }
    
    if (directMatch.logo) {
      resp += `\n![${name}](${directMatch.logo})\n`;
    }
    
    return resp;
  }



  // --- GREETING ---
  if (q.match(/^(bonjour|salut|hi|hello|مرحبا|السلام|bonsoir|hey|salam|aslema)(\s|$)/i)) {
    if (lang === 'ar') return 'مرحباً! أنا المساعد الرقمي للمركز الوطني للإعلامية. يمكنني مساعدتك في: الخدمات، التكوين، المشاريع، طلبات العروض، الوثائق، الأخبار، أو معلومات الاتصال.';
    if (lang === 'en') return 'Hello! I am the CNI digital assistant. I can help with: Services, Training, Projects, Tenders, Documents, News, Partners, or Contact.';
    return 'Bonjour ! Je suis l\'assistant digital du CNI. Je peux vous aider avec : Services, Formations, Projets, Appels d\'offres, Documents, Actualités, Partenaires, ou Contact.';
  }

  // --- CNI DEFINITION ---
  if (q.match(/^(cni|المركز|المركز الوطني للإعلامية|المركز الوطني للاعلامية)$/i) || 
      q.match(/^(definition|définition|presentation|présentation|c quoi|qui est|quel est|que veut dire|تعريف|تقديم|ما هو) (de |du )?(cni|المركز|centre)/i)) {
    
    const exactFr = "Créé le 30 décembre 1975, le Centre National de l'Informatique (CNI) est un établissement public tunisien à caractère non administratif, doté de la personnalité civile et de l'autonomie financière, placé sous la tutelle du Ministère des Technologies de la Communication et certifié ISO 9001 version 2015. En tant que principal appui aux structures publiques pour la réalisation et l'exploitation de leurs systèmes d'information, le CNI déploie une expertise complète couvrant la maîtrise d'ouvrage déléguée, le conseil en stratégie et sécurité, le développement et la maintenance de solutions, l'hébergement de serveurs et de données, ainsi que la garantie de la continuité d'activité via des services de backup. L'organisme assure également le déploiement des applications et l'accompagnement des utilisateurs, tout en proposant une offre de formation et de certification visant à renforcer les compétences numériques au sein de l'administration.";
    
    const fallbackAr = "تأسس المركز الوطني للإعلامية في 30 ديسمبر 1975، وهو مؤسسة عمومية تونسية لا تكتسي صبغة إدارية، تتمتع بالشخصية المدنية والاستقلال المالي، وتخضع لإشراف وزارة تكنولوجيات الاتصال، وحاصلة على شهادة ISO 9001. يقدم المركز دعماً شاملاً للهياكل العمومية في مجالات الإيواء، الحوسبة السحابية، وتطوير النظم المعلوماتية.";
    const fallbackEn = "Created on December 30, 1975, the National Informatics Centre (CNI) is a Tunisian public non-administrative establishment, under the Ministry of Communication Technologies. It serves as the main IT support for public structures, offering consulting, development, hosting, backup services, and training.";
    
    if (lang === 'ar') return `### 🏢 تقديم المركز الوطني للإعلامية (CNI)\n\n${fallbackAr}`;
    if (lang === 'en') return `### 🏢 Presentation of the National Informatics Centre (CNI)\n\n${fallbackEn}`;
    return `### 🏢 Présentation du CNI\n\n${exactFr}`;
  }

  // --- CONTACT PAGE (Granular) ---
  const c = siteData.contactPage;
  const addr = c ? (getStr(c.address?.value) || '17, rue Belhassen Ben Chaâbane, 1005 El Omrane, Tunis') : '17, rue Belhassen Ben Chaâbane, 1005 El Omrane, Tunis';
  const tel = c ? (c.phone?.value || '+216 71 783 055') : '+216 71 783 055';
  const mail = c ? (c.email?.value || 'webcni@cni.tn') : 'webcni@cni.tn';
  const hours = c ? (getStr(c.workingHours?.value) || 'Lun - Ven: 08:00 - 17:00') : 'Lun - Ven: 08:00 - 17:00';

  if (q.match(/^(email|mail|بريد|e-mail|البريد الالكتروني|البريد|ايميل|email cni)$/i)) {
    return `📧 ${mail}`;
  }
  if (q.match(/^(téléphone|telephone|phone|هاتف|الهاتف|tel|numéro|numero|رقم|رقم الهاتف|telephone cni)$/i)) {
    return `📞 ${tel}`;
  }
  if (q.match(/^(adresse|address|عنوان|العنوان|localisation|map|موقع|adresse cni)$/i)) {
    return `📍 ${addr}`;
  }
  if (q.match(/^(horaire|hour|heures|temps|دوام|الدوام|اوقات|أوقات|اوقات العمل|horaires)$/i)) {
    return `🕐 ${hours}`;
  }
  if (q.match(/contact|اتصل|اتصال|coordonnées|معلومات/i)) {
    if (lang === 'ar') return `📍 العنوان: ${addr}\n📞 الهاتف: ${tel}\n📧 البريد: ${mail}\n🕐 الدوام: ${hours}`;
    if (lang === 'en') return `📍 Address: ${addr}\n📞 Phone: ${tel}\n📧 Email: ${mail}\n🕐 Hours: ${hours}`;
    return `📍 Adresse : ${addr}\n📞 Tél : ${tel}\n📧 Email : ${mail}\n🕐 Horaires : ${hours}`;
  }

  // --- SERVICES ---
  if (q.match(/service|خدم|prestation|g-cloud|hébergement|hosting|soc|sécurité/)) {
    const services = siteData.services;
    if (services?.length) {
      const list = services.map((s: any) => {
        const title = getStr(s.title);
        const desc = getStr(s.description || s.content || s.text || s.summary);
        let sCtx = `• **${title}**`;
        if (desc) sCtx += `\n  _${desc}_`;
        if (s.phone) sCtx += `\n  📞 ${s.phone}`;
        if (s.email) sCtx += `\n  📧 ${s.email}`;
        return sCtx;
      }).join('\n\n');
      if (lang === 'ar') return `خدمات المركز (${services.length}):\n\n${list}`;
      if (lang === 'en') return `Our services (${services.length}):\n\n${list}`;
      return `Nos services (${services.length}) :\n\n${list}`;
    }
  }

  // --- TRAININGS ---
  if (q.match(/formation|تكوين|تدريب|training|certif|cours|stage/)) {
    const trainings = siteData.trainings;
    if (trainings?.length) {
      const list = trainings.map((t: any) => {
        const title = getStr(t.title);
        const desc = t.description ? `\n  _${getStr(t.description)}_` : '';
        const extras = [t.duration, t.price].filter(Boolean).join(' | ');
        const extraStr = extras ? `\n  *${extras}*` : '';
        return `• **${title}**${desc}${extraStr}`;
      }).join('\n\n');
      if (lang === 'ar') return `التكوينات المتاحة (${trainings.length}):\n\n${list}`;
      if (lang === 'en') return `Available trainings (${trainings.length}):\n\n${list}`;
      return `Formations disponibles (${trainings.length}) :\n\n${list}`;
    }
  }

  // --- PROJECTS ---
  if (q.match(/projet|مشروع|project|réalisation|insaf|madania|educonnect/)) {
    const projects = siteData.projects;
    if (projects?.length) {
      const list = projects.map((p: any) => {
        const title = getStr(p.title);
        const desc = p.description ? `\n  _${getStr(p.description)}_` : '';
        const img = p.image ? `\n![${title}](${p.image})` : '';
        return `• **${title}**${desc}${img}`;
      }).join('\n\n');
      if (lang === 'ar') return `مشاريع المركز (${projects.length}):\n\n${list}`;
      if (lang === 'en') return `Our projects (${projects.length}):\n\n${list}`;
      return `Nos projets (${projects.length}) :\n\n${list}`;
    }
  }

  // --- TENDERS ---
  if (q.match(/offre|مناقصة|طلب عروض|tender|marché|appel/)) {
    const tenders = siteData.tenders;
    const pdfTenders = (siteData.pdfDocuments || []).filter((d: any) =>
      d.category?.toLowerCase().includes('offre') || d.category?.toLowerCase().includes('marché')
    );
    const allTenders = [...(tenders || []), ...pdfTenders];
    if (allTenders.length) {
      const list = allTenders.map((d: any) => {
        const title = getStr(d.title);
        return d.url || d.file ? `• [${title}](${d.url || d.file})` : `• ${title}`;
      }).join('\n');
      if (lang === 'ar') return `طلبات العروض (${allTenders.length}):\n${list}`;
      if (lang === 'en') return `Open tenders (${allTenders.length}):\n${list}`;
      return `Appels d'offres (${allTenders.length}) :\n${list}`;
    } else {
      if (lang === 'ar') return 'لا توجد طلبات عروض حالياً في الموقع.';
      if (lang === 'en') return 'No open tenders currently on the website.';
      return "Aucun appel d'offres en cours sur le site.";
    }
  }

  // --- NEWS ---
  if (q.match(/actu|news|أخبار|خبر|جديد|nouveauté|dernier/)) {
    const news = siteData.news;
    if (news?.length) {
      // Determine if the user is specifically asking for the latest news
      const isSingleLatest = q.match(/dernier|dernière|latest|اخر|أخر/i);

      // Sort news by date descending to ensure the latest is always first
      const sortedNews = [...news].sort((a: any, b: any) => {
        if (!a.date) return 1;
        if (!b.date) return -1;
        
        // Parse dates to compare them
        const parseDate = (dStr: string) => {
          if (dStr.includes('/')) {
            const parts = dStr.split('/');
            if (parts.length === 3 && parts[0].length <= 2) {
              return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`).getTime();
            }
          }
          return new Date(dStr).getTime();
        };
        
        const timeA = parseDate(a.date);
        const timeB = parseDate(b.date);
        
        if (isNaN(timeA) || isNaN(timeB)) return 0;
        return timeB - timeA;
      });

      let itemsToShow = [];
      if (isSingleLatest) {
        // If they want the latest news, find the most recent date
        const latestDate = sortedNews[0].date;
        // And return ALL news items that have that exact same latest date
        itemsToShow = sortedNews.filter((n: any) => n.date === latestDate);
      } else {
        // Otherwise, show up to 4 recent news
        itemsToShow = sortedNews.slice(0, 4);
      }

      // Display dynamically based on user's phrasing
      const list = itemsToShow.map((n: any) => {
        const title = getStr(n.title);
        const summary = n.summary ? `\n  _${getStr(n.summary)}_` : (n.content ? `\n  _${getStr(n.content).substring(0, 100)}..._` : '');
        const date = n.date ? `\n  *📅 ${n.date}*` : '';
        const img = n.imageUrl || n.image ? `\n![${title}](${n.imageUrl || n.image})` : '';
        return `• **${title}**${date}${summary}${img}`;
      }).join('\n\n');
      
      if (isSingleLatest) {
        if (lang === 'ar') return `إليك أحدث الأخبار (${itemsToShow.length}):\n\n${list}`;
        if (lang === 'en') return `Here is our latest news (${itemsToShow.length}):\n\n${list}`;
        return `Voici nos dernières actualités (${itemsToShow.length}) :\n\n${list}`;
      } else {
        if (lang === 'ar') return `الأخبار الحالية:\n\n${list}`;
        if (lang === 'en') return `Current news:\n\n${list}`;
        return `Actualités actuelles :\n\n${list}`;
      }
    }
  }

  // --- ARTICLES ---
  if (q.match(/article|مقال|publication|blog/)) {
    const articles = siteData.articles;
    if (articles?.length) {
      const list = articles.slice(0, 5).map((a: any) => {
        const title = getStr(a.title);
        const desc = a.summary || a.description ? `\n  _${getStr(a.summary || a.description)}_` : '';
        const img = a.image ? `\n![${title}](${a.image})` : '';
        return `• **${title}**${desc}${img}`;
      }).join('\n\n');
      if (lang === 'ar') return `المقالات (${articles.length}):\n\n${list}`;
      if (lang === 'en') return `Articles (${articles.length}):\n\n${list}`;
      return `Articles (${articles.length}) :\n\n${list}`;
    }
  }

  // --- DOCUMENTS / PDF ---
  if (q.match(/document|pdf|ملف|وثائق|télécharger|download|fichier/)) {
    const docs = siteData.pdfDocuments;
    if (docs?.length) {
      const list = docs.map((d: any) => {
        const title = getStr(d.title);
        return d.url || d.file ? `• [${title}](${d.url || d.file}) [${d.category || ''}]` : `• ${title} [${d.category || ''}]`;
      }).join('\n');
      if (lang === 'ar') return `الوثائق المتاحة (${docs.length}):\n${list}`;
      if (lang === 'en') return `Available documents (${docs.length}):\n${list}`;
      return `Documents disponibles (${docs.length}) :\n${list}`;
    }
  }

  // --- FORMATIONS & CALENDRIERS ---
  if (q.match(/formation|calendrier|تكوين|تقويم|cours|session|annee|mois|monsuel|anuel/)) {
    const trainings = siteData.trainings || [];
    const calendars = siteData.trainingCalendars || {};
    let response = '';

    // Calendriers
    if (calendars.annual?.length || calendars.monthly?.length) {
      response += lang === 'ar' ? '### 📅 جداول التكوين المتاحة:\n' : '### 📅 Calendriers de formation disponibles :\n';
      
      if (calendars.annual?.length) {
        response += `\n**${lang === 'ar' ? 'السنوية' : 'Annuels'} :**\n`;
        response += calendars.annual.map((c: any) => `• [${c.title}](${c.url})`).join('\n');
      }
      
      if (calendars.monthly?.length) {
        response += `\n\n**${lang === 'ar' ? 'الشهرية' : 'Mensuels'} :**\n`;
        response += calendars.monthly.map((c: any) => `• [${c.title}](${c.url})`).join('\n');
      }
      response += '\n\n---\n';
    }

    // Catalogue
    if (trainings.length) {
      response += lang === 'ar' ? '### 🎓 دليل التكوين:\n' : '### 🎓 Catalogue de Formation :\n';
      const list = trainings.slice(0, 5).map((t: any) => {
        const title = getStr(t.title);
        const pdf = t.pdfUrl ? ` ([Programme PDF](${t.pdfUrl}))` : '';
        return `• **${title}** : ${t.duration || ''}${pdf}`;
      }).join('\n');
      response += list;
      
      if (trainings.length > 5) {
        response += `\n\n${lang === 'ar' ? '... والعديد من الدورات الأخرى.' : '... et bien d\'autres sessions.'}`;
      }
    }

    if (response) return response;
  }

  // --- PARTNERS ---
  if (q.match(/partenaire|شريك|partner|collaborat/)) {
    const partners = siteData.partners;
    if (partners?.length) {
      const list = partners.slice(0, 10).map((p: any) => {
        const name = getStr(p.name || p.title || p.fullName);
        const addr = getStr(p.address);
        const desc = getStr(p.description || p.content || p.summary || p.text);
        let pCtx = `• **${name}**`;
        if (desc) pCtx += `\n  _${desc}_`;
        if (addr) pCtx += `\n  📍 ${addr}`;
        if (p.phone) pCtx += `\n  📞 ${p.phone}`;
        if (p.email) pCtx += `\n  📧 ${p.email}`;
        if (p.fax) pCtx += `\n  📠 ${p.fax}`;
        const img = p.logo ? `\n![${name}](${p.logo})` : '';
        return `${pCtx}${img}`;
      }).join('\n\n');
      if (lang === 'ar') return `شركاؤنا (${partners.length}):\n\n${list}`;
      if (lang === 'en') return `Our partners (${partners.length}):\n\n${list}`;
      return `Nos partenaires (${partners.length}) :\n\n${list}`;
    }
  }


  // --- STATS / CHIFFRES ---
  if (q.match(/stat|chiffre|nombre|أرقام|إحصائ|number|figure/)) {
    const stats = siteData.stats;
    if (stats?.length) {
      const list = stats.map((s: any) => `• ${getStr(s.label) || getStr(s.title)}: ${s.value || s.count || ''}`).join('\n');
      if (lang === 'ar') return `أرقام المركز:\n${list}`;
      if (lang === 'en') return `Key figures:\n${list}`;
      return `Chiffres clés :\n${list}`;
    }
  }

  // --- FEATURES ---
  if (q.match(/fonctionnalit|feature|ميزة|avantage/)) {
    const features = siteData.features;
    if (features?.length) {
      const list = features.map((f: any) => `• ${getStr(f.title)}`).join('\n');
      return lang === 'ar' ? `مميزاتنا:\n${list}` : `Nos atouts :\n${list}`;
    }
  }



  // --- MENU / NAVIGATION ---
  if (q.match(/menu|page|navigation|section|rubrique|site|خريطة|موقع/)) {
    const menu = siteData.mainMenu;
    if (menu?.length) {
      const list = menu.map((m: any) => {
        let text = `• **${getStr(m.label)}**`;
        if (m.subItems?.length) {
          text += '\n' + m.subItems.map((sub: any) => `  - _${getStr(sub.label)}_`).join('\n');
        }
        return text;
      }).join('\n\n');
      if (lang === 'ar') return `أقسام الموقع:\n\n${list}`;
      if (lang === 'en') return `Website sections:\n\n${list}`;
      return `Sections du site :\n\n${list}`;
    }
  }

  // --- UNIVERSAL DEEP SEARCH (Search across all collections) ---
  const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, ' ').trim();
  const searchKeywords = normalize(q).split(/\s+/).filter(w => w.length >= 3 && !['pour','avec','dans','vous','nous','les','des','quel','quelle','comment','site','sont','votre','notre'].includes(w));
  
  if (searchKeywords.length > 0) {
    let results: any[] = [];
    const qNorm = normalize(q);
    
    const checkItem = (item: any, category: string, pageKey?: string) => {
       if (!item) return;
       const title = getStr(item.title || item.name || item.label || item.heading);
       const desc = getStr(item.description || item.summary || item.content || item.text);
       if (!title && !desc) return;
       
       const normTitle = normalize(title);
       const normDesc = normalize(desc);
       
       let score = 0;
       if (normTitle === qNorm || normTitle === qNorm + 's') score += 100;
       else if (normTitle.includes(qNorm)) score += 50;
       else if (qNorm.includes(normTitle) && normTitle.length > 5) score += 40;
       
       let matched = 0;
       searchKeywords.forEach(k => {
         if (normTitle.includes(k)) { score += 10; matched++; }
         else if (normDesc.includes(k)) { score += 1; matched++; }
       });
       
       if (score > 0 && matched > 0) {
         results.push({ ...item, _category: category, _title: title, _desc: desc, _score: score, _pageKey: pageKey });
       }
    };

    // Search in arrays
    (siteData.services || []).forEach((i: any) => checkItem(i, 'Service'));
    (siteData.projects || []).forEach((i: any) => checkItem(i, 'Projet'));
    (siteData.trainings || []).forEach((i: any) => checkItem(i, 'Formation'));
    (siteData.news || []).forEach((i: any) => checkItem(i, 'Actualité'));
    (siteData.articles || []).forEach((i: any) => checkItem(i, 'Article'));
    (siteData.partners || []).forEach((i: any) => checkItem(i, 'Partenaire'));
    (siteData.pdfDocuments || []).forEach((i: any) => checkItem(i, 'Document PDF'));
    (siteData.tenders || []).forEach((i: any) => checkItem(i, "Appel d'offres"));
    (siteData.features || []).forEach((i: any) => checkItem(i, "Fonctionnalité"));
    
    // Calendriers de formation
    const cals = siteData.trainingCalendars || {};
    (cals.annual || []).forEach((i: any) => checkItem({ ...i, file: i.url }, 'Calendrier Annuel'));
    (cals.monthly || []).forEach((i: any) => checkItem({ ...i, file: i.url }, 'Calendrier Mensuel'));
    
    if (siteData.presentation) checkItem(siteData.presentation, 'Présentation');
    if (siteData.contactPage) checkItem(siteData.contactPage, 'Contact');

    // Search in dynamic page content (Submenus content)
    if (siteData.pageContent) {
      Object.keys(siteData.pageContent).forEach(key => {
        const sections = siteData.pageContent[key];
        if (Array.isArray(sections)) {
          sections.forEach((sec: any) => checkItem(sec, 'Contenu', key));
        }
      });
    }

    // Search in mainMenu (submenus)
    if (siteData.mainMenu) {
      siteData.mainMenu.forEach((m: any) => {
        if (m.subItems) {
          m.subItems.forEach((sub: any) => {
            checkItem(sub, 'Rubrique Menu');
          });
        }
      });
    }
    
    if (results.length > 0) {
       results.sort((a, b) => b._score - a._score);
       
       // Otherwise, deduplicate and return top matches
       const uniqueResults: any[] = [];
       const seen = new Set();
       for (const r of results) {
          const key = normalize(r._title);
          if (!seen.has(key)) {
             seen.add(key);
             uniqueResults.push(r);
          }
       }
       
       let finalResults = uniqueResults;
       if (uniqueResults[0]._score >= 40) {
          finalResults = uniqueResults.filter(r => r._score >= 40);
       } else if (uniqueResults[0]._score >= 10) {
          finalResults = uniqueResults.filter(r => r._score >= 10);
       }
       
       const list = finalResults.slice(0, 5).map(r => {
          let text = `• **${r._title}** _(${r._category})_`;
          if (r._desc) text += `\n  _${r._desc}_`;
          
          // Add contact details if available in search result
          if (r.address) text += `\n  📍 ${getStr(r.address)}`;
          if (r.phone) text += `\n  📞 ${r.phone}`;
          if (r.email) text += `\n  📧 ${r.email}`;
          if (r.fax) text += `\n  📠 ${r.fax}`;

          const url = r.url || r.file || r.link || r.src || r.path;
          if (url) {
             if (url.toLowerCase().endsWith('.pdf')) text += `\n  📄 [Ouvrir le PDF](${url})`;
             else if (!url.startsWith('/')) text += `\n  🔗 [Lien](${url})`;
          }
          const img = r.image || r.imageUrl || r.logo || r.thumbnail;
          if (img) text += `\n  ![${r._title}](${img})`;
          return text;
       }).join('\n\n');
       
       const header = lang === 'ar' ? 'إليك ما وجدته:' : (lang === 'en' ? 'Here is what I found:' : 'Voici ce que j\'ai trouvé :');
       return `${header}\n\n${list}`;
    }
  }

  return null;
}

// ===== COMPONENT =====
const ChatBot: React.FC<ChatBotProps> = ({ lang, siteData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMsg, setHasNewMsg] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const greeting: Message = {
    id: '0',
    role: 'assistant',
    content: lang === 'ar'
      ? 'مرحباً! أنا المساعد الرقمي للمركز الوطني للإعلامية. كيف يمكنني مساعدتك؟'
      : lang === 'en'
      ? 'Hello! I am the CNI digital assistant. How can I help you?'
      : 'Bonjour ! Je suis l\'assistant digital du CNI. Comment puis-je vous aider ?',
    timestamp: new Date()
  };

  // Generate or restore session ID
  useEffect(() => {
    let sid = localStorage.getItem('cni_chat_session');
    if (!sid) {
      sid = 'chat_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
      localStorage.setItem('cni_chat_session', sid);
    }
    setSessionId(sid);

    // Load history from database
    fetch(`/api/chat/history/${sid}`)
      .then(r => r.json())
      .then(data => {
        if (data.messages?.length > 0) {
          setMessages(data.messages.map((m: any, i: number) => ({
            id: String(i),
            role: m.role,
            content: m.content,
            timestamp: new Date(m.timestamp || Date.now())
          })));
        } else {
          setMessages([greeting]);
        }
      })
      .catch(() => setMessages([greeting]));
  }, []);

  // Save history to database
  const saveHistory = (msgs: Message[]) => {
    if (!sessionId || msgs.length <= 1) return;
    const toSave = msgs.map(m => ({
      role: m.role,
      content: m.content,
      timestamp: m.timestamp
    }));
    fetch('/api/chat/history', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, messages: toSave, lang })
    }).catch(err => console.error('Save history error:', err));
  };

  // Clear chat and DB history
  const clearChat = () => {
    setMessages([greeting]);
    if (sessionId) {
      fetch(`/api/chat/history/${sessionId}`, { method: 'DELETE' }).catch(() => {});
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setHasNewMsg(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Build compact context for AI fallback
  const buildContext = () => {
    if (!siteData) return '';
    let ctx = '';
    if (siteData.services?.length) {
      ctx += 'SERVICES DETAIL:\n' + siteData.services.map((s: any) => {
        const name = getStr(s.name || s.title);
        const desc = getStr(s.description || s.content || s.text || s.summary);
        return `- ${name}: ${desc}`;
      }).join('\n') + '\n';
    }
    if (siteData.trainings?.length) ctx += 'FORMATIONS: ' + siteData.trainings.map((t: any) => `${getStr(t.title)} (${t.price || ''})`).join(', ') + '\n';
    if (siteData.projects?.length) ctx += 'PROJETS DETAIL: ' + siteData.projects.map((p: any) => `${getStr(p.title)}: ${getStr(p.description)||''}`).join(' | ') + '\n';
    if (siteData.pdfDocuments?.length) ctx += 'DOCUMENTS: ' + siteData.pdfDocuments.map((d: any) => `${getStr(d.title)} [${d.category}]`).join(', ') + '\n';
    if (siteData.news?.length) ctx += 'NEWS: ' + siteData.news.slice(0, 4).map((n: any) => `${getStr(n.title)} (${n.date}) - ${getStr(n.summary)||''}`).join(' | ') + '\n';
    if (siteData.articles?.length) ctx += 'ARTICLES: ' + siteData.articles.map((a: any) => getStr(a.title)).join(', ') + '\n';
    if (siteData.partners?.length) {
      ctx += 'PARTENAIRES DETAIL:\n' + siteData.partners.map((p: any) => {
        const name = getStr(p.name || p.fullName || p.nom);
        const addr = getStr(p.address);
        const desc = getStr(p.description || p.content || p.summary || p.text);
        let pCtx = `- NOM: ${name}`;
        if (desc) pCtx += ` | DÉFINITION: ${desc}`;
        if (addr) pCtx += ` | ADRESSE: ${addr}`;
        if (p.phone) pCtx += ` | TEL: ${p.phone}`;
        if (p.email) pCtx += ` | EMAIL: ${p.email}`;
        if (p.url) pCtx += ` | SITE: ${p.url}`;
        return pCtx;
      }).join('\n') + '\n';
    }
    if (siteData.stats?.length) ctx += 'STATS: ' + siteData.stats.map((s: any) => `${getStr(s.label)||getStr(s.title)}: ${s.value||s.count}`).join(', ') + '\n';
    if (siteData.presentation) ctx += 'PRESENTATION ET HISTORIQUE: ' + (getStr(siteData.presentation.content) || getStr(siteData.presentation.description) || '').substring(0, 400) + '\n';
    if (siteData.contactPage) ctx += `CONTACT: ${getStr(siteData.contactPage.address?.value)} | ${siteData.contactPage.phone?.value} | ${siteData.contactPage.email?.value}\n`;
    else ctx += 'CONTACT: 17 rue Belhassen Ben Chaâbane, Tunis | +216 71 783 055 | webcni@cni.tn\n';
    if (siteData.features?.length) ctx += 'ATOUTS: ' + siteData.features.map((f: any) => getStr(f.title)).join(', ') + '\n';
    
    // Add Main Menu detailed context for AI
    if (siteData.mainMenu) {
      let menuCtx = 'DETAILS DES RUBRIQUES DU SITE (A utiliser pour répondre aux questions spécifiques):\n';
      siteData.mainMenu.forEach((m: any) => {
        if (m.subItems) {
          m.subItems.forEach((sub: any) => {
             let subText = `RUBRIQUE "${getStr(sub.label)}": `;
             if (sub.sections && sub.sections.length > 0) {
               subText += sub.sections.map((sec: any) => {
                 const t = getStr(sec.title);
                 const c = getStr(sec.content);
                 if (t && c) return `${t} (${c})`;
                 if (t) return t;
                 if (c) return c;
                 return '';
               }).filter(Boolean).join(', ');
             }
             if (subText.length > 20) menuCtx += subText + '\n';
          });
        }
      });
      ctx += menuCtx;
    }

    return ctx;
  };

  // Ref to track if typing animation should be cancelled
  const typingCancelRef = useRef(false);

  // Simulate ChatGPT-like word-by-word typing for local answers
  const typeOutMessage = (msgId: string, fullText: string, updatedMsgs: Message[]) => {
    return new Promise<void>((resolve) => {
      // Split text into small chunks (words or small character groups)
      // We use a regex to split by words while preserving whitespace and special chars
      const chunks: string[] = [];
      const words = fullText.split(/(\s+)/); // split keeping whitespace
      for (const word of words) {
        if (word.length > 0) {
          chunks.push(word);
        }
      }

      let currentIndex = 0;
      let accumulated = '';

      const typeNext = () => {
        if (typingCancelRef.current || currentIndex >= chunks.length) {
          // Set final full content
          setMessages(prev => prev.map(m =>
            m.id === msgId ? { ...m, content: fullText } : m
          ));
          resolve();
          return;
        }

        // Add next chunk(s) — type 1-3 words at a time for natural feel
        const wordsPerTick = Math.random() > 0.7 ? 3 : Math.random() > 0.4 ? 2 : 1;
        for (let w = 0; w < wordsPerTick && currentIndex < chunks.length; w++) {
          accumulated += chunks[currentIndex];
          currentIndex++;
        }

        setMessages(prev => prev.map(m =>
          m.id === msgId ? { ...m, content: accumulated } : m
        ));

        // Vary the delay for a natural typing feel
        const baseDelay = 25; // ms per word group
        const jitter = Math.random() * 35;
        // Pause slightly longer after punctuation
        const lastChar = accumulated.trim().slice(-1);
        const punctuationPause = ['.', '!', '?', ':', '،', '。'].includes(lastChar) ? 120 : 0;
        const newlinePause = chunks[currentIndex - 1]?.includes('\n') ? 80 : 0;

        setTimeout(typeNext, baseDelay + jitter + punctuationPause + newlinePause);
      };

      typeNext();
    });
  };

  // Thinking delay to simulate processing (10 seconds)
  const thinkingDelay = (): Promise<void> => {
    return new Promise(resolve => {
      setTimeout(resolve, 10000); // exactly 10 seconds as requested
    });
  };

  const sendMessage = async (text?: string) => {
    const userText = (text || input).trim();
    if (!userText || isLoading) return;

    typingCancelRef.current = false;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');

    // ===== PRIORITY 1: LOCAL INSTANT ANSWER =====
    const localAnswer = findLocalAnswer(userText, lang, siteData);
    if (localAnswer) {
      // Show thinking animation
      setIsLoading(true);
      await thinkingDelay();

      const assistantMsgId = (Date.now() + 1).toString();
      // Add empty message first
      setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: '', timestamp: new Date() }]);
      setIsLoading(false);

      // Type out the response word by word
      await typeOutMessage(assistantMsgId, localAnswer, updatedMessages);

      // Save history with full content
      const finalMsgs = [...updatedMessages, { id: assistantMsgId, role: 'assistant' as const, content: localAnswer, timestamp: new Date() }];
      setMessages(finalMsgs);
      saveHistory(finalMsgs);

      if (!isOpen) setHasNewMsg(true);
      return;
    }

    // ===== PRIORITY 2: AI FALLBACK =====
    setIsLoading(true);

    // Show thinking animation before starting stream
    await thinkingDelay();

    try {
      const history = messages.slice(-6).map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        text: m.content
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history,
          context: buildContext(),
          lang
        })
      });

      if (!response.ok) throw new Error('Server error');

      const assistantMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: '', timestamp: new Date() }]);
      setIsLoading(false);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          fullContent += decoder.decode(value, { stream: true });
          setMessages(prev => prev.map(m =>
            m.id === assistantMsgId ? { ...m, content: fullContent } : m
          ));
        }
      }

      // Save after AI response is complete
      const finalMsgs = [...updatedMessages, { id: assistantMsgId, role: 'assistant' as const, content: fullContent, timestamp: new Date() }];
      saveHistory(finalMsgs);

      if (!isOpen) setHasNewMsg(true);
    } catch (err) {
      console.error('Chat Error:', err);
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: lang === 'ar'
          ? 'عذراً، حدث خطأ تقني. يرجى المحاولة مجدداً.'
          : 'Désolé, une erreur technique est survenue. Veuillez réessayer.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const isRtl = lang === 'ar';

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => { setIsOpen(!isOpen); setHasNewMsg(false); }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-2xl shadow-blue-500/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Assistant CNI"
      >
        <div className="relative">
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
          {hasNewMsg && !isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
          )}
        </div>
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-blue-400 opacity-30 animate-ping"></span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-28 right-8 z-50 w-[340px] max-w-[95vw] bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/30 border border-slate-100 flex flex-col overflow-hidden transition-all duration-300 ${isMinimized ? 'h-16' : 'h-[450px] max-h-[65vh]'}`}
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#002b5c] to-blue-700 p-5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white font-black text-sm tracking-tight">Assistant CNI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-blue-200 text-[10px] font-medium">
                    {lang === 'ar' ? 'متصل الآن' : 'En ligne'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearChat}
                title={lang === 'ar' ? 'مسح المحادثة' : 'Effacer'}
                className="p-1.5 text-white/60 hover:text-red-300 hover:bg-white/10 rounded-lg transition-colors"
              >
                <Trash2 size={14} />
              </button>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.role === 'user' ? (isRtl ? 'flex-row' : 'flex-row-reverse') : 'flex-row'}`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-blue-100 text-blue-600' : 'bg-[#002b5c] text-white'}`}>
                      {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
                    </div>
                    <div
                      className={`max-w-[75%] px-4 py-3 rounded-2xl text-[12.5px] leading-relaxed font-medium shadow-sm ${
                        msg.role === 'assistant'
                          ? 'bg-white text-slate-700 rounded-tl-sm border border-slate-100'
                          : 'bg-[#002b5c] text-white rounded-tr-sm'
                      }`}
                    >
                      {msg.content.split('\n').map((line, i) => {
                        if (!line.trim()) return <div key={i} className="h-2" />;
                        
                        const tokens = [];
                        let remaining = line;
                        while (remaining) {
                          const imgMatch = remaining.match(/!\[([^\]]*)\]\((.*?)\)/);
                          const linkMatch = remaining.match(/\[([^\]]+)\]\((.*?)\)/);
                          const urlMatch = remaining.match(/(https?:\/\/[^\s]+)/);
                          
                          let firstMatch = null;
                          let type = '';
                          
                          if (imgMatch && (!firstMatch || imgMatch.index! < firstMatch.index!)) { firstMatch = imgMatch; type = 'img'; }
                          if (linkMatch && (!firstMatch || linkMatch.index! < firstMatch.index!)) { firstMatch = linkMatch; type = 'link'; }
                          if (urlMatch && (!firstMatch || urlMatch.index! < firstMatch.index!)) { firstMatch = urlMatch; type = 'url'; }
                          
                          if (firstMatch && firstMatch.index !== undefined) {
                            if (firstMatch.index > 0) tokens.push({ type: 'text', content: remaining.substring(0, firstMatch.index) });
                            
                            if (type === 'img') tokens.push({ type: 'img', alt: firstMatch[1], src: firstMatch[2] });
                            else if (type === 'link') tokens.push({ type: 'link', text: firstMatch[1], url: firstMatch[2] });
                            else if (type === 'url') {
                               const isImage = firstMatch[1].match(/\.(jpeg|jpg|gif|png|webp)$/i);
                               if (isImage) tokens.push({ type: 'img', alt: 'Resource', src: firstMatch[1] });
                               else tokens.push({ type: 'link', text: firstMatch[1], url: firstMatch[1] });
                            }
                            
                            remaining = remaining.substring(firstMatch.index + firstMatch[0].length);
                          } else {
                            tokens.push({ type: 'text', content: remaining });
                            remaining = '';
                          }
                        }

                        return (
                          <div key={i} className="min-h-[1.2em]">
                            {tokens.map((tok, j) => {
                              if (tok.type === 'img') return <img key={j} src={tok.src} alt={tok.alt} className="max-w-[200px] max-h-32 object-contain rounded-lg my-2 border border-slate-200 bg-white p-1" />;
                              if (tok.type === 'link') return <a key={j} href={tok.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-bold break-words">{tok.text}</a>;
                              let html = tok.content?.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') || '';
                              html = html.replace(/_(.*?)_/g, '<em class="text-slate-500">$1</em>');
                              html = html.replace(/\*(.*?)\*/g, '<em class="text-slate-500">$1</em>');
                              return <span key={j} dangerouslySetInnerHTML={{ __html: html }} />;
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Bot size={14} />
                    </div>
                    <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm border border-slate-100 shadow-sm">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions */}
              {messages.length <= 1 && (
                <div className="px-4 pb-2 flex gap-2 flex-wrap bg-white border-t border-slate-50">
                  {SUGGESTIONS[lang].map((s, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(s)}
                      className="mt-2 px-3 py-1.5 bg-blue-50 text-blue-700 text-[10px] font-black rounded-xl hover:bg-blue-100 transition-colors uppercase tracking-wide border border-blue-100"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="p-4 bg-white border-t border-slate-100 flex gap-3 items-center shrink-0">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  placeholder={lang === 'ar' ? 'اكتب رسالتك...' : 'Votre message...'}
                  className="flex-1 bg-slate-50 border-none rounded-2xl px-4 py-3 text-[12px] font-medium text-slate-700 placeholder:text-slate-300 outline-none focus:ring-2 focus:ring-blue-100"
                  disabled={isLoading}
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 bg-[#002b5c] text-white rounded-2xl flex items-center justify-center hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95 shrink-0"
                >
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ChatBot;
