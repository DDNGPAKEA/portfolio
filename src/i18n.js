const STORAGE_KEY = 'portfolio_lang'

const INDONESIA_TIMEZONES = new Set([
  'Asia/Jakarta',
  'Asia/Pontianak',
  'Asia/Makassar',
  'Asia/Ujung_Pandang',
  'Asia/Jayapura',
])

export function detectBrowserLanguage() {
  if (typeof window === 'undefined') return 'id'

  // 1. Honor explicit user preference if saved
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en') return saved
  } catch {
    // Ignore storage access restrictions
  }

  // 2. Check browser locales / region subtags (e.g. id, id-ID, en-ID)
  const locales =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language].filter(Boolean)

  const hasIndonesianLocale = locales.some((locale) => {
    const normalized = String(locale).toLowerCase()
    return normalized === 'id' || normalized.startsWith('id-') || normalized.endsWith('-id')
  })

  if (hasIndonesianLocale) return 'id'

  // 3. Check browser region via IANA timezone (e.g. Indonesian user with en-US browser UI)
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (timeZone && INDONESIA_TIMEZONES.has(timeZone)) {
      return 'id'
    }
  } catch {
    // Ignore Intl errors and fall back to English
  }

  // 4. Default to English for non-Indonesia regions
  return 'en'
}

export function saveLanguagePreference(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Ignore storage access restrictions
  }
}

