import { useEffect, useMemo, useState } from 'react'
import heroSlide1 from '../assets/mgt-bg-Hero.png'
import heroSlide2 from '../assets/mgt-bg-Hero2.png'
import heroSlide3 from '../assets/mgt-bg-Hero3.png'
import heroSlide4 from '../assets/mgt-bg-Hero4.png'
import { resolveAssetUrl } from '../services/api'
import './HeroSection.css'

const SLIDE_INTERVAL_MS = 5000

const DEFAULT_SLIDES = [
  {
    id: 1,
    image: heroSlide1,
    eyebrow: 'INNOVATION MEETS',
    title: 'INTELLIGENCE',
    subtitle:
      'Connecting people with intelligent AI solutions to collaborate, innovate, and transform the way the world works.',
    primary_btn_text: 'Explore Services',
    primary_btn_link: '#services',
    secondary_btn_text: 'Get Started',
    secondary_btn_link: '#contact',
    hasBakedArtwork: true,
  },
  {
    id: 2,
    image: heroSlide2,
    eyebrow: 'ENGINEERING THE FUTURE WITH',
    title: 'ARTIFICIAL INTELLIGENCE',
    subtitle:
      'Bringing human expertise and artificial intelligence together to create smarter technologies and limitless possibilities.',
    primary_btn_text: 'Explore Services',
    primary_btn_link: '#services',
    secondary_btn_text: 'Get Started',
    secondary_btn_link: '#contact',
    hasBakedArtwork: true,
  },
  {
    id: 3,
    image: heroSlide3,
    eyebrow: 'HUMANS AND ARTIFICIAL INTELLIGENCE',
    title: 'BETTER TOGETHER',
    subtitle:
      'Redefining teamwork through intelligent automation, meaningful collaboration, and technology that brings ideas to life.',
    primary_btn_text: 'Explore Services',
    primary_btn_link: '#services',
    secondary_btn_text: 'Get Started',
    secondary_btn_link: '#contact',
    hasBakedArtwork: true,
  },
  {
    id: 4,
    image: heroSlide4,
    eyebrow: 'BEYOND TECHNOLOGY',
    title: 'INTO THE FUTURE',
    subtitle:
      "We turn ambitious ideas into intelligent solutions that redefine what's possible for businesses and people.",
    primary_btn_text: 'Explore Services',
    primary_btn_link: '#services',
    secondary_btn_text: 'Get Started',
    secondary_btn_link: '#contact',
    hasBakedArtwork: true,
  },
]

function pickFallbackImage(slide, index) {
  const titleUpper = `${slide.eyebrow || ''} ${slide.title || ''}`.toUpperCase()
  if (titleUpper.includes('INNOVATION MEETS')) return heroSlide1
  if (titleUpper.includes('ENGINEERING THE FUTURE')) return heroSlide2
  if (titleUpper.includes('BETTER TOGETHER')) return heroSlide3
  if (titleUpper.includes('INTO THE FUTURE')) return heroSlide4
  return DEFAULT_SLIDES[index % DEFAULT_SLIDES.length].image
}

export default function HeroSection({ slidesData }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const slides = useMemo(() => {
    if (!Array.isArray(slidesData) || slidesData.length === 0) {
      return DEFAULT_SLIDES
    }

    const activeSlides = slidesData
      .filter((slide) => slide.is_active !== false)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))

    if (activeSlides.length === 0) {
      return DEFAULT_SLIDES
    }

    return activeSlides.map((slide, index) => {
      const hasCustomImage = Boolean(slide.image_url)
      return {
        id: slide.id || index + 1,
        image: hasCustomImage
          ? resolveAssetUrl(slide.image_url)
          : pickFallbackImage(slide, index),
        eyebrow: slide.eyebrow || '',
        title: slide.title || '',
        subtitle: slide.subtitle || '',
        primary_btn_text: slide.primary_btn_text || 'Explore Services',
        primary_btn_link: slide.primary_btn_link || '#services',
        secondary_btn_text: slide.secondary_btn_text || 'Get Started',
        secondary_btn_link: slide.secondary_btn_link || '#contact',
        hasBakedArtwork: !hasCustomImage,
      }
    })
  }, [slidesData])

  const safeIndex = activeIndex % slides.length

  useEffect(() => {
    if (slides.length <= 1) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [slides.length])

  const currentSlide = slides[safeIndex]

  return (
    <section
      id="home"
      className="hero-section"
      aria-roledescription="carousel"
      aria-label="Hero showcase"
    >
      <div className="hero-slides-stage">
        {slides.map((slide, index) => {
          const isActive = index === safeIndex
          return (
            <div
              key={slide.id}
              className={`hero-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={`${slide.eyebrow} ${slide.title} — ${slide.subtitle}`.trim()}
                className="hero-slide-image"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />

              {!slide.hasBakedArtwork && (
                <div className="hero-dynamic-overlay">
                  {slide.eyebrow && <p className="hero-dynamic-eyebrow">{slide.eyebrow}</p>}
                  {slide.title && <h1 className="hero-dynamic-title">{slide.title}</h1>}
                  {slide.subtitle && <p className="hero-dynamic-subtitle">{slide.subtitle}</p>}
                  <div className="hero-dynamic-actions">
                    <a href={slide.primary_btn_link} className="hero-btn hero-btn--primary">
                      <span>{slide.primary_btn_text}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a href={slide.secondary_btn_link} className="hero-btn hero-btn--secondary">
                      <span>{slide.secondary_btn_text}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {currentSlide.hasBakedArtwork && (
          <>
            <div className="sr-only" aria-live="polite">
              <h1>
                {currentSlide.eyebrow} {currentSlide.title}
              </h1>
              <p>{currentSlide.subtitle}</p>
            </div>

            <div className="hero-cta-hotspots">
              <a
                href={currentSlide.primary_btn_link}
                className="hero-hotspot hero-hotspot-primary"
                aria-label={currentSlide.primary_btn_text}
              />
              <a
                href={currentSlide.secondary_btn_link}
                className="hero-hotspot hero-hotspot-secondary"
                aria-label={currentSlide.secondary_btn_text}
              />
            </div>
          </>
        )}
      </div>
    </section>
  )
}
