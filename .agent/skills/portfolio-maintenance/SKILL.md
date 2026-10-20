# Portfolio Maintenance & Achievement Updater
Skill ID: `portfolio-maintenance`

Gunakan skill ini untuk memelihara (maintenance) kode portfolio Muhammad Saddam Heykal Bustomy, memperbarui pencapaian kerja (experience log), studi kasus (case studies), keahlian (skills matrix), statistik (stats), dan data pribadi/CV secara konsisten dan aman tanpa merusak tipe TypeScript atau desain sistem.

---

## 1. Lokasi File Data & Arsitektur Utama

Semua data portfolio bersifat **terpusat dan terpisah dari UI** (`src/data/`):

| File | Fungsi | Yang Disimpan |
|---|---|---|
| `src/data/types.ts` | Kontrak TypeScript | Type definitions (`ExperienceEntry`, `CaseStudy`, `SharedData`, `SiteText`, dll) |
| `src/data/shared.ts` | Data invariabel & struktural | Info pribadi, kontak, link CV, statistik, ID proyek, diagram SVG, skill |
| `src/data/en.ts` | Konten Bahasa Inggris | Ringkasan pengalaman, narasi case study, teks UI EN |
| `src/data/id.ts` | Konten Bahasa Indonesia | Ringkasan pengalaman, narasi case study, teks UI ID |
| `src/data/index.ts` | Data loader | Menggabungkan `shared` + `en` atau `id` berdasarkan rute |

Komponen UI (`src/components/`) **hanya membaca data dari props**. Jangan pernah hardcode data teks atau metrik langsung ke dalam file `.astro`.

---

## 2. Playbook Pembaruan Pencapaian (Achievements)

### A. Menambah / Memperbarui Riwayat Pengalaman (Experience Log)

Setiap entri pengalaman memiliki kode log format `EXP-XX` (contoh: `EXP-01`, `EXP-02`).

**Langkah 1: Tambahkan struktur di `src/data/shared.ts`**
```ts
// src/data/shared.ts -> experience array
{
  id: 'EXP-04',
  company: 'Nama Perusahaan / Startup',
  companyUrl: 'https://perusahaan.com', // atau undefined
  role: 'Software Engineer / Backend Lead',
  period: '2024 — Sekarang',
  location: 'Jakarta (Remote)',
  tags: ['Go', 'PostgreSQL', 'Docker', 'Redis'],
  featuredMetric: {
    value: '-75%',
    label: 'Query Latency Reduction',
  },
}
```

**Langkah 2: Tambahkan teks EN di `src/data/en.ts`**
```ts
// src/data/en.ts -> experience array (urutan ID harus cocok)
{
  id: 'EXP-04',
  summary: 'Deskripsi ringkas tanggung jawab utama dalam 1-2 kalimat padat.',
  highlights: [
    'Optimized database queries decreasing p99 latency from 1.2s to 300ms across 2M daily records.',
    'Engineered automated reconciliation service processing 50k transactions/hour with zero data loss.',
  ],
}
```

**Langkah 3: Tambahkan teks ID di `src/data/id.ts`**
```ts
// src/data/id.ts -> experience array
{
  id: 'EXP-04',
  summary: 'Deskripsi ringkas tanggung jawab utama dalam Bahasa Indonesia.',
  highlights: [
    'Mengoptimalkan kueri database yang memangkas latensi p99 dari 1.2s menjadi 300ms untuk 2 juta rekaman per hari.',
    'Membangun layanan rekonsiliasi otomatis berkapasitas 50 ribu transaksi/jam tanpa kehilangan data.',
  ],
}
```

---

### B. Menambah / Memperbarui Case Study Proyek

Setiap case study memiliki layout ritmis: `'split'` | `'wide'` | `'inverted'`.

**Langkah 1: Daftarkan di `src/data/shared.ts`**
```ts
// src/data/shared.ts -> caseStudies array
{
  id: 'CS-04',
  title: 'Nama Sistem / Proyek',
  role: 'Lead Architect & Backend Engineer',
  year: '2024',
  layout: 'split', // 'split' (grid kiri-kanan), 'wide' (lebar penuh), atau 'inverted' (posisi terbalik)
  tags: ['Golang', 'gRPC', 'RabbitMQ', 'PostgreSQL'],
  repoUrl: 'https://github.com/saddmm/nama-repo', // opsional
  liveUrl: 'https://demo.example.com', // opsional
  diagramId: 'system-flow', // opsional jika ada diagram arsitektur SVG
}
```

