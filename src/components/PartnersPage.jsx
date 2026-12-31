import { useEffect, useMemo, useState } from 'react'
import optimusImg from '../assets/brand1.jpg'
import hpuImg from '../assets/brand2.jpg'
import shreeAyurvedicImg from '../assets/brand3.jpg'
import prodigyImg from '../assets/brand4.jpg'
import toshibaImg from '../assets/brand5.jpg'
import forestreetImg from '../assets/brand6.jpg'
import infytelImg from '../assets/brand7.png'
import purpleAustynImg from '../assets/brand8.png'
import { resolveAssetUrl } from '../services/api'

const PARTNERS = [
  {
    id: 'optimus',
    name: 'Optimus',
    sector: 'Enterprise Solutions',
    image: optimusImg,
    scale: 1.18,
  },
  {
    id: 'hpu',
    name: 'Himachal Pradesh University',
    sector: 'Academic Institution',
    image: hpuImg,
    scale: 1.18,
  },
  {
    id: 'shree-ayurvedic',
    name: 'Shree Ayurvedic',
    sector: 'Healthcare & Wellness',
    image: shreeAyurvedicImg,
    scale: 1.18,
  },
  {
    id: 'prodigy',
    name: 'Prodigy Technovations',
    sector: 'Digital Engineering',
    image: prodigyImg,
    scale: 1.18,
  },
  {
    id: 'toshiba',
    name: 'Toshiba',
    sector: 'Global Technology',
    image: toshibaImg,
    scale: 1.16,
  },
  {
    id: 'forestreet',
    name: 'Forestreet',
    sector: 'AI & Market Intelligence',
    image: forestreetImg,
    scale: 1.18,
  },
  {
    id: 'infytel',
    name: 'Infytel',
    sector: 'Telecom & IT Solutions',
    image: infytelImg,
    scale: 1.0,
  },
  {
    id: 'purple-austyn',
    name: 'Purple Austyn Technologies',
    sector: 'Technology & Innovation',
    image: purpleAustynImg,
    scale: 0.78,
  },
]

// 8 balanced permutations across the 2x4 showcase grid so every card transitions
// to a different partner every 5 seconds with zero duplicates on screen.
const ARRANGEMENTS = [
  [0, 1, 2, 3, 4, 5, 6, 7],
  [4, 5, 6, 7, 0, 1, 2, 3],
  [1, 6, 3, 0, 7, 2, 5, 4],
  [5, 2, 7, 4, 1, 6, 3, 0],
  [2, 7, 0, 5, 6, 3, 4, 1],
  [6, 3, 4, 1, 2, 7, 0, 5],
  [3, 0, 5, 2, 4, 1, 7, 6],
  [7, 4, 1, 6, 3, 0, 5, 2],
]

// Diagonal wave stagger delays across the 4-column x 2-row grid
const WAVE_DELAYS_MS = [0, 95, 190, 285, 110, 205, 300, 395]
const MORPH_INTERVAL_MS = 5000

const PARTICLES = [
  { id: 'p1', x: '20%', y: '34%', tx: '-28px', ty: '-34px', delay: '40ms' },
  { id: 'p2', x: '78%', y: '28%', tx: '28px', ty: '-30px', delay: '90ms' },
  { id: 'p3', x: '48%', y: '20%', tx: '6px', ty: '-40px', delay: '130ms' },
  { id: 'p4', x: '28%', y: '68%', tx: '-24px', ty: '24px', delay: '160ms' },
  { id: 'p5', x: '72%', y: '70%', tx: '24px', ty: '24px', delay: '110ms' },
  { id: 'p6', x: '52%', y: '50%', tx: '-10px', ty: '-26px', delay: '70ms' },
]

function PartnersCircuitBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full text-[rgba(125,211,252,0.18)]"
      viewBox="0 0 1440 820"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Top-left traces */}
        <path d="M-20 130H150L210 190H340" />
        <path d="M20 70H190L245 125H310" opacity="0.6" />
        <path d="M-20 260H95L155 320V460" opacity="0.55" />

        {/* Top-right traces */}
        <path d="M1460 140H1280L1215 205H1090" />
        <path d="M1420 80H1250L1190 140H1120" opacity="0.6" />
        <path d="M1460 285H1345L1285 345V500" opacity="0.55" />

        {/* Bottom horizon traces */}
        <path d="M-20 720H185L245 660H440L500 720H690" />
        <path d="M750 720H940L1000 660H1195L1255 720H1460" />
        <path d="M140 820V745L195 690H360" opacity="0.65" />
        <path d="M1300 820V745L1245 690H1080" opacity="0.65" />
      </g>

      {/* Animated subtle signal pulses along key lines */}
      <g
        stroke="url(#partnerTraceGlow)"
        strokeWidth="2"
        strokeLinecap="round"
        className="motion-anim [stroke-dasharray:120_340] animate-[partnerCircuitFlow_9s_linear_infinite]"
      >
        <path d="M-20 130H150L210 190H340" />
        <path d="M1460 140H1280L1215 205H1090" />
        <path d="M-20 720H185L245 660H440L500 720H690" />
        <path d="M750 720H940L1000 660H1195L1255 720H1460" />
      </g>

      <g
        fill="currentColor"
        className="motion-anim animate-[partnerCircuitPulse_3.6s_ease-in-out_infinite_alternate]"
      >
        <circle cx="340" cy="190" r="4" />
        <circle cx="310" cy="125" r="3.5" />
        <circle cx="155" cy="460" r="4" />
        <circle cx="1090" cy="205" r="4" />
        <circle cx="1120" cy="140" r="3.5" />
        <circle cx="1285" cy="500" r="4" />
        <circle cx="690" cy="720" r="4" />
        <circle cx="750" cy="720" r="4" />
        <circle cx="360" cy="690" r="3.5" />
        <circle cx="1080" cy="690" r="3.5" />
      </g>

      <defs>
        <linearGradient id="partnerTraceGlow" x1="0" y1="0" x2="1440" y2="820" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0a5882" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function buildArrangements(count) {
  if (count === 8) return ARRANGEMENTS
  if (count <= 1) return [[0]]
  return Array.from({ length: count }, (_, cycle) =>
    Array.from({ length: count }, (__, slot) => (slot + cycle) % count)
  )
}

function findNamedMatch(name) {
  const normalized = (name || '').trim().toLowerCase()
  if (!normalized || /^partner\s+\d+$/i.test(normalized)) return null
  return (
    PARTNERS.find(
      (p) =>
        p.name.toLowerCase() === normalized ||
        p.name.toLowerCase().includes(normalized)
    ) || null
  )
}

