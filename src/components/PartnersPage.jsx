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
import './PartnersPage.css'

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
      className="partners-circuit-backdrop"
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
        className="partners-circuit-flow"
      >
        <path d="M-20 130H150L210 190H340" />
        <path d="M1460 140H1280L1215 205H1090" />
        <path d="M-20 720H185L245 660H440L500 720H690" />
        <path d="M750 720H940L1000 660H1195L1255 720H1460" />
      </g>

      <g fill="currentColor" className="partners-circuit-nodes">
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
    <section className="partners-page" aria-labelledby="partners-heading">
      {/* Layered architectural tech backgrounds */}
      <div className="partners-tech-grid" aria-hidden="true" />
      <div className="partners-ambient-glow partners-ambient-glow--left" aria-hidden="true" />
      <div className="partners-ambient-glow partners-ambient-glow--right" aria-hidden="true" />
      <div className="partners-ambient-glow partners-ambient-glow--center" aria-hidden="true" />
      <div className="partners-orbit-ring partners-orbit-ring--outer" aria-hidden="true" />
      <div className="partners-orbit-ring partners-orbit-ring--inner" aria-hidden="true" />
      <PartnersCircuitBackdrop />

      <div className="partners-container">
        <header className="partners-header">
          <div className="partners-eyebrow">
            <span className="partners-eyebrow-dot" aria-hidden="true" />
            <span>Trusted Ecosystem</span>
          </div>
          <h1 id="partners-heading" className="partners-heading">
            {pageHeading}
          </h1>
          <p className="partners-subtitle">{pageSubtitle}</p>
        </header>

        <div className="partners-grid" role="list" aria-label="Partner companies">
          {currentArrangement.map((partnerIdx, slotIndex) => {
            const currentPartner = partnersList[partnerIdx]
            const previousPartner =
              previousArrangement !== null ? partnersList[previousArrangement[slotIndex]] : null
            const waveDelay = `${WAVE_DELAYS_MS[slotIndex % WAVE_DELAYS_MS.length]}ms`

            return (
              <article
                key={slotIndex}
                className="partner-card"
                role="listitem"
                style={{ '--wave-delay': waveDelay }}
              >
                <div className="partner-card-inner">
                  {/* Luminous scan beam & dissolve particles during transitions */}
                  {previousPartner && (
                    <>
                      <span
                        key={`beam-${currentIdx}-${slotIndex}`}
                        className="partner-render-beam"
                        aria-hidden="true"
                      />
                      <div
                        key={`particles-${currentIdx}-${slotIndex}`}
                        className="partner-particles"
                        aria-hidden="true"
                      >
                        {PARTICLES.map((particle) => (
                          <span
                            key={particle.id}
                            className="partner-particle"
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
                      className="partner-slot partner-slot--out"
                      aria-hidden="true"
                    >
                      <div className="partner-logo-stage">
                        <img
                          src={previousPartner.image}
                          alt=""
                          className="partner-logo-img"
                          style={{ '--logo-scale': previousPartner.scale }}
                          decoding="async"
                        />
                      </div>
                      <div className="partner-meta">
                        <h2 className="partner-name">{previousPartner.name}</h2>
                        <span className="partner-sector">{previousPartner.sector}</span>
                      </div>
                    </div>
                  )}

                  {/* Incoming materializing logo + label */}
                  <div
                    key={`in-${currentIdx}-${currentPartner.id}`}
                    className={`partner-slot ${
                      previousPartner ? 'partner-slot--in' : 'partner-slot--initial'
                    }`}
                  >
                    <div className="partner-logo-stage">
                      <img
                        src={currentPartner.image}
                        alt={currentPartner.name}
                        className="partner-logo-img"
                        style={{ '--logo-scale': currentPartner.scale }}
                        decoding="async"
                      />
                    </div>
                    <div className="partner-meta">
                      <h2 className="partner-name">{currentPartner.name}</h2>
                      <span className="partner-sector">{currentPartner.sector}</span>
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
