import type { SiteText } from './types';

export const idText: SiteText = {
  meta: {
    title: 'Muhammad Saddam Heykal Bustomy — Software Engineer (Backend, Desktop, IoT)',
    description: 'Portofolio Muhammad Saddam Heykal Bustomy. Systems engineer yang fokus pada arsitektur backend, desktop runtime, dan integrasi hardware biometrik.',
  },
  utility: {
    status: 'TERBUKA UNTUK PERAN ARSITEKTUR & BACKEND',
    locationLabel: 'PASURUAN, INDONESIA',
  },
  nav: {
    about: 'Tentang',
    experience: 'Pengalaman',
    caseStudies: 'Studi Kasus',
    skills: 'Skill',
    contact: 'Kontak',
    hireMe: 'REKRUT SAYA ↗',
    cv: 'UNDUH CV',
    cvUnavailable: 'CV BELUM TERSEDIA',
    menuOpen: 'BUKA MENU',
    menuClose: 'TUTUP MENU',
    switchLangAria: 'Ganti ke Bahasa Inggris',
  },
  hero: {
    statement: 'REKAYASA MELAMPAUI ANTARMUKA.',
    summary: 'Merancang dan membangun middleware Go terpadu yang menjembatani hardware IoT multi-merek dengan cloud enterprise melalui NATS JetStream. Mengembangkan desktop runtime multi-proses dan backend REST/GraphQL berkinerja tinggi tanpa toleransi inkonsistensi data.',
    btnExplore: 'LIHAT KARYA TERPILIH ↓',
    btnContact: 'HUBUNGI SAYA →',
    diagramTitle: 'Alur Data Hardware ke Cloud',
    diagramDesc: 'Siklus komunikasi dua arah antara terminal biometrik fisik, runtime aplikasi desktop, dan layanan backend terdistribusi',
  },
  about: {
    sectionNum: '01',
    sectionTitle: 'TENTANG & MANIFESTO',
    manifestoHeading: 'PERANGKAT LUNAK TIDAK BERHENTI DI LAYAR.',
    manifestoBody: [
      'Kualitas rekayasa sistem ditentukan di bawah lapisan antarmuka. Sistem nyata bekerja pada level protokol biner, state machine yang ketat, sinkronisasi data offline yang tahan gangguan, dan latensi rendah komunikasi hardware fisik.',
      'Mulai dari menerjemahkan data biner heksadesimal scanner absensi, mengelola antrean perintah multi-tenant di NATS JetStream, hingga mengemas inferensi edge machine learning dalam kontainer, fokus utama saya adalah eksekusi terprediksi dan kejelasan arsitektur.',
    ],
    dossierHeading: 'DOSIR REKAYASA',
    dossierParagraphs: [
      'Berdomisili di Pasuruan, Jawa Timur, bekerja lintas layanan backend terdistribusi, integrasi desktop Windows, dan alur komunikasi hardware IoT.',
      'Berpengalaman memigrasikan endpoint push monolitik warisan menjadi kluster microservice Go, merancang library protokol mandiri, dan mengelola binary child-process di lingkungan desktop yang terbatas.',
    ],
    academicHeading: 'CATATAN AKADEMIK & PROGRAM',
    labels: {
      degree: 'Program Studi',
      institution: 'Perguruan Tinggi',
      gpa: 'IPK',
      program: 'Program Industri',
    },
  },
  experience: {
    sectionNum: '02',
    sectionTitle: 'LOG PENGALAMAN REKAYASA',
    tableHeaders: {
      logId: 'LOG_ID',
      period: 'PERIODE',
      entity: 'PERUSAHAAN / ENTITAS',
      role: 'JABATAN',
      category: 'KATEGORI SISTEM',
      contributions: 'KONTRIBUSI KUNCI & SPESIFIKASI',
    },
    entries: {
      'EXP-01': {
        contributions: [
          'Mengoptimasi infrastruktur push SDK Node.js warisan: menghapus polling MySQL per-device per-detik, menurunkan CPU server dari ~90% ke ~20% dan memotong lonjakan bandwidth dari 30 GB/5 menit ke level normal.',
          'Membangun middleware IoT Go terpadu (team-device-hub) mengonsolidasikan 5 protokol hardware biometrik (Vivo, Revo, Vida, Vega, ZKTeco) ke arsitektur event-driven NATS JetStream, menggantikan 5 layanan polling independen.',
          'Menerapkan pola penerjemah protokol yang memisahkan serialisasi perintah tiap merek (CGI-Digest, binary hex, ISAPI XML, JSON) dari mesin eksekusi utama — penambahan merek baru tidak memerlukan perubahan pada lapisan bersama.',
          'Merancang buffer perintah berprioritas (tinggi/normal/rendah) yang mendukung pull polling HTTP dan push TCP persisten dengan penyimpanan state NATS KV.',
          'Mengembangkan client library untuk Go, PHP (REST), dan PHP (NATS) dengan antarmuka matriks kapabilitas dan filter perangkat in-memory berlatensi sub-milidetik untuk armada 100k+ perangkat.',
          'Membangun aplikasi desktop absensi Electron (v1.6.4) yang mengorkestrasi empat child binary terpisah (adaptor .NET Revo, backend Go PocketBase, adaptor ZK, adaptor Realand) dengan kompatibilitas Windows 7.',
          'Mengembangkan daemon Go fio-nats-listener sebagai jembatan skema MySQL Laravel warisan dengan streaming event NATS JetStream real-time dan sinkronisasi template biometrik.',
        ],
      },
      'EXP-02': {
        contributions: [
          'Menjalankan suite validasi QA untuk sistem telemetri armada dan penentuan posisi kendaraan transit publik.',
          'Mengembangkan backend pelacak bus real-time dengan Express.js dan langganan skema GraphQL.',
          'Menjaga konsistensi skema API dan memvalidasi keutuhan payload pada endpoint dispatch transit.',
        ],
      },
    },
  },
  caseStudies: {
    sectionNum: '03',
    sectionTitle: 'STUDI KASUS TERPILIH',
    labels: {
      problem: '01 // Masalah & Konteks',
      approach: '02 // Pendekatan Engineering',
      architecture: '03 // Arsitektur & Alur Sistem',
      implementation: '04 // Implementasi Utama',
      stack: '05 // Spesifikasi Tech Stack',
      repoLink: 'REPOSITORY ↗',
      liveLink: 'LIVE SYSTEM ↗',
      inferredNote: 'Komponen bertanda (INFERRED) diturunkan dari kebutuhan topologi runtime.',
    },
    studies: {
      'posyandu-api-service': {
        problemContext: 'Pencatatan manual di posyandu desa rentan kehilangan data dan memperlambat deteksi stunting pada balita serta pemantauan berkala kesehatan remaja di berbagai pos kesehatan.',
        engineeringApproach: 'Merancang microservice REST berkinerja tinggi menggunakan Go Fiber dengan basis data MySQL. Menerapkan kontrol akses berbasis peran (remaja, kader, admin) dan kalkulasi antropometri baku standar WHO.',
        keyImplementation: [
          'Mengimplementasikan formula kalkulasi antropometri standar evaluasi ambang batas z-score (TB/U, BB/U, dan BB/TB).',
          'Membangun alur autentikasi JWT stateless dengan verifikasi middleware peran bertingkat untuk tiga kelompok pengguna.',
          'Menyusun skema relasional terindeks via GORM untuk pencatatan riwayat kesehatan longitudinal lintas posyandu.',
          'Mengemas layanan ke dalam kontainer Docker multi-stage build untuk otomatisasi deployment pada server VPS Linux.',
        ],
      },
      'chatbot-academic': {
        problemContext: 'Mahasiswa dan dosen menghadapi kendala pencarian pedoman akademik, silabus program studi, dan panduan skripsi yang tersebar di berbagai dokumen portal tanpa struktur pencarian terpadu.',
        engineeringApproach: 'Membangun arsitektur Retrieval-Augmented Generation (RAG) berbasis grafik status menggunakan Python LangGraph. Mengintegrasikan server lokal Ollama agar eksekusi LLM tidak bergantung pada vendor cloud, dilengkapi antarmuka web streaming React.',
        keyImplementation: [
          'Membangun grafik alur kerja LangGraph yang mengarahkan pertanyaan pengguna ke jalur informasi kurikulum, skripsi, atau pertanyaan umum.',
          'Menyusun pipeline pemecahan dokumen (chunking) dan embedding panduan akademik ke dalam penyimpanan vektor lokal persisten.',
          'Mengembangkan modul komunikasi modular ke API Ollama untuk menjalankan inferensi model terbuka secara lokal tanpa biaya API eksternal.',
          'Membangun alur streaming token tanggapan berbasis Server-Sent Events (SSE) yang terhubung ke UI React.',
        ],
      },
      'eyecon-api': {
        problemContext: 'Model klasifikasi patologi retina hasil pelatihan tim machine learning berbasis PyTorch/Python memerlukan alokasi memori besar dan lambat merespons saat di-deploy pada server cloud berbiaya hemat.',
        engineeringApproach: 'Mengonversi bobot model PyTorch/Keras ke format runtime TensorFlow.js untuk memangkas overhead eksekusi Python. Membungkus inferensi dalam service Node.js/Express ringan yang di-deploy ke Google Cloud Run.',
        keyImplementation: [
          'Menjalankan pipeline konversi model dari SavedModel ke format graf dan pecahan berkas bobot TensorFlow.js.',
          'Membangun dekoder buffer gambar in-memory yang memproses unggahan gambar multipart langsung ke tensor 4 dimensi tanpa I/O disk.',
          'Mengonfigurasi deployment serverless Google Cloud Run dengan pengaturan konkurensi dan auto-scaling hingga 0 instans.',
          'Mempublikasikan repository kode sumber terbuka beserta konfigurasi build kontainer siap pakai.',
        ],
      },
    },
  },
  skills: {
    sectionNum: '04',
    sectionTitle: 'SPESIFIKASI MATRIKS SKILL',
  },
  contact: {
    sectionNum: '05',
    sectionTitle: 'KONTAK & KOLOFON',
    headline: 'PUNYA SISTEM YANG LAYAK DIBANGUN?',
    lead: 'Terbuka untuk peran arsitektur backend, sistem terdistribusi, middleware IoT, dan integrasi hardware baik kontrak maupun purnawaktu.',
    labels: {
      email: 'KOMUNIKASI LANGSUNG (EMAIL)',
      github: 'KODE SUMBER (GITHUB)',
      linkedin: 'LOG PROFESIONAL (LINKEDIN)',
      cv: 'SPESIFIKASI CURRICULUM VITAE',
      copyEmail: 'SALIN ALAMAT',
      copiedNotice: '[ TERSALIN KE CLIPBOARD ]',
      notPublished: 'BELUM DIPUBLIKASIKAN',
    },
  },
  footer: {
    pageInfo: 'PAGE 06 OF 06 // END OF JOURNAL',
    wibClock: 'WIB / UTC+7',
    rights: 'HAK CIPTA DILINDUNGI.',
  },
};
