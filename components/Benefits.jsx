import { useEffect, useRef } from 'react'

const BENEFITS = [
  {
    title: 'No Health Categorization Issues',
    desc: "Escape CPM spikes from Meta's health categorization. Our accounts bypass this classification entirely.",
  },
  {
    title: 'Pixel Data Never Lost',
    desc: 'We set up bulletproof account structures so your pixel and analytics data remain intact forever.',
  },
  {
    title: 'Run Aggressive D2C Claims',
    desc: "Before/after, dramatic results, bold offers. Run creatives that standard accounts can't touch.",
  },
  {
    title: 'Dedicated Meta Rep Access',
    desc: 'Get direct access to Meta reps for issue resolution, escalations, and account guidance. No more ticket queues.',
  },
  {
    title: 'Instant Top-ups 24/7',
    desc: 'Fund your account anytime via bank transfer or crypto. Your campaigns never miss a beat due to billing.',
  },
  {
    title: 'Multiple Payment Options',
    desc: 'Pay via bank transfer, card, or crypto, whichever works best for your operation.',
  },
  {
    title: 'US & EU Account Regions',
    desc: 'Choose accounts registered in the US or EU for better delivery targeting and compliance in your market.',
  },
  {
    title: '24/7 Expert Support',
    desc: 'Real humans who understand performance marketing are available around the clock to resolve any issue fast.',
  },
]

export default function Benefits() {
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
    <section
      id="benefits"
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'var(--dark-900)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Why Grodov
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 24,
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                color: '#fff',
                lineHeight: 1.1,
                maxWidth: 500,
              }}
            >
              Break Free from Limits, Bans & Rejections
            </h2>
            <a href="#contact" className="btn-primary">
              Get Your Account →
            </a>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 2,
          }}
        >
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className="reveal"
              style={{
                padding: '28px 32px',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                borderRight: '1px solid rgba(255,255,255,0.04)',
                transitionDelay: `${i * 0.06}s`,
                transition: 'background 0.2s ease, opacity 0.65s ease, transform 0.65s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(245,158,11,0.04)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#080808"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3
                style={{
                  fontSize: '0.95rem',
                  color: '#fff',
                  marginBottom: 8,
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                }}
              >
                {b.title}
              </h3>
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.45)',
                  lineHeight: 1.65,
                  fontWeight: 300,
                }}
              >
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
