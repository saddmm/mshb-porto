import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const EXPORT_DIR = path.join(ROOT_DIR, 'exports');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/home/saddam/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  '/home/saddam/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const CHROME_BIN = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME_BIN) {
  console.error('No Chromium/Chrome binary found. Set CHROME_PATH and retry.');
  process.exit(1);
}

const cvContent = {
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
      'Lulusan S1 Informatika (IPK 3.80/4.00) dan Software Engineer dengan pengalaman membangun sistem backend berskala enterprise, arsitektur API (REST, GraphQL, SSE, WebSocket), middleware IoT berbasis event (NATS JetStream), serta aplikasi web dan desktop. Menguasai Go (Fiber, Gin, PocketBase), TypeScript/JavaScript (Node.js, Express.js, React.js, Electron.js), PHP (Laravel), Python (FastAPI, LangGraph), C# (.NET), serta pengelolaan infrastruktur Docker dan Cloud (GCP, Linux VPS). Siap bekerja penuh waktu dan bergabung segera.',
    experiences: [
      {
        title: 'Programmer, Fingerspot.io',
        period: '02 Februari 2026 – 31 Oktober 2026',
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
        period: '01 April 2025 – 30 Juli 2025',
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
      'B.Sc. in Informatics graduate (GPA 3.80/4.00) and Software Engineer experienced in building enterprise backend systems, REST/GraphQL/SSE/WebSocket APIs, event-driven IoT middleware (NATS JetStream), and web/desktop applications. Proficient in Go (Fiber, Gin, PocketBase), TypeScript/JavaScript (Node.js, Express.js, React.js, Electron.js), PHP (Laravel), Python (FastAPI, LangGraph), C# (.NET), and Docker/Cloud infrastructure (GCP, Linux VPS). Available for full-time roles and immediate start.',
    experiences: [
      {
        title: 'Programmer, Fingerspot.io',
        period: 'February 02, 2026 – October 31, 2026',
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
        period: 'April 01, 2025 – July 30, 2025',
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

function renderHtml(data) {
  const linksHtml = data.links
    .map((l) => `<a href="${l.url}">${l.label}</a>`)
    .join(' <span class="sep">|</span> ');

  const experienceHtml = data.experiences
    .map(
      (exp) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-title">${exp.title}</span>
          <span class="entry-date">${exp.period}</span>
        </div>
        ${exp.intro ? `<p class="entry-intro">${exp.intro}</p>` : ''}
        <ul>
          ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const educationHtml = data.education
    .map(
      (edu) => `
      <div class="entry edu-entry">
        <div class="entry-head">
          <span class="entry-title">${edu.institution}</span>
          <span class="entry-date">${edu.period}</span>
        </div>
        ${edu.description ? `<p class="entry-desc">${edu.description}</p>` : ''}
        ${edu.bullets ? `<ul>${edu.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
      </div>`
    )
    .join('');

  const projectsHtml = data.projects
    .map(
      (proj) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-title">${proj.title}${
            proj.linkUrl
              ? ` <span class="sep">|</span> <a href="${proj.linkUrl}">${proj.linkLabel}</a>`
              : ''
          }</span>
          <span class="entry-date">${proj.year}</span>
        </div>
        <ul>
          ${proj.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const skillsHtml = data.skills
    .map(
      (s) => `
      <p class="skill-row"><b>${s.label} :</b> ${s.value}</p>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${data.lang}">
<head>
  <meta charset="utf-8" />
  <title>${data.docTitle}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 13mm 15mm 13mm 15mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Liberation Serif', 'Times New Roman', Times, serif;
      font-size: 9.6pt;
      line-height: 1.35;
      color: #111111;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
    }

    a {
      color: #1155cc;
      text-decoration: underline;
    }

    code {
      font-family: 'Liberation Mono', 'Courier New', monospace;
      font-size: 8.6pt;
    }

    .header {
      margin-bottom: 10px;
    }

    .header h1 {
      font-size: 13.5pt;
      font-weight: 700;
      letter-spacing: 0.2px;
      margin-bottom: 2px;
      color: #000000;
    }

    .header .meta-line {
      font-size: 9.5pt;
      line-height: 1.35;
    }

    .sep {
      color: #444444;
      font-weight: 400;
    }

    section {
      margin-top: 9px;
    }

    h2 {
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.3px;
      border-bottom: 1.3px solid #111111;
      padding-bottom: 2px;
      margin-bottom: 5px;
      color: #000000;
      break-after: avoid;
      page-break-after: avoid;
    }

    .summary-text {
      text-align: left;
    }

    .entry {
      margin-bottom: 7px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .entry:last-child {
      margin-bottom: 0;
    }

    .edu-entry {
      margin-bottom: 5px;
    }

    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      margin-bottom: 2px;
    }

    .entry-title {
      font-weight: 700;
      font-size: 9.7pt;
      color: #000000;
    }

    .entry-title a {
      font-weight: 400;
    }

    .entry-date {
      font-size: 9.3pt;
      white-space: nowrap;
      color: #111111;
      flex-shrink: 0;
    }

    .entry-intro,
    .entry-desc {
      margin-bottom: 2px;
    }

    ul {
      padding-left: 16px;
      margin-top: 1px;
    }

    li {
      margin-bottom: 2px;
    }

    li:last-child {
      margin-bottom: 0;
    }

    .skill-row {
      margin-bottom: 2.5px;
      line-height: 1.35;
    }

    .skill-row:last-child {
      margin-bottom: 0;
    }
  </style>
</head>
<body>
  <header class="header">
    <h1>${data.name}</h1>
    <div class="meta-line">${data.location}</div>
    <div class="meta-line">
      <a href="mailto:${data.email}">${data.email}</a> <span class="sep">|</span> ${data.phone}
    </div>
    <div class="meta-line">${linksHtml}</div>
  </header>

  <section>
    <h2>${data.sections.summary}</h2>
    <p class="summary-text">${data.summary}</p>
  </section>

  <section>
    <h2>${data.sections.experience}</h2>
    ${experienceHtml}
  </section>

  <section>
    <h2>${data.sections.education}</h2>
    ${educationHtml}
  </section>

  <section>
    <h2>${data.sections.projects}</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>${data.sections.skills}</h2>
    ${skillsHtml}
  </section>
</body>
</html>`;
}

async function waitForDevTools(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const pages = await res.json();
      if (Array.isArray(pages) && pages[0]?.webSocketDebuggerUrl) {
        return pages[0].webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const listeners = new Map();

    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          const id = nextId++;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        waitForEvent(eventName, timeoutMs = 10000) {
          return new Promise((res, rej) => {
            const timer = setTimeout(() => rej(new Error(`Timeout waiting for ${eventName}`)), timeoutMs);
            const arr = listeners.get(eventName) || [];
            arr.push((params) => {
              clearTimeout(timer);
              res(params);
            });
            listeners.set(eventName, arr);
          });
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method && listeners.has(msg.method)) {
        const cbs = listeners.get(msg.method);
        listeners.delete(msg.method);
        cbs.forEach((cb) => cb(msg.params));
      }
    });

    ws.addEventListener('error', reject);
  });
}

async function renderPdf(cdp, html, fileName) {
  const frameTree = await cdp.send('Page.getFrameTree');
  await cdp.send('Page.setDocumentContent', {
    frameId: frameTree.frameTree.frame.id,
    html,
  });

  await cdp.send('Runtime.evaluate', {
    expression: 'document.fonts.ready.then(() => true)',
    awaitPromise: true,
  });

  const { data } = await cdp.send('Page.printToPDF', {
    landscape: false,
    displayHeaderFooter: false,
    printBackground: true,
    paperWidth: 8.27,
    paperHeight: 11.69,
    preferCSSPageSize: true,
  });

  const pdfBuffer = Buffer.from(data, 'base64');
  const publicPath = path.join(PUBLIC_DIR, fileName);
  const exportPath = path.join(EXPORT_DIR, fileName);

  fs.writeFileSync(publicPath, pdfBuffer);
  fs.writeFileSync(exportPath, pdfBuffer);

  console.log(`Generated: ${publicPath}`);
  console.log(`Generated: ${exportPath}`);
}

async function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.mkdirSync(EXPORT_DIR, { recursive: true });

  const debugPort = 9232;
  const chrome = spawn(
    CHROME_BIN,
    [
      '--no-sandbox',
      '--disable-gpu',
      '--headless=new',
      `--remote-debugging-port=${debugPort}`,
      '--window-size=1200,1700',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'ignore'] }
  );

  try {
    const wsUrl = await waitForDevTools(debugPort);
    const cdp = await createCdpClient(wsUrl);
    await cdp.send('Page.enable');

    await renderPdf(cdp, renderHtml(cvContent.id), 'cv-saddam-id.pdf');
    await renderPdf(cdp, renderHtml(cvContent.en), 'cv-saddam-en.pdf');

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
