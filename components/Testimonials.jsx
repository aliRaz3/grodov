import { useEffect, useRef } from 'react'

const TESTIMONIALS = [
  {
    name: 'Marcus T.',
    role: 'E-commerce Brand Owner',
    spend: '$120k/month spend',
    text: 'Switched to Grodov after getting banned for the third time on standard accounts. Been running 9 months without a single issue. The pixel data protection alone saved our business.',
    rating: 5,
  },
  {
    name: 'Priya S.',
    role: 'Performance Marketing Agency',
    spend: '$300k/month spend',
    text: 'The CPM reduction was immediate. First week we saw a 38% drop in CPMs vs our old accounts. Our clients noticed the improvement before we even had to explain anything.',
    rating: 5,
  },
  {
    name: 'Daniel K.',
    role: 'DTC Supplement Brand',
    spend: '$80k/month spend',
    text: "We were stuck in health categorization hell. With Grodov, that's completely gone. Ads approve in under 10 minutes and we're running creatives we couldn't touch before.",
    rating: 5,
  },
  {
    name: 'Sofia R.',
    role: 'Lead Gen Agency',
    spend: '$200k/month spend',
    text: 'Their support team is genuinely impressive. We had an issue at 2am, they resolved it in 20 minutes. Try getting that from Meta support directly.',
    rating: 5,
  },
  {
    name: 'James O.',
    role: 'Dropshipping Entrepreneur',
    spend: '$45k/month spend',
    text: "I was skeptical at first. Two months in, I'm spending more than ever and haven't dealt with a single ban. The ROI is obvious and the team actually cares.",
    rating: 5,
  },
  {
    name: 'Chen W.',
    role: '8-Figure Advertiser',
    spend: '$500k/month spend',
    text: 'Grodov gives us infrastructure that matches our scale. Unlimited spend, dedicated reps, bulletproof accounts. This is what enterprise advertising should look like.',
    rating: 5,
  },
]

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#F59E0B" stroke="none">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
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
    <section id="testimonials" ref={sectionRef} style={{ padding: '120px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Client Results
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.1 }}>
            What Our Clients Say
          </h2>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              marginTop: 16,
            }}
          >
            <Stars count={5} />
            <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>
              4.9/5 from 300+ clients
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 20,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="reveal gradient-border"
              style={{
                padding: 28,
                transitionDelay: `${i * 0.07}s`,
              }}
            >
              <div style={{ marginBottom: 16 }}>
                <Stars count={t.rating} />
              </div>
              <p
                style={{
                  fontSize: '0.92rem',
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: 1.7,
                  fontWeight: 300,
                  marginBottom: 24,
                  fontStyle: 'italic',
                }}
              >
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, hsl(${i * 47}deg, 40%, 30%), hsl(${i * 47 + 40}deg, 40%, 20%))`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: '#F59E0B',
                    fontSize: '0.9rem',
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: '#fff',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>
                    {t.role} · {t.spend}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
