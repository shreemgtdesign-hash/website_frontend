import { useEffect, useRef, useState } from 'react'
import missionEyeImg from '../assets/mission-image.png'
import visionDartImg from '../assets/vision-image.png'
import { resolveAssetUrl } from '../services/api'
import './VisionMissionSection.css'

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
      className="vm-circuit-bg"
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
      
      <g fill="currentColor" className="vm-circuit-nodes">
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
      className={`vm-section${isVisible ? ' is-in-view' : ''}`}
      aria-labelledby="vm-heading"
    >
      <CircuitPattern />

      <div className="vm-container">
        <header className="vm-header">
          <h2 id="vm-heading" className="vm-heading">
            {content.section_title}
          </h2>
          <p className="vm-intro">{content.section_subtitle}</p>
        </header>

        <div className="vm-cards">
          {cards.map((card, index) => (
            <article
              key={card.id}
              className={`vm-row vm-row--${card.variant}`}
              style={{ '--row-delay': `${index * 180}ms` }}
            >
              <div className="vm-banner">
                <div className="vm-content">
                  <h3 className="vm-card-title">{card.title}</h3>
                  <p className="vm-card-text">{card.description}</p>
                </div>
              </div>
              <div className="vm-media">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="vm-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
