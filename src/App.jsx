import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Camera,
  Check,
  CheckSquare,
  ClipboardCheck,
  Code2,
  Copy,
  Cpu,
  Database,
  FileText,
  Github,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Warehouse,
  Wrench,
  X,
  ZoomIn,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'profil', label: 'PROFIL' },
  { id: 'proyek', label: 'PROYEK' },
  { id: 'kontak', label: 'KONTAK' },
]

const TECH_SKILLS = [
  {
    abbr: 'Lv',
    name: 'Laravel 13',
    category: 'Backend',
    accent: 'bg-espresso-900 text-gold-300 border-gold-500/30',
    usage: 'Arsitektur backend inti WMS Gudang, ledger mutasi FIFO, RBAC multi-role, & Enterprise API PKP.',
  },
  {
    abbr: 'Re',
    name: 'React 19',
    category: 'Frontend',
    accent: 'bg-espresso-800 text-ivory-50 border-espresso-600',
    usage: 'Antarmuka interaktif berbasis komponen, kalkulator kebutuhan material sipil, & dashboard responsif.',
  },
  {
    abbr: 'Pg',
    name: 'PostgreSQL',
    category: 'Database',
    accent: 'bg-espresso-900 text-gold-300 border-gold-500/30',
    usage: 'Penyimpanan relasional transaksi stok, histori inspeksi alat, dan audit trail aktivitas pengguna.',
  },
  {
    abbr: 'Tw',
    name: 'Tailwind CSS',
    category: 'UI System',
    accent: 'bg-espresso-800 text-ivory-50 border-espresso-600',
    usage: 'Sistem desain presisi untuk dashboard operasional, form lapangan mobile, dan cetak dokumen A4.',
  },
  {
    abbr: 'Ai',
    name: 'Gemini AI',
    category: 'Vision & OCR',
    accent: 'bg-gold-500 text-espresso-950 border-gold-400',
    usage: 'Visual Search identifikasi alat lewat kamera ponsel, OCR scan laporan harian, & rekomendasi blok pupuk.',
  },
  {
    abbr: 'Pw',
    name: 'PWA & Passkey',
    category: 'Offline & Auth',
    accent: 'bg-espresso-900 text-ivory-50 border-espresso-700',
    usage: 'Service Worker untuk akses lapangan minim sinyal, WebPush notification, & login sidik jari WebAuthn.',
  },
  {
    abbr: 'Dk',
    name: 'Docker',
    category: 'Deployment',
    accent: 'bg-espresso-800 text-gold-300 border-gold-500/30',
    usage: 'Containerization produksi & deployment otomatis pada Railway Cloud dengan self-healing storage.',
  },
  {
    abbr: 'In',
    name: 'Inertia & Alpine',
    category: 'Interactive',
    accent: 'bg-espresso-900 text-ivory-50 border-espresso-700',
    usage: 'Transisi halaman cepat tanpa reload, peta palet 3D interaktif, dan canvas tanda tangan digital.',
  },
]

const EXPERTISE_BARS = [
  { label: 'Full-Stack Web (PHP 8.4 / Laravel 13 / React)', pct: 95 },
  { label: 'WMS Gudang, FIFO & Inventaris Operasional', pct: 95 },
  { label: 'Audit Building & Kalkulasi Kebutuhan Material Sipil', pct: 90 },
  { label: 'PWA Offline, AI Vision, OCR & Integrasi API', pct: 88 },
]

const WMS_MODULES = [
  {
    id: 'fifo',
    icon: Warehouse,
    title: 'Pupuk, Batch FIFO & Peta Palet 3D',
    desc: 'Alokasi stok otomatis berbasis FIFO, visualisasi peta gudang palet 3D interaktif, simulasi pengambilan pupuk, stock opname, hingga cetak Stock Manifest QR Code.',
    deliverables: ['Peta Palet 3D Interaktif', 'Simulasi Ambil Pupuk', 'Stock Manifest A4 + QR'],
  },
  {
    id: 'pkp',
    icon: ClipboardCheck,
    title: 'Serah Terima Karung (PKP)',
    desc: 'Rekonsiliasi penerimaan karung bekas dari mandor blok, tanda tangan digital (canvas touch) mandor & petugas, kalkulator terintegrasi, dan export PDF.',
    deliverables: ['Canvas TTD Mandor & Petugas', 'Kalkulator Terintegrasi', 'REST API v1 PKP'],
  },
  {
    id: 'ai',
    icon: Camera,
    title: 'Inventaris & AI Visual Search',
    desc: 'Kontrol peminjaman alat acara & sipil, inspeksi kondisi fisik, identifikasi barang via kamera (Gemini Vision AI), OCR scan laporan harian, serta login Passkey WebAuthn.',
    deliverables: ['Gemini Vision Search', 'OCR Scan Laporan Harian', 'Passkey WebAuthn'],
  },
  {
    id: 'map',
    icon: Layers,
    title: 'Peta Pemupukan & Webhook 2-Arah',
    desc: 'Pemantauan progres pemupukan 56 blok (4 divisi kebun) lengkap dengan rekomendasi AI serta sinkronisasi otomatis ke WhatsApp & Google Sheets.',
    deliverables: ['4 Divisi · 56 Blok Kebun', 'Webhook WhatsApp', 'Sync Google Sheets 2-Arah'],
  },
]

