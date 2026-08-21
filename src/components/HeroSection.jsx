import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedButton from './AnimatedButton'

// ─── Local assets ────────────────────────────────────────────────────────────
import hero1 from '../../image/herosection1.jpg'
import hero2 from '../../image/herosection2.jpg'
import hero3 from '../../image/herosection3.jpg'
import hero4 from '../../image/herosection4.jpg'

// ─── Slide data ──────────────────────────────────────────────────────────────
const slides = [
  {
    id: 0,
    eyebrow: 'World-class medical team',
    heading: 'Trusted specialists,\none appointment away.',
    description: 'Connect with our multidisciplinary team of certified doctors and book your visit in under 60 seconds.',
    ctaText: 'Book Appointment',
    ctaLink: '/booking',
    secondaryCtaText: 'Meet Our Doctors',
    secondaryCtaLink: '/doctors',
    image: hero1,
    bgPos: 'center 28%',
    accent: '#38bdf8',
  },
  {
    id: 1,
    eyebrow: 'Personal care, redefined',
    heading: 'Your health, guided by\nexpert hands.',
    description: 'Experienced physicians with decades of clinical excellence — ready to give you the care you deserve.',
    ctaText: 'Find a Doctor',
    ctaLink: '/doctors',
    secondaryCtaText: 'Learn About Us',
    secondaryCtaLink: '/about',
    image: hero2,
    bgPos: 'center center',
    accent: '#34d399',
  },
  {
    id: 2,
    eyebrow: 'Advanced cardiac surgery',
    heading: 'Technology meets\nprecision medicine.',
    description: 'State-of-the-art diagnostics and real-time surgical mapping for outcomes that set new standards.',
    ctaText: 'Explore Services',
    ctaLink: '/about',
    secondaryCtaText: 'View Schedule',
    secondaryCtaLink: '/appointments',
    image: hero3,
    bgPos: 'center 30%',
    accent: '#f472b6',
  },
  {
    id: 3,
    eyebrow: 'Surgical excellence',
    heading: 'When every second\ncounts, we deliver.',
    description: 'Our surgical teams operate with unmatched precision under life-saving conditions — because your life matters.',
    ctaText: 'Book Consultation',
    ctaLink: '/booking',
    secondaryCtaText: 'About Hospital',
    secondaryCtaLink: '/about',
    image: hero4,
    bgPos: 'center 20%',
    accent: '#fb923c',
  },
]

const SLIDE_DURATION = 5000

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [progress, setProgress]       = useState(0)
  const [isHovered, setIsHovered]     = useState(false)
  const intervalRef   = useRef(null)
  const rafRef        = useRef(null)
  const startTimeRef  = useRef(null)

  // ── Smooth progress bar tick ───────────────────────────────────────────────
  const startProgressBar = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    startTimeRef.current = performance.now()
    const tick = (now) => {
      const pct = Math.min(((now - startTimeRef.current) / SLIDE_DURATION) * 100, 100)
      setProgress(pct)
      if (pct < 100) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const stopProgressBar = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    setProgress(0)
  }, [])

  // ── Auto-advance every 5 s, pause on hover ─────────────────────────────────
  useEffect(() => {
    if (isHovered) {
      stopProgressBar()
      clearInterval(intervalRef.current)
      return
    }
    startProgressBar()
    intervalRef.current = setInterval(() => {
      setActiveSlide((p) => (p + 1) % slides.length)
    }, SLIDE_DURATION)
    return () => {
      clearInterval(intervalRef.current)
      stopProgressBar()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered])

  // Reset progress bar whenever the active slide changes
  useEffect(() => {
    if (!isHovered) startProgressBar()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSlide])

  const goTo = (i) => setActiveSlide(i)
  const next  = () => setActiveSlide((p) => (p + 1) % slides.length)
  const prev  = () => setActiveSlide((p) => (p - 1 + slides.length) % slides.length)

  const slide = slides[activeSlide]

  return (
    <section
      className="hs-root"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Hero slider"
    >
      {/* ── Fullscreen background images ─────────────────────────────────── */}
      <div className="hs-bg-layer" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={`bg-${activeSlide}`}
            src={slide.image}
            alt=""
            className="hs-bg-img"
            style={{ objectPosition: slide.bgPos }}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.09 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: 'easeInOut' },
              scale:   { duration: SLIDE_DURATION / 1000 + 1, ease: 'linear' },
            }}
          />
        </AnimatePresence>
        <div className="hs-overlay-bg" />
      </div>

      {/* ── Centered text content ────────────────────────────────────────── */}
      <div className="hs-center-layout">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeSlide}`}
            className="hs-center-block"
            initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
            exit={{    opacity: 0, y: -18, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Eyebrow */}
            <span className="hs-eyebrow" style={{ '--accent': slide.accent }}>
              <span className="hs-eyebrow-dot" style={{ background: slide.accent }} />
              {slide.eyebrow}
            </span>

            {/* Heading */}
            <h1 className="hs-heading">
              {slide.heading.split('\n').map((line, i) => (
                <span key={i} className="hs-heading-line">
                  {i === 1
                    ? <span className="hs-heading-highlight" style={{ '--accent': slide.accent }}>{line}</span>
                    : line}
                  {i === 0 && <br />}
                </span>
              ))}
            </h1>

            {/* Description */}
            <p className="hs-description">{slide.description}</p>

            {/* CTAs */}
            <div className="hs-actions">
              <AnimatedButton as={Link} to={slide.ctaLink} className="hs-btn-primary">
                {slide.ctaText}
              </AnimatedButton>
              <AnimatedButton as={Link} to={slide.secondaryCtaLink} className="btn-ghost-dark">
                {slide.secondaryCtaText}
              </AnimatedButton>
            </div>

            {/* Trust stats */}
            <div className="hs-trust-row">
              {[
                { val: '48+',  label: 'Specialists' },
                { val: '12k+', label: 'Patients' },
                { val: '4.9★', label: 'Rating' },
              ].map((s) => (
                <div key={s.label} className="hs-trust-item">
                  <strong>{s.val}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Controls ─────────────────────────────────────────────────────── */}
      <div className="hs-controls">
        <button className="hs-arrow" onClick={prev} aria-label="Previous slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="hs-dots">
          {slides.map((s, i) => (
            <button
              key={i}
              className={`hs-dot ${i === activeSlide ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              style={i === activeSlide ? { '--accent': slide.accent } : {}}
            >
              {/* Active dot fills with progress */}
              {i === activeSlide && (
                <span
                  className="hs-dot-fill"
                  style={{ width: `${progress}%`, background: slide.accent }}
                />
              )}
            </button>
          ))}
        </div>
        <button className="hs-arrow" onClick={next} aria-label="Next slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* ── Bottom progress bar ───────────────────────────────────────────── */}
      <div className="hs-progress-bar-wrap" aria-hidden="true">
        <div
          className="hs-progress-bar-fill"
          style={{ width: `${progress}%`, background: slide.accent }}
        />
      </div>
    </section>
  )
}
