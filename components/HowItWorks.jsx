import { useEffect, useRef } from 'react'

const STEPS = [
  {
    num: '01',
    title: 'Submit Your Business Info',
    desc: "Tell us about your website, business model, and monthly ad spend. We assess whether you're a fit for our premium accounts. Fast and straightforward.",
  },
  {
    num: '02',
    title: 'Get Approved & Funded',
    desc: 'Once approved, your agency account is ready within 24 hours. Fund it via card, bank transfer, or crypto. No complicated onboarding.',
  },
  {
    num: '03',
    title: 'Launch Ads with Confidence',
    desc: 'Go live immediately with whitelisted accounts built for scale. No bans, no spend caps, no delays, just results from day one.',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
      { threshold: 0.15 }
    )
    const els = sectionRef.current?.querySelectorAll('.reveal')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" ref={sectionRef} style={{ padding: '120px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 80 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Simple Process
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.1 }}>
            Up & Running in 3 Steps
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 0,
            position: 'relative',
          }}
        >
          {/* Connector line */}
          <div
            style={{
              position: 'absolute',
              top: 36,
              left: '16.6%',
              right: '16.6%',
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.3), transparent)',
              pointerEvents: 'none',
            }}
          />

          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="reveal"
              style={{
                padding: '40px 40px 40px 40px',
                textAlign: 'center',
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              {/* Step number circle */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 28px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.3rem',
                  color: '#080808',
                  boxShadow: '0 0 40px rgba(245,158,11,0.25)',
                }}
              >
                {step.num}
              </div>

              <h3
                style={{
                  fontSize: '1.15rem',
                  color: '#fff',
                  marginBottom: 14,
                  fontFamily: 'var(--font-display)',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.5)',
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="reveal" style={{ textAlign: 'center', marginTop: 64 }}>
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(245,158,11,0.06)',
              border: '1px solid rgba(245,158,11,0.15)',
              borderRadius: 12,
              padding: '32px 48px',
            }}
          >
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 20, fontSize: '0.95rem' }}>
              Ready to stop losing money to bans?
            </p>
            <a href="#contact" className="btn-primary">
              Request Access Now →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