export const TRANSLATIONS = {
  id: {
    meta: {
      title: 'Dadang Subiantoro — Full-Stack Web Developer | WMS & Building Systems',
      description:
        'Portofolio Dadang Subiantoro — Full-Stack Web Developer spesialis WMS Gudang, Manajemen Inventaris, dan Sistem Audit Building & Sipil.',
    },
    nav: [
      { id: 'home', label: 'Beranda' },
      { id: 'proyek', label: 'Proyek' },
      { id: 'profil', label: 'Profil & Stack' },
      { id: 'kontak', label: 'Kontak' },
    ],
    header: {
      cta: 'Hubungi Saya',
      mobileCta: 'Chat WhatsApp',
      menuAria: 'Buka menu navigasi',
      langSwitchAria: 'Pilih bahasa',
    },
    whatsapp: {
      heroUrl:
        'https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.',
      contactUrl:
        'https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20tertarik%20berdiskusi%20mengenai%20proyek%20atau%20peluang%20kerja.',
    },
    hero: {
      eyebrow: 'Full-Stack Web Developer · Binjai, Sumatera Utara',
      headline: 'Membangun Sistem Web Operasional untuk Gudang & Sipil.',
      bioPrefix: 'Saya ',
      bioSuffix:
        '. Fokus saya merancang aplikasi web yang dipakai langsung di lapangan — mulai dari manajemen stok pupuk, serah terima karung, inventaris alat, hingga audit kerusakan perumahan dan kalkulasi kebutuhan material.',
      ctaProjects: 'Lihat Studi Proyek',
      ctaWhatsapp: 'WhatsApp: 0821-7260-8920',
      specs: [
        {
          label: 'Peran Saat Ini',
          value: 'PT Cipta Futura',
          sub: 'Juni 2024 – Sekarang',
          accent: false,
        },
        {
          label: 'Stack Utama',
          value: 'Laravel 13 · React 19',
          sub: 'PostgreSQL · PWA · Gemini AI',
          accent: false,
        },
        {
          label: 'Skala Sistem',
          value: '66+ Alat · 56 Blok',
          sub: 'WMS Gudang & Modul Sipil',
          accent: true,
        },
      ],
      photoAlt: 'Foto Formal Dadang Subiantoro',
      captionRight: 'Portofolio / 2026',
    },
    projects: {
      eyebrow: '01 / Studi Proyek',
      heading: 'Sistem yang Dibangun',
      tabs: [
        { id: 'all', label: 'Semua (2)' },
        { id: 'wms', label: '01 WMS Gudang' },
        { id: 'building', label: '02 Building & Sipil' },
      ],
      wms: {
        tag: 'PROYEK 01',
        title: 'WMS Gudang & Inventaris Operasional',
        desc: 'Dikembangkan secara mandiri dari nol untuk menggantikan pencatatan kertas di gudang perkebunan. Menangani pergerakan stok pupuk, palet gudang, serah terima karung bekas, hingga peminjaman inventaris alat.',
        stack:
          'PHP 8.4 · Laravel 13 · React 19 · Inertia.js · PostgreSQL · Tailwind CSS · PWA · WebAuthn · Gemini Vision',
        outputLabel: 'Output:',
        previewHeader: 'Output: Stock Manifest A4',
        previewZoom: 'Perbesar',
        previewAlt: 'Preview Dokumen Stock Manifest WMS Gudang',
        previewCaption: 'Klik untuk melihat dokumen penuh',
        modalTitle: 'WMS Gudang — Stock Manifest A4',
        modules: [
          {
            num: '01',
            id: 'fifo',
            title: 'Stok Pupuk, Batch FIFO & Peta Palet 3D',
            desc: 'Pengeluaran barang otomatis memprioritaskan stok terlama (FIFO), dilengkapi peta palet gudang 3D interaktif, simulasi pengambilan pupuk, stock opname (Excel/PDF), dan cetak Stock Manifest A4 ber-QR Code.',
            output: 'Peta Palet 3D · Simulasi Ambil Pupuk · Stock Manifest QR',
          },
          {
            num: '02',
            id: 'pkp',
            title: 'Serah Terima Karung (PKP) & TTD Digital',
            desc: 'Rekonsiliasi pengembalian karung bekas pakai dari mandor blok dengan kalkulator terintegrasi, tanda tangan digital langsung di layar ponsel untuk mandor dan petugas, serta REST API v1.',
            output: 'Canvas TTD Mandor & Petugas · Kalkulator PKP · Export PDF',
          },
          {
            num: '03',
            id: 'inventaris',
            title: 'Inventaris Alat, AI Visual Search & OCR',
            desc: 'Peminjaman serta inspeksi berkala alat acara dan sipil. Mendukung identifikasi nama/tipe barang cukup lewat kamera ponsel (Gemini Vision), OCR scan laporan harian, dan login sidik jari Passkey (WebAuthn).',
            output: 'Gemini Vision Search · OCR Laporan Harian · WebAuthn Passkey',
          },
          {
            num: '04',
            id: 'peta',
            title: 'Peta Pemupukan Kebun & Sinkronisasi 2-Arah',
            desc: 'Pemantauan status pemupukan 56 blok lintas 4 divisi kebun beserta rekomendasi analisis AI, terhubung langsung dengan webhook 2-arah ke WhatsApp dan Google Sheets.',
            output: '56 Blok / 4 Divisi · Webhook WhatsApp · Google Sheets Sync',
          },
        ],
      },
      building: {
        tag: 'PROYEK 02',
        subtag: 'Modul Sipil & Perumahan',
        title: 'Sistem Building, Audit Perumahan & Kebutuhan Material',
        desc: 'Berfokus pada kebutuhan pekerjaan sipil: audit kondisi perumahan di lapangan dan perhitungan otomatis kebutuhan barang berdasarkan titik kerusakan yang diinput, terhubung dengan kontrol peminjaman alat sipil.',
        capabilities: [
          {
            num: '01',
            title: 'Audit Kondisi Perumahan',
            desc: 'Pencatatan titik kerusakan bangunan secara terstruktur per unit rumah dan elemen fisik (plafon, dinding, atap, lantai, sanitasi).',
          },
          {
            num: '02',
            title: 'Kalkulasi Otomatis Kebutuhan Material',
            desc: 'Mengonversi titik dan luas kerusakan yang diinput di lapangan menjadi daftar serta volume barang perbaikan secara otomatis.',
          },
          {
            num: '03',
            title: 'Kontrol 66+ Alat Kerja Sipil',
            desc: 'Pelacakan peminjaman dan jadwal pemakaian Scaffolding, Bor, Gerinda, Waterpass, hingga Hammer Tester lintas camp dan lokasi proyek.',
          },
          {
            num: '04',
            title: 'Inspeksi Fisik & Laporan Resmi',
            desc: 'Monitoring kondisi kelayakan alat dan bangunan (Baik, Rusak Ringan, Rusak Berat, Dalam Servis) yang langsung diekspor ke Excel dan PDF.',
          },
        ],
        calc: {
          title: 'Simulasi Kalkulasi Material dari Titik Kerusakan',
          subtitle: 'Centang titik kerusakan di bawah untuk menghitung rekap kebutuhan barang',
          reset: 'Reset',
          selectAll: 'Pilih Semua',
          unitLabel: 'Unit Audit',
          unitValue: 'Blok C-04',
          activePointsLabel: 'Titik Aktif',
          totalAreaLabel: 'Total Luas',
          recapTitle: 'Rekap Kebutuhan Material',
          itemCountSuffix: 'item barang',
          emptyState:
            'Pilih minimal satu titik kerusakan di atas untuk menampilkan estimasi kebutuhan material.',
          damagePoints: [
            {
              id: 'plafon',
              point: 'Plafon Kamar Utama — Rembes & Lapuk',
              area: 12,
              severity: 'Sedang',
              materials: [
                { name: 'Gypsum 9mm', qty: 4, unit: 'lbr' },
                { name: 'Hollow Galvanis', qty: 8, unit: 'btg' },
                { name: 'Compound', qty: 1, unit: 'sak' },
              ],
            },
            {
              id: 'dinding',
              point: 'Dinding Sisi Timur — Retak Rambut',
              area: 18,
              severity: 'Ringan',
              materials: [
                { name: 'Semen 50kg', qty: 2, unit: 'zak' },
                { name: 'Cat Eksterior', qty: 5, unit: 'kg' },
                { name: 'Plamir Dinding', qty: 2, unit: 'kg' },
              ],
            },
            {
              id: 'atap',
              point: 'Atap Teras Depan — Seng Korosi',
              area: 9,
              severity: 'Prioritas',
              materials: [
                { name: 'Seng Gelombang', qty: 6, unit: 'lbr' },
                { name: 'Paku Payung', qty: 1, unit: 'kg' },
                { name: 'Kayu Reng', qty: 4, unit: 'btg' },
              ],
            },
            {
              id: 'lantai',
              point: 'Lantai Dapur — Keramik Pecah',
              area: 6,
              severity: 'Sedang',
              materials: [
                { name: 'Keramik 40×40', qty: 7, unit: 'dus' },
                { name: 'Semen 50kg', qty: 2, unit: 'zak' },
                { name: 'Nat Keramik', qty: 2, unit: 'bks' },
              ],
            },
          ],
        },
      },
    },
    profile: {
      eyebrow: '02 / Latar Belakang & Teknologi',
      heading: 'Profil, Pengalaman & Stack Teknis',
      bio1Prefix: 'Lulusan ',
      bio1Highlight: 'Rekayasa Perangkat Lunak (SMKN 1 Binjai, 2024)',
      bio1Suffix:
        ' yang terbiasa menangani siklus pengembangan secara penuh — mulai dari memetakan alur kerja tim gudang dan sipil, merancang struktur database, hingga men-deploy aplikasi yang andal di lapangan.',
      bio2: 'Pendekatan saya berfokus pada kejelasan data dan kecepatan input di perangkat seluler, sehingga staf non-teknis dapat bekerja lebih cepat tanpa terbebani prosedur pencatatan manual.',
      historyHeading: 'Riwayat Kerja & Pendidikan',
      history: [
        {
          title: 'IT System Developer & Warehouse Specialist',
          org: 'PT Cipta Futura',
          desc: 'Membangun dan memelihara sistem WMS gudang, inventaris alat acara & sipil, serta modul audit kebutuhan barang lapangan.',
          period: 'Jun 2024 – Sekarang',
          highlight: true,
        },
        {
          title: 'SMKN 1 Binjai',
          org: 'Jurusan Rekayasa Perangkat Lunak (RPL)',
          desc: 'Pengembangan aplikasi web, basis data relasional, pemrograman terstruktur, dan algoritma.',
          period: '2021 – 2024',
          highlight: false,
        },
      ],
      stackGroups: [
        {
          id: 'backend',
          label: 'Backend & Data',
          items: [
            {
              name: 'PHP 8.4 & Laravel 13',
              detail: 'Arsitektur inti WMS, ledger mutasi FIFO, RBAC multi-role, & API PKP.',
            },
            {
              name: 'PostgreSQL & MySQL',
              detail: 'Skema relasional transaksi gudang, histori inspeksi, & log aktivitas.',
            },
            {
              name: 'DomPDF & Maatwebsite Excel',
              detail: 'Pembuatan dokumen resmi A4 Stock Manifest, bon barang, & rekap opname.',
            },
          ],
        },
        {
          id: 'frontend',
          label: 'Frontend & Lapangan',
          items: [
            {
              name: 'React 19 & Inertia.js',
              detail: 'Antarmuka operasional cepat tanpa reload & kalkulator estimasi material.',
            },
            {
              name: 'Tailwind CSS & Alpine.js',
              detail: 'Form lapangan mobile-first, peta palet 3D, & canvas tanda tangan.',
            },
            {
              name: 'PWA & WebAuthn Passkey',
              detail: 'Service Worker untuk area kebun minim sinyal & login sidik jari.',
            },
          ],
        },
        {
          id: 'integration',
          label: 'AI & Infrastruktur',
          items: [
            {
              name: 'Google Gemini Vision API',
              detail: 'Pencarian visual alat lewat kamera, OCR laporan harian, & rekomendasi blok.',
            },
            {
              name: 'WhatsApp & Google Sheets',
              detail: 'Webhook sinkronisasi data dua arah antara sistem web dan operasional.',
            },
            {
              name: 'Docker & Railway Cloud',
              detail: 'Deployment produksi otomatis dengan self-healing storage asset.',
            },
          ],
        },
      ],
      certs: {
        heading: 'Sertifikasi & Pembelajaran',
        note: 'Terus memperdalam fondasi query SQL dan pengolahan data relasional untuk menunjang pengembangan backend.',
        viewBtn: 'Lihat Sertifikat',
        verifyBtn: 'Verifikasi',
        items: [
          {
            id: 'sql-conditional',
            title: 'Mahir Logika Kondisional',
            issuer: 'Ngulik Data',
            track: 'SQL · Pembelajaran Aktif',
            date: '25 Des 2026',
            desc: 'Pendalaman logika kondisional SQL untuk penyaringan, percabangan, dan klasifikasi data terstruktur.',
            image: '/assets/certificates/mahir-logika-kondisional-certificate.png',
            verifyUrl: 'https://ngulikdata.com/certificates/0BvOthvzYV3P',
            credentialId: '0BvOthvzYV3P',
          },
          {
            id: 'sql-101',
            title: 'SQL 101: Belajar SQL dari Nol',
            issuer: 'Ngulik Data',
            track: 'SQL · Fundamental',
            date: '17 Des 2026',
            desc: 'Fondasi query SQL, pemahaman struktur tabel relasional, seleksi data, serta agregasi dasar.',
            image: '/assets/certificates/sql-101-certificate.png',
            verifyUrl: 'https://ngulikdata.com/certificates/E2m4j5p7KpBI',
            credentialId: 'E2m4j5p7KpBI',
          },
        ],
      },
    },
    contact: {
      eyebrow: '03 / Kontak',
      heading: 'Tertarik Berdiskusi atau Kerja Sama?',
      desc: 'Silakan hubungi saya untuk kebutuhan pengembangan sistem informasi operasional, WMS gudang, audit building/sipil, atau peluang kerja.',
      copy: 'Salin',
      copied: 'Disalin',
      locationLabel: 'Lokasi',
      locationValue: 'Binjai, Sumatera Utara, Indonesia',
      backToTop: 'Kembali ke atas ↑',
    },
    modal: {
      closeAria: 'Tutup preview',
      verifyExternal: 'Buka Verifikasi Resmi',
    },
  },

  en: {
    meta: {
      title: 'Dadang Subiantoro — Full-Stack Web Developer | WMS & Building Systems',
      description:
        'Portfolio of Dadang Subiantoro — Full-Stack Web Developer specializing in Warehouse Management Systems (WMS), Inventory Control, and Civil & Building Audit Applications.',
    },
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'proyek', label: 'Projects' },
      { id: 'profil', label: 'Profile & Stack' },
      { id: 'kontak', label: 'Contact' },
    ],
    header: {
      cta: 'Contact Me',
      mobileCta: 'Chat on WhatsApp',
      menuAria: 'Toggle navigation menu',
      langSwitchAria: 'Select language',
    },
    whatsapp: {
      heroUrl:
        'https://wa.me/6282172608920?text=Hi%20Dadang,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
      contactUrl:
        'https://wa.me/6282172608920?text=Hi%20Dadang,%20I%20am%20interested%20in%20discussing%20a%20project%20or%20opportunity.',
    },
    hero: {
      eyebrow: 'Full-Stack Web Developer · Binjai, North Sumatra',
      headline: 'Building Operational Web Systems for Warehousing & Civil Works.',
      bioPrefix: "I'm ",
      bioSuffix:
        '. I focus on designing field-ready web applications used directly on-site — from fertilizer stock control, used-sack handover reconciliation, and equipment inventory to housing damage audits and automated material estimation.',
      ctaProjects: 'View Case Studies',
      ctaWhatsapp: 'WhatsApp: +62 821-7260-8920',
      specs: [
        {
          label: 'Current Role',
          value: 'PT Cipta Futura',
          sub: 'Jun 2024 – Present',
          accent: false,
        },
        {
          label: 'Core Stack',
          value: 'Laravel 13 · React 19',
          sub: 'PostgreSQL · PWA · Gemini AI',
          accent: false,
        },
        {
          label: 'System Scale',
          value: '66+ Tools · 56 Blocks',
          sub: 'Warehouse WMS & Civil Modules',
          accent: true,
        },
      ],
      photoAlt: 'Formal Portrait of Dadang Subiantoro',
      captionRight: 'Portfolio / 2026',
    },
    projects: {
      eyebrow: '01 / Case Studies',
      heading: 'Systems Built',
      tabs: [
        { id: 'all', label: 'All (2)' },
        { id: 'wms', label: '01 Warehouse WMS' },
        { id: 'building', label: '02 Building & Civil' },
      ],
      wms: {
        tag: 'PROJECT 01',
        title: 'Warehouse WMS & Operational Inventory',
        desc: 'Independently engineered from scratch to replace paper-based tracking in plantation warehouses. Handles fertilizer stock movements, warehouse pallet mapping, used-sack handover reconciliation, and field tool inventory.',
        stack:
          'PHP 8.4 · Laravel 13 · React 19 · Inertia.js · PostgreSQL · Tailwind CSS · PWA · WebAuthn · Gemini Vision',
        outputLabel: 'Output:',
        previewHeader: 'Output: A4 Stock Manifest',
        previewZoom: 'Expand',
        previewAlt: 'Warehouse WMS A4 Stock Manifest Preview',
        previewCaption: 'Click to view full document',
        modalTitle: 'Warehouse WMS — A4 Stock Manifest',
        modules: [
          {
            num: '01',
            id: 'fifo',
            title: 'Fertilizer Stock, FIFO Batches & 3D Pallet Map',
            desc: 'Automated outbound stock allocation prioritizing oldest batches (FIFO), complete with an interactive 3D warehouse pallet map, dispatch simulation, stock opname exports (Excel/PDF), and QR-coded A4 Stock Manifest printing.',
            output: '3D Pallet Map · Dispatch Simulation · QR Stock Manifest',
          },
          {
            num: '02',
            id: 'pkp',
            title: 'Used-Sack Handover (PKP) & Digital Signatures',
            desc: 'Reconciles empty fertilizer sack returns from field foremen with a built-in calculator, on-screen mobile digital signatures for both foremen and officers, and a REST API v1.',
            output: 'Foreman & Officer Signature Canvas · PKP Calculator · PDF Export',
          },
          {
            num: '03',
            id: 'inventaris',
            title: 'Tool Inventory, AI Visual Search & OCR',
            desc: 'Tracks borrowing and scheduled inspections of event and civil work tools. Supports camera-based item identification via Gemini Vision, daily report OCR scanning, and biometric Passkey login (WebAuthn).',
            output: 'Gemini Vision Search · Daily Report OCR · WebAuthn Passkey',
          },
          {
            num: '04',
            id: 'peta',
            title: 'Plantation Fertilization Map & 2-Way Sync',
            desc: 'Monitors fertilization status across 56 blocks in 4 estate divisions with AI-assisted recommendations, connected via two-way webhooks to WhatsApp and Google Sheets.',
            output: '56 Blocks / 4 Divisions · WhatsApp Webhook · Google Sheets Sync',
          },
        ],
      },
      building: {
        tag: 'PROJECT 02',
        subtag: 'Civil & Housing Module',
        title: 'Building System, Housing Audit & Material Estimator',
        desc: 'Built for civil maintenance operations: on-site housing condition audits and automatic material volume calculations based on logged damage points, integrated with civil tool loan tracking.',
        capabilities: [
          {
            num: '01',
            title: 'Housing Condition Audit',
            desc: 'Structured logging of building damage points per housing unit and structural element (ceiling, walls, roof, flooring, sanitation).',
          },
          {
            num: '02',
            title: 'Automated Material Estimation',
            desc: 'Converts field-logged damage areas and types into an itemized list of required repair materials and quantities automatically.',
          },
          {
            num: '03',
            title: '66+ Civil Tool Inventory Control',
            desc: 'Tracks checkouts and usage schedules for Scaffolding, Drills, Grinders, Levels, and Hammer Testers across camps and job sites.',
          },
          {
            num: '04',
            title: 'Physical Inspection & Formal Reports',
            desc: 'Monitors tool and building condition ratings (Good, Minor Damage, Heavy Damage, Under Service) with direct Excel and PDF exports.',
          },
        ],
        calc: {
          title: 'Interactive Material Estimator from Damage Points',
          subtitle: 'Toggle damage points below to calculate the combined material requirements',
          reset: 'Reset',
          selectAll: 'Select All',
          unitLabel: 'Audit Unit',
          unitValue: 'Block C-04',
          activePointsLabel: 'Active Points',
          totalAreaLabel: 'Total Area',
          recapTitle: 'Estimated Material Summary',
          itemCountSuffix: 'items',
          emptyState:
            'Select at least one damage point above to display the estimated material list.',
          damagePoints: [
            {
              id: 'plafon',
              point: 'Master Bedroom Ceiling — Water Leak & Rot',
              area: 12,
              severity: 'Medium',
              materials: [
                { name: 'Gypsum Board 9mm', qty: 4, unit: 'pcs' },
                { name: 'Galvanized Hollow', qty: 8, unit: 'bars' },
                { name: 'Joint Compound', qty: 1, unit: 'bag' },
              ],
            },
            {
              id: 'dinding',
              point: 'East Exterior Wall — Hairline Cracks',
              area: 18,
              severity: 'Minor',
              materials: [
                { name: 'Cement 50kg', qty: 2, unit: 'bags' },
                { name: 'Exterior Paint', qty: 5, unit: 'kg' },
                { name: 'Wall Putty', qty: 2, unit: 'kg' },
              ],
            },
            {
              id: 'atap',
              point: 'Front Porch Roof — Corroded Zinc Sheets',
              area: 9,
              severity: 'Priority',
              materials: [
                { name: 'Corrugated Zinc', qty: 6, unit: 'sheets' },
                { name: 'Roofing Nails', qty: 1, unit: 'kg' },
                { name: 'Timber Battens', qty: 4, unit: 'pcs' },
              ],
            },
            {
              id: 'lantai',
              point: 'Kitchen Floor — Cracked Ceramic Tiles',
              area: 6,
              severity: 'Medium',
              materials: [
                { name: 'Ceramic Tile 40×40', qty: 7, unit: 'boxes' },
                { name: 'Cement 50kg', qty: 2, unit: 'bags' },
                { name: 'Tile Grout', qty: 2, unit: 'packs' },
              ],
            },
          ],
        },
      },
    },
    profile: {
      eyebrow: '02 / Background & Technology',
      heading: 'Profile, Experience & Tech Stack',
      bio1Prefix: 'A ',
      bio1Highlight: 'Software Engineering graduate (SMKN 1 Binjai, 2024)',
      bio1Suffix:
        ' experienced across the full development lifecycle — from mapping warehouse and civil field workflows, designing relational databases, to deploying reliable production web apps.',
      bio2: 'My approach emphasizes data clarity and fast mobile input so non-technical field staff can work faster without getting bogged down by manual paperwork.',
      historyHeading: 'Work Experience & Education',
      history: [
        {
          title: 'IT System Developer & Warehouse Specialist',
          org: 'PT Cipta Futura',
          desc: 'Building and maintaining warehouse WMS, event & civil tool inventory systems, and field material audit modules.',
          period: 'Jun 2024 – Present',
          highlight: true,
        },
        {
          title: 'SMKN 1 Binjai',
          org: 'Software Engineering (RPL)',
          desc: 'Web application development, relational database design, structured programming, and algorithms.',
          period: '2021 – 2024',
          highlight: false,
        },
      ],
      stackGroups: [
        {
          id: 'backend',
          label: 'Backend & Data',
          items: [
            {
              name: 'PHP 8.4 & Laravel 13',
              detail: 'Core WMS architecture, FIFO mutation ledger, multi-role RBAC, & PKP REST API.',
            },
            {
              name: 'PostgreSQL & MySQL',
              detail: 'Relational schemas for warehouse transactions, inspection history, & audit logs.',
            },
            {
              name: 'DomPDF & Maatwebsite Excel',
              detail: 'Formal A4 Stock Manifests, material release slips, & stock opname exports.',
            },
          ],
        },
        {
          id: 'frontend',
          label: 'Frontend & Field',
          items: [
            {
              name: 'React 19 & Inertia.js',
              detail: 'Fast no-reload operational interfaces & interactive material calculators.',
            },
            {
              name: 'Tailwind CSS & Alpine.js',
              detail: 'Mobile-first field forms, 3D pallet maps, & touch signature canvases.',
            },
            {
              name: 'PWA & WebAuthn Passkey',
              detail: 'Service Worker support for low-signal estate areas & biometric login.',
            },
          ],
        },
        {
          id: 'integration',
          label: 'AI & Infrastructure',
          items: [
            {
              name: 'Google Gemini Vision API',
              detail: 'Camera-based visual tool lookup, daily report OCR, & block recommendations.',
            },
            {
              name: 'WhatsApp & Google Sheets',
              detail: 'Two-way webhook synchronization between web systems and field operations.',
            },
            {
              name: 'Docker & Railway Cloud',
              detail: 'Automated production deployments with self-healing asset storage.',
            },
          ],
        },
      ],
      certs: {
        heading: 'Certifications & Learning',
        note: 'Actively strengthening SQL querying and relational data-processing fundamentals alongside production backend work.',
        viewBtn: 'View Certificate',
        verifyBtn: 'Verify',
        items: [
          {
            id: 'sql-conditional',
            title: 'Mahir Logika Kondisional (SQL Conditional Logic)',
            issuer: 'Ngulik Data',
            track: 'SQL · Active Learning',
            date: 'Dec 25, 2026',
            desc: 'Practicing SQL conditional logic for structured data filtering, branching, and classification.',
            image: '/assets/certificates/mahir-logika-kondisional-certificate.png',
            verifyUrl: 'https://ngulikdata.com/certificates/0BvOthvzYV3P',
            credentialId: '0BvOthvzYV3P',
          },
          {
            id: 'sql-101',
            title: 'SQL 101: Belajar SQL dari Nol (SQL Fundamentals)',
            issuer: 'Ngulik Data',
            track: 'SQL · Fundamental',
            date: 'Dec 17, 2026',
            desc: 'Core SQL querying, relational table structures, data selection, and foundational aggregation.',
            image: '/assets/certificates/sql-101-certificate.png',
            verifyUrl: 'https://ngulikdata.com/certificates/E2m4j5p7KpBI',
            credentialId: 'E2m4j5p7KpBI',
          },
        ],
      },
    },
    contact: {
      eyebrow: '03 / Contact',
      heading: "Let's Discuss a Project or Opportunity",
      desc: 'Feel free to reach out for operational web system development, warehouse WMS, civil/building audit tools, or full-time opportunities.',
      copy: 'Copy',
      copied: 'Copied',
      locationLabel: 'Location',
      locationValue: 'Binjai, North Sumatra, Indonesia',
      backToTop: 'Back to top ↑',
    },
    modal: {
      closeAria: 'Close preview',
      verifyExternal: 'Official Verification',
    },
  },
}
