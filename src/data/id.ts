import type { SiteText } from './types';

export const idText: SiteText = {
  meta: {
    title: 'Muhammad Saddam Heykal Bustomy — Software Engineer (Backend, Desktop, IoT)',
    description: 'Portofolio Muhammad Saddam Heykal Bustomy. Systems engineer yang berfokus pada arsitektur backend, runtime desktop, dan integrasi hardware biometrik.',
  },
  utility: {
    status: 'TERBUKA UNTUK PELUANG ARSITEKTUR & BACKEND',
    locationLabel: 'PASURUAN, INDONESIA',
  },
  nav: {
    about: 'Tentang',
    experience: 'Pengalaman',
    caseStudies: 'Project',
    skills: 'Keahlian',
    contact: 'Kontak',
    hireMe: 'KOLABORASI ↗',
    cv: 'UNDUH CV',
    cvUnavailable: 'CV BELUM TERSEDIA',
    menuOpen: 'BUKA MENU',
    menuClose: 'TUTUP MENU',
    switchLangAria: 'Ganti ke Bahasa Inggris',
  },
  hero: {
    statement: 'BACKEND & SYSTEMS ENGINEER.',
    summary: 'Merancang middleware Go terpadu yang menjembatani hardware IoT multi-vendor dengan cloud enterprise via NATS JetStream. Berpengalaman membangun runtime desktop multi-proses serta backend REST/GraphQL performa tinggi dengan jaminan konsistensi data yang ketat.',
    btnExplore: 'LIHAT PROYEK PILIHAN ↓',
    btnContact: 'HUBUNGI SAYA →',
    diagramTitle: 'Alur Data Hardware ke Cloud',
    diagramDesc: 'Komunikasi dua arah antara terminal biometrik, runtime aplikasi desktop, dan layanan backend terdistribusi',
  },
  about: {
    sectionNum: '01',
    sectionTitle: 'TENTANG & MANIFESTO',
    manifestoHeading: 'PERANGKAT LUNAK TIDAK BERHENTI DI LAYAR.',
    manifestoBody: [
      'Keandalan rekayasa sistem teruji jauh di balik lapisan antarmuka. Sistem di level produksi bertumpu pada protokol biner, state machine yang disiplin, sinkronisasi offline yang fault-tolerant, serta komunikasi hardware berlatensi rendah.',
      'Baik saat mengurai payload hex biner mesin absensi biometrik, mengelola antrean perintah multi-tenant via NATS JetStream, maupun menjalankan kontainerisasi inferensi edge machine learning, fokus saya selalu sama: eksekusi yang deterministik dan arsitektur yang bersih.',
    ],
    dossierHeading: 'CATATAN REKAYASA',
    dossierParagraphs: [
      'Berbasis di Pasuruan, Jawa Timur, saya menangani pengembangan backend terdistribusi, integrasi runtime desktop Windows, hingga pipeline komunikasi hardware IoT.',
      'Berpengalaman memigrasikan push endpoint monolitik legacy ke microservice Go, merancang protocol library yang modular, serta mengorkestrasi binary child-process di lingkungan desktop client yang terbatas.',
    ],
    academicHeading: 'RIWAYAT PENDIDIKAN & PROGRAM',
    labels: {
      degree: 'Program Studi',
      institution: 'Perguruan Tinggi',
      gpa: 'IPK',
      program: 'Program Industri',
    },
  },
  experience: {
    sectionNum: '02',
    sectionTitle: 'LOG PENGALAMAN TEKNIS',
    tableHeaders: {
      logId: 'LOG_ID',
      period: 'PERIODE',
      entity: 'PERUSAHAAN / ORGANISASI',
      role: 'POSISI',
      category: 'KATEGORI SISTEM',
      contributions: 'KONTRIBUSI UTAMA & SPESIFIKASI',
    },
    entries: {
      'EXP-01': {
        contributions: [
          'Mengoptimasi infrastruktur push SDK Node.js legacy: mengeliminasi polling MySQL per perangkat per detik, memangkas beban CPU server dari ~90% ke ~20%, serta menormalkan lonjakan bandwidth dari 30 GB/5 menit ke tingkat aman.',
          'Membangun middleware IoT berbasis Go (team-device-hub) yang mengonsolidasikan 5 protokol hardware biometrik (Vivo, Revo, Vida, Vega, ZKTeco) ke dalam arsitektur event-driven NATS JetStream, menggantikan 5 service polling terpisah.',
          'Menerapkan pola protocol translator yang memisahkan serialisasi perintah tiap vendor (CGI-Digest, binary hex, ISAPI XML, JSON) dari execution engine utama, sehingga integrasi hardware baru tidak menyentuh core layer.',
          'Merancang priority command buffer (high/normal/low) yang mendukung HTTP pull-polling maupun TCP push persisten dengan persistensi state via NATS KV.',
          'Mengembangkan client library untuk Go, PHP (REST), dan PHP (NATS) dengan interface matriks kapabilitas serta in-memory device filtering berlatensi sub-milidetik untuk menangani 100k+ perangkat.',
          'Membangun aplikasi desktop absensi berbasis Electron (v1.6.4) yang mengorkestrasi empat child binary (.NET Revo, backend Go PocketBase, adapter ZK, dan adapter Realand) dengan dukungan penuh Windows 7.',
          'Mengembangkan daemon Go fio-nats-listener untuk menjembatani database MySQL Laravel legacy dengan event streaming NATS JetStream real-time serta sinkronisasi template biometrik.',
        ],
      },
      'EXP-02': {
        contributions: [
          'Menjalankan QA validation suite pada sistem telemetri armada dan positioning kendaraan transportasi publik.',
          'Mengembangkan service backend tracking bus real-time menggunakan Express.js dan GraphQL subscriptions.',
          'Menjaga konsistensi skema API serta memvalidasi integritas payload pada endpoint dispatch armada.',
        ],
      },
    },
  },
  caseStudies: {
    sectionNum: '03',
    sectionTitle: 'PROJECT PILIHAN',
    labels: {
      problem: '01 // Masalah & Konteks',
      approach: '02 // Pendekatan Teknis',
      architecture: '03 // Arsitektur & Alur Sistem',
      implementation: '04 // Implementasi Utama',
      stack: '05 // Spesifikasi Tech Stack',
      repoLink: 'REPOSITORY ↗',
      liveLink: 'LIVE SYSTEM ↗',
      inferredNote: 'Komponen bertanda (INFERRED) diturunkan dari kebutuhan topologi runtime.',
    },
    studies: {
      'posyandu-api-service': {
        problemContext: 'Pencatatan manual berbasis buku dan spreadsheet terpisah di posyandu rentan memicu kehilangan data, memperlambat deteksi stunting pada balita, serta menghambat pemantauan kesehatan remaja di tingkat desa.',
        engineeringApproach: 'Merancang microservice REST modular menggunakan Go Fiber dan database MySQL. Menerapkan role-based access control (remaja, kader, admin) serta kalkulasi antropometri deterministik yang mengacu pada standar baku WHO.',
        keyImplementation: [
          'Mengimplementasikan algoritma antropometri standar WHO untuk kalkulasi ambang batas z-score (TB/U, BB/U, dan BB/TB) secara presisi.',
          'Membangun autentikasi stateless berbasis JWT dengan middleware verifikasi role untuk tiga tingkatan hak akses pengguna.',
          'Menyusun skema database relasional terindeks via GORM untuk pencatatan dan pelacakan riwayat kesehatan jangka panjang lintas posyandu.',
          'Mengemas service ke dalam kontainer Docker menggunakan multi-stage build untuk otomatisasi deployment yang efisien pada VPS Linux.',
        ],
      },
      'chatbot-academic': {
        problemContext: 'Mahasiswa dan dosen kesulitan mencari pedoman akademik, silabus program studi, dan panduan skripsi yang tersebar di beragam dokumen PDF serta portal terpisah tanpa sistem pencarian terpadu.',
        engineeringApproach: 'Membangun sistem Retrieval-Augmented Generation (RAG) berbasis state graph menggunakan Python LangGraph. Mengintegrasikan server Ollama lokal agar eksekusi LLM berjalan mandiri tanpa ketergantungan API cloud, dipadukan dengan antarmuka streaming React.',
        keyImplementation: [
          'Merancang conditional state graph pada LangGraph untuk merutekan kueri pengguna secara dinamis: kurikulum, prosedur skripsi, atau pertanyaan umum.',
          'Membangun pipeline chunking dokumen dan embedding panduan akademik ke dalam penyimpanan vektor lokal yang persisten.',
          'Mengembangkan modul integrasi ke API Ollama untuk menjalankan inferensi open-source LLM secara lokal tanpa biaya API pihak ketiga.',
          'Mengimplementasikan streaming response berbasis Server-Sent Events (SSE) yang terhubung langsung ke antarmuka React.',
        ],
      },
      'eyecon-api': {
        problemContext: 'Model klasifikasi patologi retina berbasis PyTorch/Python membutuhkan alokasi memori besar dan lambat merespons ketika di-deploy pada server cloud berbiaya hemat.',
        engineeringApproach: 'Mengonversi graph bobot model PyTorch/Keras ke format TensorFlow.js guna memangkas overhead runtime Python, lalu membungkus inferensi dalam service Node.js/Express yang dioptimalkan untuk serverless Google Cloud Run.',
        keyImplementation: [
          'Menjalankan pipeline konversi model dari SavedModel ke format graph dan weight shards TensorFlow.js.',
          'Membangun in-memory image buffer decoder yang memproses upload gambar multipart langsung menjadi tensor 4D tanpa bottleneck I/O disk.',
          'Mengonfigurasi deployment serverless di Google Cloud Run dengan manajemen konkurensi dan auto-scaling hingga nol (scale-to-zero).',
          'Mempublikasikan repository open-source lengkap dengan konfigurasi otomatis build kontainer siap pakai.',
        ],
      },
    },
  },
  skills: {
    sectionNum: '04',
    sectionTitle: 'MATRIKS KEAHLIAN TEKNIS',
  },
  contact: {
    sectionNum: '05',
    sectionTitle: 'KONTAK & KOLOFON',
    headline: 'PUNYA SISTEM YANG INGIN DIBANGUN?',
    lead: 'Terbuka untuk peluang arsitektur backend, sistem terdistribusi, middleware IoT, serta integrasi hardware — baik kontrak maupun purnawaktu.',
    labels: {
      email: 'KOMUNIKASI LANGSUNG (EMAIL)',
      github: 'KODE SUMBER (GITHUB)',
      linkedin: 'PROFIL PROFESIONAL (LINKEDIN)',
      cv: 'CURRICULUM VITAE (CV)',
      copyEmail: 'SALIN EMAIL',
      copiedNotice: '[ TERSALIN KE CLIPBOARD ]',
      notPublished: 'BELUM DIPUBLIKASIKAN',
    },
  },
  footer: {
    pageInfo: 'HALAMAN 06 DARI 06 // AKHIR JURNAL',
    wibClock: 'WIB / UTC+7',
    rights: 'HAK CIPTA DILINDUNGI.',
  },
};
