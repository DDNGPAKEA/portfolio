import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  Menu,
  RotateCcw,
  Square,
  X,
  ZoomIn,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Beranda' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'profil', label: 'Profil & Stack' },
  { id: 'kontak', label: 'Kontak' },
]

const WMS_MODULES = [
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
]

const BUILDING_CAPABILITIES = [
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

const STACK_GROUPS = [
  {
    id: 'backend',
    label: 'Backend & Data',
    items: [
      { name: 'PHP 8.4 & Laravel 13', detail: 'Arsitektur inti WMS, ledger mutasi FIFO, RBAC multi-role, & API PKP.' },
      { name: 'PostgreSQL & MySQL', detail: 'Skema relasional transaksi gudang, histori inspeksi, & log aktivitas.' },
      { name: 'DomPDF & Maatwebsite Excel', detail: 'Pembuatan dokumen resmi A4 Stock Manifest, bon barang, & rekap opname.' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Lapangan',
    items: [
      { name: 'React 19 & Inertia.js', detail: 'Antarmuka operasional cepat tanpa reload & kalkulator estimasi material.' },
      { name: 'Tailwind CSS & Alpine.js', detail: 'Form lapangan mobile-first, peta palet 3D, & canvas tanda tangan.' },
      { name: 'PWA & WebAuthn Passkey', detail: 'Service Worker untuk area kebun minim sinyal & login sidik jari.' },
    ],
  },
  {
    id: 'integration',
    label: 'AI & Infrastruktur',
    items: [
      { name: 'Google Gemini Vision API', detail: 'Pencarian visual alat lewat kamera, OCR laporan harian, & rekomendasi blok.' },
      { name: 'WhatsApp & Google Sheets', detail: 'Webhook sinkronisasi data dua arah antara sistem web dan operasional.' },
      { name: 'Docker & Railway Cloud', detail: 'Deployment produksi otomatis dengan self-healing storage asset.' },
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
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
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
  const [openWmsId, setOpenWmsId] = useState('fifo')
  const [activeStackTab, setActiveStackTab] = useState('backend')
  const [selectedDamageIds, setSelectedDamageIds] = useState(['plafon', 'dinding', 'atap'])
  const [previewModalOpen, setPreviewModalOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  // Scroll progress hairline & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      setScrollProgress(progress)

      const offset = window.scrollY + 180
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id)
        if (el && el.offsetTop <= offset) {
          setActiveSection(NAV_ITEMS[i].id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close document preview modal with Escape key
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

  // Live Building & Sipil material aggregation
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

  const currentStackGroup = STACK_GROUPS.find((g) => g.id === activeStackTab) || STACK_GROUPS[0]
  const showWms = activeProjectTab === 'all' || activeProjectTab === 'wms'
  const showBuilding = activeProjectTab === 'all' || activeProjectTab === 'building'

  return (
    <div className="min-h-screen bg-ivory-100 text-espresso-950 antialiased">
      {/* ================= CLEAN ARCHITECTURAL HEADER ================= */}
      <header className="sticky top-0 z-40 bg-espresso-950/95 backdrop-blur-sm border-b border-ivory-100/10">
        <div
          className="h-[2px] bg-gold-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-display font-bold text-ivory-50 text-base tracking-tight">
            Dadang Subiantoro
          </a>

          {/* Clean Underline Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 transition-colors ${
                    isActive ? 'text-ivory-50' : 'text-ivory-200/60 hover:text-ivory-100'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-[21px] h-[2px] bg-gold-500 transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="hidden sm:flex items-center">
            <a
              href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-ivory-100 hover:bg-gold-400 text-espresso-950 font-display text-xs font-bold tracking-wide transition-colors"
            >
              <span>Hubungi Saya</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ivory-100 hover:text-gold-400 transition-colors"
            aria-label="Buka menu navigasi"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-ivory-100/10 bg-espresso-950 px-5 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm font-medium border-b border-ivory-100/5 last:border-0 ${
                  activeSection === item.id ? 'text-gold-400' : 'text-ivory-200/80'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-ivory-100 text-espresso-950 font-display text-xs font-bold"
            >
              <span>Chat WhatsApp</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </header>

      {/* ================= HERO: FLAT ESPRESSO + FORMAL PORTRAIT ================= */}
      <section id="home" className="bg-espresso-950 text-ivory-50 border-b border-ivory-100/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Direct, Technical Editorial Copy */}
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-400">
                Full-Stack Web Developer · Binjai, Sumatera Utara
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-ivory-50 tracking-tight leading-[1.08]">
                Membangun Sistem Web Operasional untuk Gudang &amp; Sipil.
              </h1>

              <p className="text-base sm:text-lg text-ivory-200/80 leading-relaxed max-w-xl">
                Saya <strong className="text-ivory-50 font-semibold">Dadang Subiantoro</strong>. Fokus saya merancang aplikasi web yang dipakai langsung di lapangan — mulai dari manajemen stok pupuk, serah terima karung, inventaris alat, hingga audit kerusakan perumahan dan kalkulasi kebutuhan material.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#proyek"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-ivory-100 hover:bg-gold-400 text-espresso-950 font-display font-bold text-sm transition-colors"
                >
                  <span>Lihat Studi Proyek</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-ivory-200/20 hover:border-gold-400/60 text-ivory-100 font-medium text-sm transition-colors"
                >
                  <span>WhatsApp: 0821-7260-8920</span>
                </a>
              </div>

              {/* Clean Factual Spec Row */}
              <div className="pt-8 mt-4 border-t border-ivory-100/15 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    Peran Saat Ini
                  </p>
                  <p className="font-display text-sm font-bold text-ivory-50 mt-1">
                    PT Cipta Futura
                  </p>
                  <p className="text-xs text-ivory-200/70">Juni 2024 – Sekarang</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    Stack Utama
                  </p>
                  <p className="font-display text-sm font-bold text-ivory-50 mt-1">
                    Laravel 13 · React 19
                  </p>
                  <p className="text-xs text-ivory-200/70">PostgreSQL · PWA · Gemini AI</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    Skala Sistem
                  </p>
                  <p className="font-display text-sm font-bold text-gold-400 mt-1">
                    66+ Alat · 56 Blok
                  </p>
                  <p className="text-xs text-ivory-200/70">WMS Gudang &amp; Modul Sipil</p>
                </div>
              </div>
            </Reveal>

            {/* Right: Clean Formal 3:4 Portrait (Zero Stickers / Zero Clutter) */}
            <Reveal delay={80} className="lg:col-span-5 flex justify-center lg:justify-end">
              <figure className="w-full max-w-[340px]">
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-espresso-900 border border-ivory-100/15">
                  {!photoError ? (
                    <img
                      src="/assets/profile.jpg"
                      alt="Foto Formal Dadang Subiantoro"
                      className="w-full h-full object-cover object-top"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-4xl font-bold text-gold-400">
                      DS
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 flex items-center justify-between text-xs font-mono text-ivory-200/55">
                  <span>Dadang Subiantoro</span>
                  <span>Portfolio / 2026</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= PROYEK UNGGULAN (WARM IVORY) ================= */}
      <section id="proyek" className="py-20 sm:py-24 bg-ivory-100 border-b border-ivory-300">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Header + Clean Underline Tabs */}
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-espresso-950/15">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-700">
                01 / Studi Proyek
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso-950 tracking-tight mt-1">
                Sistem yang Dibangun
              </h2>
            </div>

            <div className="flex items-center gap-6 border-b border-transparent">
              {[
                { id: 'all', label: 'Semua (2)' },
                { id: 'wms', label: '01 WMS Gudang' },
                { id: 'building', label: '02 Building & Sipil' },
              ].map((tab) => {
                const active = activeProjectTab === tab.id
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setActiveProjectTab(tab.id)}
                    className={`pb-2 text-sm font-display font-bold border-b-2 transition-colors ${
                      active
                        ? 'border-espresso-950 text-espresso-950'
                        : 'border-transparent text-espresso-500 hover:text-espresso-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </Reveal>

          <div className="divide-y divide-espresso-950/15">
            {/* ==================== PROYEK 01: WMS GUDANG ==================== */}
            {showWms && (
              <Reveal className="py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left: Project Summary + Interactive Module Accordion */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-espresso-600">
                        <span className="font-semibold text-gold-700">PROYEK 01</span>
                        <span>/</span>
                        <span>wms-gudangg2.up.railway.app</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-espresso-950 tracking-tight">
                        WMS Gudang &amp; Inventaris Operasional
                      </h3>
                      <p className="text-base text-espresso-700 leading-relaxed">
                        Dikembangkan secara mandiri dari nol untuk menggantikan pencatatan kertas di gudang perkebunan. Menangani pergerakan stok pupuk, palet gudang, serah terima karung bekas, hingga peminjaman inventaris alat.
                      </p>
                      <p className="font-mono text-xs text-espresso-600 pt-1">
                        PHP 8.4 · Laravel 13 · React 19 · Inertia.js · PostgreSQL · Tailwind CSS · PWA · WebAuthn · Gemini Vision
                      </p>
                    </div>

                    {/* Clean Interactive Accordion for 4 Real Modules */}
                    <div className="border-t border-espresso-950/15 divide-y divide-espresso-950/15">
                      {WMS_MODULES.map((mod) => {
                        const isOpen = openWmsId === mod.id
                        return (
                          <div key={mod.id}>
                            <button
                              type="button"
                              onClick={() => setOpenWmsId(isOpen ? '' : mod.id)}
                              className="w-full py-4 flex items-center justify-between gap-4 text-left group"
                            >
                              <div className="flex items-baseline gap-3.5">
                                <span className="font-mono text-xs font-semibold text-gold-700">
                                  {mod.num}
                                </span>
                                <span className="font-display font-bold text-sm sm:text-base text-espresso-950 group-hover:text-espresso-700 transition-colors">
                                  {mod.title}
                                </span>
                              </div>
                              <ChevronDown
                                size={16}
                                className={`text-espresso-600 shrink-0 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180 text-espresso-950' : ''
                                }`}
                              />
                            </button>

                            <div
                              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                                isOpen ? 'grid-rows-[1fr] opacity-100 pb-4' : 'grid-rows-[0fr] opacity-0'
                              }`}
                            >
                              <div className="overflow-hidden pl-8 space-y-2">
                                <p className="text-sm text-espresso-700 leading-relaxed">
                                  {mod.desc}
                                </p>
                                <p className="font-mono text-[11px] text-espresso-500">
                                  Output: {mod.output}
                                </p>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Right: Clean Architectural Document Preview */}
                  <div className="lg:col-span-5">
                    <div className="bg-ivory-50 border border-espresso-950/15 rounded-lg overflow-hidden">
                      <div className="px-4 py-2.5 bg-ivory-200/70 border-b border-espresso-950/10 flex items-center justify-between text-xs">
                        <span className="font-mono text-espresso-700">
                          Output: Stock Manifest A4
                        </span>
                        <button
                          type="button"
                          onClick={() => setPreviewModalOpen(true)}
                          className="inline-flex items-center gap-1 font-display font-bold text-espresso-950 hover:text-gold-700 transition-colors"
                        >
                          <ZoomIn size={13} />
                          <span>Perbesar</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPreviewModalOpen(true)}
                        className="group relative block w-full h-72 sm:h-80 overflow-hidden bg-ivory-50 text-left"
                      >
                        <img
                          src="/assets/wms-preview.png"
                          alt="Preview Dokumen Stock Manifest WMS Gudang"
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-x-0 bottom-0 py-3 px-4 bg-gradient-to-t from-espresso-950/80 via-espresso-950/35 to-transparent flex items-center justify-between text-xs text-ivory-50">
                          <span>Klik untuk melihat dokumen penuh</span>
                          <span className="font-mono text-gold-300">A4 / PDF</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            {/* ==================== PROYEK 02: BUILDING & SIPIL ==================== */}
            {showBuilding && (
              <Reveal className="py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left: Project Summary + Numbered Capabilities */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-espresso-600">
                        <span className="font-semibold text-gold-700">PROYEK 02</span>
                        <span>/</span>
                        <span>Modul Sipil &amp; Perumahan</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-espresso-950 tracking-tight">
                        Sistem Building, Audit Perumahan &amp; Kebutuhan Material
                      </h3>
                      <p className="text-base text-espresso-700 leading-relaxed">
                        Berfokus pada kebutuhan pekerjaan sipil: audit kondisi perumahan di lapangan dan perhitungan otomatis kebutuhan barang berdasarkan titik kerusakan yang diinput, terhubung dengan kontrol peminjaman alat sipil.
                      </p>
                    </div>

                    <ol className="border-t border-espresso-950/15 divide-y divide-espresso-950/15">
                      {BUILDING_CAPABILITIES.map((cap) => (
                        <li key={cap.num} className="py-3.5 flex items-start gap-3.5">
                          <span className="font-mono text-xs font-semibold text-gold-700 mt-0.5">
                            {cap.num}
                          </span>
                          <div>
                            <h4 className="font-display font-bold text-sm text-espresso-950">
                              {cap.title}
                            </h4>
                            <p className="text-sm text-espresso-700 leading-relaxed mt-0.5">
                              {cap.desc}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Right: Clean Industrial Interactive Material Calculator */}
                  <div className="lg:col-span-7">
                    <div className="rounded-lg bg-ivory-50 border border-espresso-950/20 overflow-hidden">
                      {/* Sheet Header */}
                      <div className="px-5 py-3.5 bg-espresso-950 text-ivory-50 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-display text-sm font-bold tracking-tight">
                            Simulasi Kalkulasi Material dari Titik Kerusakan
                          </p>
                          <p className="font-mono text-[11px] text-ivory-200/65 mt-0.5">
                            Centang titik kerusakan di bawah untuk menghitung rekap kebutuhan barang
                          </p>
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
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-ivory-100/20 hover:border-gold-400 text-[11px] font-mono text-ivory-100 hover:text-gold-300 transition-colors shrink-0"
                        >
                          <RotateCcw size={12} />
                          <span>
                            {selectedDamageIds.length === AUDIT_DAMAGE_POINTS.length
                              ? 'Reset'
                              : 'Pilih Semua'}
                          </span>
                        </button>
                      </div>

                      {/* Tabular Summary Strip */}
                      <div className="grid grid-cols-3 divide-x divide-espresso-950/10 border-b border-espresso-950/15 bg-ivory-200/50">
                        <div className="px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                            Unit Audit
                          </p>
                          <p className="font-display text-base font-bold text-espresso-950 mt-0.5">
                            Blok C-04
                          </p>
                        </div>
                        <div className="px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                            Titik Aktif
                          </p>
                          <p className="font-display text-base font-bold text-gold-700 mt-0.5">
                            {activeDamages.length} / {AUDIT_DAMAGE_POINTS.length}
                          </p>
                        </div>
                        <div className="px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                            Total Luas
                          </p>
                          <p className="font-display text-base font-bold text-espresso-950 mt-0.5">
                            {totalDamageArea} m²
                          </p>
                        </div>
                      </div>

                      {/* Checkable Damage Rows */}
                      <div className="divide-y divide-espresso-950/10">
                        {AUDIT_DAMAGE_POINTS.map((item) => {
                          const checked = selectedDamageIds.includes(item.id)
                          return (
                            <button
                              type="button"
                              key={item.id}
                              onClick={() => toggleDamagePoint(item.id)}
                              className={`w-full px-5 py-3.5 text-left flex items-start justify-between gap-4 transition-colors ${
                                checked
                                  ? 'bg-ivory-50 hover:bg-ivory-100'
                                  : 'bg-ivory-100/60 opacity-55 hover:opacity-85'
                              }`}
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <span
                                  className={`mt-0.5 shrink-0 ${
                                    checked ? 'text-espresso-950' : 'text-espresso-400'
                                  }`}
                                >
                                  {checked ? <CheckSquare size={16} /> : <Square size={16} />}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-display text-sm font-bold text-espresso-950">
                                    {item.point}
                                  </p>
                                  <p className="font-mono text-[11px] text-espresso-600 mt-0.5">
                                    {item.materials.map((m) => `${m.name} (${m.qty} ${m.unit})`).join(' · ')}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right shrink-0 font-mono text-xs">
                                <span className="block font-semibold text-espresso-950">
                                  {item.area} m²
                                </span>
                                <span className="block text-[10px] text-gold-700 uppercase">
                                  {item.severity}
                                </span>
                              </div>
                            </button>
                          )
                        })}
                      </div>

                      {/* Live Calculated Output Table */}
                      <div className="p-5 bg-ivory-200/60 border-t border-espresso-950/15">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-espresso-800">
                            Rekap Kebutuhan Material
                          </span>
                          <span className="font-mono text-[11px] text-espresso-500">
                            {aggregatedMaterials.length} item barang
                          </span>
                        </div>

                        {aggregatedMaterials.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                            {aggregatedMaterials.map((mat) => (
                              <div
                                key={`${mat.name}-${mat.unit}`}
                                className="flex items-center justify-between py-1 border-b border-espresso-950/10 text-xs"
                              >
                                <span className="text-espresso-800 font-medium">{mat.name}</span>
                                <span className="font-mono font-semibold text-espresso-950">
                                  {mat.qty} {mat.unit}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-espresso-600 italic">
                            Pilih minimal satu titik kerusakan di atas untuk menampilkan estimasi kebutuhan material.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ================= PROFIL, PENGALAMAN & STACK TEKNIS ================= */}
      <section id="profil" className="py-20 sm:py-24 bg-ivory-50 border-b border-ivory-300">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal className="pb-8 border-b border-espresso-950/15 mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-700">
              02 / Latar Belakang &amp; Teknologi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso-950 tracking-tight mt-1">
              Profil, Pengalaman &amp; Stack Teknis
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Bio + Experience & Education Table */}
            <Reveal className="lg:col-span-6 space-y-8">
              <div className="space-y-3 text-base text-espresso-700 leading-relaxed">
                <p>
                  Lulusan <strong className="text-espresso-950 font-semibold">Rekayasa Perangkat Lunak (SMKN 1 Binjai, 2024)</strong> yang terbiasa menangani siklus pengembangan secara penuh — mulai dari memetakan alur kerja tim gudang dan sipil, merancang struktur database, hingga men-deploy aplikasi yang andal di lapangan.
                </p>
                <p>
                  Pendekatan saya berfokus pada kejelasan data dan kecepatan input di perangkat seluler, sehingga staf non-teknis dapat bekerja lebih cepat tanpa terbebani prosedur pencatatan manual.
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-espresso-500 mb-3">
                  Riwayat Kerja &amp; Pendidikan
                </h3>
                <div className="border-t border-espresso-950/15 divide-y divide-espresso-950/15">
                  <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h4 className="font-display font-bold text-base text-espresso-950">
                        IT System Developer &amp; Warehouse Specialist
                      </h4>
                      <p className="text-sm font-medium text-espresso-700">PT Cipta Futura</p>
                      <p className="text-sm text-espresso-600 mt-1.5 leading-relaxed">
                        Membangun dan memelihara sistem WMS gudang, inventaris alat acara &amp; sipil, serta modul audit kebutuhan barang lapangan.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-gold-700 font-semibold shrink-0 sm:ml-4">
                      Jun 2024 – Sekarang
                    </span>
                  </div>

                  <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h4 className="font-display font-bold text-base text-espresso-950">
                        SMKN 1 Binjai
                      </h4>
                      <p className="text-sm font-medium text-espresso-700">
                        Jurusan Rekayasa Perangkat Lunak (RPL)
                      </p>
                      <p className="text-sm text-espresso-600 mt-1.5 leading-relaxed">
                        Pengembangan aplikasi web, basis data relasional, pemrograman terstruktur, dan algoritma.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-espresso-500 shrink-0 sm:ml-4">
                      2021 – 2024
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: Clean Interactive Stack Spec Table (No Fake Percentage Bars) */}
            <Reveal delay={80} className="lg:col-span-6">
              <div className="rounded-lg bg-ivory-100 border border-espresso-950/15 overflow-hidden">
                {/* Category Tabs */}
                <div className="grid grid-cols-3 border-b border-espresso-950/15 bg-ivory-200/60">
                  {STACK_GROUPS.map((group) => {
                    const active = activeStackTab === group.id
                    return (
                      <button
                        type="button"
                        key={group.id}
                        onClick={() => setActiveStackTab(group.id)}
                        className={`py-3.5 px-3 text-xs sm:text-sm font-display font-bold border-b-2 transition-colors ${
                          active
                            ? 'bg-ivory-50 text-espresso-950 border-espresso-950'
                            : 'text-espresso-600 border-transparent hover:text-espresso-950'
                        }`}
                      >
                        {group.label}
                      </button>
                    )
                  })}
                </div>

                {/* Spec Rows */}
                <div className="divide-y divide-espresso-950/10 bg-ivory-50">
                  {currentStackGroup.items.map((item) => (
                    <div key={item.name} className="p-5">
                      <h4 className="font-display font-bold text-sm text-espresso-950">
                        {item.name}
                      </h4>
                      <p className="text-sm text-espresso-700 mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= KONTAK & FOOTER (DEEP ESPRESSO) ================= */}
      <footer id="kontak" className="bg-espresso-950 text-ivory-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Direct CTA */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-400">
                03 / Kontak
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ivory-50 tracking-tight">
                Tertarik Berdiskusi atau Kerja Sama?
              </h2>
              <p className="text-base text-ivory-200/75 leading-relaxed">
                Silakan hubungi saya untuk kebutuhan pengembangan sistem informasi operasional, WMS gudang, audit building/sipil, atau peluang kerja.
              </p>
            </div>

            {/* Right: Clean Key-Value Contact Rows */}
            <div className="lg:col-span-7 border-t border-ivory-100/15 divide-y divide-ivory-100/15">
              <a
                href="https://wa.me/6282172608920?text=Halo%20Dadang,%20saya%20tertarik%20berdiskusi%20mengenai%20proyek%20atau%20peluang%20kerja."
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 hover:bg-ivory-50/[0.03] transition-colors"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    WhatsApp
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-ivory-50 mt-0.5 group-hover:text-gold-400 transition-colors">
                    0821-7260-8920
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-ivory-200/50 group-hover:text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="group w-full py-4 flex items-center justify-between gap-4 text-left hover:bg-ivory-50/[0.03] transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    Email
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-ivory-50 mt-0.5 truncate group-hover:text-gold-400 transition-colors">
                    dadangsubiantoro36@gmail.com
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-gold-400 shrink-0">
                  {emailCopied ? (
                    <>
                      <Check size={15} />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>Salin</span>
                    </>
                  )}
                </span>
              </button>

              <a
                href="https://github.com/DDNGPAKEA"
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 hover:bg-ivory-50/[0.03] transition-colors"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    GitHub
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-ivory-50 mt-0.5 group-hover:text-gold-400 transition-colors">
                    github.com/DDNGPAKEA
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-ivory-200/50 group-hover:text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </a>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    Lokasi
                  </p>
                  <p className="font-display text-base font-semibold text-ivory-100 mt-0.5">
                    Binjai, Sumatera Utara, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Minimal Bottom Bar */}
          <div className="mt-16 pt-6 border-t border-ivory-100/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory-200/50">
            <p>&copy; {new Date().getFullYear()} Dadang Subiantoro.</p>
            <a href="#home" className="font-mono hover:text-ivory-100 transition-colors">
              Kembali ke atas ↑
            </a>
          </div>
        </div>
      </footer>

      {/* ================= FULL DOCUMENT PREVIEW MODAL ================= */}
      {previewModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewModalOpen(false)}
        >
          <div
            className="animate-modal-in relative w-full max-w-3xl max-h-[90vh] rounded-lg bg-ivory-100 border border-ivory-100/20 overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-espresso-950 text-ivory-50 flex items-center justify-between border-b border-ivory-100/15">
              <span className="text-xs sm:text-sm font-display font-bold">
                WMS Gudang — Stock Manifest A4
              </span>
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                className="p-1 text-ivory-200 hover:text-ivory-50 transition-colors"
                aria-label="Tutup preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto p-4 bg-ivory-200">
              <img
                src="/assets/wms-preview.png"
                alt="Preview Penuh WMS Gudang Stock Manifest"
                className="w-full h-auto border border-espresso-950/15"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