const BUILDING_MODULES = [
  {
    icon: Building2,
    title: 'Audit Kondisi Perumahan & Bangunan',
    desc: 'Pencatatan hasil inspeksi rumah/bangunan secara sistematis per unit, lokasi, dan kategori elemen bangunan (atap, dinding, lantai, sanitasi, listrik).',
  },
  {
    icon: Calculator,
    title: 'Hitung Kebutuhan Barang dari Titik Kerusakan',
    desc: 'Kalkulasi otomatis jenis dan volume material perbaikan berdasarkan titik kerusakan yang diinput di lapangan untuk mempercepat penyusunan estimasi kebutuhan barang.',
  },
  {
    icon: Wrench,
    title: 'Kontrol & Peminjaman Alat Sipil',
    desc: 'Pelacakan 66+ inventaris alat kerja sipil (Scaffolding, Bor, Gerinda, Waterpass, Hammer Tester) lintas camp/proyek beserta penanggung jawab & jadwal pakai.',
  },
  {
    icon: FileText,
    title: 'Inspeksi Fisik & Laporan Resmi',
    desc: 'Monitoring berkala status kelayakan (Baik, Rusak Ringan, Rusak Berat, Dalam Servis) yang langsung siap dicetak ke laporan Excel & PDF.',
  },
]

