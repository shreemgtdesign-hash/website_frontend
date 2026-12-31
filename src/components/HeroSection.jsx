import { useEffect, useMemo, useState } from 'react'
import heroSlide1 from '../assets/mgt-bg-Hero.png'
import heroSlide2 from '../assets/mgt-bg-Hero2.png'
import heroSlide3 from '../assets/mgt-bg-Hero3.png'
import heroSlide4 from '../assets/mgt-bg-Hero4.png'
import { resolveAssetUrl } from '../services/api'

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
      className="relative w-full overflow-hidden bg-[#0b2239]"
      aria-roledescription="carousel"
      aria-label="Hero showcase"
    >
      {/* Matches the native 5760x2536 aspect ratio of mgt-bg-Hero*.png so slide artwork never crops */}
      <div className="relative aspect-[5760/2536] w-full">
        {slides.map((slide, index) => {
          const isActive = index === safeIndex
          return (
            <div
              key={slide.id}
              className={`pointer-events-none absolute inset-0 transition-opacity duration-[850ms] ease-in-out motion-reduce:duration-150 motion-reduce:ease-linear ${
                isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0'
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={`${slide.eyebrow} ${slide.title} — ${slide.subtitle}`.trim()}
                className="block h-full w-full select-none object-cover [-webkit-user-drag:none]"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />

              {!slide.hasBakedArtwork && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[linear-gradient(180deg,rgba(6,24,44,0.55)_0%,rgba(6,24,44,0.72)_100%)] px-[32px] py-[24px] text-center text-white">
                  {slide.eyebrow && (
                    <p className="m-0 mb-[8px] font-serif text-[clamp(1.1rem,2.2vw,2.1rem)] font-semibold uppercase tracking-[0.04em]">
                      {slide.eyebrow}
                    </p>
                  )}
                  {slide.title && (
                    <h1 className="m-0 mb-[14px] font-serif text-[clamp(1.8rem,4vw,3.6rem)] font-bold uppercase leading-[1.08]">
                      {slide.title}
                    </h1>
                  )}
                  {slide.subtitle && (
                    <p className="m-0 mb-[24px] max-w-[680px] text-[clamp(0.85rem,1.25vw,1.12rem)] leading-[1.5] text-slate-100/92">
                      {slide.subtitle}
                    </p>
                  )}
                  <div className="inline-flex flex-wrap items-center justify-center gap-[14px]">
                    <a
                      href={slide.primary_btn_link}
                      className="inline-flex items-center gap-[8px] rounded-[8px] bg-[#0a5882] px-[22px] py-[11px] text-[14px] font-medium text-white no-underline transition-colors duration-200 hover:bg-[#08476a]"
                    >
                      <span>{slide.primary_btn_text}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href={slide.secondary_btn_link}
                      className="inline-flex items-center gap-[8px] rounded-[8px] border border-white/72 bg-slate-900/25 px-[22px] py-[11px] text-[14px] font-medium text-white no-underline transition-colors duration-200 hover:bg-white/14"
                    >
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

            <div className="pointer-events-none absolute inset-0 z-[5]">
              <a
                href={currentSlide.primary_btn_link}
                className="pointer-events-auto absolute top-[71.8%] left-[36.6%] h-[7.8%] w-[12.9%] cursor-pointer rounded-[8px] transition-[background-color,box-shadow] duration-200 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                aria-label={currentSlide.primary_btn_text}
              />
              <a
                href={currentSlide.secondary_btn_link}
                className="pointer-events-auto absolute top-[71.8%] left-[50.6%] h-[7.8%] w-[12.6%] cursor-pointer rounded-[8px] transition-[background-color,box-shadow] duration-200 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                aria-label={currentSlide.secondary_btn_text}
              />
            </div>
          </>
        )}
      </div>
    </section>
  )
}