**Langkah 2: Tambahkan narasi di `src/data/en.ts` & `src/data/id.ts`**
Di kedua file bahasa, tambahkan objek di dalam `caseStudies`:
- `tagline`: Subjudul teknis proyek.
- `problem`: Masalah teknis nyata yang dihadapi (skalabilitas, bottleneck, kegagalan sistem).
- `solution`: Keputusan arsitektur teknis yang diambil.
- `impact`: Metrik kuantitatif hasil (misal: "Menurunkan pemakaian memori hingga 40%").
- `architectureNotes`: Penjelasan alur diagram jika ada.

---

### C. Memperbarui Statistik Global (Stats Bar)

Jika ada pertambahan tahun kerja, jumlah proyek sukses, atau metrik performa:
Buka `src/data/shared.ts` bagian `stats`:
```ts
stats: {
  totalWorkYears: '3+',
  totalProjects: '15+',
  uptimeAverage: '99.9%',
  techStackCount: '18',
  pushSdkReduction: '-70% CPU',
}
```

---

### D. Memperbarui Skills Matrix

Buka `src/data/shared.ts` bagian `skills`:
Setiap kategori memuat:
- `category`: Nama grup (Backend Core, Desktop & Low-level, IoT & Hardware, Infrastructure & DB).
- `skills`: Array string skill (`['Go', 'Node.js', 'Rust', 'Docker']`).
- `level`: `'production'` | `'proficient'` | `'familiar'`.

---

### E. Memperbarui CV File / Info Kontak

1. **File CV**:
   - Taruh PDF di folder `mshb-portfolio/public/cv-saddam-heykal.pdf`.
   - Di `src/data/shared.ts` update `person.cvUrl = '/cv-saddam-heykal.pdf'` atau link Google Drive / LinkedIn.
2. **Email / WhatsApp / Sosmed**:
   - Update `person.email`, `person.githubUrl`, `person.linkedinUrl` di `src/data/shared.ts`.
   - Update otomatis tercermin di Hero, Nav, Contact Section, dan Footer.

---

## 3. Aturan Desain & Invarian Kode (Wajib Ditaati)

1. **Strict Dark Mode Token**:
   - Jangan gunakan warna hex langsung di CSS komponen.
   - Gunakan selalu CSS Variable yang ter-scope per surface:
     - `var(--bg)`: Background permukaan aktif
     - `var(--fg)`: Warna teks utama
     - `var(--fg-muted)`: Warna teks sekunder/mono
     - `var(--line)`: Warna garis border/grid
     - `var(--vermilion)`: Warna aksen brutalist (#E84E27)
   - Setiap section dibungkus `data-surface="dark"`, `"mid"`, atau `"deep"`.

2. **Konsistensi Tombol (Buttons)**:
   - Tombol interaktif menggunakan class `.btn`:
     - `.btn.btn-solid`: Background putih/cream kontras + hard shadow `3px 3px 0 var(--fg-muted)`.
     - `.btn.btn-outline`: Border garis + hard shadow, fill saat di-hover.
     - `.btn.btn-ghost`: Transparan tanpa border/shadow (hanya untuk link teks ringan).

3. **Zero Framework & Vanilla TS Only**:
   - Tidak boleh memasukkan framework React/Vue/Svelte ke Astro client.
   - Script interaktif murni TypeScript di `src/scripts/` (`nav.ts`, `clock.ts`, `copy.ts`, `reveal.ts`, dll).

4. **Diagram SVG & Kontainer Responsif**:
   - SVG diagram arsitektur harus diletakkan dalam pembungkus scroll:
     ```css
     overflow-x: auto;
     -webkit-overflow-scrolling: touch;
     max-width: 100%;
     ```
   - Selalu set `min-width: 0` pada kolom flex/grid anak agar tidak memaksa container keluar layar.

---

## 4. Prosedur Verifikasi Sebelum Rilis (Checklist)

Jalankan perintah ini di dalam direktori `mshb-portfolio`:

```powershell
# 1. Validasi Tipe TypeScript & Template Astro
npm run check

# 2. Build Static Output
npm run build

# 3. Uji Responsivitas (360px, 768px, 1280px)
# Pastikan tidak ada horizontal scrollbar pada dokumen:
# document.documentElement.scrollWidth === window.innerWidth
```
Jika `npm run check` dan `npm run build` lulus tanpa error, perubahan aman untuk di-commit dan di-deploy.
