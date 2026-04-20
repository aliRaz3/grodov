import { useEffect, useRef } from 'react'

const SERVICES = [
  {
    icon: '⚡',
    title: 'Meta Whitelisted Agency Accounts',
    desc: 'Access Platinum HIVA-tier Business Managers that Meta internally classifies as top advertisers. Benefit from preferential treatment, faster issue resolution, and higher account stability.',
    tag: 'Core Service',
  },
  {
    icon: '🛡️',
    title: 'Ban Protection & Instant Replacement',
    desc: 'If your ad account gets disabled for any reason, we replace it within minutes. Your campaigns keep running, your pixel stays safe, and your data is never lost.',
    tag: 'Reliability',
  },
  {
    icon: '📈',
    title: 'Unlimited Ad Spend',
    desc: 'No daily spend caps. No budget ceilings. Scale from $1k/day to $50k/day without hitting platform limits. We support businesses at every stage of growth.',
    tag: 'Scale',
  },
  {
    icon: '✅',
    title: 'Instant Ad Approvals',
    desc: 'Our accounts have an 8x higher ad approval rate than standard accounts. Most ads go live within 5 minutes, even aggressive D2C creatives and health-adjacent offers.',
    tag: 'Speed',
  },
  {
    icon: '💰',
    title: 'Lower CPA & CPM',
    desc: 'Whitelisted accounts with strong reputation history consistently deliver up to 50% lower CPAs and CPMs, directly improving your ROAS from day one.',
    tag: 'Performance',
  },
  {
    icon: '🎯',
    title: 'Multi-Vertical Support',
    desc: 'Run ads across e-commerce, supplements, finance, SaaS, lead gen, and more. We have compliant solutions for almost every niche, including sensitive verticals.',
    tag: 'Flexibility',
  },
]

export default function Services() {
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
      id="services"
      ref={sectionRef}
      style={{ padding: '120px 24px', maxWidth: 1200, margin: '0 auto' }}
    >
      <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
        <div className="section-label" style={{ marginBottom: 16 }}>
          What We Offer
        </div>
        <h2
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            color: '#fff',
            marginBottom: 16,
            lineHeight: 1.1,
          }}
        >
          Enterprise-Grade Ad Infrastructure
          <br />
          <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400, fontSize: '0.85em' }}>
            Built for serious advertisers
          </span>
        </h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 20,
        }}
      >
        {SERVICES.map((s, i) => (
          <div
            key={s.title}
            className="reveal gradient-border"
            style={{
              padding: 32,
              transitionDelay: `${i * 0.08}s`,
              cursor: 'default',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(245,158,11,0.08)',
                border: '1px solid rgba(245,158,11,0.15)',
                borderRadius: 100,
                padding: '4px 12px',
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  color: '#F59E0B',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {s.tag}
              </span>
            </div>
            <div style={{ fontSize: '2rem', marginBottom: 14 }}>{s.icon}</div>
            <h3
              style={{
                fontSize: '1.1rem',
                color: '#fff',
                marginBottom: 12,
                fontFamily: 'var(--font-display)',
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
