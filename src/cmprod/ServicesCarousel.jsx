import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Film,
  Camera,
  Palette,
  Sparkles,
  Megaphone,
  Rocket,
} from 'lucide-react'

const DEFAULT_SLIDES = [
  {
    id: 'video',
    eyebrow: 'Film & Video',
    title: 'Films that earn the play button.',
    subtitle:
      'Brand films, documentaries and product stories shot in Cornwall and across the UK — built to stop the scroll.',
    bullets: ['Brand & promo films', 'Documentary storytelling', 'Same-week social cutdowns'],
    cta: { label: 'See showreel', href: '#showreel' },
    icon: Film,
    tone: 'dark',
    bg: 'linear-gradient(135deg, #0c1a26 0%, #1f3f57 65%, #34668a 100%)',
    accent: '#e85a3c',
  },
  {
    id: 'photo',
    eyebrow: 'Photography',
    title: 'Frames that move product.',
    subtitle:
      'Commercial, lifestyle and event photography with a Cornish eye for natural light and unfussy composition.',
    bullets: ['Product & e-commerce', 'Brand & lifestyle libraries', 'Events & coverage'],
    cta: { label: 'View portfolio', href: '#photography' },
    icon: Camera,
    tone: 'light',
    bg: 'linear-gradient(135deg, #f5f1ec 0%, #e8dfd2 60%, #d9c9b4 100%)',
    accent: '#e85a3c',
  },
  {
    id: 'brand',
    eyebrow: 'Branding & Print',
    title: 'Identity that sticks.',
    subtitle:
      'From logo systems to business cards your customers actually keep — print and digital identities crafted end to end.',
    bullets: ['Logo & visual identity', 'Print & packaging', 'Brand guidelines'],
    cta: { label: 'Start a brand', href: '#branding' },
    icon: Palette,
    tone: 'dark',
    bg: 'linear-gradient(135deg, #1f3f57 0%, #34668a 60%, #6b8fa8 100%)',
    accent: '#f5f1ec',
  },
  {
    id: 'motion',
    eyebrow: 'Motion & Illustration',
    title: 'Stories that move.',
    subtitle:
      'Motion graphics and original illustration that turn static ideas into something worth sharing.',
    bullets: ['Animated explainers', 'Logo stings & lower thirds', 'Editorial illustration'],
    cta: { label: 'See motion reel', href: '#motion' },
    icon: Sparkles,
    tone: 'dark',
    bg: 'linear-gradient(135deg, #2a1108 0%, #6b2a18 55%, #e85a3c 100%)',
    accent: '#f5f1ec',
  },
  {
    id: 'social',
    eyebrow: 'Social Content',
    title: 'Always-on, always on-brand.',
    subtitle:
      'Monthly content packages — reels, photos and graphics — built around your calendar and posted ready-to-go.',
    bullets: ['Monthly reel & photo packs', 'Hooks, captions & cutdowns', 'Performance reviews'],
    cta: { label: 'Browse packages', href: '#social' },
    icon: Megaphone,
    tone: 'light',
    bg: 'linear-gradient(135deg, #f5f1ec 0%, #f3d8c8 60%, #e85a3c 130%)',
    accent: '#0c1a26',
  },
  {
    id: 'campaigns',
    eyebrow: 'Campaigns & Launches',
    title: 'Launches that land.',
    subtitle:
      'Cross-channel campaigns combining film, photography and design to launch products with momentum.',
    bullets: ['Product launches', 'Paid ad creative', 'Web, social & print rollout'],
    cta: { label: 'Plan a launch', href: '#contact' },
    icon: Rocket,
    tone: 'dark',
    bg: 'linear-gradient(135deg, #0c1a26 0%, #1a2b3a 50%, #34668a 100%)',
    accent: '#e85a3c',
  },
]

const AUTOPLAY_MS = 6500

