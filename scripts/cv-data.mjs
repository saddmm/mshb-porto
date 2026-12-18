export const cvContent = {
  id: {
    lang: 'id',
    docTitle: 'CV - Muhammad Saddam Heykal Bustomy (ID)',
    name: 'MUHAMMAD SADDAM HEYKAL BUSTOMY',
    location: 'Pasuruan, Jawa Timur, Indonesia',
    email: 'sadam.abc25@gmail.com',
    phone: '+62895396005148',
    links: [
      { label: 'LinkedIn', url: 'https://linkedin.com/in/saddmm' },
      { label: 'Portfolio', url: 'https://mshb-porto.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/saddmm' },
    ],
    sections: {
      summary: 'RINGKASAN PROFIL',
      experience: 'PENGALAMAN KERJA',
      education: 'RIWAYAT PENDIDIKAN',
      projects: 'PROYEK',
      skills: 'KEMAMPUAN',
    },
    summary:
      'Lulusan S1 Informatika (IPK 3.80/4.00) dan Software Engineer dengan pengalaman membangun sistem backend berskala enterprise, arsitektur API (REST, GraphQL, SSE, WebSocket), middleware IoT berbasis event (NATS JetStream), serta aplikasi web dan desktop. Menguasai Go (Fiber, Gin, PocketBase), TypeScript/JavaScript (Node.js, Express.js, React.js, Electron.js), PHP (Laravel), Python (FastAPI, LangGraph), C# (.NET), serta pengelolaan infrastruktur Docker dan Cloud (GCP, Linux VPS).',
    experiences: [
      {
        title: 'Programmer, Fingerspot.io',
        shortTitle: 'Programmer - Fingerspot.io',
        period: '02 Februari 2026 – 31 Oktober 2026',
        shortPeriod: 'Februari 2026 - Oktober 2026',
        intro:
          'Berkontribusi dalam pengembangan platform absensi biometrik enterprise dan middleware perangkat IoT yang digunakan oleh ribuan perusahaan klien di seluruh Indonesia.',
        bullets: [
          'Merefaktor layanan push <b>Node.js</b> terdahulu dengan menghapus mekanisme <i>polling</i> basis data per detik per perangkat, sehingga beban CPU server dan lonjakan trafik jaringan berkurang secara signifikan.',
          'Membangun middleware IoT terpadu berbasis <b>Go</b> dan <b>NATS JetStream</b> dengan lapisan penerjemah protokol <i>pluggable</i> serta antrean perintah berprioritas (high, normal, low) di <b>NATS KV</b> untuk mendukung HTTP <i>polling</i> maupun koneksi TCP persisten.',
          'Mengembangkan <i>client library</i> <b>Go</b> dan <b>PHP</b> (REST &amp; NATS) serta layanan latar belakang <b>Go</b> untuk menyinkronkan data biometrik antara basis data relasional dan aliran <i>event</i> real-time <b>NATS JetStream</b>.',
          'Mengembangkan aplikasi desktop absensi Windows (<b>Electron.js + React</b>) yang mengorkestrasi adaptor lokal (<b>.NET</b> &amp; <b>Go</b>, serta dukungan <b>PocketBase/SQLite</b> untuk operasi luring) dengan kompatibilitas hingga Windows 7, dipadukan sinkronisasi hybrid melalui REST API <b>Laravel</b>.',
          'Berkolaborasi aktif dengan Project Manager, tim QA, dan developer via <b>Jira</b> untuk memastikan siklus <i>bug fix</i> dan rilis fitur berjalan tepat waktu sesuai standar kualitas.',
        ],
      },
      {
        title: 'QA Engineer &amp; Backend Developer Intern, PT. Era Kita Indonesia',
        shortTitle: 'QA Engineer &amp; Backend Developer Intern - PT. Era Kita Indonesia',
        period: '01 April 2025 – 30 Juli 2025',
        shortPeriod: 'April 2025 - Juli 2025',
        bullets: [
          'Melaksanakan pengujian kualitas (<b>QA</b>) terstruktur terhadap layanan telemetri dan pelacakan posisi armada transportasi umum guna memastikan reliabilitas sistem sebelum rilis.',
          'Mengembangkan API website dan layanan backend pelacakan bus secara <i>real-time</i> menggunakan <b>Node.js</b>, <b>Express.js</b>, serta arsitektur <b>GraphQL</b> (<i>subscriptions</i>).',
          'Memvalidasi konsistensi skema API dan kelengkapan <i>payload</i> permintaan antar-<i>endpoint</i> operasional dispatch.',
        ],
      },
    ],
    education: [
      {
        institution: 'Universitas Muhammadiyah Sidoarjo',
        period: '2022 – 2026',
        bullets: ['S1 Informatika | IPK: 3.80 / 4.00'],
      },
      {
        institution: 'Bangkit Academy 2024 – Cloud Computing Learning Path',
        period: '2024',
        description:
          'Memperoleh keterampilan Cloud Computing menggunakan Google Cloud Platform (GCP), termasuk pengelolaan infrastruktur cloud, deployment container, dan optimalisasi layanan berbasis cloud.',
      },
    ],
    projects: [
      {
        title: 'ModuPOS – Multi-Tenant POS &amp; Service Operations SaaS',
        year: '2026',
        linkLabel: 'Live',
        linkUrl: 'https://modupos.my.id',
        bullets: [
          'Merancang arsitektur <i>modular monolith</i> menggunakan <b>Go (Fiber v3)</b> dan <b>PostgreSQL</b> dengan <i>Row-Level Security</i> (WithTenantTx) serta query <i>type-safe</i> <b>sqlc</b> untuk mengisolasi 11 modul domain antar-tenant.',
          'Menangani transaksi <i>checkout</i>, pemotongan stok, dan alokasi komisi teknisi dalam satu transaksi ACID menggunakan aritmetika desimal presisi (shopspring/decimal).',
          'Membangun antarmuka monorepo <b>React + TypeScript + Tailwind CSS</b> (dasbor admin, terminal kasir, portal pelanggan) dengan pembaruan status real-time via <b>SSE</b> pada Linux VPS melalui <b>Cloudflare Tunnel</b>.',
        ],
      },
      {
        title: 'Real-Time Bus Tracker – Public Transit Telemetry Backend',
        year: '2025',
        bullets: [
          'Menginisialisasi dan membangun layanan backend pelacakan posisi bus secara <i>real-time</i> menggunakan <b>Node.js</b>, <b>Express.js</b>, dan <b>GraphQL Subscriptions</b>.',
          'Merancang skema API serta memvalidasi <i>payload</i> telemetri kendaraan antar-<i>endpoint</i> operasional untuk mendukung pemantauan armada secara langsung.',
        ],
      },
      {
        title: 'Chatbot Academic – Campus Q&amp;A Assistant &amp; Local AI',
        year: '2025',
        linkLabel: 'Link',
        linkUrl: 'https://github.com/saddmm/chatbot-academic',
        bullets: [
          'Membangun asisten tanya jawab akademik berbasis <i>Retrieval-Augmented Generation</i> (RAG) menggunakan <b>Python (FastAPI)</b>, <b>LangGraph</b>, dan <b>Vector Storage</b> lokal untuk mengarahkan kueri silabus dan panduan kampus.',
          'Mengintegrasikan model LLM <i>self-hosted</i> melalui <b>Ollama</b> untuk menjaga privasi data tanpa biaya API pihak ketiga, serta menyajikan respons <i>streaming</i> (<b>SSE</b>) ke antarmuka <b>React.js</b>.',
        ],
      },
      {
        title: 'Posyandu API Service – Public Health &amp; Child Growth Backend',
        year: '2024',
        linkLabel: 'Link',
        linkUrl: 'https://play.google.com/store/apps/details?id=com.bima.posyandu&amp;hl=id',
        bullets: [
          'Mengembangkan REST API layanan Posyandu menggunakan <b>Go (Fiber)</b>, <b>MySQL</b>, dan <b>GORM</b> dengan autentikasi <b>JWT</b> serta kontrol akses berbasis peran (kader, remaja, admin).',
          'Mengimplementasikan kalkulasi standar antropometri <b>WHO</b> untuk deteksi dini risiko stunting pada anak, serta mengemas layanan dengan <b>Docker</b> (<i>multi-stage build</i>) pada <b>Linux VPS</b>.',
        ],
      },
      {
        title: 'EYECON API – Eye Photo Screening Inference API',
        year: '2024',
        linkLabel: 'Link',
        linkUrl: 'https://github.com/EYECON-Capstone/api-ml-dev',
        bullets: [
          'Mengonversi model skrining citra mata ke format <b>TensorFlow.js</b> dan membangun REST API ringan berbasis <b>Node.js + Express.js</b> untuk inferensi langsung di memori tanpa <i>runtime</i> Python.',
          'Mengemas layanan dengan <b>Docker</b> dan men-deploy pada <b>Google Cloud Run</b> agar mampu menangani unggahan konkuren dengan penskalaan otomatis hingga nol saat idle.',
        ],
      },
    ],
    skills: [
      { label: 'Bahasa Pemrograman', value: 'Go (Golang), TypeScript, JavaScript, Python, PHP, C#, SQL.' },
      {
        label: 'Frontend & Desktop',
        value: 'React.js, Electron.js, Next.js, Tailwind CSS, Bootstrap, HTML5/CSS3.',
      },
      {
        label: 'Backend & Runtime',
        value: 'Go Fiber (v2/v3), Go Gin, Node.js, Express.js, Laravel, ASP.NET Core (.NET), FastAPI, Flask, PocketBase, LangGraph, LangChain.',
      },
      {
        label: 'Arsitektur API & Messaging',
        value: 'REST API, GraphQL (Subscriptions), NATS JetStream / KV, WebSocket, Server-Sent Events (SSE), gRPC, Apache Kafka, Google Cloud Pub/Sub, Firebase Cloud Messaging (FCM).',
      },
      {
        label: 'Database & Penyimpanan',
        value: 'PostgreSQL (RLS, sqlc), MySQL (GORM), SQLite, Redis, MongoDB, Google Cloud Firestore, Vector Storage (ChromaDB), AWS S3 / MinIO / S3-Compatible Storage (Garage).',
      },
      {
        label: 'Cloud, DevOps & Tools',
        value: 'Docker, Google Cloud Platform (GCP), Google Cloud Run, Linux Server (Ubuntu/Debian VPS), Nginx Reverse Proxy, Cloudflare Tunnel, Git, Jira, Bitbucket Pipelines, Atlas DB Migrations, Docusaurus, Postman.',
      },
    ],
  },
  en: {
    lang: 'en',
    docTitle: 'CV - Muhammad Saddam Heykal Bustomy (EN)',
    name: 'MUHAMMAD SADDAM HEYKAL BUSTOMY',
    location: 'Pasuruan, East Java, Indonesia',
    email: 'sadam.abc25@gmail.com',
    phone: '+62895396005148',
    links: [
      { label: 'LinkedIn', url: 'https://linkedin.com/in/saddmm' },
      { label: 'Portfolio', url: 'https://mshb-porto.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/saddmm' },
    ],
    sections: {
      summary: 'PROFILE SUMMARY',
      experience: 'WORK EXPERIENCE',
      education: 'EDUCATION',
      projects: 'PROJECTS',
      skills: 'TECHNICAL SKILLS',
    },
    summary:
      'B.Sc. in Informatics graduate (GPA 3.80/4.00) and Software Engineer experienced in building enterprise backend systems, REST/GraphQL/SSE/WebSocket APIs, event-driven IoT middleware (NATS JetStream), and web/desktop applications. Proficient in Go (Fiber, Gin, PocketBase), TypeScript/JavaScript (Node.js, Express.js, React.js, Electron.js), PHP (Laravel), Python (FastAPI, LangGraph), C# (.NET), and Docker/Cloud infrastructure (GCP, Linux VPS).',
    experiences: [
      {
        title: 'Programmer, Fingerspot.io',
        shortTitle: 'Programmer - Fingerspot.io',
        period: 'February 02, 2026 – October 31, 2026',
        shortPeriod: 'February 2026 - October 2026',
        intro:
          'Contributed to enterprise biometric attendance platforms and IoT device middleware deployed across thousands of client organizations in Indonesia.',
        bullets: [
          'Refactored the legacy <b>Node.js</b> push service by eliminating per-second database polling per device, substantially reducing server CPU utilization and recurring bandwidth spikes.',
          'Engineered unified <b>Go</b> IoT middleware on <b>NATS JetStream</b> featuring a pluggable protocol translation layer and a prioritized command queue (high, normal, low) backed by <b>NATS KV</b> supporting HTTP polling and persistent TCP push connections.',
          'Authored <b>Go</b> and <b>PHP</b> client libraries (REST &amp; NATS) alongside a <b>Go</b> background listener service to synchronize biometric templates and stream real-time device events between relational databases and <b>NATS JetStream</b>.',
          'Developed a Windows desktop attendance application (<b>Electron.js + React</b>) orchestrating local background adaptors (<b>.NET</b> &amp; <b>Go</b>, plus <b>PocketBase/SQLite</b> local persistence for offline readiness) backward-compatible down to Windows 7, paired with <b>Laravel</b> REST API hybrid sync.',
          'Collaborated actively with Project Managers, QA teams, and fellow developers via <b>Jira</b> to ensure timely bug-fix cycles and quality-assured feature releases.',
        ],
      },
      {
        title: 'QA Engineer &amp; Backend Developer Intern, PT. Era Kita Indonesia',
        shortTitle: 'QA Engineer &amp; Backend Developer Intern - PT. Era Kita Indonesia',
        period: 'April 01, 2025 – July 30, 2025',
        shortPeriod: 'April 2025 - July 2025',
        bullets: [
          'Executed structured <b>QA</b> test suites for public transit telemetry and real-time vehicle positioning services to ensure production reliability prior to release.',
          'Developed website APIs and a real-time bus tracking backend utilizing <b>Node.js</b>, <b>Express.js</b>, and <b>GraphQL</b> subscriptions.',
          'Validated API schemas and request payloads across transit dispatch endpoints to maintain service consistency.',
        ],
      },
    ],
    education: [
      {
        institution: 'Universitas Muhammadiyah Sidoarjo',
        period: '2022 – 2026',
        bullets: ['B.Sc. in Informatics | GPA: 3.80 / 4.00'],
      },
      {
        institution: 'Bangkit Academy 2024 – Cloud Computing Learning Path',
        period: '2024',
        description:
          'Acquired hands-on Cloud Computing skills on Google Cloud Platform (GCP), covering cloud infrastructure management, containerized application deployment, and cloud service optimization.',
      },
    ],
    projects: [
      {
        title: 'ModuPOS – Multi-Tenant POS &amp; Service Operations SaaS',
        year: '2026',
        linkLabel: 'Live',
        linkUrl: 'https://modupos.my.id',
        bullets: [
          'Architected a modular monolith backend with <b>Go (Fiber v3)</b> and <b>PostgreSQL</b> Row-Level Security (WithTenantTx) plus type-safe <b>sqlc</b> queries isolating 11 domain modules per tenant.',
          'Processed checkout, inventory deduction, and technician commission allocation within single ACID database transactions using exact decimal arithmetic (shopspring/decimal).',
          'Built a <b>React + TypeScript + Tailwind CSS</b> monorepo (admin dashboard, POS terminal, customer portal) with tenant-isolated <b>Server-Sent Events (SSE)</b> deployed on a Linux VPS via <b>Cloudflare Tunnel</b>.',
        ],
      },
      {
        title: 'Real-Time Bus Tracker – Public Transit Telemetry Backend',
        year: '2025',
        bullets: [
          'Initialized and built a real-time bus positioning backend utilizing <b>Node.js</b>, <b>Express.js</b>, and <b>GraphQL Subscriptions</b>.',
          'Designed GraphQL API schemas and validated vehicle telemetry payloads across operational endpoints for live fleet tracking.',
        ],
      },
      {
        title: 'Chatbot Academic – Campus Q&amp;A Assistant &amp; Local AI',
        year: '2025',
        linkLabel: 'Link',
        linkUrl: 'https://github.com/saddmm/chatbot-academic',
        bullets: [
          'Built an academic Retrieval-Augmented Generation (RAG) Q&amp;A assistant using <b>Python (FastAPI)</b>, <b>LangGraph</b>, and local <b>Vector Storage</b> to route queries across course syllabi and thesis regulations.',
          'Integrated a self-hosted <b>Ollama</b> LLM runtime to preserve data privacy without paid third-party APIs, streaming incremental responses via <b>SSE</b> to a <b>React.js</b> interface.',
        ],
      },
      {
        title: 'Posyandu API Service – Public Health &amp; Child Growth Backend',
        year: '2024',
        linkLabel: 'Link',
        linkUrl: 'https://play.google.com/store/apps/details?id=com.bima.posyandu&amp;hl=id',
        bullets: [
          'Developed a community health REST API with <b>Go (Fiber)</b>, <b>MySQL</b>, and <b>GORM</b> featuring <b>JWT</b> authentication and role-based access control for cadres, adolescents, and admins.',
          'Implemented automated <b>WHO</b> anthropometric z-score calculations for child growth and stunting risk screening, packaged via multi-stage <b>Docker</b> builds on a <b>Linux VPS</b>.',
        ],
      },
      {
        title: 'EYECON API – Eye Photo Screening Inference API',
        year: '2024',
        linkLabel: 'Link',
        linkUrl: 'https://github.com/EYECON-Capstone/api-ml-dev',
        bullets: [
          'Converted the trained eye-screening model to <b>TensorFlow.js</b> and built a lightweight <b>Node.js + Express.js</b> REST API performing in-memory tensor inference without a Python runtime.',
          'Containerized the service with <b>Docker</b> and deployed on <b>Google Cloud Run</b> to handle concurrent uploads with automatic scale-to-zero efficiency.',
        ],
      },
    ],
    skills: [
      { label: 'Languages', value: 'Go (Golang), TypeScript, JavaScript, Python, PHP, C#, SQL.' },
      {
        label: 'Frontend & Desktop',
        value: 'React.js, Electron.js, Next.js, Tailwind CSS, Bootstrap, HTML5/CSS3.',
      },
      {
        label: 'Backend & Runtime',
        value: 'Go Fiber (v2/v3), Go Gin, Node.js, Express.js, Laravel, ASP.NET Core (.NET), FastAPI, Flask, PocketBase, LangGraph, LangChain.',
      },
      {
        label: 'APIs & Messaging',
        value: 'REST API, GraphQL (Subscriptions), NATS JetStream / KV, WebSocket, Server-Sent Events (SSE), gRPC, Apache Kafka, Google Cloud Pub/Sub, Firebase Cloud Messaging (FCM).',
      },
      {
        label: 'Databases & Storage',
        value: 'PostgreSQL (RLS, sqlc), MySQL (GORM), SQLite, Redis, MongoDB, Google Cloud Firestore, Vector Storage (ChromaDB), AWS S3 / MinIO / S3-Compatible Storage (Garage).',
      },
      {
        label: 'Cloud, DevOps & Tools',
        value: 'Docker, Google Cloud Platform (GCP), Google Cloud Run, Linux Server (Ubuntu/Debian VPS), Nginx Reverse Proxy, Cloudflare Tunnel, Git, Jira, Bitbucket Pipelines, Atlas DB Migrations, Docusaurus, Postman.',
      },
    ],
  },
};
