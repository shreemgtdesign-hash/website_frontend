import { useEffect, useRef, useState } from 'react'
import missionEyeImg from '../assets/mission-image.png'
import visionDartImg from '../assets/vision-image.png'
import { resolveAssetUrl } from '../services/api'

const DEFAULT_VM = {
  section_title: 'Our Vision & Mission',
  section_subtitle:
    'Transforming businesses through cutting-edge technology solutions that drive growth, efficiency, and innovation.',
  vision_title: 'Vision',
  vision_description:
    'To be the global leader in delivering transformative digital solutions, shaping the future of IT services, and becoming the most trusted technology partner for forward-thinking organizations worldwide.',
  vision_image_url: null,
  mission_title: 'Mission',
  mission_description:
    'We are committed to providing exceptional software engineering, cloud architecture, and cybersecurity services. By bridging the gap between business needs and technological capabilities, we help our clients thrive in a digital-first economy.',
  mission_image_url: null,
}

function CircuitPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] w-full text-[var(--circuit-stroke)] [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.85)_35%,#000_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.85)_35%,#000_100%)]"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Left & center traces */}
        <path d="M-20 340H140L190 290H320" />
        <path d="M-20 375H160L215 320H370L410 360H530" />
        <path d="M40 420V365L95 310H230" />
        <path d="M185 420L245 360H440L495 305H640" />
        <path d="M340 420L390 370H580L630 420" />
        <path d="M480 420V355L535 300H710" />
        <path d="M620 420L675 365H845L890 420" />
        <path d="M770 420V345L820 295H990" />
        {/* Right traces */}
        <path d="M920 420L975 365H1150L1200 315H1360" />
        <path d="M1050 420L1105 365H1280L1345 300H1460" />
        <path d="M1190 420V370L1245 315H1460" />
        <path d="M1320 420L1375 365H1460" />
        {/* Subtle upper traces */}
        <path d="M0 245H120L165 200H295" opacity="0.55" />
        <path d="M1140 230H1290L1340 180H1460" opacity="0.55" />
      </g>
      <g fill="currentColor" className="motion-anim animate-[vmCircuitPulse_4s_ease-in-out_infinite_alternate]">
        {/* Circuit pad nodes */}
        <circle cx="320" cy="290" r="4" />
        <circle cx="530" cy="360" r="4" />
        <circle cx="230" cy="310" r="4" />
        <circle cx="640" cy="305" r="4" />
        <circle cx="710" cy="300" r="4" />
        <circle cx="990" cy="295" r="4" />
        <circle cx="1360" cy="315" r="4" />
        <circle cx="295" cy="200" r="3.5" opacity="0.55" />
        <circle cx="1140" cy="230" r="3.5" opacity="0.55" />
        {/* Small dot matrices */}
        <circle cx="110" cy="275" r="2.5" />
        <circle cx="122" cy="275" r="2.5" />
        <circle cx="134" cy="275" r="2.5" />
        <circle cx="110" cy="287" r="2.5" />
        <circle cx="122" cy="287" r="2.5" />
        <circle cx="134" cy="287" r="2.5" />

        <circle cx="680" cy="385" r="2.5" />
        <circle cx="692" cy="385" r="2.5" />
        <circle cx="704" cy="385" r="2.5" />
        <circle cx="680" cy="397" r="2.5" />
        <circle cx="692" cy="397" r="2.5" />
        <circle cx="704" cy="397" r="2.5" />

        <circle cx="835" cy="330" r="2.5" />
        <circle cx="835" cy="342" r="2.5" />
        <circle cx="835" cy="354" r="2.5" />
        <circle cx="835" cy="366" r="2.5" />
      </g>
    </svg>
  )
}