export default function ServicesCarousel({
  slides = DEFAULT_SLIDES,
  autoplayMs = AUTOPLAY_MS,
}) {
  const reduceMotion = useReducedMotion()
  const total = slides.length
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [inView, setInView] = useState(true)
  const containerRef = useRef(null)
  const liveId = useId()

  const goTo = useCallback(
    (next) => {
      setIndex((curr) => {
        const target = ((next % total) + total) % total
        if (target === curr) return curr
        setDirection(target > curr || (curr === total - 1 && target === 0) ? 1 : -1)
        return target
      })
    },
    [total],
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  const autoplayActive = !paused && !hovering && inView && !reduceMotion

  useEffect(() => {
    if (!autoplayActive) return undefined
    const id = setTimeout(() => goTo(index + 1), autoplayMs)
    return () => clearTimeout(id)
  }, [autoplayActive, index, goTo, autoplayMs])

  useEffect(() => {
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio > 0.25),
      { threshold: [0, 0.25, 0.5, 1] },
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [])

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0) }
    else if (e.key === 'End') { e.preventDefault(); goTo(total - 1) }
  }

  const slide = slides[index]
  const isLight = slide.tone === 'light'
  const fg = isLight ? '#0c1a26' : '#f5f1ec'
  const fgMuted = isLight ? 'rgba(12,26,38,0.72)' : 'rgba(245,241,236,0.82)'
  const ctrlBg = isLight ? 'rgba(12,26,38,0.08)' : 'rgba(245,241,236,0.14)'
  const ctrlBorder = isLight ? 'rgba(12,26,38,0.18)' : 'rgba(245,241,236,0.28)'

  const slideVariants = useMemo(
    () => ({
      enter: (dir) => ({ x: reduceMotion ? 0 : dir * 80, opacity: 0 }),
      center: { x: 0, opacity: 1 },
      exit: (dir) => ({ x: reduceMotion ? 0 : dir * -80, opacity: 0 }),
    }),
    [reduceMotion],
  )

  return (
    <section
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="CM Productions services"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      style={{ position: 'relative', width: '100%', outline: 'none' }}
    >
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '28px',
          minHeight: 'clamp(520px, 64vw, 620px)',
          background: slide.bg,
          color: fg,
          transition: 'background 700ms ease, color 400ms ease',
          boxShadow: '0 30px 80px rgba(12,26,38,0.22)',
        }}
      >
        {/* Decorative glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: isLight
              ? 'radial-gradient(circle at 88% 12%, rgba(232,90,60,0.18), transparent 55%)'
              : 'radial-gradient(circle at 86% 14%, rgba(255,255,255,0.16), transparent 55%), radial-gradient(circle at 8% 92%, rgba(232,90,60,0.18), transparent 60%)',
          }}
        />

        {/* Drag layer */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60 || info.velocity.x < -300) next()
            else if (info.offset.x > 60 || info.velocity.x > 300) prev()
          }}
          style={{ position: 'absolute', inset: 0, cursor: 'grab' }}
          whileTap={{ cursor: 'grabbing' }}
        >
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}: ${slide.eyebrow}`}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 0.95fr)',
                gap: 'clamp(20px, 4vw, 64px)',
                padding: 'clamp(32px, 5.5vw, 72px)',
                alignItems: 'center',
              }}
            >
              <SlideText slide={slide} fg={fg} fgMuted={fgMuted} isLight={isLight} />
              <SlideVisual slide={slide} reduceMotion={reduceMotion} isLight={isLight} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Progress bar */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', left: 0, right: 0, bottom: 0, height: '3px',
            background: isLight ? 'rgba(12,26,38,0.10)' : 'rgba(245,241,236,0.18)',
          }}
        >
          <motion.div
            key={`${index}-${autoplayActive}`}
            initial={{ width: '0%' }}
            animate={{ width: autoplayActive ? '100%' : '0%' }}
            transition={{ duration: autoplayActive ? autoplayMs / 1000 : 0, ease: 'linear' }}
            style={{ height: '100%', background: slide.accent }}
          />
        </div>

        <ArrowButton side="left" onClick={prev} label="Previous slide" bg={ctrlBg} border={ctrlBorder} fg={fg} />
        <ArrowButton side="right" onClick={next} label="Next slide" bg={ctrlBg} border={ctrlBorder} fg={fg} />
      </div>

      {/* Controls row */}
      <div
        style={{
          marginTop: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        <Dots count={total} index={index} onSelect={goTo} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span className="cm-mono-eyebrow" style={{ color: 'var(--cm-text-muted)' }}>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span id={liveId} aria-live="polite" style={srOnly}>
            Slide {index + 1} of {total}: {slide.title}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'}
            style={pauseBtn}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

function SlideText({ slide, fg, fgMuted, isLight }) {
  const Icon = slide.icon
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          style={{
            width: '44px', height: '44px', borderRadius: '14px',
            background: isLight ? 'rgba(12,26,38,0.06)' : 'rgba(245,241,236,0.16)',
            border: `1px solid ${isLight ? 'rgba(12,26,38,0.12)' : 'rgba(245,241,236,0.28)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(6px)',
          }}
        >
          <Icon size={20} color={fg} strokeWidth={1.6} />
        </div>
        <span
          className="cm-mono-eyebrow"
          style={{ color: fgMuted }}
        >
          {slide.eyebrow}
        </span>
      </div>

      <h2
        className="cm-display"
        style={{
          fontSize: 'clamp(2.1rem, 4.6vw, 3.6rem)',
          fontWeight: 700,
          lineHeight: 1.02,
          color: fg,
          textWrap: 'balance',
          maxWidth: '14ch',
        }}
      >
        {slide.title}
      </h2>

      <p
        style={{
          fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
          lineHeight: 1.55,
          color: fgMuted,
          maxWidth: '46ch',
        }}
      >
        {slide.subtitle}
      </p>

      <ul
        style={{
          listStyle: 'none', padding: 0, margin: '4px 0 0',
          display: 'flex', flexDirection: 'column', gap: '10px',
        }}
      >
        {slide.bullets.map((b) => (
          <li
            key={b}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              color: fg, fontSize: '0.98rem', fontWeight: 500,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '22px', height: '1px', background: slide.accent, flexShrink: 0,
              }}
            />
            {b}
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '10px' }}>
        <motion.a
          href={slide.cta.href}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 22px',
            background: slide.accent,
            color: slide.accent === '#f5f1ec' ? '#0c1a26' : '#fff',
            fontWeight: 600,
            fontSize: '0.98rem',
            borderRadius: '999px',
            boxShadow: '0 12px 30px rgba(12,26,38,0.28)',
            fontFamily: 'var(--cm-display)',
            letterSpacing: '-0.01em',
          }}
        >
          {slide.cta.label}
          <ArrowUpRight size={16} />
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '14px 22px',
            background: 'transparent',
            color: fg,
            fontWeight: 600,
            fontSize: '0.98rem',
            borderRadius: '999px',
            border: `1px solid ${isLight ? 'rgba(12,26,38,0.22)' : 'rgba(245,241,236,0.34)'}`,
            fontFamily: 'var(--cm-display)',
            letterSpacing: '-0.01em',
          }}
        >
          Get a quote
          <ArrowRight size={15} />
        </motion.a>
      </div>
    </div>
  )
}

