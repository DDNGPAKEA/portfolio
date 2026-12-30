import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  ExternalLink,
  Globe,
  Menu,
  RotateCcw,
  Square,
  X,
  ZoomIn,
} from 'lucide-react'
import {
  TRANSLATIONS,
  detectBrowserLanguage,
  saveLanguagePreference,
} from './i18n'

const SECTION_IDS = ['home', 'proyek', 'profil', 'kontak']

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
  const [lang, setLang] = useState(() => detectBrowserLanguage())
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [photoError, setPhotoError] = useState(false)
  const [activeProjectTab, setActiveProjectTab] = useState('all')
  const [openWmsId, setOpenWmsId] = useState('fifo')
  const [activeStackTab, setActiveStackTab] = useState('backend')
  const [selectedDamageIds, setSelectedDamageIds] = useState(['plafon', 'dinding', 'atap'])
  const [previewModal, setPreviewModal] = useState(null)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  const t = TRANSLATIONS[lang] || TRANSLATIONS.id

  const handleLanguageChange = (nextLang) => {
    if (nextLang === lang) return
    setLang(nextLang)
    saveLanguagePreference(nextLang)
  }

  // Sync document metadata with active language
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description)
    }
  }, [lang, t.meta.description, t.meta.title])

  // Scroll progress hairline & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      setScrollProgress(progress)

      const offset = window.scrollY + 180
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i])
        if (el && el.offsetTop <= offset) {
          setActiveSection(SECTION_IDS[i])
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close document / certificate preview modal with Escape key
  useEffect(() => {
    if (!previewModal) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewModal(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewModal])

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

  // Live Building & Civil material aggregation
  const damagePoints = t.projects.building.calc.damagePoints
  const activeDamages = damagePoints.filter((item) => selectedDamageIds.includes(item.id))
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

  const currentStackGroup =
    t.profile.stackGroups.find((g) => g.id === activeStackTab) || t.profile.stackGroups[0]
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

        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#home" className="font-display font-bold text-ivory-50 text-base tracking-tight">
            Dadang Subiantoro
          </a>

          {/* Clean Underline Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {t.nav.map((item) => {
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

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Language Switcher (ID / EN) */}
            <div
              role="group"
              aria-label={t.header.langSwitchAria}
              className="inline-flex items-center rounded-md border border-ivory-100/15 bg-ivory-100/[0.04] p-0.5 font-mono text-[11px]"
            >
              <span className="hidden sm:inline-flex items-center pl-2 pr-1 text-ivory-200/50">
                <Globe size={12} />
              </span>
              {['id', 'en'].map((code) => {
                const active = lang === code
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    aria-pressed={active}
                    className={`px-2 py-1 rounded-[4px] font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-ivory-100 text-espresso-950'
                        : 'text-ivory-200/65 hover:text-ivory-50'
                    }`}
                  >
                    {code}
                  </button>
                )
              })}
            </div>

            <a
              href={t.whatsapp.heroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-ivory-100 hover:bg-gold-400 text-espresso-950 font-display text-xs font-bold tracking-wide transition-colors"
            >
              <span>{t.header.cta}</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-ivory-100 hover:text-gold-400 transition-colors"
              aria-label={t.header.menuAria}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-ivory-100/10 bg-espresso-950 px-5 py-4 space-y-2">
            {t.nav.map((item) => (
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
              href={t.whatsapp.heroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-ivory-100 text-espresso-950 font-display text-xs font-bold"
            >
              <span>{t.header.mobileCta}</span>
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
                {t.hero.eyebrow}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-ivory-50 tracking-tight leading-[1.08]">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-ivory-200/80 leading-relaxed max-w-xl">
                {t.hero.bioPrefix}
                <strong className="text-ivory-50 font-semibold">Dadang Subiantoro</strong>
                {t.hero.bioSuffix}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#proyek"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-md bg-ivory-100 hover:bg-gold-400 text-espresso-950 font-display font-bold text-sm transition-colors"
                >
                  <span>{t.hero.ctaProjects}</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <a
                  href={t.whatsapp.heroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-ivory-200/20 hover:border-gold-400/60 text-ivory-100 font-medium text-sm transition-colors"
                >
                  <span>{t.hero.ctaWhatsapp}</span>
                </a>
              </div>

              {/* Clean Factual Spec Row */}
              <div className="pt-8 mt-4 border-t border-ivory-100/15 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {t.hero.specs.map((spec) => (
                  <div key={spec.label}>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                      {spec.label}
                    </p>
                    <p
                      className={`font-display text-sm font-bold mt-1 ${
                        spec.accent ? 'text-gold-400' : 'text-ivory-50'
                      }`}
                    >
                      {spec.value}
                    </p>
                    <p className="text-xs text-ivory-200/70">{spec.sub}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right: Clean Formal 3:4 Portrait */}
            <Reveal delay={80} className="lg:col-span-5 flex justify-center lg:justify-end">
              <figure className="w-full max-w-[340px]">
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-espresso-900 border border-ivory-100/15">
                  {!photoError ? (
                    <img
                      src="/assets/profile.jpg"
                      alt={t.hero.photoAlt}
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
                  <span>{t.hero.captionRight}</span>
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
                {t.projects.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso-950 tracking-tight mt-1">
                {t.projects.heading}
              </h2>
            </div>

            <div className="flex items-center gap-6 border-b border-transparent">
              {t.projects.tabs.map((tab) => {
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
                        <span className="font-semibold text-gold-700">{t.projects.wms.tag}</span>
                        <span>/</span>
                        <span>wms-gudangg2.up.railway.app</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-espresso-950 tracking-tight">
                        {t.projects.wms.title}
                      </h3>
                      <p className="text-base text-espresso-700 leading-relaxed">
                        {t.projects.wms.desc}
                      </p>
                      <p className="font-mono text-xs text-espresso-600 pt-1">
                        {t.projects.wms.stack}
                      </p>
                    </div>

                    {/* Clean Interactive Accordion for 4 Real Modules */}
                    <div className="border-t border-espresso-950/15 divide-y divide-espresso-950/15">
                      {t.projects.wms.modules.map((mod) => {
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
                                  {t.projects.wms.outputLabel} {mod.output}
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
                          {t.projects.wms.previewHeader}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewModal({
                              title: t.projects.wms.modalTitle,
                              image: '/assets/wms-preview.png',
                              alt: t.projects.wms.previewAlt,
                            })
                          }
                          className="inline-flex items-center gap-1 font-display font-bold text-espresso-950 hover:text-gold-700 transition-colors"
                        >
                          <ZoomIn size={13} />
                          <span>{t.projects.wms.previewZoom}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setPreviewModal({
                            title: t.projects.wms.modalTitle,
                            image: '/assets/wms-preview.png',
                            alt: t.projects.wms.previewAlt,
                          })
                        }
                        className="group relative block w-full h-72 sm:h-80 overflow-hidden bg-ivory-50 text-left"
                      >
                        <img
                          src="/assets/wms-preview.png"
                          alt={t.projects.wms.previewAlt}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-x-0 bottom-0 py-3 px-4 bg-gradient-to-t from-espresso-950/80 via-espresso-950/35 to-transparent flex items-center justify-between text-xs text-ivory-50">
                          <span>{t.projects.wms.previewCaption}</span>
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
                        <span className="font-semibold text-gold-700">{t.projects.building.tag}</span>
                        <span>/</span>
                        <span>{t.projects.building.subtag}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-espresso-950 tracking-tight">
                        {t.projects.building.title}
                      </h3>
                      <p className="text-base text-espresso-700 leading-relaxed">
                        {t.projects.building.desc}
                      </p>
                    </div>

                    <ol className="border-t border-espresso-950/15 divide-y divide-espresso-950/15">
                      {t.projects.building.capabilities.map((cap) => (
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
                            {t.projects.building.calc.title}
                          </p>
                          <p className="font-mono text-[11px] text-ivory-200/65 mt-0.5">
                            {t.projects.building.calc.subtitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedDamageIds(
                              selectedDamageIds.length === damagePoints.length
                                ? ['plafon']
                                : damagePoints.map((d) => d.id)
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-ivory-100/20 hover:border-gold-400 text-[11px] font-mono text-ivory-100 hover:text-gold-300 transition-colors shrink-0"
                        >
                          <RotateCcw size={12} />
                          <span>
                            {selectedDamageIds.length === damagePoints.length
                              ? t.projects.building.calc.reset
                              : t.projects.building.calc.selectAll}
                          </span>
                        </button>
                      </div>

                      {/* Tabular Summary Strip */}
                      <div className="grid grid-cols-3 divide-x divide-espresso-950/10 border-b border-espresso-950/15 bg-ivory-200/50">
                        <div className="px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                            {t.projects.building.calc.unitLabel}
                          </p>
                          <p className="font-display text-base font-bold text-espresso-950 mt-0.5">
                            {t.projects.building.calc.unitValue}
                          </p>
                        </div>
                        <div className="px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                            {t.projects.building.calc.activePointsLabel}
                          </p>
                          <p className="font-display text-base font-bold text-gold-700 mt-0.5">
                            {activeDamages.length} / {damagePoints.length}
                          </p>
                        </div>
                        <div className="px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-500">
                            {t.projects.building.calc.totalAreaLabel}
                          </p>
                          <p className="font-display text-base font-bold text-espresso-950 mt-0.5">
                            {totalDamageArea} m²
                          </p>
                        </div>
                      </div>

                      {/* Checkable Damage Rows */}
                      <div className="divide-y divide-espresso-950/10">
                        {damagePoints.map((item) => {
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
                            {t.projects.building.calc.recapTitle}
                          </span>
                          <span className="font-mono text-[11px] text-espresso-500">
                            {aggregatedMaterials.length} {t.projects.building.calc.itemCountSuffix}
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
                            {t.projects.building.calc.emptyState}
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

      {/* ================= PROFIL, PENGALAMAN, STACK & SERTIFIKASI ================= */}
      <section id="profil" className="py-20 sm:py-24 bg-ivory-50 border-b border-ivory-300">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal className="pb-8 border-b border-espresso-950/15 mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-700">
              {t.profile.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-espresso-950 tracking-tight mt-1">
              {t.profile.heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Bio + Experience & Education Table */}
            <Reveal className="lg:col-span-6 space-y-8">
              <div className="space-y-3 text-base text-espresso-700 leading-relaxed">
                <p>
                  {t.profile.bio1Prefix}
                  <strong className="text-espresso-950 font-semibold">
                    {t.profile.bio1Highlight}
                  </strong>
                  {t.profile.bio1Suffix}
                </p>
                <p>{t.profile.bio2}</p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-espresso-500 mb-3">
                  {t.profile.historyHeading}
                </h3>
                <div className="border-t border-espresso-950/15 divide-y divide-espresso-950/15">
                  {t.profile.history.map((item) => (
                    <div
                      key={item.title}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <h4 className="font-display font-bold text-base text-espresso-950">
                          {item.title}
                        </h4>
                        <p className="text-sm font-medium text-espresso-700">{item.org}</p>
                        <p className="text-sm text-espresso-600 mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-xs shrink-0 sm:ml-4 ${
                          item.highlight ? 'text-gold-700 font-semibold' : 'text-espresso-500'
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right: Clean Interactive Stack Spec Table */}
            <Reveal delay={80} className="lg:col-span-6">
              <div className="rounded-lg bg-ivory-100 border border-espresso-950/15 overflow-hidden">
                {/* Category Tabs */}
                <div className="grid grid-cols-3 border-b border-espresso-950/15 bg-ivory-200/60">
                  {t.profile.stackGroups.map((group) => {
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

          {/* Certifications & Continuous Learning Sub-section */}
          <Reveal delay={100} className="mt-14 pt-10 border-t border-espresso-950/15">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-700">
                  {t.profile.certs.heading}
                </h3>
                <p className="text-sm text-espresso-600 mt-1.5 max-w-2xl leading-relaxed">
                  {t.profile.certs.note}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.profile.certs.items.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-lg bg-ivory-100 border border-espresso-950/15 overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewModal({
                        title: `${cert.title} — ${cert.issuer}`,
                        image: cert.image,
                        alt: `${cert.title} (${cert.issuer})`,
                        verifyUrl: cert.verifyUrl,
                      })
                    }
                    className="group relative block w-full aspect-[16/9] bg-ivory-200/60 border-b border-espresso-950/10 overflow-hidden text-left"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} — ${cert.issuer}`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-espresso-950/0 group-hover:bg-espresso-950/20 transition-colors flex items-end justify-end p-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-espresso-950/85 text-ivory-50 font-mono text-[11px] opacity-90 group-hover:opacity-100 transition-opacity">
                        <ZoomIn size={12} />
                        <span>{t.profile.certs.viewBtn}</span>
                      </span>
                    </div>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-ivory-50">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-gold-700">
                          {cert.issuer} · {cert.track}
                        </span>
                        <span className="text-espresso-500">{cert.date}</span>
                      </div>
                      <h4 className="font-display font-bold text-base text-espresso-950 mt-2">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-espresso-700 mt-1 leading-relaxed">
                        {cert.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-espresso-950/10 flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-[11px] text-espresso-500 truncate">
                        ID: {cert.credentialId}
                      </span>
                      <div className="flex items-center gap-4 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewModal({
                              title: `${cert.title} — ${cert.issuer}`,
                              image: cert.image,
                              alt: `${cert.title} (${cert.issuer})`,
                              verifyUrl: cert.verifyUrl,
                            })
                          }
                          className="inline-flex items-center gap-1 font-display font-bold text-espresso-800 hover:text-espresso-950 transition-colors"
                        >
                          <ZoomIn size={13} />
                          <span>{t.profile.certs.viewBtn}</span>
                        </button>
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-display font-bold text-gold-700 hover:text-espresso-950 transition-colors"
                        >
                          <span>{t.profile.certs.verifyBtn}</span>
                          <ExternalLink size={13} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= KONTAK & FOOTER (DEEP ESPRESSO) ================= */}
      <footer id="kontak" className="bg-espresso-950 text-ivory-50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Direct CTA */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-400">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ivory-50 tracking-tight">
                {t.contact.heading}
              </h2>
              <p className="text-base text-ivory-200/75 leading-relaxed">
                {t.contact.desc}
              </p>
            </div>

            {/* Right: Clean Key-Value Contact Rows */}
            <div className="lg:col-span-7 border-t border-ivory-100/15 divide-y divide-ivory-100/15">
              <a
                href={t.whatsapp.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 hover:bg-ivory-50/[0.03] transition-colors"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ivory-200/50">
                    WhatsApp
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-ivory-50 mt-0.5 group-hover:text-gold-400 transition-colors">
                    {lang === 'en' ? '+62 821-7260-8920' : '0821-7260-8920'}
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
                      <span>{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>{t.contact.copy}</span>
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
                    {t.contact.locationLabel}
                  </p>
                  <p className="font-display text-base font-semibold text-ivory-100 mt-0.5">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Minimal Bottom Bar */}
          <div className="mt-16 pt-6 border-t border-ivory-100/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory-200/50">
            <p>&copy; {new Date().getFullYear()} Dadang Subiantoro.</p>
            <a href="#home" className="font-mono hover:text-ivory-100 transition-colors">
              {t.contact.backToTop}
            </a>
          </div>
        </div>
      </footer>

      {/* ================= FULL DOCUMENT & CERTIFICATE PREVIEW MODAL ================= */}
      {previewModal && (
        <div
          className="fixed inset-0 z-50 bg-espresso-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewModal(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-4xl max-h-[90vh] rounded-lg bg-ivory-100 border border-ivory-100/20 overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-espresso-950 text-ivory-50 flex items-center justify-between gap-4 border-b border-ivory-100/15">
              <span className="text-xs sm:text-sm font-display font-bold truncate">
                {previewModal.title}
              </span>
              <div className="flex items-center gap-3 shrink-0">
                {previewModal.verifyUrl && (
                  <a
                    href={previewModal.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-ivory-100/20 hover:border-gold-400 text-[11px] font-mono text-gold-300 hover:text-gold-200 transition-colors"
                  >
                    <span>{t.modal.verifyExternal}</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewModal(null)}
                  className="p-1 text-ivory-200 hover:text-ivory-50 transition-colors"
                  aria-label={t.modal.closeAria}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto p-4 bg-ivory-200">
              <img
                src={previewModal.image}
                alt={previewModal.alt}
                className="w-full h-auto border border-espresso-950/15 rounded-sm bg-ivory-50"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