export default function VisionMissionSection({ data }) {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  const content = {
    section_title: data?.section_title || DEFAULT_VM.section_title,
    section_subtitle: data?.section_subtitle || DEFAULT_VM.section_subtitle,
    vision_title: data?.vision_title || DEFAULT_VM.vision_title,
    vision_description: data?.vision_description || DEFAULT_VM.vision_description,
    vision_image: data?.vision_image_url
      ? resolveAssetUrl(data.vision_image_url)
      : visionDartImg,
    mission_title: data?.mission_title || DEFAULT_VM.mission_title,
    mission_description: data?.mission_description || DEFAULT_VM.mission_description,
    mission_image: data?.mission_image_url
      ? resolveAssetUrl(data.mission_image_url)
      : missionEyeImg,
  }

  const cards = [
    {
      id: 'vision',
      title: content.vision_title,
      description: content.vision_description,
      image: content.vision_image,
      imageAlt: 'Dart hitting the center bullseye representing company vision',
      variant: 'image-left',
    },
    {
      id: 'mission',
      title: content.mission_title,
      description: content.mission_description,
      image: content.mission_image,
      imageAlt: 'Digital futuristic eye representing technological mission',
      variant: 'image-right',
    },
  ]

  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`group relative w-full overflow-hidden bg-[linear-gradient(180deg,var(--bg-page)_0%,var(--bg-section-light)_100%)] py-[52px] pb-[64px] min-[769px]:py-[72px] min-[769px]:pb-[88px] ${
        isVisible ? 'is-in-view' : ''
      }`}
      aria-labelledby="vm-heading"
    >
      <CircuitPattern />

      <div className="relative z-[1] mx-auto max-w-[1320px] px-[20px] min-[769px]:px-[28px] min-[1025px]:px-[48px]">
        <header className="mb-[36px] flex flex-col items-start justify-between gap-[14px] min-[769px]:mb-[56px] min-[769px]:flex-row min-[769px]:gap-[32px]">
          <h2
            id="vm-heading"
            className="m-0 translate-y-[20px] font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] opacity-0 blur-[6px] transition-[opacity,transform,filter] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-[.is-in-view]:translate-y-0 group-[.is-in-view]:opacity-100 group-[.is-in-view]:blur-none motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-none motion-reduce:transition-none"
          >
            {content.section_title}
          </h2>
          <p className="m-0 max-w-full translate-y-[20px] text-[15px] leading-[1.55] text-[var(--text-muted)] opacity-0 blur-[6px] transition-[opacity,transform,filter] delay-100 duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-[.is-in-view]:translate-y-0 group-[.is-in-view]:opacity-100 group-[.is-in-view]:blur-none min-[769px]:max-w-[390px] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-none motion-reduce:transition-none">
            {content.section_subtitle}
          </p>
        </header>

        <div className="flex flex-col gap-[36px] min-[769px]:gap-[56px]">
          {cards.map((card, index) => {
            const isLeft = card.variant === 'image-left'
            return (
              <article
                key={card.id}
                className={`group/row relative flex min-h-0 flex-col-reverse items-center gap-[16px] min-[769px]:min-h-[256px] min-[769px]:flex-row min-[769px]:gap-0 ${
                  isLeft
                    ? 'w-full min-[1025px]:mr-auto min-[1025px]:w-[93%]'
                    : 'w-full min-[1025px]:ml-auto min-[1025px]:w-[93%]'
                }`}
                style={{ '--row-delay': `${index * 180}ms` }}
              >
                <div
                  className={`relative flex w-full items-center overflow-hidden rounded-[10px] bg-[var(--brand-card)] shadow-[0_14px_34px_rgba(10,47,74,0.14)] opacity-0 transition-[opacity,transform,box-shadow,background-color] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] [transition-delay:calc(0.15s+var(--row-delay,0ms))] group-[.is-in-view]:translate-x-0 group-[.is-in-view]:translate-y-0 group-[.is-in-view]:scale-100 group-[.is-in-view]:opacity-100 group-[.is-in-view]:group-hover/row:-translate-y-[4px] group-[.is-in-view]:group-hover/row:shadow-[0_22px_44px_rgba(10,47,74,0.24)] group-[.is-in-view]:group-hover/row:[transition-delay:0ms] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isLeft
                      ? 'm-0 min-h-0 translate-y-[24px] scale-[0.98] justify-start px-[24px] py-[28px] text-left min-[769px]:ml-[96px] min-[769px]:min-h-[204px] min-[769px]:translate-x-[48px] min-[769px]:translate-y-0 min-[769px]:scale-[0.97] min-[769px]:justify-end min-[769px]:py-[28px] min-[769px]:pr-[32px] min-[769px]:pl-[150px] min-[769px]:text-right min-[1025px]:ml-[130px] min-[1025px]:px-[52px] min-[1025px]:py-[36px] min-[1025px]:pl-[185px]'
                      : 'm-0 min-h-0 translate-y-[24px] scale-[0.98] justify-start px-[24px] py-[28px] text-left min-[769px]:mr-[96px] min-[769px]:min-h-[204px] min-[769px]:-translate-x-[48px] min-[769px]:translate-y-0 min-[769px]:scale-[0.97] min-[769px]:justify-start min-[769px]:py-[28px] min-[769px]:pl-[32px] min-[769px]:pr-[150px] min-[769px]:text-left min-[1025px]:mr-[130px] min-[1025px]:px-[52px] min-[1025px]:py-[36px] min-[1025px]:pr-[185px]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="motion-anim pointer-events-none absolute inset-0 -translate-x-[120%] bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.12)_45%,rgba(56,189,248,0.12)_52%,transparent_72%)] group-[.is-in-view]:vm-sheen-anim"
                  />
                  <div className="relative z-[1] max-w-[510px]">
                    <h3 className="m-0 mb-[12px] font-serif text-[clamp(1.75rem,2.5vw,2.25rem)] font-semibold leading-[1.2] text-white">
                      {card.title}
                    </h3>
                    <p className="m-0 text-[15px] leading-[1.6] text-[rgba(241,247,252,0.92)]">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`pointer-events-none static z-[2] h-[200px] w-[200px] translate-y-[20px] scale-[0.92] opacity-0 transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] [transition-delay:calc(0.25s+var(--row-delay,0ms))] group-[.is-in-view]:translate-y-0 group-[.is-in-view]:scale-100 group-[.is-in-view]:opacity-100 min-[769px]:absolute min-[769px]:top-1/2 min-[769px]:h-[228px] min-[769px]:w-[228px] min-[769px]:group-[.is-in-view]:translate-x-0 min-[769px]:group-[.is-in-view]:-translate-y-1/2 min-[1025px]:h-[288px] min-[1025px]:w-[288px] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none min-[769px]:motion-reduce:-translate-y-1/2 ${
                    isLeft
                      ? 'min-[769px]:left-0 min-[769px]:-translate-x-[32px] min-[769px]:-translate-y-1/2 min-[769px]:scale-[0.9]'
                      : 'min-[769px]:right-0 min-[769px]:translate-x-[32px] min-[769px]:-translate-y-1/2 min-[769px]:scale-[0.9]'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className={`motion-anim block h-full w-full object-contain drop-shadow-[0_16px_28px_rgba(8,25,44,0.28)] transition-[transform,filter] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:-translate-y-[6px] group-hover/row:scale-[1.04] group-hover/row:drop-shadow-[0_24px_36px_rgba(8,25,44,0.38)] group-hover/row:[animation-play-state:paused] motion-reduce:transition-none ${
                      isLeft
                        ? 'group-[.is-in-view]:animate-[vmFloat_5.5s_ease-in-out_1.1s_infinite]'
                        : 'group-[.is-in-view]:animate-[vmFloat_5.5s_ease-in-out_-1.8s_infinite]'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
