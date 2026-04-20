import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    setTimeout(() => el.classList.add('hero-loaded'), 100)
  }, [])

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 100,
        paddingBottom: 80,
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          height: 700,
          background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
          linear-gradient(rgba(245,158,11,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(245,158,11,0.04) 1px, transparent 1px)
        `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      {/* Concentric arc decoration */}
      <div
        style={{
          position: 'absolute',
          bottom: -200,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 900,
          height: 450,
          borderRadius: '450px 450px 0 0',
          border: '1px solid rgba(245,158,11,0.07)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -240,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 1100,
          height: 550,
          borderRadius: '550px 550px 0 0',
          border: '1px solid rgba(245,158,11,0.04)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Badge */}
        <div
          className="hero-badge"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.2)',
            borderRadius: 100,
            padding: '7px 16px',
            marginBottom: 32,
            opacity: 0,
            animation: 'fadeUp 0.6s ease 0.1s forwards',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#F59E0B',
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontSize: '0.8rem',
              color: '#F59E0B',
              fontWeight: 500,
              letterSpacing: '0.05em',
            }}
          >
            Trusted by 500+ businesses worldwide
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: '#fff',
            marginBottom: 24,
            opacity: 0,
            animation: 'fadeUp 0.6s ease 0.2s forwards',
          }}
        >
          Scale Your Ads.
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #F59E0B, #FBBF24, #D97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Zero Restrictions.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(255,255,255,0.55)',
            maxWidth: 560,
            margin: '0 auto 40px',
            lineHeight: 1.7,
            fontWeight: 300,
            opacity: 0,
            animation: 'fadeUp 0.6s ease 0.35s forwards',
          }}
        >
          Grodov provides whitelisted Meta agency ad accounts with unlimited spend, instant
          approvals, and dedicated support so your campaigns never stop.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            justifyContent: 'center',
            flexWrap: 'wrap',
            opacity: 0,
            animation: 'fadeUp 0.6s ease 0.5s forwards',
          }}
        >
          <a
            href="#contact"
            className="btn-primary"
            style={{ fontSize: '0.95rem', padding: '16px 32px' }}
          >
            Get Started Free
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href={process.env.NEXT_PUBLIC_TELEGRAM_LINK || '#'}
            className="btn-outline"
            style={{ fontSize: '0.95rem', padding: '16px 32px' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.48 14.04l-2.95-.924c-.642-.204-.657-.642.136-.953l11.57-4.461c.537-.194 1.006.131.826.547z" />
            </svg>
            Telegram
          </a>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 'clamp(24px, 5vw, 64px)',
            marginTop: 72,
            opacity: 0,
            animation: 'fadeUp 0.6s ease 0.65s forwards',
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '500+', label: 'Active Clients' },
            { value: '$50M+', label: 'Monthly Ad Spend' },
            { value: '8×', label: 'Higher Approval Rate' },
            { value: '24/7', label: 'Support' },
          ].map(({ value, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
                  color: '#F59E0B',
                  letterSpacing: '-0.02em',
                }}
              >
                {value}
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(255,255,255,0.4)',
                  marginTop: 4,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
