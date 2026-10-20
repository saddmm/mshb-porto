import type { SiteText } from './types';

export const enText: SiteText = {
  meta: {
    title: 'Muhammad Saddam Heykal Bustomy — Software Engineer (Backend, Desktop, IoT)',
    description: 'Portfolio of Muhammad Saddam Heykal Bustomy. Systems engineer focused on backend architectures, desktop runtimes, and biometric hardware integration.',
  },
  utility: {
    status: 'AVAILABLE FOR ARCHITECTURE & BACKEND ROLES',
    locationLabel: 'PASURUAN, INDONESIA',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    caseStudies: 'Case Studies',
    skills: 'Skills',
    contact: 'Contact',
    hireMe: 'HIRE ME ↗',
    cv: 'DOWNLOAD CV',
    cvUnavailable: 'CV NOT PUBLISHED',
    menuOpen: 'OPEN MENU',
    menuClose: 'CLOSE MENU',
    switchLangAria: 'Switch to Indonesian language',
  },
  hero: {
    statement: 'ENGINEERING BEYOND THE INTERFACE.',
    summary: 'Designs and builds unified Go middleware bridging multi-brand IoT hardware with enterprise cloud services via NATS JetStream. Implements multi-process desktop runtimes and high-throughput REST/GraphQL backends with zero tolerance for data drift.',
    btnExplore: 'EXPLORE SELECTED WORK ↓',
    btnContact: 'GET IN TOUCH →',
    diagramTitle: 'Hardware to Cloud Data Plane',
    diagramDesc: 'Bidirectional communication loop between physical biometric terminals, desktop client runtimes, and distributed backend services',
  },
  about: {
    sectionNum: '01',
    sectionTitle: 'ABOUT & MANIFESTO',
    manifestoHeading: 'SOFTWARE DOES NOT END AT THE SCREEN.',
    manifestoBody: [
      'Production engineering succeeds or fails beneath the UI layer. Real-world systems run on binary network protocols, strict state machines, fault-tolerant offline synchronization, and low-latency physical device communication.',
      'Whether translating proprietary hex streams from biometric scanners, managing multi-tenant command queues over NATS JetStream, or containerizing edge machine learning inference, my focus is deterministic execution and architectural clarity.',
    ],
    dossierHeading: 'ENGINEERING DOSSIER',
    dossierParagraphs: [
      'Based in Pasuruan, East Java, working across distributed backend services, Windows desktop runtime integration, and embedded hardware communication pipelines.',
      'Experienced in migrating legacy monolithic push endpoints into modular Go services, designing single-source-of-truth protocol libraries, and orchestrating child-process desktop binaries under restrictive client environments.',
    ],
    academicHeading: 'ACADEMIC RECORD & FORMATION',
    labels: {
      degree: 'Degree Program',
      institution: 'University',
      gpa: 'GPA',
      program: 'Industry Program',
    },
  },
  experience: {
    sectionNum: '02',
    sectionTitle: 'ENGINEERING LOG',
    tableHeaders: {
      logId: 'LOG_ID',
      period: 'PERIOD',
      entity: 'COMPANY / ENTITY',
      role: 'ROLE',
      category: 'SYSTEM CATEGORY',
      contributions: 'KEY CONTRIBUTIONS & SPECIFICATIONS',
    },
    entries: {
      'EXP-01': {
        contributions: [
          'Optimized legacy Node.js push SDK infrastructure: eliminated per-device per-second MySQL polling, reducing server CPU load from ~90% to ~20% and cutting bandwidth from 30 GB/5 min bursts to normal operating levels.',
          'Engineered unified Go IoT middleware (team-device-hub) consolidating 5 biometric hardware protocols (Vivo, Revo, Vida, Vega, ZKTeco) onto NATS JetStream event-driven architecture, replacing 5 independent polling services.',
          'Built pluggable protocol translator pattern decoupling brand-specific command serialization (CGI-Digest, binary hex, ISAPI XML, JSON) from core execution engine — adding a new device brand requires no changes to shared layers.',
          'Designed priority command buffer (high/normal/low) supporting HTTP polling pull and persistent TCP push delivery with NATS KV state persistence.',
          'Created Go, PHP (REST), and PHP (NATS) client libraries with capability matrix interfaces and sub-millisecond in-memory device filtering for fleets of 100k+ devices.',
          'Developed Windows Electron desktop attendance application (v1.6.4) orchestrating four embedded child binaries (.NET Revo adaptor, PocketBase Go backend, ZK adaptor, Realand adaptor) with Windows 7 compatibility.',
          'Built fio-nats-listener Go daemon bridging legacy Laravel MySQL schema with real-time NATS JetStream event streaming and biometric template synchronization.',
        ],
      },
      'EXP-02': {
        contributions: [
          'Executed QA validation suites across public transit telemetry and vehicle positioning services.',
          'Developed real-time bus tracking backend service with Express.js and GraphQL schema subscriptions.',
          'Maintained API schema consistency and validated payload integrity across transit dispatch endpoints.',
        ],
      },
    },
  },
  caseStudies: {
    sectionNum: '03',
    sectionTitle: 'SELECTED CASE STUDIES',
    labels: {
      problem: '01 // Problem & Context',
      approach: '02 // Engineering Approach',
      architecture: '03 // Architecture & System Flow',
      implementation: '04 // Key Implementation',
      stack: '05 // Technology Stack Specification',
      repoLink: 'REPOSITORY ↗',
      liveLink: 'LIVE SYSTEM ↗',
      inferredNote: 'Components marked (INFERRED) derived from runtime topology requirements.',
    },
    studies: {
      'posyandu-api-service': {
        problemContext: 'Community health centers (Posyandu) relied on paper ledgers and disconnected spreadsheets, causing delayed stunting detection in infants and uncoordinated adolescent health tracking across rural administrative areas.',
        engineeringApproach: 'Architected a modular Go Fiber REST service with relational MySQL persistence. Implemented role-based access control (adolescent, cadre, administrator) and deterministic WHO-standard anthropometric calculation formulas.',
        keyImplementation: [
          'Standardized anthropometric calculation algorithms evaluating z-score cutoffs for height-for-age, weight-for-age, and weight-for-height.',
          'Implemented stateless JWT authentication pipeline with granular role verification middleware across three distinct actor tiers.',
          'Structured database schema migrations via GORM with relational indexing for multi-village longitudinal health tracking.',
          'Packaged service container with Docker multi-stage builds for automated deployment on Linux VPS instances.',
        ],
      },
      'chatbot-academic': {
        problemContext: 'University students and faculty faced fragmented departmental documentation, scattered curriculum PDFs, and ambiguous thesis procedure guidelines across separate portals.',
        engineeringApproach: 'Constructed a Graph-based Retrieval-Augmented Generation (RAG) system utilizing Python LangGraph. Decoupled the inference tier using a self-hosted Ollama server for model-agnostic local LLM execution, paired with an SSE-enabled React interface.',
        keyImplementation: [
          'Implemented LangGraph conditional state graph routing queries between factual curriculum retrieval, thesis procedure steps, and general queries.',
          'Engineered chunking and vector embedding pipeline ingestion for academic guidebooks into local persistent vector storage.',
          'Created model-agnostic dispatch layer interfacing with Ollama API for zero-cost, privacy-compliant on-premises inference.',
          'Built streaming response pipeline over Server-Sent Events (SSE) consumed by a responsive React interface.',
        ],
      },
      'eyecon-api': {
        problemContext: 'Machine learning researchers developed ophthalmic pathology classification models in PyTorch/Python, but raw models exceeded memory limits and response thresholds on budget cloud deployments.',
        engineeringApproach: 'Converted PyTorch/Keras weight graphs into TensorFlow.js format, eliminating heavy Python runtime overhead. Wrapped inference in a lightweight Node.js/Express container engineered for Google Cloud Run serverless deployment.',
        keyImplementation: [
          'Executed model conversion pipeline transforming SavedModel graphs to web-optimized TensorFlow.js topology and shard files.',
          'Engineered in-memory image buffer decoder transforming raw multipart uploads to 4D tensors without disk I/O bottlenecks.',
          'Configured stateless Google Cloud Run deployment with concurrency management and horizontal autoscaling to zero.',
          'Published open-source service repository with automated container build definitions.',
        ],
      },
    },
  },
  skills: {
    sectionNum: '04',
    sectionTitle: 'SPECIFICATION MATRIX',
  },
  contact: {
    sectionNum: '05',
    sectionTitle: 'DISPATCH & COLOPHON',
    headline: 'HAVE A SYSTEM WORTH BUILDING?',
    lead: 'Open for backend architecture, distributed systems, IoT middleware, and hardware integration contracts or full-time roles.',
    labels: {
      email: 'DIRECT DISPATCH (EMAIL)',
      github: 'SOURCE CODE (GITHUB)',
      linkedin: 'PROFESSIONAL LOG (LINKEDIN)',
      cv: 'SPECIFICATION CURRICULUM VITAE',
      copyEmail: 'COPY ADDRESS',
      copiedNotice: '[ COPIED TO CLIPBOARD ]',
      notPublished: 'NOT PUBLISHED',
    },
  },
  footer: {
    pageInfo: 'PAGE 06 OF 06 // END OF JOURNAL',
    wibClock: 'WIB / UTC+7',
    rights: 'ALL RIGHTS RESERVED.',
  },
};