const AUDIT_DAMAGE_POINTS = [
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
]

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${visible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </div>
  )
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [photoError, setPhotoError] = useState(false)
  const [activeProjectTab, setActiveProjectTab] = useState('all')
  const [previewModalOpen, setPreviewModalOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [selectedSkill, setSelectedSkill] = useState(TECH_SKILLS[0])
  const [activeWmsModule, setActiveWmsModule] = useState(WMS_MODULES[0].id)
  const [selectedDamageIds, setSelectedDamageIds] = useState(['plafon', 'dinding', 'atap'])
  const [barsVisible, setBarsVisible] = useState(false)
  const [heroCursor, setHeroCursor] = useState({ x: 70, y: 25 })

  const barsRef = useRef(null)

  // Reading progress hairline + active section scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      setScrollProgress(progress)

      const offset = window.scrollY + 180
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id)
        if (section && section.offsetTop <= offset) {
          setActiveSection(NAV_ITEMS[i].id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animate competency bars once visible
  useEffect(() => {
    const el = barsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Close preview modal with Escape key
  useEffect(() => {
    if (!previewModalOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewModalOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewModalOpen])

  const copyEmail = () => {
    navigator.clipboard.writeText('dadangsubiantoro36@gmail.com')
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2200)
  }

  const toggleDamagePoint = (id) => {
    setSelectedDamageIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setHeroCursor({ x, y })
  }

  // Live aggregated calculation for Building & Sipil simulator
  const activeDamages = AUDIT_DAMAGE_POINTS.filter((item) => selectedDamageIds.includes(item.id))
  const totalDamageArea = activeDamages.reduce((sum, item) => sum + item.area, 0)
  const aggregatedMaterials = Object.values(
    activeDamages.reduce((acc, point) => {
      point.materials.forEach((mat) => {
        const key = `${mat.name}-${mat.unit}`
        if (!acc[key]) {
          acc[key] = { ...mat }
        } else {
          acc[key].qty += mat.qty
        }
      })
      return acc
    }, {})
  )

  const showWms = activeProjectTab === 'all' || activeProjectTab === 'wms'
  const showBuilding = activeProjectTab === 'all' || activeProjectTab === 'building'

  return (
    <div className="min-h-screen bg-ivory-100 text-espresso-900 antialiased">
      {/* ================= FLOATING EDITORIAL HEADER ================= */}
      <header className="sticky top-0 z-40 bg-espresso-950/92 backdrop-blur-md border-b border-gold-500/15">
        {/* Subtle 2px gold reading progress hairline */}
        <div
          className="h-[2px] bg-gradient-to-r from-espresso-600 via-gold-400 to-gold-300 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Monogram */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 text-espresso-950 font-display font-extrabold text-sm tracking-tight flex items-center justify-center shadow-md shadow-black/30 group-hover:scale-105 transition-transform duration-200">
              DS
            </span>
            <div className="leading-tight">
              <span className="block font-display font-bold text-ivory-50 text-sm tracking-tight">
                Dadang Subiantoro
              </span>
              <span className="block font-mono text-[10px] text-gold-400/90 tracking-widest uppercase">
                Portfolio 2026
              </span>
            </div>
          </a>

          {/* Center Pill Navigation with Live Scroll-Spy */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-espresso-900/90 border border-ivory-100/10 text-xs font-display font-semibold tracking-wide">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-ivory-100 text-espresso-950 shadow-sm'
                      : 'text-ivory-200/75 hover:text-ivory-50 hover:bg-espresso-800/80'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold-500 hover:bg-gold-400 text-espresso-950 text-xs font-display font-bold tracking-wide transition-colors shadow-sm"
            >
              <MessageCircle size={14} />
              <span>Hubungi Saya</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-ivory-100 hover:bg-espresso-800 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gold-500/15 bg-espresso-950 px-4 py-4 space-y-1.5">
            {[
              { id: 'home', label: 'Home' },
              { id: 'profil', label: 'Profil & Keahlian' },
              { id: 'proyek', label: 'Rekap Proyek (WMS & Building)' },
              { id: 'kontak', label: 'Kontak' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'bg-espresso-800 text-gold-300'
                    : 'text-ivory-200 hover:bg-espresso-900 hover:text-gold-300'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gold-500 text-espresso-950 text-xs font-display font-bold"
              >
                <MessageCircle size={15} />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= SLIDE 1: EDITORIAL COVER HERO ================= */}
      <section
        id="home"
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden bg-espresso-spotlight text-ivory-50 border-b border-gold-500/20"
      >
        <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />
        {/* Subtle cursor-following warm studio light (desktop only, very soft) */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(520px circle at ${heroCursor.x}% ${heroCursor.y}%, rgba(200, 155, 84, 0.11), transparent 65%)`,
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left: Studio Portrait with Reference-Inspired Mocha-Gold Pill Accent */}
            <Reveal className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[330px] sm:max-w-[360px] group">
                {/* Horizontal mocha-gold accent pill behind portrait */}
                <div className="absolute -left-6 sm:-left-10 top-1/2 -translate-y-1/2 w-[82%] h-[72%] rounded-r-full bg-gradient-to-r from-espresso-700 via-espresso-600 to-gold-600/75 shadow-2xl shadow-black/50 border-y border-r border-gold-400/25 transition-transform duration-500 ease-out group-hover:translate-x-1" />

                {/* Main circular studio portrait frame */}
                <div className="relative ml-auto w-60 h-60 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-br from-gold-400 via-espresso-600 to-espresso-900 shadow-2xl shadow-black/60">
                  <div className="w-full h-full rounded-full overflow-hidden bg-espresso-950 border-2 border-espresso-950">
                    {!photoError ? (
                      <img
                        src="/assets/profile.jpg"
                        alt="Dadang Subiantoro — Full-Stack Web Developer"
                        className="w-full h-full object-cover object-[52%_14%] scale-125 transition-transform duration-700 ease-out group-hover:scale-[1.29]"
                        onError={() => setPhotoError(true)}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-espresso-900 text-gold-300">
                        <span className="font-display text-4xl font-bold">DS</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating minimal identity badge */}
                <div className="relative -mt-6 ml-2 sm:ml-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-ivory-100 text-espresso-950 shadow-xl border border-gold-500/30">
                  <span className="w-2 h-2 rounded-full bg-gold-600" />
                  <span className="text-xs font-display font-bold tracking-tight">
                    Open for Collaboration
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right: Crisp Archivo Editorial Typography */}
            <Reveal delay={100} className="lg:col-span-7 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ivory-50/5 border border-gold-400/25 text-gold-300 text-[11px] font-mono uppercase tracking-[0.18em]">
                <span className="w-1.5 h-1.5 rounded-sm bg-gold-400" />
                Full-Stack Web Developer · WMS &amp; Building
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-center lg:justify-start gap-2 sm:gap-4">
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ivory-50 leading-none">
                  PORTFOLIO
                </h1>
                <span className="font-mono text-2xl sm:text-4xl font-semibold tracking-wider text-gold-400">
                  2026
                </span>
              </div>

              <p className="text-base sm:text-lg text-ivory-200/85 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Halo, saya <strong className="text-ivory-50 font-semibold">Dadang Subiantoro</strong>. Saya membangun sistem informasi operasional yang rapi, presisi, dan mudah dipakai di lapangan — mencakup{' '}
                <span className="text-gold-300 font-medium">WMS Gudang &amp; Inventaris</span> serta{' '}
                <span className="text-gold-300 font-medium">Sistem Building &amp; Audit Sipil</span>.
              </p>

              {/* Editorial action buttons */}
              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="#proyek"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory-100 hover:bg-gold-300 text-espresso-950 font-display font-bold text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-black/25"
                >
                  <span>LIHAT REKAP PROYEK</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href="#profil"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-transparent hover:bg-ivory-50/10 text-ivory-100 border border-ivory-200/25 font-display font-semibold text-xs sm:text-sm tracking-wide transition-colors"
                >
                  <span>TENTANG SAYA</span>
                </a>
              </div>

              {/* Clean Technical Metrics Strip */}
              <div className="pt-6 border-t border-ivory-100/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-gold-400">2</p>
                  <p className="text-xs text-ivory-200/70 font-medium mt-0.5">Sistem Operasional</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-ivory-50">66+</p>
                  <p className="text-xs text-ivory-200/70 font-medium mt-0.5">Unit Alat Terkelola</p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-ivory-50">56</p>
                  <p className="text-xs text-ivory-200/70 font-medium mt-0.5">Blok Peta Kebun</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SLIDE 2: PROFIL / ABOUT ME (WARM IVORY WHITE) ================= */}
      <section id="profil" className="py-20 sm:py-24 bg-ivory-100 border-b border-ivory-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Section Top Indicator */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                01 / Profile &amp; Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso-950 tracking-tight mt-1">
                ABOUT ME
              </h2>
            </div>
            <p className="text-xs font-mono text-espresso-600">
              HELLO, I AM <span className="font-semibold text-espresso-950">DADANG SUBIANTORO</span>
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Seamless 3:4 Clean Studio Portrait */}
            <Reveal className="lg:col-span-5">
              <div className="group relative rounded-3xl bg-espresso-950 p-3 shadow-2xl shadow-espresso-900/15 border border-espresso-800">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-espresso-950">
                  {!photoError ? (
                    <img
                      src="/assets/profile.jpg"
                      alt="Potret Studio Dadang Subiantoro"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gold-300 font-display text-5xl">
                      DS
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-espresso-950/90 via-espresso-950/35 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory-50">
                    <div>
                      <p className="font-display text-lg tracking-tight font-bold leading-none">
                        DADANG SUBIANTORO
                      </p>
                      <p className="text-[11px] text-gold-300 font-mono mt-1.5 flex items-center gap-1">
                        <MapPin size={11} />
                        Binjai, Sumatera Utara
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 font-mono text-[10px] font-semibold">
                      EST. 2024
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Bio + Interactive Tech Stack + Education/Experience + Animated Bars */}
            <Reveal delay={100} className="lg:col-span-7 space-y-8">
              {/* Bio */}
              <div className="space-y-3">
                <p className="text-base text-espresso-800 leading-relaxed">
                  Saya seorang <strong className="text-espresso-950 font-semibold">Full-Stack Web Developer</strong> lulusan Rekayasa Perangkat Lunak (SMKN 1 Binjai, 2024) yang berfokus pada digitalisasi operasional lapangan. Di lingkungan kerja, saya merancang arsitektur database, membangun antarmuka web modern, dan memastikan setiap pencatatan barang maupun audit teknis berjalan akurat.
                </p>
                <p className="text-base text-espresso-700 leading-relaxed">
                  Prinsip kerja saya jelas:{' '}
                  <strong className="text-espresso-950 font-semibold">
                    sistem harus memudahkan tim lapangan, bukan memperumit mereka
                  </strong>{' '}
                  — cepat diakses dari smartphone, tetap tangguh di area minim sinyal (PWA), dan menghasilkan laporan resmi yang siap pakai.
                </p>
              </div>

              {/* Interactive Tech Stack Badges */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold tracking-wide text-espresso-950 uppercase">
                    Software &amp; Tech Stack
                  </h3>
                  <span className="font-mono text-[11px] text-espresso-500">
                    Klik item untuk lihat peran di sistem
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TECH_SKILLS.map((skill) => {
                    const isSelected = selectedSkill.name === skill.name
                    return (
                      <button
                        type="button"
                        key={skill.name}
                        onClick={() => setSelectedSkill(skill)}
                        className={`card-lift text-left flex items-center gap-2.5 p-2.5 rounded-xl border ${
                          isSelected
                            ? 'bg-espresso-950 text-ivory-50 border-gold-500 shadow-md'
                            : 'bg-ivory-50 text-espresso-950 border-ivory-300 hover:border-espresso-400'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 shrink-0 rounded-lg border font-display font-bold text-xs tracking-wide flex items-center justify-center ${skill.accent}`}
                        >
                          {skill.abbr}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-display font-bold truncate ${
                              isSelected ? 'text-ivory-50' : 'text-espresso-950'
                            }`}
                          >
                            {skill.name}
                          </p>
                          <p
                            className={`text-[10px] font-mono truncate ${
                              isSelected ? 'text-gold-300' : 'text-espresso-500'
                            }`}
                          >
                            {skill.category}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Live Detail Strip for Selected Tech */}
                <div className="px-4 py-3 rounded-xl bg-ivory-200/80 border border-ivory-300 flex items-start gap-2.5">
                  <span className="mt-0.5 px-2 py-0.5 rounded bg-espresso-950 text-gold-300 font-mono text-[10px] font-semibold shrink-0">
                    {selectedSkill.name}
                  </span>
                  <p className="text-sm text-espresso-800 leading-snug">{selectedSkill.usage}</p>
                </div>
              </div>

              {/* Education & Experience Side-by-Side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="card-lift p-5 rounded-2xl bg-ivory-50 border border-ivory-300 hover:border-espresso-400">
                  <p className="font-display text-xs font-bold tracking-wider uppercase text-gold-700 mb-2">
                    Education
                  </p>
                  <p className="font-mono text-[11px] text-espresso-500">2021 – 2024</p>
                  <h4 className="font-display font-bold text-espresso-950 text-sm mt-1">SMKN 1 Binjai</h4>
                  <p className="text-sm text-espresso-700 mt-1 leading-relaxed">
                    Rekayasa Perangkat Lunak (RPL) — Pengembangan web, basis data, dan pemrograman terstruktur.
                  </p>
                </div>

                <div className="card-lift p-5 rounded-2xl bg-espresso-950 text-ivory-50 border border-espresso-800 hover:border-gold-500/40">
                  <p className="font-display text-xs font-bold tracking-wider uppercase text-gold-400 mb-2">
                    Experience
                  </p>
                  <p className="font-mono text-[11px] text-ivory-200/60">Juni 2024 – Sekarang</p>
                  <h4 className="font-display font-bold text-ivory-50 text-sm mt-1">
                    IT System Developer &amp; Warehouse Specialist
                  </h4>
                  <p className="text-sm text-ivory-200/80 mt-1 leading-relaxed">
                    PT Cipta Futura — Membangun WMS Gudang, manajemen inventaris, serta sistem audit kebutuhan sipil.
                  </p>
                </div>
              </div>

              {/* Animated Core Competencies Bars */}
              <div
                ref={barsRef}
                className="p-5 rounded-2xl bg-ivory-200/70 border border-ivory-300 space-y-3.5"
              >
                <h3 className="font-display text-xs font-bold tracking-wider uppercase text-espresso-950">
                  Core Competencies
                </h3>
                {EXPERTISE_BARS.map((bar, idx) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-espresso-900">{bar.label}</span>
                      <span className="font-mono text-xs font-semibold text-gold-700">{bar.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-ivory-300 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-espresso-800 via-espresso-600 to-gold-500 transition-[width] duration-1000 ease-out"
                        style={{
                          width: barsVisible ? `${bar.pct}%` : '0%',
                          transitionDelay: `${idx * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SLIDE 3: RECAP PROJECT 2026 (DEEP ESPRESSO) ================= */}
      <section
        id="proyek"
        className="relative py-20 sm:py-24 bg-espresso-spotlight text-ivory-50 border-b border-gold-500/20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header & Interactive Project Filter Tabs */}
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                02 / Featured Works
              </p>
              <div className="flex items-baseline gap-3 mt-1">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ivory-50">
                  RECAP PROJECT
                </h2>
                <span className="font-mono text-xl sm:text-2xl font-semibold text-gold-400">
                  2026
                </span>
              </div>
              <p className="text-base text-ivory-200/80 mt-2 max-w-xl">
                Dua sistem web operasional yang saya kembangkan secara end-to-end: manajemen gudang perkebunan dan sistem audit kebutuhan sipil/building.
              </p>
            </div>

            {/* Pill Switcher */}
            <div className="inline-flex p-1 rounded-full bg-espresso-900/90 border border-ivory-100/15 self-start md:self-auto">
              {[
                { id: 'all', label: 'Semua (2)' },
                { id: 'wms', label: 'WMS Gudang' },
                { id: 'building', label: 'Building & Sipil' },
              ].map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveProjectTab(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-display font-bold transition-all duration-200 ${
                    activeProjectTab === tab.id
                      ? 'bg-ivory-100 text-espresso-950 shadow-sm'
                      : 'text-ivory-200/75 hover:text-ivory-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="space-y-10">
            {/* ==================== PROJECT 01: WMS GUDANG ==================== */}
            {showWms && (
              <Reveal>
                <article className="rounded-3xl bg-espresso-900/80 border border-gold-500/20 overflow-hidden shadow-2xl shadow-black/40 backdrop-blur-sm">
                  <div className="p-6 sm:p-8 lg:p-10">
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-ivory-100/10">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full bg-gold-500 text-espresso-950 font-mono text-[11px] font-semibold uppercase tracking-wider">
                          Project 01 · WMS Gudang
                        </span>
                        <span className="px-3 py-1 rounded-full bg-ivory-50/10 border border-ivory-100/15 text-ivory-200 font-mono text-[11px]">
                          Production Ready
                        </span>
                      </div>
                      <span className="font-mono text-xs text-gold-300 flex items-center gap-1.5">
                        <ShieldCheck size={14} />
                        wms-gudangg2.up.railway.app
                      </span>
                    </div>

                    {/* Hero Split inside Project Card */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8">
                      <div className="lg:col-span-6 space-y-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ivory-50 leading-tight">
                          WMS GUDANG &amp; INVENTARIS OPERASIONAL
                        </h3>
                        <p className="text-base text-ivory-200/85 leading-relaxed">
                          Sistem web terintegrasi (solo developer) untuk menggantikan pencatatan kertas di gudang perkebunan — mencakup pengelolaan <strong className="text-ivory-50 font-semibold">pupuk &amp; palet 3D</strong>, <strong className="text-ivory-50 font-semibold">serah terima karung (PKP)</strong> dengan tanda tangan digital, hingga <strong className="text-ivory-50 font-semibold">inventaris alat &amp; AI Visual Search</strong>.
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {[
                            'PHP 8.4',
                            'Laravel 13',
                            'React 19',
                            'Inertia.js',
                            'PostgreSQL',
                            'Tailwind CSS',
                            'PWA + WebPush',
                            'Passkey WebAuthn',
                            'Gemini Vision AI',
                          ].map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md bg-espresso-950/90 border border-gold-500/20 text-ivory-200 text-[11px] font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Clean Cropped Browser Mockup + Click to Zoom */}
                      <div className="lg:col-span-6">
                        <div className="rounded-2xl bg-ivory-100 border border-gold-400/30 overflow-hidden shadow-xl">
                          <div className="bg-espresso-950 px-4 py-2.5 flex items-center justify-between border-b border-ivory-100/10">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-espresso-600" />
                              <span className="w-2.5 h-2.5 rounded-full bg-gold-500" />
                              <span className="w-2.5 h-2.5 rounded-full bg-ivory-200/60" />
                              <span className="ml-2 text-[11px] font-mono text-ivory-200/75">
                                Stock Manifest &amp; Ledger A4
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setPreviewModalOpen(true)}
                              className="inline-flex items-center gap-1 text-[11px] font-display font-semibold text-gold-300 hover:text-gold-200 transition-colors"
                            >
                              <ZoomIn size={13} />
                              <span>Perbesar</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setPreviewModalOpen(true)}
                            className="group relative block w-full h-64 sm:h-72 overflow-hidden bg-ivory-50 text-left"
                          >
                            <img
                              src="/assets/wms-preview.png"
                              alt="Preview Dokumen Stock Manifest WMS Gudang"
                              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso-950/85 via-espresso-950/35 to-transparent flex items-end justify-between px-4 pb-3">
                              <span className="text-xs font-medium text-ivory-100">
                                Klik untuk melihat tampilan penuh dokumen
                              </span>
                              <span className="px-2.5 py-1 rounded-full bg-gold-500 text-espresso-950 text-[10px] font-display font-bold">
                                Preview Penuh
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Interactive 4 Real Feature Modules Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                      {WMS_MODULES.map((mod) => {
                        const Icon = mod.icon
                        const isActive = activeWmsModule === mod.id
                        return (
                          <button
                            type="button"
                            key={mod.id}
                            onClick={() => setActiveWmsModule(mod.id)}
                            className={`card-lift text-left p-5 rounded-2xl border ${
                              isActive
                                ? 'bg-espresso-950 border-gold-400/60 shadow-lg shadow-black/30'
                                : 'bg-espresso-950/65 border-ivory-100/10 hover:border-gold-500/35'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-3.5">
                              <div
                                className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
                                  isActive
                                    ? 'bg-gold-500 text-espresso-950 border-gold-400'
                                    : 'bg-gold-500/15 text-gold-300 border-gold-400/25'
                                }`}
                              >
                                <Icon size={18} />
                              </div>
                              <span
                                className={`font-mono text-[10px] uppercase tracking-wider ${
                                  isActive ? 'text-gold-300' : 'text-ivory-200/40'
                                }`}
                              >
                                {isActive ? 'Aktif' : 'Detail'}
                              </span>
                            </div>
                            <h4 className="font-display font-bold text-ivory-50 text-sm mb-1.5">
                              {mod.title}
                            </h4>
                            <p className="text-xs text-ivory-200/75 leading-relaxed mb-3">{mod.desc}</p>
                            <div className="flex flex-wrap gap-1 pt-2 border-t border-ivory-100/10">
                              {mod.deliverables.map((d) => (
                                <span
                                  key={d}
                                  className="px-2 py-0.5 rounded bg-ivory-50/5 text-[10px] font-mono text-gold-300/90"
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* ==================== PROJECT 02: BUILDING & SIPIL ==================== */}
            {showBuilding && (
              <Reveal delay={60}>
                <article className="rounded-3xl bg-ivory-100 text-espresso-950 border border-gold-500/30 overflow-hidden shadow-2xl shadow-black/30">
                  <div className="p-6 sm:p-8 lg:p-10">
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-ivory-300">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full bg-espresso-950 text-gold-300 font-mono text-[11px] font-semibold uppercase tracking-wider">
                          Project 02 · Building &amp; Sipil
                        </span>
                        <span className="px-3 py-1 rounded-full bg-gold-500/15 border border-gold-600/30 text-gold-700 font-mono text-[11px] font-semibold">
                          Civil Audit &amp; Material Estimator
                        </span>
                      </div>
                      <span className="font-mono text-xs text-espresso-600 flex items-center gap-1.5">
                        <Sparkles size={14} className="text-gold-600" />
                        Simulasi Interaktif Aktif
                      </span>
                    </div>

                    {/* Split Content + LIVE Interactive Audit & Material Calculator */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-8">
                      <div className="lg:col-span-5 space-y-4">
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-espresso-950 leading-tight">
                          SISTEM BUILDING, AUDIT PERUMAHAN &amp; KEBUTUHAN MATERIAL
                        </h3>
                        <p className="text-base text-espresso-700 leading-relaxed">
                          Modul khusus kebutuhan <strong className="text-espresso-950 font-semibold">sipil &amp; building</strong> untuk melakukan <strong className="text-espresso-950 font-semibold">audit kondisi perumahan</strong> di lapangan. Petugas cukup menginput titik-titik kerusakan bangunan, dan sistem secara otomatis menghitung daftar serta volume kebutuhan barang/material perbaikannya.
                        </p>

                        <div className="p-3.5 rounded-xl bg-ivory-200/80 border border-ivory-300 text-xs text-espresso-800 leading-relaxed">
                          <span className="font-display font-bold text-espresso-950">Coba langsung:</span>{' '}
                          Centang atau hapus titik kerusakan di panel sebelah kanan untuk melihat kalkulasi kebutuhan material diperbarui secara real-time.
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {[
                            'Audit Perumahan',
                            'Damage Point Mapping',
                            'Auto Material Calc',
                            'Civil Tool Tracking',
                            'Export Excel & PDF',
                            'Laravel + React',
                          ].map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md bg-ivory-200 border border-ivory-300 text-espresso-800 text-[11px] font-mono font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* LIVE Interactive Building Audit Simulator */}
                      <div className="lg:col-span-7">
                        <div className="rounded-2xl bg-espresso-950 text-ivory-50 border border-espresso-800 overflow-hidden shadow-xl">
                          {/* Topbar */}
                          <div className="px-4 py-3 bg-espresso-900 border-b border-ivory-100/10 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <Building2 size={15} className="text-gold-400 shrink-0" />
                              <span className="text-xs font-display font-bold tracking-wide truncate">
                                Audit Perumahan — Kalkulator Kebutuhan Barang
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedDamageIds(
                                  selectedDamageIds.length === AUDIT_DAMAGE_POINTS.length
                                    ? ['plafon']
                                    : AUDIT_DAMAGE_POINTS.map((d) => d.id)
                                )
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-ivory-50/10 hover:bg-ivory-50/15 text-[10px] font-mono text-gold-300 transition-colors shrink-0"
                            >
                              <RotateCcw size={11} />
                              <span>
                                {selectedDamageIds.length === AUDIT_DAMAGE_POINTS.length
                                  ? 'Reset'
                                  : 'Pilih Semua'}
                              </span>
                            </button>
                          </div>

                          <div className="p-4 sm:p-5 space-y-4">
                            {/* Live KPI Summary Row */}
                            <div className="grid grid-cols-3 gap-2.5 text-center">
                              <div className="p-2.5 rounded-xl bg-espresso-900/90 border border-ivory-100/10">
                                <p className="font-mono text-[10px] text-ivory-200/60 uppercase">Unit Audit</p>
                                <p className="font-display text-base sm:text-lg font-bold text-ivory-50">
                                  Blok C-04
                                </p>
                              </div>
                              <div className="p-2.5 rounded-xl bg-espresso-900/90 border border-gold-500/25">
                                <p className="font-mono text-[10px] text-ivory-200/60 uppercase">Titik Dipilih</p>
                                <p className="font-display text-base sm:text-lg font-bold text-gold-400">
                                  {activeDamages.length} Titik
                                </p>
                              </div>
                              <div className="p-2.5 rounded-xl bg-espresso-900/90 border border-ivory-100/10">
                                <p className="font-mono text-[10px] text-ivory-200/60 uppercase">Total Luas</p>
                                <p className="font-display text-base sm:text-lg font-bold text-ivory-50">
                                  {totalDamageArea} m²
                                </p>
                              </div>
                            </div>

                            {/* Interactive Checkable Damage Points */}
                            <div className="space-y-2">
                              {AUDIT_DAMAGE_POINTS.map((item) => {
                                const checked = selectedDamageIds.includes(item.id)
                                return (
                                  <button
                                    type="button"
                                    key={item.id}
                                    onClick={() => toggleDamagePoint(item.id)}
                                    className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                                      checked
                                        ? 'bg-espresso-900 border-gold-400/45 shadow-sm'
                                        : 'bg-espresso-950/60 border-ivory-100/10 opacity-60 hover:opacity-90'
                                    }`}
                                  >
                                    <div className="flex items-start gap-2.5 min-w-0">
                                      <span className="mt-0.5 text-gold-400 shrink-0">
                                        {checked ? <CheckSquare size={16} /> : <Square size={16} />}
                                      </span>
                                      <div className="min-w-0">
                                        <p className="text-xs font-display font-bold text-ivory-50 truncate">
                                          {item.point}
                                        </p>
                                        <p className="text-[11px] font-mono text-ivory-200/65 mt-0.5">
                                          {item.materials.map((m) => `${m.name} (${m.qty} ${m.unit})`).join(' · ')}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <span className="px-2 py-0.5 rounded bg-ivory-50/10 font-mono text-[10px] text-ivory-200">
                                        {item.area} m²
                                      </span>
                                      <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-gold-500/20 border border-gold-400/30 font-mono text-[10px] text-gold-300 font-semibold">
                                        {item.severity}
                                      </span>
                                    </div>
                                  </button>
                                )
                              })}
                            </div>

                            {/* Live Aggregated Material Output */}
                            <div className="p-3.5 rounded-xl bg-espresso-900/95 border border-gold-500/25">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-mono text-[10px] uppercase tracking-wider text-gold-300 font-semibold">
                                  Rekap Otomatis Kebutuhan Material
                                </span>
                                <span className="font-mono text-[10px] text-ivory-200/60">
                                  {aggregatedMaterials.length} jenis barang
                                </span>
                              </div>
                              {aggregatedMaterials.length > 0 ? (
                                <div className="flex flex-wrap gap-1.5">
                                  {aggregatedMaterials.map((mat) => (
                                    <span
                                      key={`${mat.name}-${mat.unit}`}
                                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-espresso-950 border border-ivory-100/15 text-[11px] text-ivory-100"
                                    >
                                      <span>{mat.name}</span>
                                      <strong className="font-mono text-gold-300">
                                        {mat.qty} {mat.unit}
                                      </strong>
                                    </span>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-xs text-ivory-200/60 italic">
                                  Pilih minimal satu titik kerusakan di atas untuk menghitung estimasi kebutuhan barang.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 4 Feature Modules Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                      {BUILDING_MODULES.map((mod) => {
                        const Icon = mod.icon
                        return (
                          <div
                            key={mod.title}
                            className="card-lift p-5 rounded-2xl bg-ivory-50 border border-ivory-300 hover:border-espresso-500 shadow-sm"
                          >
                            <div className="w-9 h-9 rounded-lg bg-espresso-950 text-gold-300 flex items-center justify-center mb-3.5">
                              <Icon size={18} />
                            </div>
                            <h4 className="font-display font-bold text-espresso-950 text-sm mb-1.5">
                              {mod.title}
                            </h4>
                            <p className="text-xs text-espresso-700 leading-relaxed">{mod.desc}</p>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </article>
              </Reveal>
            )}
          </div>

          {/* Technical Architecture Pillars Strip */}
          <Reveal delay={100} className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card-lift p-5 rounded-2xl bg-espresso-900/60 border border-ivory-100/10 hover:border-gold-500/30 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-gold-500/15 text-gold-400 flex items-center justify-center shrink-0">
                <Database size={18} />
              </div>
              <div>
                <h4 className="font-display font-bold text-ivory-50 text-sm">Backend &amp; Ledger Presisi</h4>
                <p className="text-xs text-ivory-200/75 mt-1 leading-relaxed">
                  PHP 8.4, Laravel 13, PostgreSQL, logika mutasi FIFO, dan audit trail aktivitas pengguna.
                </p>
              </div>
            </div>

            <div className="card-lift p-5 rounded-2xl bg-espresso-900/60 border border-ivory-100/10 hover:border-gold-500/30 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-gold-500/15 text-gold-400 flex items-center justify-center shrink-0">
                <Code2 size={18} />
              </div>
              <div>
                <h4 className="font-display font-bold text-ivory-50 text-sm">Mobile-First &amp; Offline PWA</h4>
                <p className="text-xs text-ivory-200/75 mt-1 leading-relaxed">
                  React 19, Tailwind CSS, Alpine.js, Service Worker offline, dan login sidik jari WebAuthn.
                </p>
              </div>
            </div>

            <div className="card-lift p-5 rounded-2xl bg-espresso-900/60 border border-ivory-100/10 hover:border-gold-500/30 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-gold-500/15 text-gold-400 flex items-center justify-center shrink-0">
                <Cpu size={18} />
              </div>
              <div>
                <h4 className="font-display font-bold text-ivory-50 text-sm">AI &amp; Integrasi Cloud</h4>
                <p className="text-xs text-ivory-200/75 mt-1 leading-relaxed">
                  Gemini Vision API, OCR dokumen, Webhook WhatsApp &amp; Google Sheets, Docker &amp; Railway.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SLIDE 4: CONTACT & THANK YOU 2026 ================= */}
      <section id="kontak" className="py-20 sm:py-24 bg-ivory-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="relative rounded-3xl bg-espresso-spotlight text-ivory-50 border border-gold-500/25 overflow-hidden shadow-2xl shadow-espresso-950/20">
              <div className="absolute inset-0 bg-editorial-grid pointer-events-none" />

              <div className="relative p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left: Circular Studio Photo + Stacked Contact Links */}
                <div className="lg:col-span-7 flex flex-col sm:flex-row items-center gap-7">
                  <div className="relative shrink-0 group">
                    <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1.5 bg-gradient-to-tr from-gold-500 via-gold-300 to-espresso-700 shadow-xl">
                      <div className="w-full h-full rounded-full overflow-hidden bg-espresso-950 border-2 border-espresso-950">
                        {!photoError ? (
                          <img
                            src="/assets/profile.jpg"
                            alt="Kontak Dadang Subiantoro"
                            className="w-full h-full object-cover object-[52%_14%] scale-125 transition-transform duration-500 group-hover:scale-[1.3]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-display text-3xl text-gold-300">
                            DS
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="w-full space-y-2.5 text-center sm:text-left">
                    <p className="font-mono text-xs tracking-[0.2em] uppercase text-gold-400">
                      Contact Me
                    </p>

                    <a
                      href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20tertarik%20berdiskusi%20mengenai%20proyek%20atau%20peluang%20kerja."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-lift flex items-center gap-3 px-4 py-2.5 rounded-xl bg-ivory-50/10 hover:bg-ivory-50/15 border border-ivory-100/15 hover:border-gold-400/40"
                    >
                      <span className="w-8 h-8 rounded-full bg-gold-500 text-espresso-950 flex items-center justify-center shrink-0">
                        <MessageCircle size={15} />
                      </span>
                      <div className="text-left min-w-0">
                        <p className="text-[10px] font-mono uppercase text-ivory-200/60">WhatsApp</p>
                        <p className="text-sm font-display font-bold text-ivory-50 truncate">
                          0821-7260-8920
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={copyEmail}
                      className="card-lift w-full flex items-center gap-3 px-4 py-2.5 rounded-xl bg-ivory-50/10 hover:bg-ivory-50/15 border border-ivory-100/15 hover:border-gold-400/40 text-left"
                    >
                      <span className="w-8 h-8 rounded-full bg-ivory-100 text-espresso-950 flex items-center justify-center shrink-0">
                        {emailCopied ? <Check size={15} className="text-espresso-950" /> : <Mail size={15} />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-mono uppercase text-ivory-200/60">
                          {emailCopied ? 'Email Berhasil Disalin!' : 'Email (Klik untuk Salin)'}
                        </p>
                        <p className="text-sm font-display font-bold text-ivory-50 truncate">
                          dadangsubiantoro36@gmail.com
                        </p>
                      </div>
                      <Copy size={14} className="text-gold-300 shrink-0" />
                    </button>

                    <a
                      href="https://github.com/DDNGPAKEA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-lift flex items-center gap-3 px-4 py-2.5 rounded-xl bg-ivory-50/10 hover:bg-ivory-50/15 border border-ivory-100/15 hover:border-gold-400/40"
                    >
                      <span className="w-8 h-8 rounded-full bg-espresso-800 text-gold-300 border border-gold-500/30 flex items-center justify-center shrink-0">
                        <Github size={15} />
                      </span>
                      <div className="text-left min-w-0">
                        <p className="text-[10px] font-mono uppercase text-ivory-200/60">GitHub</p>
                        <p className="text-sm font-display font-bold text-ivory-50 truncate">
                          github.com/DDNGPAKEA
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Right: Monumental THANK YOU 2026 */}
                <div className="lg:col-span-5 text-center lg:text-right space-y-4 lg:border-l lg:border-ivory-100/10 lg:pl-8">
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-ivory-50">
                    THANK YOU
                  </h2>
                  <p className="font-mono text-3xl sm:text-4xl font-semibold tracking-widest text-gold-400 leading-none">
                    2026
                  </p>
                  <p className="text-sm text-ivory-200/80 leading-relaxed max-w-sm mx-auto lg:ml-auto lg:mr-0 pt-2">
                    Terbuka untuk diskusi pengembangan aplikasi web, sistem WMS gudang, audit building/sipil, maupun peluang kerja profesional.
                  </p>
                  <div className="pt-2 flex justify-center lg:justify-end">
                    <a
                      href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20ingin%20berdiskusi%20tentang%20kerja%20sama."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-500 hover:bg-gold-400 text-espresso-950 font-display font-bold text-xs sm:text-sm transition-colors shadow-lg"
                    >
                      <span>Mulai Diskusi</span>
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-ivory-300 bg-ivory-100 py-7">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-espresso-600">
          <p className="font-medium">
            &copy; {new Date().getFullYear()}{' '}
            <strong className="font-display text-espresso-950">Dadang Subiantoro</strong>. Binjai, Sumatera Utara.
          </p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <a href="#home" className="hover:text-espresso-950 transition-colors">
              Kembali ke Atas ↑
            </a>
          </div>
        </div>
      </footer>

      {/* ================= FULL PREVIEW MODAL FOR WMS DOCUMENT ================= */}
      {previewModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewModalOpen(false)}
        >
          <div
            className="animate-modal-in relative w-full max-w-3xl max-h-[90vh] rounded-2xl bg-ivory-100 border border-gold-500/30 overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-espresso-950 text-ivory-50 flex items-center justify-between border-b border-gold-500/20">
              <div className="flex items-center gap-2">
                <Package size={16} className="text-gold-400" />
                <span className="text-xs sm:text-sm font-display font-bold">
                  WMS Gudang — Preview Dokumen Stock Manifest A4
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                className="p-1.5 rounded-lg text-ivory-200 hover:bg-espresso-800 hover:text-ivory-50 transition-colors"
                aria-label="Tutup preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto p-4 bg-ivory-200">
              <img
                src="/assets/wms-preview.png"
                alt="Preview Penuh WMS Gudang Stock Manifest"
                className="w-full h-auto rounded-lg shadow-md border border-ivory-300"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