export default function PartnersPage({ trustedBrands }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [cycleState, setCycleState] = useState({ current: 0, previous: null })

  const partnersList = useMemo(() => {
    const items = trustedBrands?.items
    if (!Array.isArray(items) || items.length === 0) {
      return PARTNERS
    }

    const activeItems = items
      .filter((item) => item.is_active !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))

    if (activeItems.length === 0) {
      return PARTNERS
    }

    const usedIds = new Set()
    activeItems.forEach((item) => {
      const named = findNamedMatch(item.name)
      if (named) usedIds.add(named.id)
    })

    const unusedFallbacks = PARTNERS.filter((p) => !usedIds.has(p.id))
    let fallbackCursor = 0

    const mapped = activeItems.map((item, idx) => {
      const namedMatch = findNamedMatch(item.name)
      const fallback =
        namedMatch || unusedFallbacks[fallbackCursor++] || PARTNERS[idx % PARTNERS.length]
      const isGenericPlaceholder = /^partner\s+\d+$/i.test(item.name || '')

      return {
        id: item.id || fallback.id,
        name: isGenericPlaceholder && !item.logo_url ? fallback.name : item.name || fallback.name,
        sector: fallback.sector,
        image: item.logo_url ? resolveAssetUrl(item.logo_url) : fallback.image,
        scale: item.logo_url ? 1.0 : fallback.scale,
      }
    })

    while (mapped.length < PARTNERS.length && fallbackCursor < unusedFallbacks.length) {
      mapped.push(unusedFallbacks[fallbackCursor++])
    }

    return mapped
  }, [trustedBrands])

  const arrangements = useMemo(() => buildArrangements(partnersList.length), [partnersList.length])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches)
    syncPreference()

    mediaQuery.addEventListener('change', syncPreference)
    return () => mediaQuery.removeEventListener('change', syncPreference)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || arrangements.length <= 1) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setCycleState((prev) => ({
        current: (prev.current + 1) % arrangements.length,
        previous: prev.current,
      }))
    }, MORPH_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [prefersReducedMotion, arrangements.length])

  const currentIdx = cycleState.current % arrangements.length
  const previousIdx =
    cycleState.previous !== null ? cycleState.previous % arrangements.length : null
  const currentArrangement = arrangements[currentIdx]
  const previousArrangement = previousIdx !== null ? arrangements[previousIdx] : null

  const pageHeading = trustedBrands?.title || 'Brands That Trust Our Technology'
  const pageSubtitle =
    trustedBrands?.subtitle ||
    'Collaborating with forward-thinking enterprises, academic institutions, and innovators to deliver transformative solutions and shape a smarter future.'

  return (
    <section
      className="relative min-h-[calc(100vh-76px)] w-full overflow-hidden bg-[radial-gradient(circle_at_14%_12%,rgba(56,189,248,0.18),transparent_44%),radial-gradient(circle_at_86%_84%,rgba(14,165,233,0.2),transparent_46%),linear-gradient(155deg,#041526_0%,#082947_52%,#0b3d66_100%)] py-[44px] pb-[64px] dark:bg-[radial-gradient(circle_at_14%_12%,rgba(56,189,248,0.14),transparent_44%),radial-gradient(circle_at_86%_84%,rgba(14,165,233,0.16),transparent_46%),linear-gradient(155deg,#020c18_0%,#051d34_52%,#082e4f_100%)] min-[641px]:py-[68px] min-[641px]:pb-[96px]"
      aria-labelledby="partners-heading"
    >
      {/* Architectural dot/line tech grid fading toward edges */}
      <div
        className="pointer-events-none absolute inset-0 z-0 [background-image:linear-gradient(to_right,rgba(125,211,252,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(125,211,252,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_82%_74%_at_50%_46%,#000_30%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_82%_74%_at_50%_46%,#000_30%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Soft drifting aurora glow blobs */}
      <div
        className="motion-anim pointer-events-none absolute -top-[120px] -left-[130px] z-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.42),transparent_70%)] opacity-[0.48] blur-[95px] animate-[partnerGlowFloat_12s_ease-in-out_infinite_alternate]"
        aria-hidden="true"
      />
      <div
        className="motion-anim pointer-events-none absolute -bottom-[140px] -right-[120px] z-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.36),transparent_70%)] opacity-[0.45] blur-[95px] animate-[partnerGlowFloat_14s_ease-in-out_-4s_infinite_alternate]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[42%] left-1/2 z-0 h-[360px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.32),transparent_72%)] opacity-[0.32] blur-[95px]"
        aria-hidden="true"
      />

      {/* Decorative orbital rings behind header & grid */}
      <div
        className="motion-anim pointer-events-none absolute -top-[210px] left-1/2 z-0 h-[820px] w-[820px] -translate-x-1/2 rounded-full border border-dashed border-[rgba(125,211,252,0.2)] animate-[partnerOrbitSpin_60s_linear_infinite]"
        aria-hidden="true"
      />
      <div
        className="motion-anim pointer-events-none absolute -top-[130px] left-1/2 z-0 h-[580px] w-[580px] -translate-x-1/2 rounded-full border border-dashed border-[rgba(56,189,248,0.26)] animate-[partnerOrbitSpin_44s_linear_infinite_reverse]"
        aria-hidden="true"
      />

      <PartnersCircuitBackdrop />

      <div className="relative z-[1] mx-auto max-w-[1320px] px-[18px] min-[641px]:px-[24px] min-[1025px]:px-[36px]">
        <header className="mx-auto mb-[36px] max-w-[680px] text-center min-[641px]:mb-[54px]">
          <div className="mb-[18px] inline-flex items-center gap-[8px] rounded-full border border-[rgba(56,189,248,0.35)] bg-[rgba(14,165,233,0.14)] px-[14px] py-[6px] text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7dd3fc] shadow-[0_4px_18px_rgba(4,21,38,0.25)]">
            <span
              className="motion-anim h-[7px] w-[7px] rounded-full bg-[#38bdf8] shadow-[0_0_0_0_rgba(56,189,248,0.7)] animate-[partnerPulseDot_2.2s_ease-out_infinite]"
              aria-hidden="true"
            />
            <span>Trusted Ecosystem</span>
          </div>
          <h1
            id="partners-heading"
            className="m-0 mb-[14px] font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_4px_20px_rgba(2,12,24,0.35)]"
          >
            {pageHeading}
          </h1>
          <p className="m-0 text-[15.5px] leading-[1.6] text-slate-200/[0.86]">{pageSubtitle}</p>
        </header>

        <div
          className="grid grid-cols-1 gap-[18px] min-[641px]:grid-cols-2 min-[641px]:gap-[20px] min-[1025px]:grid-cols-4"
          role="list"
          aria-label="Partner companies"
        >
          {currentArrangement.map((partnerIdx, slotIndex) => {
            const currentPartner = partnersList[partnerIdx]
            const previousPartner =
              previousArrangement !== null ? partnersList[previousArrangement[slotIndex]] : null
            const waveDelay = `${WAVE_DELAYS_MS[slotIndex % WAVE_DELAYS_MS.length]}ms`

            return (
              <article
                key={slotIndex}
                className="group/card relative rounded-[18px] bg-[linear-gradient(145deg,rgba(125,211,252,0.32),rgba(14,165,233,0.16))] p-px shadow-[0_16px_36px_rgba(2,12,24,0.35)] transition-[transform,box-shadow,background] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] hover:bg-[linear-gradient(145deg,rgba(125,211,252,0.85),rgba(14,165,233,0.55))] hover:shadow-[0_24px_52px_rgba(2,12,24,0.5),0_0_30px_rgba(56,189,248,0.24)] motion-reduce:transition-none"
                role="listitem"
                style={{ '--wave-delay': waveDelay }}
              >
                <div className="relative h-[280px] overflow-hidden rounded-[17px] bg-[rgba(7,29,52,0.82)] p-[16px] backdrop-blur-[14px] dark:bg-[rgba(5,21,39,0.86)] min-[641px]:h-[292px]">
                  {/* Luminous scan beam & dissolve particles during transitions */}
                  {previousPartner && (
                    <>
                      <span
                        key={`beam-${currentIdx}-${slotIndex}`}
                        className="motion-anim pointer-events-none absolute inset-0 z-[4] -translate-x-[130%] bg-[linear-gradient(105deg,transparent_18%,rgba(56,189,248,0.16)_38%,rgba(255,255,255,0.62)_50%,rgba(14,165,233,0.2)_62%,transparent_82%)] animate-[partnerRenderBeam_0.95s_cubic-bezier(0.22,1,0.36,1)_calc(var(--wave-delay,0ms)+80ms)_both]"
                        aria-hidden="true"
                      />
                      <div
                        key={`particles-${currentIdx}-${slotIndex}`}
                        className="pointer-events-none absolute inset-0 z-[5]"
                        aria-hidden="true"
                      >
                        {PARTICLES.map((particle) => (
                          <span
                            key={particle.id}
                            className="motion-anim absolute h-[6px] w-[6px] rounded-full bg-[radial-gradient(circle,#38bdf8_0%,#0a5882_100%)] opacity-0 shadow-[0_0_10px_rgba(56,189,248,0.85)] animate-[partnerParticleDrift_0.9s_cubic-bezier(0.16,1,0.3,1)_calc(var(--wave-delay,0ms)+var(--p-delay,0ms))_both]"
                            style={{
                              left: particle.x,
                              top: particle.y,
                              '--tx': particle.tx,
                              '--ty': particle.ty,
                              '--p-delay': particle.delay,
                            }}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Outgoing dissolving logo + label */}
                  {previousPartner && (
                    <div
                      key={`out-${currentIdx}-${previousPartner.id}`}
                      className="motion-anim pointer-events-none absolute inset-[16px] flex flex-col items-center justify-between gap-[12px] will-change-[transform,opacity,filter] animate-[partnerDissolveOut_0.68s_cubic-bezier(0.4,0,0.2,1)_var(--wave-delay,0ms)_both]"
                      aria-hidden="true"
                    >
                      <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-[12px] border border-slate-200/90 bg-white px-[8px] py-[6px] shadow-[0_6px_18px_rgba(2,12,24,0.18)] transition-[border-color,box-shadow] duration-300 group-hover/card:border-[rgba(56,189,248,0.55)] group-hover/card:shadow-[inset_0_0_18px_rgba(14,165,233,0.08),0_8px_22px_rgba(2,12,24,0.28)]">
                        <img
                          src={previousPartner.image}
                          alt=""
                          className="block h-full max-h-full w-full max-w-full scale-[var(--logo-scale,1.18)] object-contain transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[calc(var(--logo-scale,1.18)+0.08)] motion-reduce:transition-none"
                          style={{ '--logo-scale': previousPartner.scale }}
                          decoding="async"
                        />
                      </div>
                      <div className="w-full pt-[2px] text-center">
                        <h2 className="m-0 mb-[3px] font-sans text-[14.5px] font-bold leading-[1.25] tracking-[-0.01em] text-slate-50">
                          {previousPartner.name}
                        </h2>
                        <span className="block text-[12.5px] font-medium text-blue-300">
                          {previousPartner.sector}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Incoming materializing logo + label */}
                  <div
                    key={`in-${currentIdx}-${currentPartner.id}`}
                    className={`motion-anim absolute inset-[16px] flex flex-col items-center justify-between gap-[12px] will-change-[transform,opacity,filter] ${
                      previousPartner
                        ? 'animate-[partnerMaterializeIn_0.84s_cubic-bezier(0.16,1,0.3,1)_calc(var(--wave-delay,0ms)+210ms)_both]'
                        : 'animate-[partnerMaterializeIn_0.78s_cubic-bezier(0.16,1,0.3,1)_var(--wave-delay,0ms)_both]'
                    }`}
                  >
                    <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-[12px] border border-slate-200/90 bg-white px-[8px] py-[6px] shadow-[0_6px_18px_rgba(2,12,24,0.18)] transition-[border-color,box-shadow] duration-300 group-hover/card:border-[rgba(56,189,248,0.55)] group-hover/card:shadow-[inset_0_0_18px_rgba(14,165,233,0.08),0_8px_22px_rgba(2,12,24,0.28)]">
                      <img
                        src={currentPartner.image}
                        alt={currentPartner.name}
                        className="block h-full max-h-full w-full max-w-full scale-[var(--logo-scale,1.18)] object-contain transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[calc(var(--logo-scale,1.18)+0.08)] motion-reduce:transition-none"
                        style={{ '--logo-scale': currentPartner.scale }}
                        decoding="async"
                      />
                    </div>
                    <div className="w-full pt-[2px] text-center">
                      <h2 className="m-0 mb-[3px] font-sans text-[14.5px] font-bold leading-[1.25] tracking-[-0.01em] text-slate-50">
                        {currentPartner.name}
                      </h2>
                      <span className="block text-[12.5px] font-medium text-blue-300">
                        {currentPartner.sector}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
