import { useEffect, useRef } from 'react'

const ROWS = [
  { feature: 'Ad Account Trust Level', grodov: 'Platinum HIVA', standard: 'Silver / Bronze' },
  { feature: 'Spend Limit', grodov: 'Unlimited', standard: 'Capped' },
  { feature: 'Ban Rate', grodov: 'Near Zero', standard: 'High' },
  { feature: 'Ad Approval Time', grodov: '< 5 Minutes', standard: '5–9 Hours' },
  { feature: 'Ad Approval Rate', grodov: '8× Higher', standard: 'Standard' },
  { feature: 'CPM & CPA', grodov: 'Up to 50% Lower', standard: 'Market Rate' },
  { feature: 'Meta Rep Access', grodov: '24/7 Direct', standard: 'None' },
  { feature: 'Payment Methods', grodov: 'Card, Bank, Crypto', standard: 'Card Only' },
  { feature: 'Pixel Data Protection', grodov: 'Bulletproof', standard: 'At Risk' },
  { feature: 'Support', grodov: '24/7 Expert Team', standard: 'Ticket Queue' },
]

export default function Comparison() {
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
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'var(--dark-900)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Grodov vs Standard
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.1 }}>
            The Difference Is Obvious
          </h2>
        </div>

        <div className="reveal gradient-border" style={{ overflow: 'hidden' }}>
          {/* Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              background: 'var(--dark-700)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div
              style={{
                padding: '16px 24px',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Feature
            </div>
            <div
              style={{
                padding: '16px 24px',
                fontSize: '0.8rem',
                color: '#F59E0B',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                borderLeft: '1px solid rgba(255,255,255,0.06)',
                background: 'rgba(245,158,11,0.06)',
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  background: 'linear-gradient(135deg,#F59E0B,#D97706)',
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '0.6rem',
                  color: '#080808',
                }}
              >
                G
              </div>
              Grodov
            </div>
            <div
              style={{
                padding: '16px 24px',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                borderLeft: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              Standard Accounts
            </div>
          </div>

          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                borderBottom: i < ROWS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}
            >
              <div
                style={{
                  padding: '16px 24px',
                  fontSize: '0.88rem',
                  color: 'rgba(255,255,255,0.55)',
                  fontWeight: 400,
                }}
              >
                {row.feature}
              </div>
              <div
                style={{
                  padding: '16px 24px',
                  fontSize: '0.88rem',
                  color: '#FBBF24',
                  fontWeight: 600,
                  borderLeft: '1px solid rgba(255,255,255,0.04)',
                  background: 'rgba(245,158,11,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="3"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {row.grodov}
              </div>
              <div
                style={{
                  padding: '16px 24px',
                  fontSize: '0.88rem',
                  color: 'rgba(255,255,255,0.35)',
                  borderLeft: '1px solid rgba(255,255,255,0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2.5"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                {row.standard}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
