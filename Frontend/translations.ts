
import { Language } from './types';

export const translations: Record<Language, any> = {
  fr: {
    dir: 'ltr',
    common: {
      more: "En savoir plus",
      download: "Télécharger",
      consult: "Consulter",
      contact_us: "Contactez-nous",
      back: "Retour",
      search: "Rechercher",
      all: "Tous",
      read_more: "Lire la suite",
      open: "Ouvert",
      closed: "Fermé",
      date_limit: "Date limite",
      type: "Type",
      partners_title: "Nos Partenaires Stratégiques",
      localization: "Localisation",
      scan: "Scanner"
    },
    nav: {
      home: "Accueil",
      about: "À Propos",
      services: "Prestations",
      documents: "Documents",
      tenders: "Appels d'Offres",
      contact: "Contact",
      international: "International",
      login: "Connexion",
      dashboard: "Mon Espace"
    },
    ui: {
      partners_title: "NOS PARTENAIRES INSTITUTIONNELS",
      tech_support: "CENTRE DE SUPPORT TECHNIQUE CNI",
      tech_support_desc: "Nous sommes à votre écoute 24/7",
      hotline: "HOTLINE DIRECTE",
      error_title: "Oups ! Une erreur est survenue",
      error_reset: "Réinitialiser le portail",
      error_message: "Erreur de rendu du composant. Les données locales ont été corrompues."
    },
    hero: {
      badge: "50 ANS D'EXPERTISE ET D'EXCELLENCE",
      title: "Centre National de l'Informatique",
      subtitle: "Au service de l'administration et du citoyen tunisien depuis 1975.",
      cta_services: "Nos Services",
      cta_more: "En savoir plus"
    },
    about_sec: {
      title: "À Propos du CNI",
      p1: "Créé en 1975, le Centre National de l'Informatique (CNI) est un établissement public placé sous la tutelle du Ministère des Technologies de la Communication.",
      p2: "Le CNI accompagne les départements ministériels et les entreprises publiques dans leur transformation digitale.",
      stats: {
        years: "Années d'expérience",
        projects: "Projets réalisés",
        experts: "Experts qualifiés",
        quality: "Certifié qualité"
      }
    },
    services_sec: {
      title: "Nos Prestations",
      subtitle: "Le CNI offre une gamme complète de services informatiques pour moderniser l'administration tunisienne.",
      new_service: "Nouveau Service",
      quote: "Innover aujourd'hui pour l'administration de demain.",
      cta: "Demande de devis personnalisé",
      cta_desc: "Vous êtes une administration ou une entreprise publique ? Contactez nos experts.",
      contact_btn: "Formulaire de contact"
    },
    services_page: {
      title: "Prestations",
      subtitle: "Services Nationaux",
      hero_title: "L'expertise au service de l'E-Gouvernement",
      quote: "Innover aujourd'hui pour l'administration de demain.",
      cta: "Demande de devis personnalisé",
      cta_desc: "Vous êtes une administration ou une entreprise publique ? Contactez nos experts.",
      contact_btn: "Formulaire de contact",
      reply_delay: "Réponse sous 48h",
      confidentiality: "Confidentialité garantie",
      categories: {
        conseil: {
          title: "Conseil & Assistance",
          items: [
            "Études de schémas directeurs informatiques",
            "Audit des systèmes d'information",
            "Accompagnement à la transformation digitale",
            "Expertise technique et technologique"
          ]
        },
        ingenierie: {
          title: "Ingénierie Logicielle",
          items: [
            "Développement de solutions e-Gouvernement",
            "Maintenance applicative et évolutive",
            "Intégration de solutions métiers",
            "Développement d'applications mobiles"
          ]
        },
        amo: {
          title: "Maîtrise d'Ouvrage",
          items: [
            "Assistance à la maîtrise d'ouvrage (AMOA)",
            "Garantie qualité des projets",
            "Coordination des interventions techniques",
            "Suivi et planification"
          ]
        },
        infrastructure: {
          title: "Infrastructures & Cloud",
          items: [
            "Hébergement au Cloud National (G-Cloud)",
            "Services de Housing et Colocation",
            "Gestion de plateformes de messagerie",
            "Administration de bases de données"
          ]
        },
        securite: {
          title: "Sécurité & Réseaux",
          items: [
            "Mise en place de SOC (Security Operations Center)",
            "Gestion de réseaux interconnectés",
            "Certification et conformité ISO 27001",
            "Tests d'intrusion et vulnérabilité"
          ]
        },
        continuite: {
          title: "Continuité d'Activité",
          items: [
            "Plan de Continuité d'Activité (PCA)",
            "Plan de Reprise d'Activité (PRA)",
            "Sauvegardes multi-sites",
            "Tests de reprise périodiques"
          ]
        },
        deploiement: {
          title: "Déploiement et Assistance",
          items: [
            "Déploiement d'applications nationales",
            "Assistance technique (Help Desk)",
            "Accompagnement de proximité",
            "Gestion de parcs informatiques"
          ]
        },
        formation: {
          title: "Formation & Certification",
          items: [
            "Formation aux nouvelles technologies",
            "Parcours de certification",
            "Séminaires de formation",
            "Transfert de compétences"
          ]
        },
        intranet: {
          title: "Services Intranet & Collaboratifs",
          items: [
            "Portail de services (Portlets)",
            "Messagerie & Agenda partagé",
            "Messagerie instantanée & Chat",
            "Stockage en ligne & Partage",
            "Blog & Réseau social interne",
            "Gestion d'identités (LDAP/SSO)"
          ]
        }
      }
    },
    contact_page: {
      title: "Contactez Nos Experts",
      subtitle: "Nous sommes à votre disposition pour vous accompagner dans vos projets digitaux.",
      directory: "Annuaire Utile",
      form_name: "Nom complet",
      form_email: "Adresse Email",
      form_subject: "Objet du message",
      form_msg: "Votre Message",
      form_send: "Envoyer le message"
    },
    news_sec: {
      title: "Actualités",
      subtitle: "Restez informé des dernières nouvelles et annonces du CNI.",
      all_news: "Voir toutes les actualités"
    },
    footer: {
      address: "17, rue Belhassen Ben Chaâbane, Tunis",
      copyright: "© 2025 Centre National de l'Informatique. Tous droits réservés.",
      quick_links: "Liens Rapides",
      useful_links: "Liens Utiles",
      dedicated_spaces: "Espaces Dédiés",
      resp_formation: "Responsable Formation",
      resp_comm: "Responsable Communication",
      certifications: "Certifications",
      follow: "Suivez-nous",
      slogan: "PIONNIER DE LA SOUVERAINETÉ NUMÉRIQUE",
      description: "L'institution nationale de référence dédiée à l'implémentation des stratégies numériques et à la souveraineté informationnelle de l'État Tunisien.",
      republic: "République Tunisienne",
      privacy: "Confidentialité",
      accessibility: "Accessibilité",
      presence: "PRÉSENCE & ACCÈS",
      resources: "RESSOURCES",
      qr_title: "CNI DIGITAL ID",
      qr_desc: "Scannez pour un accès rapide à nos services digitaux.",
      iso_desc: "Certifié pour la qualité de service et l'excellence opérationnelle."
    },
    resources_page: {
      title: "Nos Ressources",
      subtitle: "Capital Technologique",
      p1: "Des moyens humains et technologiques d'excellence au service de l'État.",
      human_title: "Capital Humain",
      experts_count: "232 Experts Qualifiés",
      experts_p: "Ingénieurs, consultants, concepteurs et techniciens spécialisés dotés d'une maîtrise parfaite des outils les plus récents des TIC.",
      experts_cert: "Personnel certifié PMP, ITIL, ISO et experts en développement (Java, Sécurité, Réseaux).",
      engineers: "Ingénieurs",
      certified: "Experts certifiés",
      infra_title: "Infrastructure IT",
      infra_desc: "Data Center national disposant de près de 50 serveurs et d'un système de stockage gérant environ 30 bases de données nationales.",
      security_title: "Sécurité & Backup",
      security_desc: "Un Centre de Backup National situé en dehors du Grand Tunis pour garantir la continuité des services de l’État.",
      env_title: "Environnement",
      env_desc: "Amphithéâtre de 200 places, bibliothèque spécialisée et 7 salles de formation équipées à la pointe."
    },
    continuite_page: {
      title: "Continuité d’Activité & Backup",
      subtitle: "Backup National",
      p1: "Le centre national de backup : la garantie de résilience pour les systèmes de l'État.",
      hist_title: "Historique & Mission",
      hist_p: "Initié en 2006 avec le soutien de la Banque Mondiale, le centre de Backup National assure la sauvegarde et la sécurité des grandes applications critiques de l’État en cas de sinistre.",
      availability: "Haute Disponibilité",
      replication: "Réplication FO",
      services_title: "Services Offerts",
      s1_t: "Secours mutualisés",
      s1_d: "Mutualisation des ressources pour institutions publiques.",
      s2_t: "Secours dédiés",
      s2_d: "Plateforme personnalisée exclusivement dédiée.",
      s3_t: "Location d’espace technique",
      s3_d: "Salle blanche et local de repli sécurisé.",
      s4_t: "Conseil & PCA",
      s4_d: "Élaboration de plans de continuité d’activité complets."
    },
    formation_page: {
      title: "Formation & Certification",
      subtitle: "Formation",
      p1: "Développer les compétences numériques de l'administration de demain.",
      offer_title: "Une Offre Pédagogique d'Excellence",
      offer_p1: "Le CNI certifie et forme chaque année les cadres de l'administration sur des thèmes innovants : Big Data, Cloud Computing, Cyber-sécurité et e-Gov.",
      offer_p2: "Nous disposons de 7 salles de formation équipées, d'un amphithéâtre de 200 places et d'une équipe de 20 experts formateurs certifiés.",
      stats_trainees: "200+ Stagiaires/an",
      stats_diplomas: "Diplômes reconnus",
      s1_t: "Applications nationales",
      s1_d: "Formation sur INSAF, SDICA, etc.",
      s2_t: "Séminaires d'expertise",
      s2_d: "Thèmes innovants TIC",
      s3_t: "Formation Continue",
      s3_d: "Promotion et évolution de carrière",
      s4_t: "Bibliothèque",
      s4_d: "1286 titres TIC spécialisés"
    },
    gestion_projets_page: {
      title: "Maîtrise d'Ouvrage",
      subtitle: "Pilotage PJ",
      p1: "Pilotage et expertise pour la réussite de vos projets IT de bout en bout.",
      success_rate: "Taux de réussite",
      projects_count: "Projets pilotés",
      delays: "Respect des délais",
      support: "Support projet",
      moa_delegated_title: "Maîtrise d'Ouvrage Déléguée",
      moa_delegated_p: "Le CNI prend en charge la totalité de la réalisation du projet selon les dispositions réglementant la MOA déléguée et le pilotage de projet national.",
      moa_delegated_i1: "Pilotage stratégique et opérationnel",
      moa_delegated_i2: "Gestion complète du cycle de vie",
      moa_delegated_i3: "Coordination des parties prenantes",
      moa_delegated_i4: "Reporting et suivi budgétaire",
      amoa_title: "Assistance à Maîtrise d'Ouvrage",
      amoa_p: "Le CNI assiste le client pour la réalisation du projet selon les termes contractuels, offrant un support technique et organisationnel de bout en bout.",
      amoa_i1: "Assistance dans la définition des besoins",
      amoa_i2: "Validation des livrables et recettes",
      amoa_i3: "Accompagnement changement",
      amoa_i4: "Formation des utilisateurs",
      process_title: "Notre Processus de Pilotage",
      p_step1_t: "Cadrage",
      p_step1_d: "Définition des objectifs et périmètre",
      p_step2_t: "Planification",
      p_step2_d: "Élaboration du plan projet détaillé",
      p_step3_t: "Exécution",
      p_step3_d: "Pilotage et coordination des équipes",
      p_step4_t: "Contrôle",
      p_step4_d: "Suivi qualité et respect des jalons",
      p_step5_t: "Clôture",
      p_step5_d: "Recette finale et bilan projet",
      types_title: "Types de Projets Pilotés",
      t1_t: "Projets Nationaux",
      t1_i1: "E-gouvernement",
      t1_i2: "Systèmes inter-ministériels",
      t1_i3: "Plateformes citoyennes",
      t2_t: "Transformation Digitale",
      t2_i1: "Modernisation SI",
      t2_i2: "Dématérialisation",
      t2_i3: "Portails e-services",
      t3_t: "Infrastructure IT",
      t3_i1: "Data Centers",
      t3_i2: "Réseaux sécurisés",
      t3_i3: "Cloud hybride",
      cta_title: "Confiez-nous votre projet IT",
      cta_p: "Bénéficiez de notre expertise reconnue en pilotage de projets stratégiques pour l'administration tunisienne.",
      cta_btn: "Nous contacter"
    },
    auth: {
      portal_name: "Portail E-CNI",
      portal_hub: "Hub d'Administration Digitale",
      left_title: "Portail Services CNI",
      left_desc1: "Accès sécurisé à vos dossiers administratifs.",
      left_desc2: "Services publics disponibles 24/7.",
      security_trust: "Sécurité & Confiance",
      instant_services: "Services Instantanés",
      title: "Connexion",
      subtitle: "Accédez à votre espace citoyen ou entreprise",
      email_label: "Adresse Email",
      email_placeholder: "votre@email.tn",
      pwd_label: "Mot de Passe",
      pwd_placeholder: "••••••••",
      login_btn: "Se Connecter",
      forgot_pwd: "Mot de passe oublié ?",
      demo_hint: "Démo : admin@cni.tn / admin123",
      copyright: "© 2026 Centre National de l'Informatique - Tunisie",
      error_title: "Erreur de Connexion",
      invalid_creds: "Identifiants invalides.",
      lockout_msg: "Trop de tentatives. Bloqué 30s.",
      too_many_attempts: "Trop de tentatives"
    },
    dashboard: {
      title: "Tableau de Bord",
      welcome: "Bienvenue,",
      overview: "Vue d'ensemble",
      users_mgmt: "Gestion Utilisateurs",
      messages: "Messages Reçus",
      content_mgmt: "Gestion Contenu",
      visibility: "Contrôle Visibilité",
      notifs: "Notifications",
      settings: "Configuration",
      logout: "Déconnexion",
      menu_title: "Menu Principal",
      welcome_msg: "Sélectionnez un module pour commencer",
      admin_tag: "ADMINISTRATEUR",
      admin_panel_title: "Panneau de Contrôle Central",
      admin_panel_desc: "Vous avez le contrôle total sur les informations publiques du portail.",
      articles: "Articles & Blog",
      media: "Médiathèque",
      hero_mgr: "Accueil / Hero",
      services_mgr: "Nos Services",
      news_mgr: "Actualités",
      pending_requests: "Demandes en attente",
      active_users: "Utilisateurs Actifs",
      rejected: "Refusé",
      approve: "APPROUVER",
      reject: "REFUSER",
      send_notif: "Envoyer une Notification",
      recipient: "Destinataire",
      all_users: "Tous les utilisateurs",
      subject: "Sujet",
      message: "Message",
      send: "Envoyer",
      stats: {
        citizens: "Citoyens Inscrits",
        pending: "Dossiers à Valider",
        services: "Services Actifs",
        uptime: "Disponibilité Système"
      },
      common: {
        add: "Ajouter",
        delete: "Supprimer",
        edit: "Modifier",
        save: "Enregistrer",
        cancel: "Annuler",
        title: "Titre",
        subtitle: "Sous-titre",
        description: "Description",
        url: "URL de l'image",
        cta_link: "Lien du bouton (CTA)",
        date: "Date",
        category: "Catégorie",
        author: "Auteur",
        status: "Statut",
        published: "Publié",
        draft: "Brouillon",
        actions: "Actions",
        save_all: "Enregistrer tout",
        confirm_delete: "Êtes-vous sûr de vouloir supprimer cet élément ?",
        success_save: "Modifications enregistrées avec succès !",
        no_data: "Aucun élément trouvé.",
        add_slide: "Ajouter Slide",
        delete_slide: "Supprimer ce slide",
        add_service: "Ajouter un Service",
        add_news: "Nouvelle Actualité",
        add_media: "Ajouter un Média",
        add_article: "Nouvel Article",
        visible: "Visible",
        hidden: "Masqué",
        overview_stats: {
          visits: "Visites Totales",
          services: "Services Actifs",
          uptime: "Uptime Système"
        }
      }
    },
    docs_page: {
      title: "Documentation & Téléchargements",
      subtitle: "Accédez à l'ensemble des documents officiels du CNI.",
      search_placeholder: "Rechercher un document..."
    },
    tenders_page: {
      title: "Appels d'Offres & Marchés Publics",
      subtitle: "Consultez les opportunités de collaboration avec le CNI.",
      alert_title: "Abonnement aux alertes",
      alert_desc: "Recevez les nouveaux appels d'offres par email."
    },
    presentation_page: {
      title: "Présentation du CNI",
      breadcrumb_about: "À PROPOS DE NOUS",
      founded: "Institué le 30 Décembre 1975, le Centre National de l’Informatique est un établissement public à caractère non administratif doté de la personnalité civile et de l’autonomie financière.",
      tutelle_title: "Tutelle & Secteur",
      tutelle_desc: "Le CNI est un organisme placé sous la tutelle du Ministre des Technologies de la Communication, et opérant dans les domaines du secteur de l’informatique et des technologies de la communication.",
      cert_title: "Certification",
      cert_desc: "Le centre est fier d’être certifié ISO 9001 version 2015, gage de notre engagement envers la qualité et l’excellence opérationnelle."
    },
    missions_page: {
      title: "Missions du CNI",
      subtitle: "Principal appui aux structures publiques de l’administration dans la réalisation, le déploiement et l’exploitation des systèmes d’information.",
      items: [
        { title: "I/ Maîtrise d’ouvrage déléguée", content: "Maîtrise d’ouvrage déléguée et Pilotage de projet." },
        { title: "II/ Etudes & Conseil", content: "Audit de SI, Étude d'opportunité, Schémas Directeurs Informatiques (SDI), Assistance au dépouillement." },
        { title: "III/ Développement", content: "Développement et Maintenance des systèmes d’Information, Formation sur les SI développés." },
        { title: "IV/ Hébergement", content: "Hébergement des serveurs, des applications et des données avec ou sans exploitation." },
        { title: "V/ Backup & Continuité", content: "Assurer la continuité de fonctionnement en cas de sinistre, Plans de Continuité d’Activité (PCA)." },
        { title: "VI/ Formation & Certification", content: "Formation sur applications nationales, séminaires d'expertise, formation certifiante." },
        { title: "VII/ Déploiement & Assistance", content: "Déploiement des applications sur site ou locaux CNI, assistance et accompagnement des utilisateurs." }
      ]
    },
    history_page: {
      title: "Historique & Évolution",
      subtitle: "Depuis 1975, le CNI façonne le paysage numérique de la Tunisie.",
      milestones: [
        { year: "1975", title: "Création", content: "Créé par la Loi n° 75-83 en tant qu’Établissement Public à caractère Industriel et Commercial (EPIC)." },
        { year: "1992", title: "Formation", content: "Institution d’un cycle de formation pour l’initiation au travail dans les administrations publiques." },
        { year: "1997", title: "Reclassement", content: "Reclassé Établissement Public à caractère Non Administratif (EPNA)." },
        { year: "2007", title: "Nouvelle Ère e-Gov", content: "Nouvelles missions fixées par décret (e-Administration, MOA, RNIA, Centre de Backup)." }
      ],
      evolution_title: "Évolution des missions",
      evolution_items: [
        "Formation certifiante pour le personnel de l'État",
        "Mise en œuvre de l’e-Administration",
        "Gestion du RNIA et de l’Intranet gouvernemental",
        "Responsable de la continuité via le centre de Backup",
        "Fixation des normes d’ingénierie"
      ]
    },
    consulting_page: {
      title: "Études & Conseil",
      subtitle: "Une expertise reconnue pour auditer, planifier et sécuriser vos systèmes d'information.",
      stats: [
        { label: "Années d'expérience" },
        { label: "Projets réalisés" },
        { label: "Taux de satisfaction" },
        { label: "Support disponible" }
      ],
      isi_title: "Ingénierie des Systèmes d'Information",
      isi_items: [
        "Analyse des risques et plan de mitigation",
        "Étude d'opportunité et étude préalable",
        "Étude organisationnelle approfondie",
        "Élaboration des Schémas Directeurs Informatiques (SDI)",
        "Assistance au dépouillement des offres"
      ],
      ns_title: "Réseaux & Sécurité",
      ns_items: [
        "Conformité aux normes ISO 27001",
        "Étude de réseaux et architectures sécurisées",
        "Assistance à la réception et installation",
        "Élaboration des cahiers des charges réseaux",
        "Conseil et avis techniques avancés"
      ],
      meth_title: "Notre Méthodologie",
      meth_steps: [
        { title: "Analyse", desc: "Diagnostic complet de l'existant" },
        { title: "Conception", desc: "Élaboration de solutions sur mesure" },
        { title: "Déploiement", desc: "Mise en œuvre progressive" },
        { title: "Suivi", desc: "Accompagnement et transfert de compétences" }
      ],
      quote: "Anticiper et accompagner vos défis technologiques de demain.",
      cta_title: "Prêt à lancer votre projet ?",
      cta_desc: "Nos experts sont à votre disposition pour étudier vos besoins et vous proposer des solutions sur mesure.",
      cta_btn: "Contactez-nous"
    },
    hosting_page: {
      title: "Hébergement & Data Center",
      subtitle: "Une infrastructure sécurisée et performante pour vos applications critiques.",
      stats: [
        { label: "Disponibilité" },
        { label: "Serveurs actifs" },
        { label: "Postes connectés" },
        { label: "Monitoring 24/7" }
      ],
      infra_title: "Infrastructure de pointe",
      infra_p1: "Le CNI dispose d'un Data Center dédié à l'État, gérant plus de 50 serveurs actifs et environ 4500 postes de travail connectés sur tout le territoire.",
      infra_p2: "Nos services reposent sur des plateformes technologiques multi-sources, intégrant logiciels propriétaires et environnements Open Source.",
      key_services: [
        { title: "Hébergement Physique", desc: "Serveurs dédiés et colocation sécurisée" },
        { title: "Hébergement Applicatif", desc: "Cloud privé et plateformes web" },
        { title: "Gestion de Données", desc: "Bases de données haute disponibilité" },
        { title: "Backup & Réplication", desc: "Solutions de réplication asynchrone" },
        { title: "Monitoring 24/7", desc: "Surveillance proactive et alertes" }
      ],
      security_title: "Sécurité & Conformité",
      security_cats: [
        { title: "Sécurité Physique", items: ["Contrôle d'accès biométrique", "Vidéosurveillance 24/7", "Détection incendie avancée", "Redondance électrique (UPS)"] },
        { title: "Sécurité Logique", items: ["Firewalls nouvelle génération", "IDS/IPS actifs", "Chiffrement des données", "Audits de sécurité réguliers"] },
        { title: "Conformité", items: ["Certifié ISO 27001", "Compatible RGPD", "SOC 2 Type II", "Normes gouvernementales"] }
      ],
      cta_title: "Hébergez vos applications en toute sérénité",
      cta_desc: "Bénéficiez d'une infrastructure certifiée Tier III avec des garanties maximales de disponibilité.",
      cta_btn: "Demander un hébergement"
    },
    development_page: {
      title: "Ingénierie & Développement",
      subtitle: "Solutions sur mesure, e-services et m-services performants pour l'administration.",
      stats: [
        { label: "Applications développées" },
        { label: "Utilisateurs actifs" },
        { label: "Disponibilité" },
        { label: "Certification" }
      ],
      tech_title: "Environnements & Technologies",
      tech_desc: "Le CNI maîtrise des environnements variés, garantissant agilité et pérennité des solutions.",
      tech_os: "Open Source",
      tech_ms: "Microsoft",
      grid_items: [
        { title: "E-Services", desc: "Portails web sécurisés" },
        { title: "M-Services", desc: "Applications mobiles natives" },
        { title: "Expertise DB", desc: "Bases de données optimisées" },
        { title: "Full-Stack", desc: "Ingénierie de bout en bout" }
      ],
      projects_title: "Exemples de projets",
      projects: [
        { title: "Portails e-Gov", desc: "Plateformes de services en ligne pour citoyens" },
        { title: "Applications Métier", desc: "Systèmes de gestion intégrés pour ministères" },
        { title: "M-Administration", desc: "Apps iOS/Android pour services publics" }
      ],
      meth_title: "Méthodologie de développement",
      meth_items: [
        { title: "Agile/Scrum", desc: "Cycles itératifs, livraisons régulières" },
        { title: "DevSecOps", desc: "Sécurité intégrée dès la conception" },
        { title: "CI/CD", desc: "Intégration et déploiement continus" },
        { title: "Assurance Qualité", desc: "Tests automatisés et validation" }
      ],
      cta_title: "Développons ensemble vos solutions",
      cta_desc: "Transformez vos idées en applications performantes grâce à notre expertise.",
      cta_btn: "Demander un devis"
    },
    deployment_page: {
      title: "Déploiement & Assistance",
      subtitle: "Accompagner les utilisateurs pour une exploitation optimale des solutions.",
      ateliers_title: "Ateliers de Déploiement",
      ateliers: [
        { title: "Applications Nationales", list: "INSAF, ADEB, RACHED, SIGER, AMEN" },
        { title: "Applications Communes (SDICA)", list: "MANKOULET, MAKHZOUN, SYGEC, GESPARC" },
        { title: "Applications Régionales", list: "MADANIA, GRB, Taxe Locative, IGEBI" }
      ],
      support_title: "Centre de Services & Assistance",
      support_p1: "Le CNI a mis en place un centre de services basé sur les normes ISO 9001:2008 et ITIL V3 pour une qualité de service constante.",
      support_items: ["Hébergement", "Réseaux", "Formation", "Réalisation de projets"]
    }
  },
  en: {
    dir: 'ltr',
    common: {
      more: "Learn More",
      download: "Download",
      consult: "Consult",
      contact_us: "Contact Us",
      back: "Back",
      search: "Search",
      all: "All",
      read_more: "Read More",
      open: "Open",
      closed: "Closed",
      date_limit: "Deadline",
      type: "Type",
      partners_title: "Our Strategic Partners",
      localization: "Localization",
      scan: "Scan"
    },
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      documents: "Documents",
      tenders: "Tenders",
      contact: "Contact",
      international: "International",
      login: "Login",
      dashboard: "Dashboard"
    },
    ui: {
      partners_title: "OUR INSTITUTIONAL PARTNERS",
      tech_support: "CNI TECHNICAL SUPPORT CENTER",
      tech_support_desc: "We are at your service 24/7",
      hotline: "DIRECT HOTLINE",
      error_title: "Oops! An error occurred",
      error_reset: "Reset Portal",
      error_message: "Component rendering error. Local data has been corrupted."
    },
    hero: {
      badge: "50 YEARS OF EXPERTISE AND EXCELLENCE",
      title: "National Digital Center",
      subtitle: "Serving the Tunisian administration and citizens since 1975.",
      cta_services: "Our Services",
      cta_more: "Learn More"
    },
    about_sec: {
      title: "About CNI",
      p1: "Founded in 1975, the National Digital Center (CNI) is a public institution under the Ministry of Communication Technologies.",
      p2: "CNI supports ministerial departments and public enterprises in their digital transformation journey.",
      stats: {
        years: "Years of experience",
        projects: "Projects completed",
        experts: "Qualified experts",
        quality: "Quality certified"
      }
    },
    services_sec: {
      title: "Our Services",
      subtitle: "CNI offers a complete range of IT services to modernize the Tunisian administration.",
      new_service: "New Service",
      quote: "Innovating today for the administration of tomorrow.",
      cta: "Request a Custom Quote",
      cta_desc: "Are you a public administration or company? Contact our experts.",
      contact_btn: "Contact Us"
    },
    services_page: {
      title: "Services",
      subtitle: "National Services",
      hero_title: "Expertise at the service of E-Government",
      quote: "Innovating today for tomorrow's administration.",
      cta: "Request a Personalized Quote",
      cta_desc: "Are you an administration or a public company? Contact our experts.",
      contact_btn: "Contact Form",
      reply_delay: "Reply within 48h",
      confidentiality: "Guaranteed confidentiality",
      categories: {
        conseil: {
          title: "Consulting & Support",
          items: [
            "IT Master Plan Studies",
            "Information Systems Audit",
            "Digital Transformation Support",
            "Technical & Technological Expertise"
          ]
        },
        ingenierie: {
          title: "Software Engineering",
          items: [
            "e-Government Solutions Development",
            "Application Maintenance & Evolution",
            "Business Solutions Integration",
            "Mobile App Development"
          ]
        },
        amo: {
          title: "Project Management",
          items: [
            "Project Management Assistance (PMA)",
            "Project Quality Management",
            "Technical Operations Coordination",
            "Planning & Monitoring"
          ]
        },
        infrastructure: {
          title: "Infrastructure & Cloud",
          items: [
            "National G-Cloud Hosting",
            "Housing & Colocation Services",
            "Messaging Platform Management",
            "Database Administration"
          ]
        },
        securite: {
          title: "Security & Networks",
          items: [
            "SOC Implementation",
            "Interconnected Network Management",
            "ISO 27001 Compliance",
            "Penetration Testing"
          ]
        },
        continuite: {
          title: "Business Continuity",
          items: [
            "Business Continuity Planning (BCP)",
            "Disaster Recovery Planning (DRP)",
            "Remote & Local Backups",
            "Periodic Recovery Testing"
          ]
        },
        deploiement: {
          title: "Deployment & Support",
          items: [
            "National App Deployment",
            "Technical Help Desk",
            "On-site User Support",
            "IT Asset Management"
          ]
        },
        formation: {
          title: "Training & Certification",
          items: [
            "Training in new technologies",
            "Certification paths",
            "Training seminars",
            "Skills transfer"
          ]
        },
        intranet: {
          title: "Intranet & Collaboration",
          items: [
            "Service Portal (Portlets)",
            "Messaging & Shared Agenda",
            "Instant Messaging & Chat",
            "Cloud Storage & File Sharing",
            "Blogs & Internal Social Network",
            "Identity Management (LDAP/SSO)"
          ]
        }
      }
    },
    contact_page: {
      title: "Contact Our Experts",
      subtitle: "We are at your disposal to support you in your digital projects.",
      directory: "Useful Directory",
      form_name: "Full Name",
      form_email: "Email Address",
      form_subject: "Message Subject",
      form_msg: "Your Message",
      form_send: "Send Message"
    },
    news_sec: {
      title: "Latest News",
      subtitle: "Stay updated with the latest news and announcements from CNI.",
      all_news: "See all news"
    },
    footer: {
      address: "17, Belhassen Ben Chaâbane St, Tunis",
      copyright: "© 2025 National Digital Center. All rights reserved.",
      quick_links: "Quick Links",
      useful_links: "Useful Links",
      dedicated_spaces: "Dedicated Spaces",
      resp_formation: "Training Manager",
      resp_comm: "Communication Manager",
      certifications: "Certifications",
      follow: "Follow Us",
      slogan: "PIONEER OF DIGITAL SOVEREIGNTY",
      description: "The national reference institution dedicated to the implementation of digital strategies and information sovereignty of the Tunisian State.",
      republic: "Republic of Tunisia",
      privacy: "Privacy",
      accessibility: "Accessibility",
      presence: "PRESENCE & ACCESS",
      resources: "RESOURCES",
      qr_title: "CNI DIGITAL ID",
      qr_desc: "Scan for quick access to our digital services.",
      iso_desc: "Certified for quality of service and operational excellence."
    },
    resources_page: {
      title: "Our Resources",
      subtitle: "Technological Capital",
      p1: "Human and technological resources of excellence serving the State.",
      human_title: "Human Capital",
      experts_count: "232 Qualified Experts",
      experts_p: "Engineers, consultants, designers and specialized technicians with perfect mastery of the latest ICT tools.",
      experts_cert: "PMP, ITIL, ISO certified personnel and development experts (Java, Security, Networks).",
      engineers: "Engineers",
      certified: "Certified experts",
      infra_title: "IT Infrastructure",
      infra_desc: "National Data Center with nearly 50 servers and a storage system managing about 30 national databases.",
      security_title: "Security & Backup",
      security_desc: "A National Backup Center located outside Grand Tunis to guarantee the continuity of State services.",
      env_title: "Environment",
      env_desc: "200-seat amphitheater, specialized library and 7 cutting-edge training rooms."
    },
    continuite_page: {
      title: "Business Continuity & Backup",
      subtitle: "National Backup",
      p1: "The national backup center: the guarantee of resilience for State systems.",
      hist_title: "History & Mission",
      hist_p: "Initiated in 2006 with World Bank support, the National Backup center ensures the backup and security of major critical State applications in the event of a disaster.",
      availability: "High Availability",
      replication: "FO Replication",
      services_title: "Services Offered",
      s1_t: "Shared resources",
      s1_d: "Resource pooling for public institutions.",
      s2_t: "Dedicated backup",
      s2_d: "Customized platform exclusively dedicated.",
      s3_t: "Technical space rental",
      s3_d: "Clean room and secure fallback location.",
      s4_t: "Consulting & BCP",
      s4_d: "Elaboration of complete business continuity plans."
    },
    formation_page: {
      title: "Training & Certification",
      subtitle: "Training",
      p1: "Developing the digital skills of tomorrow's administration.",
      offer_title: "An Educational Offer of Excellence",
      offer_p1: "CNI certifies and trains administration executives every year on innovative themes: Big Data, Cloud Computing, Cyber-security and e-Gov.",
      offer_p2: "We have 7 equipped training rooms, a 200-seat amphitheater and a team of 20 certified expert trainers.",
      stats_trainees: "200+ Trainees/year",
      stats_diplomas: "Recognized diplomas",
      s1_t: "National applications",
      s1_d: "Training on INSAF, SDICA, etc.",
      s2_t: "Expertise seminars",
      s2_d: "Innovative ICT themes",
      s3_t: "Continuous Training",
      s3_d: "Promotion and career evolution",
      s4_t: "Library",
      s4_d: "1286 specialized ICT titles"
    },
    gestion_projets_page: {
      title: "Project Management",
      subtitle: "Project Steering",
      p1: "Steering and expertise for the success of your IT projects from end to end.",
      success_rate: "Success rate",
      projects_count: "Steered projects",
      delays: "Respect of deadlines",
      support: "Project support",
      moa_delegated_title: "Delegated Project Management",
      moa_delegated_p: "CNI takes charge of the entire project implementation according to the provisions regulating delegated MOA and national project steering.",
      moa_delegated_i1: "Strategic and operational steering",
      moa_delegated_i2: "Complete life cycle management",
      moa_delegated_i3: "Stakeholder coordination",
      moa_delegated_i4: "Reporting and budget monitoring",
      amoa_title: "Project Management Assistance",
      amoa_p: "CNI assists the client for the project implementation according to the contractual terms, offering end-to-end technical and organizational support.",
      amoa_i1: "Assistance in defining needs",
      amoa_i2: "Validation of deliverables and acceptance",
      amoa_i3: "Change management support",
      amoa_i4: "User training",
      process_title: "Our Steering Process",
      p_step1_t: "Scoping",
      p_step1_d: "Definition of objectives and scope",
      p_step2_t: "Planning",
      p_step2_d: "Elaboration of detailed project plan",
      p_step3_t: "Execution",
      p_step3_d: "Steering and coordination of teams",
      p_step4_t: "Control",
      p_step4_d: "Quality monitoring and milestone respect",
      p_step5_t: "Closing",
      p_step5_d: "Final acceptance and project assessment",
      types_title: "Types of Steered Projects",
      t1_t: "National Projects",
      t1_i1: "E-government",
      t1_i2: "Inter-ministerial systems",
      t1_i3: "Citizen platforms",
      t2_t: "Digital Transformation",
      t2_i1: "IS Modernization",
      t2_i2: "Dematerialization",
      t2_i3: "E-services portals",
      t3_t: "IT Infrastructure",
      t3_i1: "Data Centers",
      t3_i2: "Secure networks",
      t3_i3: "Hybrid cloud",
      cta_title: "Entrust us with your IT project",
      cta_p: "Benefit from our recognized expertise in steering strategic projects for the Tunisian administration.",
      cta_btn: "Contact us"
    },
    auth: {
      portal_name: "E-CNI Portal",
      portal_hub: "Digital Administration Hub",
      left_title: "CNI Services Portal",
      left_desc1: "Secure access to your administrative files.",
      left_desc2: "Public services available 24/7.",
      security_trust: "Security & Trust",
      instant_services: "Instant Services",
      title: "Login",
      subtitle: "Access your citizen or enterprise space",
      email_label: "Email Address",
      email_placeholder: "your@email.tn",
      pwd_label: "Password",
      pwd_placeholder: "••••••••",
      login_btn: "Login",
      forgot_pwd: "Forgot password?",
      demo_hint: "Demo: admin@cni.tn / admin123",
      copyright: "© 2026 National Center for Informatics - Tunisia",
      error_title: "Login Error",
      invalid_creds: "Invalid credentials.",
      lockout_msg: "Too many attempts. Blocked for 30s.",
      too_many_attempts: "Too many attempts"
    },
    dashboard: {
      title: "Dashboard",
      welcome: "Welcome,",
      overview: "Overview",
      users_mgmt: "User Management",
      messages: "Messages Received",
      content_mgmt: "Content Management",
      visibility: "Visibility Control",
      notifs: "Notifications",
      settings: "Settings",
      logout: "Logout",
      menu_title: "Main Menu",
      welcome_msg: "Select a module to get started",
      admin_tag: "ADMINISTRATOR",
      admin_panel_title: "Central Control Panel",
      admin_panel_desc: "You have full control over the portal's public information.",
      articles: "Articles & Blog",
      media: "Media Library",
      hero_mgr: "Home / Hero",
      services_mgr: "Our Services",
      news_mgr: "News",
      pending_requests: "Pending requests",
      active_users: "Active Users",
      rejected: "Rejected",
      approve: "APPROVE",
      reject: "REJECT",
      send_notif: "Send Notification",
      recipient: "Recipient",
      all_users: "All users",
      subject: "Subject",
      message: "Message",
      send: "Send",
      stats: {
        citizens: "Registered Citizens",
        pending: "Files to Validate",
        services: "Active Services",
        uptime: "System Uptime"
      },
      common: {
        add: "Add",
        delete: "Delete",
        edit: "Edit",
        save: "Save",
        cancel: "Cancel",
        title: "Title",
        subtitle: "Subtitle",
        description: "Description",
        url: "Image URL",
        cta_link: "Button Link (CTA)",
        date: "Date",
        category: "Category",
        author: "Author",
        status: "Status",
        published: "Published",
        draft: "Draft",
        actions: "Actions",
        save_all: "Save All",
        confirm_delete: "Are you sure you want to delete this item?",
        success_save: "Changes saved successfully!",
        no_data: "No items found.",
        add_slide: "Add Slide",
        delete_slide: "Delete this slide",
        add_service: "Add Service",
        add_news: "New News Item",
        add_media: "Add Media",
        add_article: "New Article",
        visible: "Visible",
        hidden: "Hidden",
        overview_stats: {
          visits: "Total Visits",
          services: "Active Services",
          uptime: "System Uptime"
        }
      }
    },
    docs_page: {
      title: "Documentation & Downloads",
      subtitle: "Access all official CNI documents.",
      search_placeholder: "Search for a document..."
    },
    tenders_page: {
      title: "Tenders & Public Markets",
      subtitle: "Check collaboration opportunities with CNI.",
      alert_title: "Alert Subscription",
      alert_desc: "Receive new tenders by email."
    },
    presentation_page: {
      title: "Presentation of CNI",
      breadcrumb_about: "ABOUT US",
      founded: "Established on December 30, 1975, the National Digital Center is a public non-administrative institution with legal personality and financial autonomy.",
      tutelle_title: "Tutelage & Sector",
      tutelle_desc: "CNI is an organization under the tutelage of the Minister of Communication Technologies, operating in the fields of information technology and communication.",
      cert_title: "Certification",
      cert_desc: "The center is proud to be ISO 9001 version 2015 certified, a guarantee of our commitment to quality and operational excellence."
    },
    missions_page: {
      title: "Missions of CNI",
      subtitle: "Main support for public administration structures in the realization, deployment, and exploitation of information systems.",
      items: [
        { title: "I/ Delegated Project Management", content: "Delegated project management and project steering." },
        { title: "II/ Studies & Consulting", content: "IS Audit, Opportunity Study, IT Master Plans (SDI), Assistance in evaluation of offers." },
        { title: "III/ Development", content: "Development and Maintenance of Information Systems, Training on developed IS." },
        { title: "IV/ Hosting", content: "Hosting of servers, applications, and data with or without operation." },
        { title: "V/ Backup & Continuity", content: "Ensuring business continuity in case of disaster, Business Continuity Plans (BCP)." },
        { title: "VI/ Training & Certification", content: "Training in new technologies, Certification paths, Training seminars, Skills transfer" },
        { title: "VII/ Deployment & Assistance", content: "Deployment of applications on-site or at CNI premises, assistance and user support." }
      ]
    },
    history_page: {
      title: "History & Evolution",
      subtitle: "Since 1975, CNI has been shaping Tunisia's digital landscape.",
      milestones: [
        { year: "1975", title: "Foundation", content: "Created by Law No. 75-83 as a Public Industrial and Commercial Establishment (EPIC)." },
        { year: "1992", title: "Training", content: "Institution of a training cycle for initiation to work in public administrations." },
        { year: "1997", title: "Reclassification", content: "Reclassified as a Public Non-Administrative Establishment (EPNA)." },
        { year: "2007", title: "New e-Gov Era", content: "New missions fixed by decree (e-Administration, MOA, RNIA, Backup Center)." }
      ],
      evolution_title: "Evolution of Missions",
      evolution_items: [
        "Certifying training for state personnel",
        "Implementation of e-Administration",
        "Management of RNIA and government Intranet",
        "Responsible for continuity via the Backup center",
        "Setting engineering standards"
      ]
    },
    consulting_page: {
      title: "Studies & Consulting",
      subtitle: "Recognized expertise to audit, plan, and secure your information systems.",
      stats: [
        { label: "Years of experience" },
        { label: "Projects completed" },
        { label: "Satisfaction rate" },
        { label: "Support available" }
      ],
      isi_title: "Information Systems Engineering",
      isi_items: [
        "Risk analysis and mitigation plan",
        "Opportunity study and preliminary study",
        "In-depth organizational study",
        "Development of IT Master Plans (SDI)",
        "Assistance in tender evaluation"
      ],
      ns_title: "Networks & Security",
      ns_items: [
        "ISO 27001 compliance",
        "Network study and secure architectures",
        "Assistance in reception and installation",
        "Development of network specifications",
        "Advanced technical advice and opinions"
      ],
      meth_title: "Our Methodology",
      meth_steps: [
        { title: "Analysis", desc: "Complete diagnosis of the existing" },
        { title: "Design", desc: "Development of tailored solutions" },
        { title: "Deployment", desc: "Progressive implementation" },
        { title: "Follow-up", desc: "Continuous support and knowledge transfer" }
      ],
      quote: "Anticipating and accompanying your technological challenges of tomorrow.",
      cta_title: "Ready to launch your project?",
      cta_desc: "Our experts are at your disposal to study your needs and suggest tailored solutions.",
      cta_btn: "Contact Us"
    },
    hosting_page: {
      title: "Hosting & Data Center",
      subtitle: "A secure and high-performance infrastructure for your critical applications.",
      stats: [
        { label: "Availability" },
        { label: "Active servers" },
        { label: "Connected stations" },
        { label: "24/7 Monitoring" }
      ],
      infra_title: "State-of-the-art Infrastructure",
      infra_p1: "CNI has a Data Center dedicated to the State, managing over 50 active servers and approximately 4500 connected workstations across the country.",
      infra_p2: "Our services rely on multi-source technological platforms, integrating proprietary software and Open Source environments.",
      key_services: [
        { title: "Physical Hosting", desc: "Dedicated servers and secure colocation" },
        { title: "Application Hosting", desc: "Private cloud and web platforms" },
        { title: "Data Management", desc: "High availability databases" },
        { title: "Backup & Replication", desc: "Asynchronous replication solutions" },
        { title: "24/7 Monitoring", desc: "Proactive surveillance and alerts" }
      ],
      security_title: "Security & Compliance",
      security_cats: [
        { title: "Sécurité Physique", items: ["Biometric access control", "24/7 video surveillance", "Advanced fire detection", "Power redundancy (UPS)"] },
        { title: "Sécurité Logique", items: ["Next-generation firewalls", "IDS/IPS active", "Data encryption", "Regular security audits"] },
        { title: "Conformité", items: ["ISO 27001 Certified", "GDPR Compliant", "SOC 2 Type II", "Government standards"] }
      ],
      cta_title: "Host your applications with peace of mind",
      cta_desc: "Benefit from a Tier III certified infrastructure with maximum availability guarantees.",
      cta_btn: "Request Hosting"
    },
    development_page: {
      title: "Engineering & Development",
      subtitle: "Custom solutions, high-performance e-services, and m-services for the administration.",
      stats: [
        { label: "Developed applications" },
        { label: "Active users" },
        { label: "Availability" },
        { label: "Certification" }
      ],
      tech_title: "Environments & Technologies",
      tech_desc: "CNI masters various environments, ensuring agility and durability of solutions.",
      tech_os: "Open Source",
      tech_ms: "Microsoft",
      grid_items: [
        { title: "E-Services", desc: "Secure web portals" },
        { title: "M-Services", desc: "Native mobile applications" },
        { title: "DB Expertise", desc: "Optimized databases" },
        { title: "Full-Stack", desc: "End-to-end engineering" }
      ],
      projects_title: "Project Examples",
      projects: [
        { title: "e-Gov Portals", desc: "Online service platforms for citizens and businesses" },
        { title: "Business Applications", desc: "Integrated management systems for ministries" },
        { title: "M-Administration", desc: "Native iOS/Android apps for public services" }
      ],
      meth_title: "Development Methodology",
      meth_items: [
        { title: "Agile/Scrum", desc: "Iterative cycles, regular deliveries" },
        { title: "DevSecOps", desc: "Security integrated from design" },
        { title: "CI/CD", desc: "Continuous integration and deployment" },
        { title: "Quality Assurance", desc: "Automated testing and validation" }
      ],
      cta_title: "Let's develop your solutions together",
      cta_desc: "Transform your ideas into high-performance applications with our technical expertise.",
      cta_btn: "Request a Quote"
    },
    deployment_page: {
      title: "Deployment & Assistance",
      subtitle: "Supporting users for optimal use of administrative solutions.",
      ateliers_title: "Deployment Workshops",
      ateliers: [
        { title: "National Applications", list: "INSAF, ADEB, RACHED, SIGER, AMEN" },
        { title: "Common Applications (SDICA)", list: "MANKOULET, MAKHZOUN, SYGEC, GESPARC" },
        { title: "Regional Applications", list: "MADANIA, GRB, Taxe Locative, IGEBI" }
      ],
      support_title: "Service & Assistance Center",
      support_p1: "CNI has established a service center based on ISO 9001:2008 and ITIL V3 standards for consistent service quality.",
      support_items: ["Hosting", "Networks", "Training", "Project Implementation"]
    }
  },
  ar: {
    dir: 'rtl',
    common: {
      more: "اكتشف المزيد",
      download: "تحميل",
      consult: "اطلاع",
      contact_us: "اتصل بنا",
      back: "رجوع",
      search: "بحث",
      all: "الكل",
      read_more: "اقرأ المزيد",
      open: "مفتوح",
      closed: "مغلق",
      date_limit: "التاريخ الأقصى",
      type: "النوع",
      partners_title: "شركاؤنا الاستراتيجيون",
      localization: "الموقع",
      scan: "مسح"
    },
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      documents: "الوثائق",
      tenders: "طلبات العروض",
      contact: "اتصل بنا",
      international: "دولي",
      login: "تسجيل الدخول",
      dashboard: "فضاءي"
    },
    ui: {
      partners_title: "شركاؤنا المؤسساتيون",
      tech_support: "مركز الدعم الفني للمركز الوطني للإعلامية",
      tech_support_desc: "نحن في خدمتكم 24/7",
      hotline: "الخط الساخن المباشر",
      error_title: "عذراً! حدث خطأ ما",
      error_reset: "إعادة ضبط البوابة",
      error_message: "خطأ في عرض المكون. البيانات المحلية تالفة."
    },
    hero: {
      badge: "50 سنة من الخبرة والتميز",
      title: "المركز الوطني للإعلامية",
      subtitle: "في خدمة الإدارة والمواطن التونسي منذ سنة 1975.",
      cta_services: "خدماتنا",
      cta_more: "اكتشف المزيد"
    },
    about_sec: {
      title: "حول المركز الوطني للإعلامية",
      p1: "تأسس المركز الوطني للإعلامية عام 1975، وهو مؤسسة عمومية تحت إشراف وزارة تكنولوجيات الاتصال.",
      p2: "يرافق المركز الوزارات والمؤسسات العمومية في مسار تحولها الرقمي.",
      stats: {
        years: "سنة من الخبرة",
        projects: "مشروع منجز",
        experts: "خبير مؤهل",
        quality: "شهادة الجودة"
      }
    },
    services_sec: {
      title: "خدماتنا",
      subtitle: "يقدم المركز مجموعة متكاملة من الخدمات الإعلامية لتحديث الإدارة التونسية.",
      new_service: "خدمة جديدة",
      quote: "نبتكر اليوم لإدارة الغد.",
      cta: "طلب عرض أسعار مخصص",
      cta_desc: "هل أنت إدارة أو مؤسسة عمومية؟ اتصل بخبرائنا.",
      contact_btn: "استمارة الاتصال"
    },
    services_page: {
      title: "الخدمات",
      subtitle: "الخدمات الوطنية",
      hero_title: "الخبرة في خدمة الإدارة الإلكترونية",
      quote: "نبتكر اليوم لإدارة الغد.",
      cta: "طلب عرض أسعار مخصص",
      cta_desc: "هل أنت إدارة أو مؤسسة عامة؟ اتصل بخبرائنا.",
      contact_btn: "استمارة الاتصال",
      reply_delay: "الرد في غضون 48 ساعة",
      confidentiality: "سرية مضمونة",
      categories: {
        conseil: {
          title: "الاستشارة والمرافقة",
          items: [
            "دراسات المخططات المديرية للإعلامية",
            "تدقيق نظم المعلومات",
            "المرافقة للتحول الرقمي",
            "الخبرة الفنية والتكنولوجية"
          ]
        },
        ingenierie: {
          title: "هندسة البرمجيات",
          items: [
            "تطوير حلول الإدارة الإلكترونية",
            "الصيانة التطبيقية والتطويرية",
            "دمج الحلول المهنية",
            "تطوير تطبيقات الجوال"
          ]
        },
        amo: {
          title: "متابعة المشاريع",
          items: [
            "مساعدة صاحب المشروع (AMOA)",
            "إدارة جودة المشاريع",
            "تنسيق العمليات الفنية",
            "التخطيط والمتابعة"
          ]
        },
        infrastructure: {
          title: "البنية التحتية والسحابية",
          items: [
            "الاستضافة في السحابة الوطنية (G-Cloud)",
            "خدمات السكن والإيواء",
            "إدارة منصات البريد الإلكتروني",
            "إدارة قواعد البيانات"
          ]
        },
        securite: {
          title: "الأمن والشبكات",
          items: [
            "تركيز مركز عمليات الأمن (SOC)",
            "إدارة الشبكات المترابطة",
            "الإشهاد والمطابقة ISO 27001",
            "اختبارات الاختراق والضعف"
          ]
        },
        continuite: {
          title: "استمرارية النشاط",
          items: [
            "تخطيط استمرارية الأعمال (PCA)",
            "تخطيط التعافي من الكوارث (PRA)",
            "النسخ الاحتياطي في الموقع وخارجه",
            "اختبارات التعافي الدورية"
          ]
        },
        deploiement: {
          title: "النشر والمساعدة",
          items: [
            "نشر التطبيقات الوطنية",
            "المكتب المساعدة التقنية",
            "المرافقة الميدانية للمستخدمين",
            "إدارة الحظيرة المعلوماتية"
          ]
        },
        formation: {
          title: "التكوين والإشهاد",
          items: [
            "تكوين في التكنولوجيات الحديثة",
            "دورات إشهادية متخصصة",
            "تنظيم ندوات تكوينية",
            "مركز امتحانات معتمد"
          ]
        },
        intranet: {
          title: "الخدمات الداخلية والتعاونية",
          items: [
            "بوابة الخدمات (Portlets)",
            "البريد الإلكتروني والأجندة المشتركة",
            "المراسلة الفورية والتبادل",
            "التخزين السحابي ومشاركة الملفات",
            "المدونات والشبكة الاجتماعية الداخلية",
            "إدارة الهوية (LDAP/SSO)"
          ]
        }
      }
    },
    news_sec: {
      title: "آخر الأخبار",
      subtitle: "ابق على اطلاع بآخر أخبار وإعلانات المركز الوطني للإعلامية.",
      all_news: "عرض كل الأخبار"
    },
    footer: {
      address: "17 نهج بلحسن بن شعبان، تونس",
      copyright: "© 2025 المركز الوطني للإعلامية. كل الحقوق محفوظة.",
      quick_links: "روابط سريعة",
      useful_links: "روابط مفيدة",
      dedicated_spaces: "فضاءات مخصصة",
      resp_formation: "مسؤول التكوين",
      resp_comm: "مسؤول الاتصال",
      certifications: "شهادات الجودة",
      follow: "تابعنا",
      slogan: "رائد السيادة الرقمية",
      description: "المؤسسة الوطنية المرجعية المخصصة لتنفيذ الاستراتيجيات الرقمية والسيادة المعلوماتية للدولة التونسية.",
      republic: "الجمهورية التونسية",
      privacy: "الخصوصية",
      accessibility: "النفاذ",
      presence: "الحضور والنفاذ",
      resources: "الموارد",
      qr_title: "الهوية الرقمية للمركز",
      qr_desc: "امسح الرمز للوصول السريع إلى خدماتنا الرقمية.",
      iso_desc: "معتمد لجودة الخدمات والتميز التشغيلي."
    },
    resources_page: {
      title: "مواردنا",
      subtitle: "رأس المال التكنولوجي",
      p1: "وسائل بشرية وتكنولوجية متميزة في خدمة الدولة.",
      human_title: "رأس المال البشري",
      experts_count: "232 خبيرًا مؤهلاً",
      experts_p: "مهندسون ومستشارون ومصممون وفنيون متخصصون يتمتعون بإتقان تام لأحدث أدوات تكنولوجيا المعلومات والاتصال.",
      experts_cert: "موظفون معتمدون PMP و ITIL و ISO وخبراء تطوير (Java ، أمن ، شبكات).",
      engineers: "مهندسون",
      certified: "خبراء معتمدون",
      infra_title: "البنية التحتية لتكنولوجيا المعلومات",
      infra_desc: "مركز بيانات وطني يضم ما يقرب من 50 خادمًا ونظام تخزين يدير حوالي 30 قاعدة بيانات وطنية.",
      security_title: "الأمن والنسخ الاحتياطي",
      security_desc: "مركز نسخ احتياطي وطني يقع خارج تونس الكبرى لضمان استمرارية خدمات الدولة.",
      env_title: "البيئة",
      env_desc: "مدرج يتسع لـ 200 مقعد ومكتبة متخصصة و 7 قاعات تدريب مجهزة بأحدث التقنيات."
    },
    continuite_page: {
      title: "استمرارية النشاط والنسخ الاحتياطي",
      subtitle: "النسخ الاحتياطي الوطني",
      p1: "المركز الوطني للنسخ الاحتياطي: ضمان المرونة لأنظمة الدولة.",
      hist_title: "التاريخ والمهمة",
      hist_p: "تم إطلاق مركز النسخ الاحتياطي الوطني في عام 2006 بدعم من البنك الدولي ، وهو يضمن حماية وأمن التطبيقات الحيوية الكبرى للدولة في حالة حدوث كارثة.",
      availability: "توفر عالٍ",
      replication: "نسخ الألياف البصرية",
      services_title: "الخدمات المقدمة",
      s1_t: "الإغاثة المشتركة",
      s1_d: "تجميع الموارد للمؤسسات العامة.",
      s2_t: "الإغاثة المخصصة",
      s2_d: "منصة مخصصة وحصرية.",
      s3_t: "تأجير المساحات التقنية",
      s3_d: "غرفة نظيفة وموقع بديل آمن.",
      s4_t: "الاستشارة وخطة استمرارية النشاط",
      s4_d: "إعداد خطط كاملة لاستمرارية النشاط."
    },
    formation_page: {
      title: "التكوين والإشهاد",
      subtitle: "تكوين",
      p1: "تطوير المهارات الرقمية لإدارة الغد.",
      offer_title: "عرض بيداغوجي متميز",
      offer_p1: "يقوم المركز سنوياً بتكوين وإشهاد إطارات الإدارة في مواضيع مبتكرة: البيانات الضخمة ، الحوسبة السحابية ، الأمن السيبراني والإدارة الإلكترونية.",
      offer_p2: "نمتلك 7 قاعات تكوين مجهزة ، ومدرجاً يتسع لـ 200 مقعد وفريقاً من 20 خبيراً مكوناً معتمداً.",
      stats_trainees: "أكثر من 200 متدرب سنوياً",
      stats_diplomas: "شهادات معترف بها",
      s1_t: "التطبيقات الوطنية",
      s1_d: "التكوين على منظومات إنصاف ، سديكا ، إلخ.",
      s2_t: "ندوات الخبرة",
      s2_d: "مواضيع تكنولوجيا المعلومات والاتصال المبتكرة",
      s3_t: "التكوين المستمر",
      s3_d: "الترقية والتطور المهني",
      s4_t: "المكتبة",
      s4_d: "1286 عنواناً متخصصاً في تكنولوجيا المعلومات"
    },
    gestion_projets_page: {
      title: "صاحب المشروع",
      subtitle: "قيادة المشاريع",
      p1: "القيادة والخبرة لنجاح مشاريع تكنولوجيا المعلومات الخاصة بك من البداية إلى النهاية.",
      success_rate: "نسبة النجاح",
      projects_count: "المشاريع التي تمت قيادتها",
      delays: "احترام المواعيد النهائية",
      support: "دعم المشروع",
      moa_delegated_title: "نيابة صاحب المشروع",
      moa_delegated_p: "يتولى المركز مسؤولية تنفيذ المشروع بالكامل وفقاً للأحكام التي تنظم نيابة صاحب المشروع وقيادة المشاريع الوطنية.",
      moa_delegated_i1: "القيادة الاستراتيجية والتشغيلية",
      moa_delegated_i2: "الإدارة الكاملة لدورة حياة المشروع",
      moa_delegated_i3: "تنسيق أصحاب المصلحة",
      moa_delegated_i4: "التقارير ومراقبة الميزانية",
      amoa_title: "المساعدة في قيادة المشروع",
      amoa_p: "يساعد المركز العميل في تنفيذ المشروع وفقاً للشروط التعاقدية ، ويقدم دعماً تقنياً وتنظيمياً شاملاً.",
      amoa_i1: "المساعدة في تحديد الاحتياجات",
      amoa_i2: "التحقق من المخرجات والاستلام",
      amoa_i3: "مرافقة التغيير",
      amoa_i4: "تكوين المستخدمين",
      process_title: "عملية القيادة لدينا",
      p_step1_t: "التأطير",
      p_step1_d: "تحديد الأهداف والنطاق",
      p_step2_t: "التخطيط",
      p_step2_d: "إعداد خطة المشروع التفصيلية",
      p_step3_t: "التنفيذ",
      p_step3_d: "قيادة وتنسيق الفرق",
      p_step4_t: "الرقابة",
      p_step4_d: "مراقبة الجودة واحترام المواعيد",
      p_step5_t: "الإغلاق",
      p_step5_d: "الاستلام النهائي وحصيلة المشروع",
      types_title: "أنواع المشاريع التي نقودها",
      t1_t: "المشاريع الوطنية",
      t1_i1: "الإدارة الإلكترونية",
      t1_i2: "المنظومات المشتركة بين الوزارات",
      t1_i3: "منصات المواطنين",
      t2_t: "التحول الرقمي",
      t2_i1: "تحديث نظم المعلومات",
      t2_i2: "رقمنة الإجراءات",
      t2_i3: "بوابات الخدمات الإلكترونية",
      t3_t: "البنية التحتية لتكنولوجيا المعلومات",
      t3_i1: "مراكز البيانات",
      t3_i2: "الشبكات المؤمنة",
      t3_i3: "السحابة الهجينة",
      cta_title: "أوكل إلينا مشروع تكنولوجيا المعلومات الخاص بك",
      cta_p: "استفد من خبرتنا المعترف بها في قيادة المشاريع الاستراتيجية للإدارة التونسية.",
      cta_btn: "اتصل بنا"
    },
    auth: {
      portal_name: "بوابة الإعلامية",
      portal_hub: "قطب الإدارة الرقمية",
      left_title: "بوابة خدمات المركز الوطني للإعلامية",
      left_desc1: "وصول آمن إلى ملفاتك الإدارية.",
      left_desc2: "خدمات عمومية متاحة على مدار الساعة.",
      security_trust: "أمان وثقة",
      instant_services: "خدمات فورية",
      title: "تسجيل الدخول",
      subtitle: "الولوج إلى فضاء المواطن أو المؤسسة",
      email_label: "البريد الإلكتروني",
      email_placeholder: "email@example.tn",
      pwd_label: "كلمة السر",
      pwd_placeholder: "••••••••",
      login_btn: "دخول",
      forgot_pwd: "نسيت كلمة السر؟",
      demo_hint: "تجربة: admin@cni.tn / admin123",
      copyright: "© 2026 المركز الوطني للإعلامية - تونس",
      error_title: "خطأ في الدخول",
      invalid_creds: "بيانات الاعتماد غير صالحة.",
      lockout_msg: "محاولات كثيرة جدا. تم الحظر لمدة 30 ثانية.",
      too_many_attempts: "محاولات كثيرة جدا"
    },
    dashboard: {
      title: "لوحة التحكم",
      welcome: "مرحباً،",
      overview: "نظرة عامة",
      users_mgmt: "إدارة المستخدمين",
      messages: "الرسائل الواردة",
      content_mgmt: "إدارة المحتوى",
      visibility: "التحكم في الظهور",
      notifs: "الإشعارات",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      menu_title: "القائمة الرئيسية",
      welcome_msg: "اختر وحدة للبدء",
      admin_tag: "مسؤول النظام",
      admin_panel_title: "لوحة التحكم المركزية",
      admin_panel_desc: "لديك تحكم كامل في المعلومات العامة للبوابة.",
      articles: "المقالات والمدونة",
      media: "المكتبة الإعلامية",
      hero_mgr: "الرئيسية / البانر",
      services_mgr: "خدماتنا",
      news_mgr: "آخر الأخبار",
      pending_requests: "طلبات قيد الانتظار",
      active_users: "المستخدمون النشطون",
      rejected: "مرفوض",
      approve: "قبول",
      reject: "رفض",
      send_notif: "إرسال إشعار",
      recipient: "المستلم",
      all_users: "جميع المستخدمين",
      subject: "الموضوع",
      message: "الرسالة",
      send: "إرسال",
      stats: {
        citizens: "المواطنون المسجلون",
        pending: "ملفات في انتظار التثبت",
        services: "الخدمات النشطة",
        uptime: "توفر النظام"
      },
      common: {
        add: "إضافة",
        delete: "حذف",
        edit: "تعديل",
        save: "حفظ",
        cancel: "إلغاء",
        title: "العنوان",
        subtitle: "العنوان الفرعي",
        description: "الوصف",
        url: "رابط الصورة",
        cta_link: "رابط الزر",
        date: "التاريخ",
        category: "الفئة",
        author: "الكاتب",
        status: "الحالة",
        published: "منشور",
        draft: "مسودة",
        actions: "إجراءات",
        save_all: "حفظ الكل",
        confirm_delete: "هل أنت متأكد من حذف هذا العنصر؟",
        success_save: "تم حفظ التغييرات بنجاح!",
        no_data: "لا توجد عناصر.",
        add_slide: "إضافة شريحة",
        delete_slide: "حذف هذه الشريحة",
        add_service: "إضافة خدمة",
        add_news: "إضافة خبر",
        add_media: "إضافة ميديا",
        add_article: "إضافة مقال",
        visible: "مرئي",
        hidden: "مخفي",
        overview_stats: {
          visits: "إجمالي الزيارات",
          services: "الخدمات النشطة",
          uptime: "جاهزية النظام"
        }
      }
    },

    docs_page: {
      title: "الوثائق والتحميل",
      subtitle: "الوصول إلى جميع الوثائق الرسمية للمركز.",
      search_placeholder: "بحث عن وثيقة..."
    },
    tenders_page: {
      title: "طلبات العروض والصفقات العمومية",
      subtitle: "اطلع على فرص التعاون مع المركز.",
      alert_title: "الاشتراك في التنبيهات",
      alert_desc: "تلقي طلبات العروض الجديدة عبر البريد الإلكتروني."
    },
    presentation_page: {
      title: "عرض المركز",
      breadcrumb_about: "حول المركز",
      founded: "تأسس المركز الوطني للإعلامية في 30 ديسمبر 1975، وهو مؤسسة عمومية ذات صبغة غير إدارية تتمتع بالشخصية المدنية والاستقلال المالي.",
      tutelle_title: "الإشراف والقطاع",
      tutelle_desc: "المركز مؤسسة تخضع لإشراف وزير تكنولوجيات الاتصال، وتنشط في مجالات قطاع الإعلامية وتكنولوجيات الاتصال.",
      cert_title: "شهادة الجودة",
      cert_desc: "يفخر المركز بحصوله على شهادة ISO 9001 إصدار 2015، وهي ضمان لالتزامنا بالجودة والتميز التشغيلي."
    },
    missions_page: {
      title: "مهام المركز",
      subtitle: "الداعم الأساسي للهياكل العمومية للإدارة في إنجاز ونشر واستغلال نظم المعلومات.",
      items: [
        { title: "أولاً/ صاحب المشروع المفوض", content: "صاحبة المشروع المفوضة وقيادة المشاريع." },
        { title: "ثانياً/ دراسات واستشارات", content: "تدقيق نظم المعلومات، دراسة الجدوى، المخططات المديرية للإعلامية، المساعدة في فرز العروض." },
        { title: "ثالثاً/ تطوير البرمجيات", content: "تطوير وصيانة نظم المعلومات، التكوين على نظم المعلومات المطورة." },
        { title: "رابعاً/ الاستضافة", content: "استضافة الخوادم والتطبيقات والبيانات مع أو بدون استغلال." },
        { title: "خامساً/ تواصل النشاط", content: "ضمان استمرارية العمل في حالة حدوث كوارث، مخططات استمرارية العمل (PCA)." },
        { title: "سادساً/ التكوين والشهائد", content: "التكوين على التطبيقات الوطنية، ندوات الخبرة، التكوين الإشهادي." },
        { title: "سابعاً/ النشر والمساعدة", content: "نشر التطبيقات في المواقع أو في مقرات المركز، المساعدة ومرافقة المستخدمين." }
      ]
    },
    history_page: {
      title: "التاريخ والتطور",
      subtitle: "منذ عام 1975، يساهم المركز الوطني للإعلامية في صياغة المشهد الرقمي في تونس.",
      milestones: [
        { year: "1975", title: "التأسيس", content: "أحدث بمقتضى القانون عدد 75-83 كمؤسسة عمومية ذات صبغة صناعية وتجارية (EPIC)." },
        { year: "1992", title: "التكوين", content: "إحداث دورة تكوينية للمبادرة بالعمل في الإدارات العمومية." },
        { year: "1997", title: "إعادة التصنيف", content: "إعادة تصنيفه كمؤسسة عمومية ذات صبغة غير إدارية (EPNA)." },
        { year: "2007", title: "عهد جديد للإدارة الإلكترونية", content: "مهام جديدة محددة بمقتضى أمر (الإدارة الإلكترونية، صاحب المشروع، الشبكة الوطنية المندمجة للإدارة، مركز تواصل النشاط)." }
      ],
      evolution_title: "تطور المهام",
      evolution_items: [
        "تكوين إشهادي لفائدة أعوان الدولة",
        "تنفيذ الإدارة الإلكترونية",
        "التصرف في الشبكة الوطنية المندمجة للإدارة والشبكة الداخلية للحكومة",
        "مسؤول عن تواصل النشاط من خلال مركز تواصل النشاط",
        "ضبط معايير الهندسة"
      ]
    },
    consulting_page: {
      title: "دراسات واستشارات",
      subtitle: "خبرة معترف بها لتدقيق وتخطيط وتأمين نظم المعلومات الخاصة بكم.",
      stats: [
        { label: "سنوات من الخبرة" },
        { label: "مشروع منجز" },
        { label: "نسبة الرضا" },
        { label: "الدعم المتاح" }
      ],
      isi_title: "نظم المعلومات",
      isi_items: [
        "تحليل المخاطر وخطة التخفيف",
        "دراسة الجدوى والدراسة الأولية",
        "دراسة تنظيمية متعمقة",
        "إعداد المخططات المديرية للإعلامية (SDI)",
        "المساعدة في فرز العروض"
      ],
      ns_title: "الشبكات والأمن",
      ns_items: [
        "الامتثال لمعايير ISO 27001",
        "دراسة الشبكات والهندسة الآمنة",
        "المساعدة في الاستلام والتركيب",
        "إعداد كراسات الشروط الخاصة بالشبكات",
        "استشارات وآراء فنية متقدمة"
      ],
      meth_title: "منهجيتنا",
      meth_steps: [
        { title: "التحليل", desc: "تشخيص كامل للوضع الحالي" },
        { title: "التصميم", desc: "إعداد حلول مناسبة" },
        { title: "التنفيذ", desc: "التنفيذ التدريجي" },
        { title: "المتابعة", desc: "مرافقة مستمرة" }
      ],
      quote: "استباق ومرافقة تحدياتكم التكنولوجية في المستقبل.",
      cta_title: "هل أنت مستعد لبدء مشروعك؟",
      cta_desc: "فريق خبرائنا على ذمتكم لدراسة احتياجاتكم واقتراح حلول مصممة خصيصاً لكم.",
      cta_btn: "اتصل بنا"
    },
    hosting_page: {
      title: "الاستضافة ومركز البيانات",
      subtitle: "بنية تحتية آمنة وفعالة للتطبيقات الحكومية الحساسة.",
      stats: [
        { label: "توفر مضمون" },
        { label: "خوادم فعالة" },
        { label: "محطات متصلة" },
        { label: "مراقبة مستمرة" }
      ],
      infra_title: "بنية تحتية متطورة",
      infra_p1: "يمتلك المركز الوطني للإعلامية مركز بيانات مخصصاً للدولة، يدير أكثر من 50 خادماً فعالاً وحوالي 4500 محطة عمل متصلة في جميع أنحاء التراب التونسي.",
      infra_p2: "تعتمد خدماتنا على منصات تكنولوجية متعددة المصادر، تدمج البرمجيات الملكية والبيئات مفتوحة المصدر لضمان المرونة والتوافق.",
      key_services: [
        { title: "استضافة مادية", desc: "خوادم مخصصة وإيواء آمن" },
        { title: "استضافة تطبيقات", desc: "سحابة خاصة ومنصات ويب" },
        { title: "إدارة البيانات", desc: "قواعد بيانات ذات توفر عالٍ" },
        { title: "نسخ احتياطي متماثل", desc: "حلول نسخ متماثل غير متزامن" },
        { title: "مراقبة 24/7", desc: "مراقبة استباقية وتنبيهات" }
      ],
      security_title: "الأمن والامتثال",
      security_cats: [
        { title: "الأمن المادي", items: ["مراقبة الدخول بالبصمة", "مراقبة 24/7", "كشف متقدم عن الحرائق", "مزود طاقة مؤمن (UPS)"] },
        { title: "الأمن المنطقي", items: ["جدار حماية من الجيل الجديد", "أنظمة كشف ومنع التسلل النشطة", "تشفير البيانات", "تدقيق أمني منتظم"] },
        { title: "الامتثال", items: ["شهادة ISO 27001", "متوافق مع GDPR", "SOC 2 Type II", "المعايير الحكومية"] }
      ],
      cta_title: "استضف تطبيقاتك بكل أمان",
      cta_desc: "استفد من بنية تحتية حكومية معتمدة من فئة Tier III مع ضمانات قصوى للتوفر والأمن.",
      cta_btn: "طلب استضافة"
    },
    development_page: {
      title: "الهندسة والتطوير",
      subtitle: "حلول مصممة خصيصاً، خدمات إلكترونية وخدمات جوالة فعالة للإدارة التونسية.",
      stats: [
        { label: "تطبيقات مطورة" },
        { label: "مستخدم نشط" },
        { label: "التوفر" },
        { label: "شهادة الجودة" }
      ],
      tech_title: "البيئات والتكنولوجيات",
      tech_desc: "يمتلك المركز الوطني للإعلامية مهارات معتمدة في بيئات متعددة، سواء كانت مفتوحة المصدر أو مملوكة، مما يضمن الرشاقة والاستمرارية.",
      tech_os: "مفتوح المصدر",
      tech_ms: "مايكروسوفت",
      grid_items: [
        { title: "خدمات إلكترونية", desc: "بوابات ويب آمنة" },
        { title: "خدمات جوالة", desc: "تطبيقات محمولة أصلية" },
        { title: "خبير قواعد بيانات", desc: "قواعد بيانات محسنة" },
        { title: "تطوير شامل", desc: "هندسة كاملة" }
      ],
      projects_title: "أمثلة لمشاريع منجزة",
      projects: [
        { title: "بوابات الحكومة الإلكترونية", desc: "منصات خدمات عبر الإنترنت للمواطنين والشركات" },
        { title: "تطبيقات مهنية", desc: "نظم تصرف مدمجة للإدارات" },
        { title: "تطبيقات جوالة", desc: "تطبيقات أصلية iOS/Android للمرافق العمومية" }
      ],
      meth_title: "منهجية التطوير",
      meth_items: [
        { title: "Agile/Scrum", desc: "دورات تطوير تكرارية، تسليمات منتظمة" },
        { title: "DevSecOps", desc: "أمن مدمج منذ بداية التطوير" },
        { title: "CI/CD", desc: "تكامل ونشر مستمر" },
        { title: "ضمان الجودة", desc: "اختبارات آلية ومصادقة" }
      ],
      cta_title: "لنطور معاً حلول برمجية",
      cta_desc: "حول أفكارك إلى تطبيقات فعالة وآمنة بفضل خبرتنا الفنية.",
      cta_btn: "طلب عرض أسعار"
    },
    deployment_page: {
      title: "النشر والمساعدة",
      subtitle: "مرافقة المستخدمين للاستغلال الأمثل للحلول الإدارية.",
      ateliers_title: "ورشات النشر",
      ateliers: [
        { title: "التطبيقات الوطنية", list: "INSAF, ADEB, RACHED, SIGER, AMEN" },
        { title: "التطبيقات المشتركة (SDICA)", list: "MANKOULET, MAKHZOUN, SYGEC, GESPARC" },
        { title: "التطبيقات الجهوية", list: "MADANIA, GRB, Taxe Locative, IGEBI" }
      ],
      support_title: "مركز الخدمات والمساعدة",
      support_p1: "أنشأ المركز الوطني للإعلامية مركز خدمات يعتمد على معايير ISO 9001:2008 ومرجع ITIL V3 لضمان جودة خدمة مستمرة.",
      support_items: ["الاستضافة", "الشبكات", "التكوين", "إنجاز المشاريع"]
    },
    contact_page: {
      title: "اتصل بخبرائنا",
      subtitle: "نحن على ذمتكم لمرافقتكم في مشاريعكم الرقمية.",
      directory: "دليل الهاتف المفيد",
      form_name: "الاسم الكامل",
      form_email: "البريد الإلكتروني",
      form_subject: "موضوع الرسالة",
      form_msg: "رسالتكم",
      form_send: "إرسال الرسالة"
    }
  }
};

