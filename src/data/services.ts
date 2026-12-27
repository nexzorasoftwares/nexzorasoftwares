export type ServiceSlug =
  | 'web-development'
  | 'mobile-apps'
  | 'ai-automation'
  | 'software-development';

export interface ServiceDetailData {
  slug: ServiceSlug;
  code: string;
  eyebrowEn: string;
  eyebrowIt: string;
  titleEn: string;
  titleIt: string;
  taglineEn: string;
  taglineIt: string;
  descriptionEn: string;
  descriptionIt: string;
  heroImage: string;
  heroFullBleed?: boolean;
  stats: {
    value: string;
    labelEn: string;
    labelIt: string;
  }[];
  deliverables: {
    titleEn: string;
    titleIt: string;
    descEn: string;
    descIt: string;
  }[];
  techStack: string[];
  workflow: {
    step: string;
    titleEn: string;
    titleIt: string;
    descEn: string;
    descIt: string;
  }[];
  showcaseImages: {
    src: string;
    label: string;
  }[];
}

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    slug: 'web-development',
    code: '01',
    eyebrowEn: 'SERVICE · WEB PLATFORMS & E-COMMERCE',
    eyebrowIt: 'SERVIZIO · PIATTAFORME WEB & E-COMMERCE',
    titleEn: 'Web Development',
    titleIt: 'Sviluppo Web',
    taglineEn: 'High-converting websites, storefronts, and custom web apps engineered for speed.',
    taglineIt: 'Siti web ad alta conversione, store e-commerce e web app veloci su misura.',
    descriptionEn:
      'From flagship brand websites and luxury hospitality portals to full e-commerce stores and multi-tenant web portals, Nexzora Softwares builds responsive, SEO-ready web experiences that convert visitors into loyal customers.',
    descriptionIt:
      'Dai siti web flagship e portali hospitality fino agli store e-commerce completi e portali multi-tenant, Nexzora Softwares realizza esperienze web responsive e ottimizzate SEO per trasformare i visitatori in clienti.',
    heroImage: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/web-dev-hero.jpg',
    heroFullBleed: true,
    stats: [
      { value: '< 100ms', labelEn: 'Edge Page Load', labelIt: 'Caricamento Edge' },
      { value: '99.9%', labelEn: 'Core Web Vitals', labelIt: 'Core Web Vitals' },
      { value: 'SEO+', labelEn: 'Search Architecture', labelIt: 'Architettura SEO' },
    ],
    deliverables: [
      {
        titleEn: 'Custom Business Websites',
        titleIt: 'Siti Web Aziendali Su Misura',
        descEn: 'Bespoke UI/UX storytelling, fluid scroll motion, and conversion-focused landing funnels.',
        descIt: 'Design UI/UX su misura, animazioni fluide e funnel ottimizzati per le conversioni.',
      },
      {
        titleEn: 'E-Commerce & Storefronts',
        titleIt: 'E-Commerce & Storefront',
        descEn: 'Fast product catalogs, checkout flows, Stripe/Razorpay payments, and live inventory sync.',
        descIt: 'Cataloghi veloci, checkout ottimizzati, pagamenti sicuri e sincronizzazione magazzino.',
      },
      {
        titleEn: 'Headless CMS & Blogs',
        titleIt: 'CMS Headless & Blog',
        descEn: 'Empower marketing teams to publish pages, case studies, and articles in seconds.',
        descIt: 'Strumenti editoriali intuitivi per pubblicare pagine, case study e articoli rapidamente.',
      },
      {
        titleEn: 'Customer & Booking Portals',
        titleIt: 'Portali Clienti & Booking',
        descEn: 'Secure authentication, real-time reservations, invoice downloads, and client dashboards.',
        descIt: 'Autenticazione sicura, prenotazioni in tempo reale e dashboard dedicate ai clienti.',
      },
      {
        titleEn: 'Technical SEO & Analytics',
        titleIt: 'SEO Tecnico & Analytics',
        descEn: 'Structured metadata, OpenGraph, sitemap automation, and clean conversion event tracking.',
        descIt: 'Metadati strutturati, sitemap automatiche e tracciamento accurato degli eventi.',
      },
      {
        titleEn: 'Cloud Hosting & CDN',
        titleIt: 'Hosting Cloud & CDN',
        descEn: 'Zero-downtime deployments on global edge networks with automated SSL and backups.',
        descIt: 'Rilasci zero-downtime su reti edge globali con SSL e backup automatizzati.',
      },
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Shopify / Stripe', 'PostgreSQL'],
    workflow: [
      {
        step: '01',
        titleEn: 'Discovery & Wireframes',
        titleIt: 'Discovery & Wireframe',
        descEn: 'Map user journeys, page hierarchy, and brand positioning before visual polish.',
        descIt: 'Definiamo flussi utente, gerarchia dei contenuti e posizionamento del brand.',
      },
      {
        step: '02',
        titleEn: 'UI Design & Motion',
        titleIt: 'Design UI & Motion',
        descEn: 'Craft responsive desktop/mobile screens with bespoke typography and micro-interactions.',
        descIt: 'Progettiamo schermate responsive con tipografia curata e micro-interazioni.',
      },
      {
        step: '03',
        titleEn: 'Full-Stack Build',
        titleIt: 'Sviluppo Full-Stack',
        descEn: 'Clean Next.js engineering, CMS/payment integrations, and performance tuning.',
        descIt: 'Codice Next.js pulito, integrazioni pagamenti/CMS e ottimizzazione prestazioni.',
      },
      {
        step: '04',
        titleEn: 'QA & Live Launch',
        titleIt: 'QA & Lancio Live',
        descEn: 'Cross-browser checks, SEO audit, analytics setup, and global CDN rollout.',
        descIt: 'Test cross-browser, audit SEO, configurazione analytics e rilascio su CDN.',
      },
    ],
    showcaseImages: [
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/5star-hotel-web.jpg', label: '5Star Hotel Portal' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/woodfast-web.jpg', label: 'WoodFast Commerce' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/cake-center-web.jpg', label: 'Cake Center Store' },
    ],
  },
  {
    slug: 'mobile-apps',
    code: '02',
    eyebrowEn: 'SERVICE · IOS, ANDROID & CROSS-PLATFORM',
    eyebrowIt: 'SERVIZIO · IOS, ANDROID & CROSS-PLATFORM',
    titleEn: 'Mobile Apps',
    titleIt: 'App Mobile',
    taglineEn: 'Fluid 60fps iOS & Android applications built for retention and everyday speed.',
    taglineIt: 'Applicazioni iOS e Android fluide a 60fps progettate per fidelizzare gli utenti.',
    descriptionEn:
      'Whether launching an e-commerce shopping app, on-demand booking platform, or internal field companion, we engineer native-feel mobile apps with biometric checkout, offline sync, and real-time push telemetry.',
    descriptionIt:
      'Che si tratti di un’app e-commerce, una piattaforma di prenotazioni o un’app aziendale, sviluppiamo applicazioni mobile con checkout biometrico, sync offline e notifiche push in tempo reale.',
    heroImage: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/mobile-apps-hero.jpg',
    heroFullBleed: true,
    stats: [
      { value: '60 fps', labelEn: 'Native UI Fluidity', labelIt: 'Fluidità UI Nativa' },
      { value: 'iOS + Android', labelEn: 'Unified Codebase', labelIt: 'Codebase Unificata' },
      { value: '99.95%', labelEn: 'Crash-Free Sessions', labelIt: 'Sessioni Stabili' },
    ],
    deliverables: [
      {
        titleEn: 'Consumer & Commerce Apps',
        titleIt: 'App Consumer & Shopping',
        descEn: 'One-tap checkout, wishlist sync, order tracking, and personalized product feeds.',
        descIt: 'Checkout rapido, lista desideri sincronizzata, tracking ordini e feed personalizzati.',
      },
      {
        titleEn: 'Booking & Hospitality Apps',
        titleIt: 'App Prenotazioni & Eventi',
        descEn: 'Table/event booking, digital passes, QR check-in, and real-time availability.',
        descIt: 'Prenotazione tavoli o eventi, pass digitali, QR check-in e disponibilità live.',
      },
      {
        titleEn: 'Offline-First Data Sync',
        titleIt: 'Sincronizzazione Offline-First',
        descEn: 'Local encrypted caching so users stay productive even on unstable mobile networks.',
        descIt: 'Cache locale cifrata per lavorare senza interruzioni anche con rete debole.',
      },
      {
        titleEn: 'Push & In-App Messaging',
        titleIt: 'Notifiche Push & Chat',
        descEn: 'Targeted transactional alerts, order updates, and real-time WebSocket chat threads.',
        descIt: 'Notifiche transazionali mirate, aggiornamenti ordini e chat in tempo reale.',
      },
      {
        titleEn: 'Biometric Auth & Payments',
        titleIt: 'Accesso Biometrico & Pagamenti',
        descEn: 'FaceID / TouchID onboarding, Apple Pay, Google Pay, UPI, and Stripe mobile SDKs.',
        descIt: 'Accesso FaceID / TouchID, Apple Pay, Google Pay e SDK di pagamento sicuri.',
      },
      {
        titleEn: 'App Store & Play Publishing',
        titleIt: 'Pubblicazione Store',
        descEn: 'End-to-end store compliance, TestFlight/beta pipelines, and automated OTA updates.',
        descIt: 'Gestione completa review App Store / Play Store, beta testing e aggiornamenti OTA.',
      },
    ],
    techStack: ['React Native', 'Flutter', 'Swift / Kotlin', 'TypeScript', 'GraphQL', 'Stripe SDK'],
    workflow: [
      {
        step: '01',
        titleEn: 'Product Flow & Prototype',
        titleIt: 'Flussi & Prototipo',
        descEn: 'Interactive clickable mobile prototype tested on real iOS and Android devices.',
        descIt: 'Prototipo mobile interattivo testato su dispositivi reali iOS e Android.',
      },
      {
        step: '02',
        titleEn: 'API & Backend Architecture',
        titleIt: 'Architettura API & Backend',
        descEn: 'Design fast mobile-first endpoints, push pipelines, and secure session tokens.',
        descIt: 'Endpoint mobile ad alte prestazioni, notifiche push e token sicuri.',
      },
      {
        step: '03',
        titleEn: 'App Engineering & QA',
        titleIt: 'Sviluppo App & QA',
        descEn: 'Gesture polish, smooth transitions, automated device matrix testing.',
        descIt: 'Animazioni fluide, test automatizzati su più schermi e ottimizzazione memoria.',
      },
      {
        step: '04',
        titleEn: 'Store Release & Telemetry',
        titleIt: 'Rilascio Store & Telemetria',
        descEn: 'App Store & Google Play launch with crash monitoring and live analytics.',
        descIt: 'Pubblicazione su App Store e Google Play con monitoraggio continuo.',
      },
    ],
    showcaseImages: [
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/n-flowers-app.jpg', label: 'N Flowers Mobile App' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/night-pub-app.jpg', label: 'Night Pub App' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/seerat-cloths-app.jpg', label: 'Seerat Cloths App' },
    ],
  },
  {
    slug: 'ai-automation',
    code: '03',
    eyebrowEn: 'SERVICE · APPLIED AI & WORKFLOW AUTOMATION',
    eyebrowIt: 'SERVIZIO · AI APPLICATA & AUTOMAZIONE',
    titleEn: 'AI & Automation',
    titleIt: 'AI & Automazione',
    taglineEn: 'Production LLM agents, smart RAG search, and workflow automation that save hours daily.',
    taglineIt: 'Agenti LLM in produzione, ricerca RAG e automazioni operative per risparmiare ore ogni giorno.',
    descriptionEn:
      'We help growing businesses turn manual bottlenecks into autonomous, auditable workflows—connecting custom AI assistants, document extraction, CRM sync, and WhatsApp/support automation directly into your existing stack.',
    descriptionIt:
      'Trasformiamo i colli di bottiglia manuali in flussi automatizzati e sicuri, integrando assistenti AI su misura, estrazione documenti, CRM e automazioni WhatsApp nei vostri sistemi.',
    heroImage: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/ai-automation-hero.jpg',
    heroFullBleed: true,
    stats: [
      { value: '10×', labelEn: 'Faster Operations', labelIt: 'Operazioni Più Rapide' },
      { value: '24/7', labelEn: 'Autonomous Triage', labelIt: 'Supporto Continuo' },
      { value: '100%', labelEn: 'Auditable Outputs', labelIt: 'Output Verificabili' },
    ],
    deliverables: [
      {
        titleEn: 'Custom AI Support & Sales Agents',
        titleIt: 'Agenti AI Supporto & Vendite',
        descEn: 'Context-aware assistants trained on your catalog, bookings, and policies across web & WhatsApp.',
        descIt: 'Assistenti intelligenti su catalogo, prenotazioni e FAQ per web e WhatsApp.',
      },
      {
        titleEn: 'Private RAG Knowledge Search',
        titleIt: 'Ricerca Privata RAG',
        descEn: 'Semantic search over PDFs, invoices, manuals, and databases with citation grounding.',
        descIt: 'Ricerca semantica su PDF, fatture, manuali e database aziendali con fonti citate.',
      },
      {
        titleEn: 'CRM & Back-Office Automation',
        titleIt: 'Automazione CRM & Back-Office',
        descEn: 'Auto-qualify leads, sync Slack/HubSpot/Sheets, and eliminate repetitive manual entry.',
        descIt: 'Qualifica automatica lead, sync CRM e riduzione inserimenti manuali.',
      },
      {
        titleEn: 'Document & Invoice Parsing',
        titleIt: 'Estrazione Documenti & Fatture',
        descEn: 'Structured JSON extraction from receipts, contracts, and forms directly into your ERP.',
        descIt: 'Estrazione dati strutturati da contratti, ricevute e moduli verso il vostro ERP.',
      },
      {
        titleEn: 'Deterministic Guardrails',
        titleIt: 'Guardrail Deterministici',
        descEn: 'Strict schema validation, role permissions, and human-in-the-loop approval checkpoints.',
        descIt: 'Validazione rigorosa degli output, permessi granulari e controlli umani.',
      },
      {
        titleEn: 'Cost & Latency Observability',
        titleIt: 'Monitoraggio Costi & Latenza',
        descEn: 'Live prompt evaluation harnesses, token tracking, and smart model routing.',
        descIt: 'Suite di test automatici sui prompt, controllo costi e routing intelligente.',
      },
    ],
    techStack: ['Python / FastAPI', 'OpenAI / Claude / Gemini', 'pgvector', 'LangGraph', 'Next.js', 'n8n / Webhooks'],
    workflow: [
      {
        step: '01',
        titleEn: 'Workflow Audit',
        titleIt: 'Audit dei Flussi',
        descEn: 'Identify highest-ROI manual tasks, data sources, and integration touchpoints.',
        descIt: 'Individuiamo le attività ripetitive a maggior ROI e le fonti dati disponibili.',
      },
      {
        step: '02',
        titleEn: 'RAG & Agent Prototype',
        titleIt: 'Prototipo RAG & Agenti',
        descEn: 'Build an evaluated sandbox against real company queries and edge cases.',
        descIt: 'Creiamo una sandbox testata su domande reali e casi limite aziendali.',
      },
      {
        step: '03',
        titleEn: 'Guardrails & Integrations',
        titleIt: 'Guardrail & Integrazioni',
        descEn: 'Connect securely to your database, CRM, email, or WhatsApp channels.',
        descIt: 'Colleghiamo in sicurezza database, CRM, email o canali WhatsApp.',
      },
      {
        step: '04',
        titleEn: 'Deploy & Continuous Evals',
        titleIt: 'Deploy & Valutazione Continua',
        descEn: 'Production rollout with live accuracy dashboards and ongoing tuning.',
        descIt: 'Rilascio in produzione con dashboard di controllo e miglioramento continuo.',
      },
    ],
    showcaseImages: [
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-ai.jpg', label: 'Aether AI Workflow Studio' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-data.jpg', label: 'Helios Streaming Mesh' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-grid.jpg', label: 'Prism Command Console' },
    ],
  },
  {
    slug: 'software-development',
    code: '04',
    eyebrowEn: 'SERVICE · CUSTOM SAAS, CLOUD & ENTERPRISE',
    eyebrowIt: 'SERVIZIO · SAAS SU MISURA, CLOUD & ENTERPRISE',
    titleEn: 'Software Development',
    titleIt: 'Sviluppo Software',
    taglineEn: 'Full-cycle SaaS platforms, custom ERPs, and cloud infrastructure built for scale.',
    taglineIt: 'Piattaforme SaaS full-cycle, ERP su misura e infrastrutture cloud progettate per scalare.',
    descriptionEn:
      'When off-the-shelf tools hold your team back, Nexzora Softwares architects tailored software from scratch—combining clean TypeScript/Go/Rust services, multi-tenant billing, enterprise security, and automated CI/CD.',
    descriptionIt:
      'Quando i software standard frenano il vostro team, Nexzora Softwares progetta piattaforme su misura combinando microservizi scalabili, billing multi-tenant, sicurezza avanzata e CI/CD automatizzato.',
    heroImage: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/software-dev-hero.jpg',
    heroFullBleed: true,
    stats: [
      { value: '99.99%', labelEn: 'Cloud Uptime SLA', labelIt: 'Uptime Cloud SLA' },
      { value: '100%', labelEn: 'IP Code Ownership', labelIt: 'Proprietà IP Totale' },
      { value: '2-Wk', labelEn: 'Sprint Cadence', labelIt: 'Sprint Bisettimanali' },
    ],
    deliverables: [
      {
        titleEn: 'Multi-Tenant SaaS Platforms',
        titleIt: 'Piattaforme SaaS Multi-Tenant',
        descEn: 'Role-based workspaces, SSO/SAML, usage metering, and automated subscription billing.',
        descIt: 'Workspace con ruoli RBAC, SSO/SAML, metriche d’uso e abbonamenti automatici.',
      },
      {
        titleEn: 'Custom ERP & Operations Suites',
        titleIt: 'ERP & Gestionali Su Misura',
        descEn: 'Tailored procurement, billing, fleet/staff scheduling, and executive reporting.',
        descIt: 'Gestione acquisti, fatturazione, turni, logistica e reportistica direzionale.',
      },
      {
        titleEn: 'API & Microservice Architecture',
        titleIt: 'Architettura API & Microservizi',
        descEn: 'Strongly typed REST/GraphQL/gRPC backends engineered for high concurrency.',
        descIt: 'Backend REST, GraphQL e gRPC fortemente tipizzati ad alta concorrenza.',
      },
      {
        titleEn: 'Legacy Modernization',
        titleIt: 'Modernizzazione Legacy',
        descEn: 'Incremental zero-downtime migration from slow monoliths to modular cloud stacks.',
        descIt: 'Migrazione incrementale da sistemi obsoleti verso architetture cloud moderne.',
      },
      {
        titleEn: 'Security & Compliance Hardening',
        titleIt: 'Sicurezza & Conformità',
        descEn: 'OWASP auditing, encrypted secrets, GDPR/SOC2 readiness, and automated pentests.',
        descIt: 'Audit OWASP, cifratura dati, conformità GDPR/SOC2 e test di sicurezza.',
      },
      {
        titleEn: 'DevOps, CI/CD & SRE Support',
        titleIt: 'DevOps, CI/CD & Supporto SRE',
        descEn: 'Docker/Kubernetes automation, observability dashboards, and 24/7 uptime response.',
        descIt: 'Automazione Docker/Kubernetes, telemetria live e supporto continuo 24/7.',
      },
    ],
    techStack: ['TypeScript', 'Next.js', 'Go / Node.js', 'PostgreSQL', 'AWS / Kubernetes', 'Terraform'],
    workflow: [
      {
        step: '01',
        titleEn: 'System Blueprint',
        titleIt: 'Blueprint di Sistema',
        descEn: 'Database schemas, cloud topology, and milestone roadmap locked before coding.',
        descIt: 'Schemi dati, topologia cloud e milestone definite prima di iniziare lo sviluppo.',
      },
      {
        step: '02',
        titleEn: 'Iterative 2-Week Sprints',
        titleIt: 'Sprint Bisettimanali',
        descEn: 'Ship working increments with live staging previews and transparent demos.',
        descIt: 'Rilasci incrementali su staging con demo trasparenti ogni due settimane.',
      },
      {
        step: '03',
        titleEn: 'Automated QA & Load Tests',
        titleIt: 'QA & Load Testing',
        descEn: 'End-to-end Playwright coverage, API contract tests, and stress benchmarks.',
        descIt: 'Test end-to-end automatizzati, verifica contratti API e benchmark di carico.',
      },
      {
        step: '04',
        titleEn: 'Production Scale & Support',
        titleIt: 'Produzione & Scalabilità',
        descEn: 'Zero-downtime deployment, telemetry alerts, and long-term feature velocity.',
        descIt: 'Rilascio senza interruzioni, alert proattivi e supporto evolutivo continuo.',
      },
    ],
    showcaseImages: [
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-fintech.jpg', label: 'Vanguard FinTech Suite' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-cloud.jpg', label: 'Orbit Cloud Vault' },
      { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-health.jpg', label: 'Kinetix Health OS' },
    ],
  },
];
