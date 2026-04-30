import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import ServicesCarousel from './ServicesCarousel.jsx'

export default function CarouselShowcase() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cm-cream)', color: 'var(--cm-text)' }}>
      <Header />
      <Hero />

      <main style={{ padding: '0 clamp(20px, 5vw, 64px) clamp(40px, 6vw, 80px)' }}>
        <SectionLabel left="Services" right="Scroll · drag · or use ←→" />
        <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <ServicesCarousel />
        </div>

        <ServicesGrid />
      </main>

      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(245,241,236,0.85)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--cm-line)',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 48px)',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <a
          href="#"
          className="cm-display"
          style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'var(--cm-ink)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            letterSpacing: '-0.02em',
          }}
        >
          <span
            style={{
              width: '32px', height: '32px',
              borderRadius: '8px',
              background: 'var(--cm-ink)',
              color: 'var(--cm-cream)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--cm-display)',
              fontWeight: 700,
              fontSize: '0.9rem',
            }}
          >
            CM
          </span>
          Productions
        </a>

        <nav
          style={{
            display: 'flex',
            gap: '28px',
            marginLeft: 'auto',
            fontSize: '0.92rem',
            fontWeight: 500,
          }}
        >
          {['Work', 'Services', 'About', 'Journal'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: 'var(--cm-text)',
                textDecoration: 'none',
                position: 'relative',
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 18px',
            borderRadius: '999px',
            background: 'var(--cm-ink)',
            color: 'var(--cm-cream)',
            fontFamily: 'var(--cm-display)',
            fontSize: '0.88rem',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Start a project
          <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section
      style={{
        padding: 'clamp(48px, 8vw, 100px) clamp(20px, 5vw, 64px) clamp(28px, 4vw, 56px)',
        maxWidth: '1240px',
        margin: '0 auto',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="cm-mono-eyebrow"
        style={{
          color: 'var(--cm-text-muted)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '24px',
        }}
      >
        <MapPin size={13} />
        Cornwall · UK
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="cm-display"
        style={{
          fontSize: 'clamp(2.6rem, 6.5vw, 5.4rem)',
          fontWeight: 600,
          lineHeight: 0.98,
          letterSpacing: '-0.035em',
          color: 'var(--cm-ink)',
          maxWidth: '14ch',
          textWrap: 'balance',
        }}
      >
        Multimedia that moves the needle.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        style={{
          marginTop: '24px',
          fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)',
          lineHeight: 1.55,
          color: 'var(--cm-text-muted)',
          maxWidth: '52ch',
        }}
      >
        Film, photography, branding and motion — made in Cornwall, made to perform. We help ambitious teams turn ideas into stories that ship.
      </motion.p>
    </section>
  )
}

function SectionLabel({ left, right }) {
  return (
    <div
      style={{
        maxWidth: '1240px',
        margin: '0 auto 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '14px',
        flexWrap: 'wrap',
      }}
    >
      <div
        className="cm-mono-eyebrow"
        style={{ color: 'var(--cm-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '12px' }}
      >
        <span
          aria-hidden="true"
          style={{ width: '32px', height: '1px', background: 'var(--cm-ink)' }}
        />
        {left}
      </div>
      <div className="cm-mono-eyebrow" style={{ color: 'var(--cm-text-muted)' }}>
        {right}
      </div>
    </div>
  )
}

const GRID_ITEMS = [
  { label: 'Film & Video', stat: '120+', detail: 'films delivered' },
  { label: 'Photography', stat: '8 yrs', detail: 'commercial experience' },
  { label: 'Branding & Print', stat: 'End-to-end', detail: 'identity systems' },
  { label: 'Social Content', stat: 'Monthly', detail: 'retainer packages' },
]

function ServicesGrid() {
  return (
    <section
      style={{
        maxWidth: '1240px',
        margin: '80px auto 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1px',
        background: 'var(--cm-line)',
        border: '1px solid var(--cm-line)',
        borderRadius: '20px',
        overflow: 'hidden',
      }}
    >
      {GRID_ITEMS.map((item) => (
        <div
          key={item.label}
          style={{
            background: 'var(--cm-cream)',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            minHeight: '140px',
          }}
        >
          <span className="cm-mono-eyebrow" style={{ color: 'var(--cm-text-muted)' }}>
            {item.label}
          </span>
          <span
            className="cm-display"
            style={{
              fontSize: 'clamp(1.6rem, 2.4vw, 2.1rem)',
              color: 'var(--cm-ink)',
              fontWeight: 600,
              lineHeight: 1,
            }}
          >
            {item.stat}
          </span>
          <span style={{ color: 'var(--cm-text-muted)', fontSize: '0.92rem' }}>
            {item.detail}
          </span>
        </div>
      ))}
    </section>
  )
}

function Footer() {
  return (
    <footer
      style={{
        background: 'var(--cm-ink)',
        color: 'var(--cm-cream)',
        padding: 'clamp(48px, 7vw, 96px) clamp(20px, 5vw, 64px)',
        marginTop: '80px',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
          gap: '40px',
          alignItems: 'end',
        }}
      >
        <div>
          <span className="cm-mono-eyebrow" style={{ color: 'rgba(245,241,236,0.6)' }}>
            Got something to launch?
          </span>
          <h2
            className="cm-display"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.6rem)',
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              marginTop: '12px',
              maxWidth: '16ch',
            }}
          >
            Let&apos;s make something worth watching.
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
          <a
            href="mailto:hello@cmprod.co.uk"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '16px 26px',
              background: 'var(--cm-coral)',
              color: '#fff',
              borderRadius: '999px',
              fontFamily: 'var(--cm-display)',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            hello@cmprod.co.uk
            <ArrowUpRight size={16} />
          </a>
          <span style={{ color: 'rgba(245,241,236,0.6)', fontSize: '0.88rem' }}>
            Cornwall · UK · Available worldwide
          </span>
        </div>
      </div>

      <div
        style={{
          maxWidth: '1240px',
          margin: '64px auto 0',
          paddingTop: '24px',
          borderTop: '1px solid rgba(245,241,236,0.12)',
          display: 'flex',
          justifyContent: 'space-between',
          color: 'rgba(245,241,236,0.55)',
          fontSize: '0.82rem',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <span>© CM Productions</span>
        <span>Multimedia creative agency</span>
      </div>
    </footer>
  )
}