function SlideVisual({ slide, reduceMotion, isLight }) {
  const Icon = slide.icon
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        height: '100%',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <motion.div
        initial={reduceMotion ? false : { scale: 0.94, opacity: 0, rotate: -2 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          width: 'min(380px, 100%)',
          aspectRatio: '4 / 5',
          borderRadius: '24px',
          background: isLight ? 'rgba(12,26,38,0.06)' : 'rgba(245,241,236,0.10)',
          border: `1px solid ${isLight ? 'rgba(12,26,38,0.12)' : 'rgba(245,241,236,0.22)'}`,
          backdropFilter: 'blur(12px)',
          boxShadow: '0 28px 70px rgba(12,26,38,0.32)',
          overflow: 'hidden',
        }}
      >
        {/* Frame ticks (creative agency vibe) */}
        <FrameTicks isLight={isLight} />

        <motion.div
          animate={reduceMotion ? {} : { y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '140px', height: '140px',
            borderRadius: '32px',
            background: slide.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(12,26,38,0.35)',
          }}
        >
          <Icon
            size={64}
            color={slide.accent === '#f5f1ec' ? '#0c1a26' : '#fff'}
            strokeWidth={1.4}
          />
        </motion.div>

        <div
          className="cm-mono-eyebrow"
          style={{
            position: 'absolute', bottom: '20px', left: '20px', right: '20px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            color: isLight ? 'rgba(12,26,38,0.7)' : 'rgba(245,241,236,0.85)',
            fontSize: '0.7rem',
          }}
        >
          <span>CM · CORNWALL</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: slide.accent }} />
            ON
          </span>
        </div>
      </motion.div>
    </div>
  )
}

function FrameTicks({ isLight }) {
  const c = isLight ? 'rgba(12,26,38,0.35)' : 'rgba(245,241,236,0.5)'
  const size = 14
  const off = 12
  const corners = [
    { top: off, left: off, borderTop: `1.5px solid ${c}`, borderLeft: `1.5px solid ${c}` },
    { top: off, right: off, borderTop: `1.5px solid ${c}`, borderRight: `1.5px solid ${c}` },
    { bottom: off, left: off, borderBottom: `1.5px solid ${c}`, borderLeft: `1.5px solid ${c}` },
    { bottom: off, right: off, borderBottom: `1.5px solid ${c}`, borderRight: `1.5px solid ${c}` },
  ]
  return (
    <>
      {corners.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ position: 'absolute', width: size, height: size, ...s }}
        />
      ))}
    </>
  )
}

function ArrowButton({ side, onClick, label, bg, border, fg }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      style={{
        position: 'absolute',
        top: '50%',
        [side]: '18px',
        transform: 'translateY(-50%)',
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: bg,
        border: `1px solid ${border}`,
        backdropFilter: 'blur(8px)',
        color: fg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        zIndex: 2,
      }}
    >
      <Icon size={22} />
    </motion.button>
  )
}

function Dots({ count, index, onSelect }) {
  return (
    <div role="tablist" aria-label="Select slide" style={{ display: 'flex', gap: '8px' }}>
      {Array.from({ length: count }, (_, i) => {
        const active = i === index
        return (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => onSelect(i)}
            style={{
              width: active ? '32px' : '10px',
              height: '10px',
              borderRadius: '999px',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              background: active ? 'var(--cm-ink)' : 'rgba(12,26,38,0.22)',
              transition: 'width 0.25s ease, background 0.25s ease',
            }}
          />
        )
      })}
    </div>
  )
}

const pauseBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 14px',
  borderRadius: '999px',
  background: 'transparent',
  border: '1px solid rgba(12,26,38,0.18)',
  color: 'var(--cm-ink)',
  fontFamily: 'var(--cm-display)',
  fontSize: '0.78rem',
  fontWeight: 600,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  cursor: 'pointer',
}

const srOnly = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
}
