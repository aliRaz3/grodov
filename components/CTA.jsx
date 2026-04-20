import { useEffect, useRef } from 'react'

export default function CTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.reveal')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} style={{ padding: '0 24px 120px 24px', position: 'relative' }}>
      <div
        className="reveal"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          background: 'var(--dark-800)',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '24px',
          padding: '80px 40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle glow in the background of the card */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '60%',
            height: '60%',
            background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        <h2
          style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            color: '#fff',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            marginBottom: 20,
            letterSpacing: '-0.02em',
            position: 'relative',
            zIndex: 1,
          }}
        >
          Ready to Scale With Confidence?
        </h2>

        <p
          style={{
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.5)',
            maxWidth: 600,
            margin: '0 auto 40px',
            lineHeight: 1.6,
            fontWeight: 400,
            position: 'relative',
            zIndex: 1,
          }}
        >
          Join the world's fastest-growing brands and agencies leveraging Grodov's high-performance
          infrastructure.
        </p>

        <div
          style={{
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <a
            href="#contact"
            className="btn-primary"
            style={{ padding: '16px 36px', boxShadow: '0 8px 32px rgba(245, 158, 11, 0.25)' }}
          >
            Get Started
          </a>
          <a
            href={process.env.NEXT_PUBLIC_TELEGRAM_LINK || '#'}
            className="btn-outline"
            style={{ padding: '16px 36px', background: 'var(--dark-900)' }}
          >
            Contact Sales
          </a>
        </div>
      </div>
    </section>
  )
}
