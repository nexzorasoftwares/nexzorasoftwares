export type Language = 'en' | 'it';

export interface TranslationSchema {
  nav: {
    home: string;
    services: string;
    work: string;
    about: string;
    contact: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    cta: string;
  };
  sectors: {
    residential: string;
    commercial: string;
    marine: string;
    residentialDesc: string;
    commercialDesc: string;
    marineDesc: string;
  };
  craft: {
    headingLine1: string;
    headingLine2: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
  };
  work: {
    headingLine1: string;
    headingLine2: string;
    viewAll: string;
    viewProject: string;
    backToWork: string;
    allSectors: string;
    locationLabel: string;
    sectorLabel: string;
    yearLabel: string;
    scopeLabel: string;
    materialsLabel: string;
    artisanRegionLabel: string;
  };
  complexity: {
    headingLine1: string;
    headingLine2: string;
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  milan: {
    headingLine1: string;
    headingLine2: string;
    p1: string;
    p2: string;
    p3: string;
    paoloRole: string;
    mauroRole: string;
  };
  cta: {
    headingLine1: string;
    headingLine2: string;
    button: string;
  };
  footer: {
    tagline: string;
    menu: string;
    legal: string;
    social: string;
    privacy: string;
    cookies: string;
    copyright: string;
    credit: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    company: string;
    sector: string;
    timeline: string;
    message: string;
    submit: string;
    submittedTitle: string;
    submittedDesc: string;
    another: string;
    milanoOffice: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    intro: string;
    deliverables: string;
    heroIdea: string;
    heroMasterpiece: string;
    categoriesTitle1: string;
    categoriesTitle2: string;
    categoriesSub: string;
    categories: { id: string; label: string }[];
    workflow: { num: string; title: string; desc: string }[];
    atelierBannerText: string;
    contextsTitle1: string;
    contextsTitle2: string;
    contexts: { id: string; title: string; desc: string }[];
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    intro: string;
    pillarsTitle: string;
    pillars: { title: string; desc: string }[];
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Our Work',
      about: 'About',
      contact: 'CONTACT',
    },
    hero: {
      badge: 'Engineered for Scale',
      titleLine1: 'THE POETRY OF CODE &',
      titleLine2: 'THE ENGINEERING OF CRAFT',
      subtitle:
        'We turn ambitious product visions into resilient digital platforms engineered by senior software architects.',
      cta: 'START A PROJECT',
    },
    sectors: {
      residential: 'SAAS & WEB',
      commercial: 'ENTERPRISE CLOUD',
      marine: 'MOBILE & AI',
      residentialDesc:
        'High-craft web applications, multi-tenant SaaS products, and interactive customer portals built for speed.',
      commercialDesc:
        'Mission-critical enterprise platforms, cloud-native microservices, and automated data infrastructure.',
      marineDesc:
        'Native & cross-platform mobile apps powered by intelligent AI workflows and real-time telemetry.',
    },
    craft: {
      headingLine1: 'CONNECTION TO',
      headingLine2: 'CODE AND PRECISION',
      card1Title: 'Modern architecture from cloud to edge',
      card1Desc:
        'We engineer distributed software across specialized cloud hubs and edge networks, pairing modern UI craft with battle-tested reliability, low latency, and clean scalability.',
      card2Title: 'Built by senior engineers',
      card2Desc:
        'Every line of TypeScript, API contract, and database schema is crafted by principal engineers who care deeply about maintainability, security, and performance.',
      card3Title: 'Creative engineering for complex systems',
      card3Desc:
        'Great software is more than working features—it is intuitive design, resilient infrastructure, and effortless speed embedded into every interaction.',
    },
    work: {
      headingLine1: 'WORK THAT',
      headingLine2: 'SPEAKS FOR US',
      viewAll: 'Explore All Projects',
      viewProject: 'View Case Study',
      backToWork: 'Back to Projects',
      allSectors: 'All',
      locationLabel: 'Market',
      sectorLabel: 'Category',
      yearLabel: 'Year',
      scopeLabel: 'Architecture & Scope',
      materialsLabel: 'Core Tech Stack',
      artisanRegionLabel: 'Cloud & Infrastructure',
    },
    complexity: {
      headingLine1: 'WE HANDLE ALL',
      headingLine2: 'THE COMPLEXITY',
      steps: [
        {
          num: '1',
          title: 'Smarter Architecture',
          desc: 'Optimised frameworks and cloud topologies built for speed and scale.',
        },
        {
          num: '2',
          title: 'Vision to Production',
          desc: 'Rapid prototypes, clear specs, and clean production-ready code.',
        },
        {
          num: '3',
          title: 'Dedicated Senior Pods',
          desc: 'Full-stack, AI, and DevOps engineers aligned to every sprint.',
        },
        {
          num: '4',
          title: 'End-to-End Delivery',
          desc: 'UI/UX systems, APIs, automated CI/CD, and 24/7 cloud operations.',
        },
      ],
    },
    milan: {
      headingLine1: 'BUILT TO SCALE,',
      headingLine2: 'SINCE 2010',
      p1: 'We understand the nuance of your product vision—the UX flows, data integrity, and latency targets behind every screen.',
      p2: 'We deliver the engineering with discipline: one partner, one dedicated pod, full technical accountability.',
      p3: 'Crafted by senior software engineers, our platforms protect your roadmap, your uptime, and your competitive edge.',
      paoloRole: 'Founder & Chief Executive Officer',
      mauroRole: 'Co-Founder & Chief Technology Officer',
    },
    cta: {
      headingLine1: 'YOUR NEXT PRODUCT',
      headingLine2: 'IS ENGINEERED HERE',
      button: 'START A PROJECT',
    },
    footer: {
      tagline:
        'We turn ambitious ideas into resilient digital products, SaaS platforms, and AI-powered software.',
      menu: 'Menu',
      legal: 'Legal',
      social: 'Social',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      copyright: '2010 © Nexzora Softwares',
      credit: 'Engineered by Nexzora Softwares',
    },
    contact: {
      title: 'START A PROJECT',
      subtitle:
        'Share your product brief, technical requirements, or launch timeline with our senior engineering team.',
      name: 'Full Name',
      email: 'Work Email',
      company: 'Company or Startup',
      sector: 'Solution Type',
      timeline: 'Target Launch',
      message: 'Product Scope & Technical Goals',
      submit: 'SEND BRIEF',
      submittedTitle: 'Your project brief has been received',
      submittedDesc:
        'Thank you. A Principal Solutions Architect at Nexzora Softwares will review your requirements and respond within 24 business hours.',
      another: 'Submit Another Inquiry',
      milanoOffice: 'Nexzora Softwares Engineering HQ',
    },
    servicesPage: {
      eyebrow: 'CAPABILITIES & PLATFORMS',
      title: 'FULL-CYCLE SOFTWARE ENGINEERING',
      intro:
        'From product discovery and UI/UX design systems to cloud architecture, AI integration, and DevOps automation, Nexzora Softwares serves as your single point of technical accountability.',
      deliverables: 'Core Deliverables',
      heroIdea: 'FROM AN IDEA',
      heroMasterpiece: 'TO A LIVE PRODUCT',
      categoriesTitle1: 'DIGITAL PRODUCTS,',
      categoriesTitle2: 'EXPERTLY ENGINEERED',
      categoriesSub:
        'From sleek frontend interfaces to distributed cloud backends and AI pipelines, we deliver every layer of modern software under one unified workflow.',
      categories: [
        { id: 'web-apps', label: 'Web Platforms' },
        { id: 'mobile-apps', label: 'Mobile Apps' },
        { id: 'saas', label: 'SaaS Systems' },
        { id: 'ai-ml', label: 'AI & Automation' },
        { id: 'cloud-devops', label: 'Cloud & DevOps' },
        { id: 'enterprise', label: 'Enterprise ERP' },
        { id: 'ui-ux', label: 'UI/UX Systems' },
        { id: 'apis', label: 'API Architecture' },
        { id: 'data-eng', label: 'Data Pipelines' },
        { id: 'security', label: 'Cybersecurity' },
        { id: 'ecommerce', label: 'E-Commerce' },
        { id: 'fintech', label: 'FinTech & Payments' },
        { id: 'microservices', label: 'Microservices' },
        { id: 'qa', label: 'QA & Testing' },
        { id: 'support', label: '24/7 SRE Support' },
      ],
      workflow: [
        {
          num: '1',
          title: 'PRODUCT DISCOVERY',
          desc: 'We align on business objectives, user journeys, compliance requirements, and release milestones to establish a clear engineering roadmap.',
        },
        {
          num: '2',
          title: 'SYSTEM ARCHITECTURE',
          desc: 'We design scalable cloud topologies, database schemas, and API contracts before writing a line of production code—eliminating technical debt and bottlenecks early.',
        },
        {
          num: '3',
          title: 'UI/UX PROTOTYPING',
          desc: 'We craft interactive design systems, component libraries, and high-fidelity prototypes tested across desktop and mobile viewports for effortless usability.',
        },
        {
          num: '4',
          title: 'FULL-STACK SPRINT',
          desc: 'Senior frontend and backend engineers build modular, strongly typed code in iterative two-week sprints with transparent demos and automated code reviews.',
        },
        {
          num: '5',
          title: 'AI & API INTEGRATION',
          desc: 'We connect LLMs, payment gateways, real-time WebSockets, and third-party enterprise ERPs cleanly through fault-tolerant service layers.',
        },
        {
          num: '6',
          title: 'QA & SECURITY AUDIT',
          desc: 'Every release undergoes automated end-to-end testing, load benchmarking, penetration checks, and OWASP compliance verification.',
        },
        {
          num: '7',
          title: 'CLOUD DEPLOYMENT',
          desc: 'Zero-downtime CI/CD pipelines, containerized microservices, and multi-region CDN edge caching launch your product smoothly into production.',
        },
        {
          num: '8',
          title: 'SCALE & OPERATIONS',
          desc: 'With real-time observability, SLA monitoring, and continuous performance tuning, we ensure your platform scales seamlessly as user demand grows.',
        },
      ],
      atelierBannerText:
        'We architect and ship custom digital products that turn ambitious software concepts into high-growth platforms.',
      contextsTitle1: 'DIFFERENT PLATFORMS',
      contextsTitle2: 'SAME STANDARDS',
      contexts: [
        {
          id: 'residential',
          title: 'SAAS & WEB',
          desc: 'Multi-tenant web platforms and customer portals where crisp UI design, sub-second speed, and conversion ergonomics drive growth',
        },
        {
          id: 'commercial',
          title: 'SOFTWARE DEVELOPMENT',
          desc: 'Custom internal systems, ERPs, APIs, and distributed software engineered for strict security, auditability, and scale',
        },
        {
          id: 'marine',
          title: 'MOBILE DEVELOPMENT',
          desc: 'Native and cross-platform iOS/Android applications engineered for tactile speed, offline reliability, and seamless user retention',
        },
        {
          id: 'ai-automation',
          title: 'AI & AUTOMATION',
          desc: 'Production LLM agents, RAG knowledge pipelines, and intelligent workflow automation engineered for measurable operational speed',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'ENGINEERING CULTURE',
      title: 'A MODERN SOFTWARE STUDIO BUILT ON ARCHITECTURAL DISCIPLINE',
      intro:
        'Founded in 2010, Nexzora Softwares unites senior systems engineering, thoughtful product design, and cloud-native automation.',
      pillarsTitle: 'Our Guiding Principles',
      pillars: [
        {
          title: 'Single-Pod Accountability',
          desc: 'Founders and product leaders work directly with one cohesive engineering team instead of fragmented freelancers.',
        },
        {
          title: 'Production-First Craft',
          desc: 'Clean TypeScript, automated test suites, and documented APIs ensure your codebase remains an asset as you scale.',
        },
        {
          title: 'Relentless Uptime & Speed',
          desc: 'Edge caching, observability, and zero-downtime CI/CD protect both user experience and launch schedules.',
        },
      ],
    },
  },
  it: {
    nav: {
      home: 'Home',
      services: 'Servizi',
      work: 'I Nostri Lavori',
      about: 'Chi Siamo',
      contact: 'CONTATTI',
    },
    hero: {
      badge: 'Ingegneria su Scala',
      titleLine1: 'LA POESIA DEL CODICE &',
      titleLine2: "L'INGEGNERIA DIGITALE",
      subtitle:
        'Trasformiamo visioni ambiziose in piattaforme software resilienti progettate da senior software architect.',
      cta: 'INIZIA UN PROGETTO',
    },
    sectors: {
      residential: 'SAAS & WEB',
      commercial: 'ENTERPRISE CLOUD',
      marine: 'MOBILE & AI',
      residentialDesc:
        'Applicazioni web ad alte prestazioni, piattaforme SaaS multi-tenant e portali interattivi.',
      commercialDesc:
        'Sistemi enterprise critici, microservizi cloud-native e pipeline dati automatizzate.',
      marineDesc:
        'App mobile native e cross-platform potenziate da flussi AI intelligenti e telemetria real-time.',
    },
    craft: {
      headingLine1: 'LEGAME CON',
      headingLine2: 'CODICE E PRECISIONE',
      card1Title: 'Architettura moderna dal cloud all’edge',
      card1Desc:
        'Sviluppiamo software distribuito su infrastrutture cloud ed edge globali, unendo cura UI moderna, bassa latenza e scalabilità affidabile.',
      card2Title: 'Sviluppato da senior engineer',
      card2Desc:
        'Ogni riga di codice, contratto API e schema database è progettata da principal engineer orientati a sicurezza, manutenibilità e prestazioni.',
      card3Title: 'Ingegneria creativa per sistemi complessi',
      card3Desc:
        'Un grande software va oltre le funzionalità: significa design intuitivo, infrastruttura resiliente e velocità istantanea in ogni interazione.',
    },
    work: {
      headingLine1: 'PROGETTI CHE',
      headingLine2: 'PARLANO DI NOI',
      viewAll: 'Esplora Tutti i Progetti',
      viewProject: 'Apri Case Study',
      backToWork: 'Torna ai Progetti',
      allSectors: 'Tutti',
      locationLabel: 'Mercato',
      sectorLabel: 'Categoria',
      yearLabel: 'Anno',
      scopeLabel: 'Architettura e Scopo',
      materialsLabel: 'Stack Tecnologico',
      artisanRegionLabel: 'Cloud & Infrastruttura',
    },
    complexity: {
      headingLine1: 'GESTIAMO OGNI',
      headingLine2: 'COMPLESSITÀ',
      steps: [
        {
          num: '1',
          title: 'Architettura Intelligente',
          desc: 'Framework e infrastrutture cloud ottimizzati per velocità e scalabilità.',
        },
        {
          num: '2',
          title: 'Dalla Visione al Prodotto',
          desc: 'Prototipi rapidi, specifiche chiare e codice pronto per il rilascio.',
        },
        {
          num: '3',
          title: 'Team Senior Dedicati',
          desc: 'Ingegneri full-stack, AI e DevOps allineati ad ogni sprint.',
        },
        {
          num: '4',
          title: 'Consegna End-to-End',
          desc: 'Sistemi UI/UX, API, CI/CD automatizzato e monitoraggio 24/7.',
        },
      ],
    },
    milan: {
      headingLine1: 'COSTRUITO PER SCALARE,',
      headingLine2: 'DAL 2010',
      p1: 'Comprendiamo ogni dettaglio del vostro prodotto: flussi UX, integrità dei dati e obiettivi di latenza dietro ogni schermata.',
      p2: 'Garantiamo ingegneria con disciplina: un unico partner, un team dedicato, piena responsabilità tecnica.',
      p3: 'Sviluppate da senior engineer, le nostre piattaforme proteggono roadmap, uptime e vantaggio competitivo.',
      paoloRole: 'Founder & Chief Executive Officer',
      mauroRole: 'Co-Founder & Chief Technology Officer',
    },
    cta: {
      headingLine1: 'IL VOSTRO PROSSIMO PRODOTTO',
      headingLine2: 'NASCE QUI',
      button: 'INIZIA UN PROGETTO',
    },
    footer: {
      tagline:
        'Trasformiamo idee ambiziose in prodotti digitali resilienti, piattaforme SaaS e software AI.',
      menu: 'Menu',
      legal: 'Note Legali',
      social: 'Social',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      copyright: '2010 © Nexzora Softwares',
      credit: 'Realizzato da Nexzora Softwares',
    },
    contact: {
      title: 'INIZIA UN PROGETTO',
      subtitle:
        'Condividete il vostro brief di prodotto, i requisiti tecnici o le tempistiche di lancio con il nostro team.',
      name: 'Nome Completo',
      email: 'Email Aziendale',
      company: 'Azienda o Startup',
      sector: 'Tipologia Soluzione',
      timeline: 'Lancio Previsto',
      message: 'Obiettivi di Prodotto & Requisiti Tecnici',
      submit: 'INVIA BRIEF',
      submittedTitle: 'Il vostro brief è stato ricevuto',
      submittedDesc:
        'Grazie. Un Principal Solutions Architect di Nexzora Softwares esaminerà i requisiti e risponderà entro 24 ore lavorative.',
      another: 'Invia un’altra richiesta',
      milanoOffice: 'Nexzora Softwares Engineering HQ',
    },
    servicesPage: {
      eyebrow: 'COMPETENZE & PIATTAFORME',
      title: 'INGEGNERIA SOFTWARE FULL-CYCLE',
      intro:
        'Dalla product discovery ai design system UI/UX, fino ad architettura cloud, AI e automazione DevOps.',
      deliverables: 'Attività Principali',
      heroIdea: 'DA UN’IDEA',
      heroMasterpiece: 'A UN PRODOTTO LIVE',
      categoriesTitle1: 'PRODOTTI DIGITALI,',
      categoriesTitle2: 'INGEGNERIZZATI CON CURA',
      categoriesSub:
        'Dalle interfacce frontend ai backend cloud distribuiti fino alle pipeline AI, realizziamo ogni livello del software moderno.',
      categories: [
        { id: 'web-apps', label: 'Piattaforme Web' },
        { id: 'mobile-apps', label: 'App Mobile' },
        { id: 'saas', label: 'Sistemi SaaS' },
        { id: 'ai-ml', label: 'AI & Automazione' },
        { id: 'cloud-devops', label: 'Cloud & DevOps' },
        { id: 'enterprise', label: 'ERP Enterprise' },
        { id: 'ui-ux', label: 'UI/UX Systems' },
        { id: 'apis', label: 'Architettura API' },
        { id: 'data-eng', label: 'Pipeline Dati' },
        { id: 'security', label: 'Cybersecurity' },
        { id: 'ecommerce', label: 'E-Commerce' },
        { id: 'fintech', label: 'FinTech & Pagamenti' },
        { id: 'microservices', label: 'Microservizi' },
        { id: 'qa', label: 'QA & Testing' },
        { id: 'support', label: 'Supporto SRE 24/7' },
      ],
      workflow: [
        {
          num: '1',
          title: 'PRODUCT DISCOVERY',
          desc: 'Allineiamo obiettivi di business, flussi utente, sicurezza e milestone di rilascio in una roadmap chiara.',
        },
        {
          num: '2',
          title: 'ARCHITETTURA DI SISTEMA',
          desc: 'Progettiamo topologie cloud scalabili, schemi dati e contratti API prima di scrivere codice di produzione.',
        },
        {
          num: '3',
          title: 'PROTOTIPAZIONE UI/UX',
          desc: 'Realizziamo design system interattivi e prototipi ad alta fedeltà ottimizzati per desktop e mobile.',
        },
        {
          num: '4',
          title: 'SPRINT FULL-STACK',
          desc: 'Ingegneri senior sviluppano codice modulare e tipizzato in sprint bisettimanali con demo e code review continue.',
        },
        {
          num: '5',
          title: 'INTEGRAZIONE AI & API',
          desc: 'Integriamo modelli LLM, gateway di pagamento, WebSocket real-time ed ERP aziendali con massima affidabilità.',
        },
        {
          num: '6',
          title: 'AUDIT QA & SICUREZZA',
          desc: 'Ogni rilascio supera test automatizzati end-to-end, stress test e verifiche di sicurezza OWASP.',
        },
        {
          num: '7',
          title: 'DEPLOY IN CLOUD',
          desc: 'Pipeline CI/CD zero-downtime, containerizzazione e distribuzione edge multi-regionale.',
        },
        {
          num: '8',
          title: 'SCALA & OPERATIONS',
          desc: 'Con osservabilità in tempo reale e monitoraggio SLA continuo accompagniamo la crescita del prodotto.',
        },
      ],
      atelierBannerText:
        'Progettiamo e rilasciamo prodotti digitali su misura che trasformano concept software in piattaforme ad alta crescita.',
      contextsTitle1: 'PIATTAFORME DIVERSE',
      contextsTitle2: 'STESSI STANDARD',
      contexts: [
        {
          id: 'residential',
          title: 'SAAS & WEB',
          desc: 'Piattaforme web multi-tenant e portali clienti in cui design UI, velocità e conversione guidano la crescita',
        },
        {
          id: 'commercial',
          title: 'SVILUPPO SOFTWARE',
          desc: 'Sistemi interni su misura, ERP, API e software distribuiti progettati per sicurezza e scalabilità',
        },
        {
          id: 'marine',
          title: 'SVILUPPO MOBILE',
          desc: 'App native e cross-platform iOS e Android progettate per velocità, affidabilità offline e massima usabilità',
        },
        {
          id: 'ai-automation',
          title: 'AI & AUTOMAZIONE',
          desc: 'Agenti LLM in produzione, pipeline RAG e automazioni intelligenti progettate per accelerare ogni processo operativo',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'CULTURA INGEGNERISTICA',
      title: 'UNO STUDIO SOFTWARE BASATO SU RIGORE ARCHITETTURALE',
      intro:
        'Fondata nel 2010, Nexzora Softwares unisce ingegneria dei sistemi senior, design di prodotto e automazione cloud-native.',
      pillarsTitle: 'I Nostri Principi Guida',
      pillars: [
        {
          title: 'Team Unico Responsabile',
          desc: 'Un unico team coeso di ingegneri senior al posto di collaborazioni frammentate.',
        },
        {
          title: 'Qualità Production-First',
          desc: 'TypeScript rigoroso, suite di test automatizzati e API documentate mantengono il codice solido nel tempo.',
        },
        {
          title: 'Uptime & Velocità Costanti',
          desc: 'Edge caching, osservabilità e CI/CD zero-downtime proteggono esperienza utente e scadenze.',
        },
      ],
    },
  },
};
