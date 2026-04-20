import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const sectionRef = useRef(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    spend: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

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

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    // Replace with your actual form submission logic
    setSubmitted(true)
  }

  const inputStyle = {
    width: '100%',
    background: 'var(--dark-700)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 8,
    padding: '14px 16px',
    color: '#E8E8E8',
    fontSize: '0.9rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'var(--dark-900)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            Get In Touch
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              color: '#fff',
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Start Scaling Today
          </h2>
          <p
            style={{
              color: 'rgba(255,255,255,0.5)',
              maxWidth: 480,
              margin: '0 auto',
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            Fill out the form below or reach us directly. We typically respond within a few hours.
          </p>
        </div>

        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}
          className="contact-grid"
        >
          {/* Left: Quick contact options */}
          <div className="reveal">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
              {[
                {
                  href: process.env.NEXT_PUBLIC_TELEGRAM_LINK || '#',
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="#F59E0B">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.48 14.04l-2.95-.924c-.642-.204-.657-.642.136-.953l11.57-4.461c.537-.194 1.006.131.826.547z" />
                    </svg>
                  ),
                  label: 'Message on Telegram',
                  sub: 'Fast response, real-time support',
                },
                {
                  href: process.env.NEXT_PUBLIC_CALENDLY_URL || '#',
                  icon: (
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  ),
                  label: 'Book a Strategy Call',
                  sub: 'Free 30-min consultation',
                },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-border"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '20px 24px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(245,158,11,0.06)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = ''
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: 'rgba(245,158,11,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 600,
                        color: '#fff',
                        fontSize: '0.95rem',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: 3 }}
                    >
                      {item.sub}
                    </div>
                  </div>
                  <svg
                    style={{ marginLeft: 'auto', color: 'rgba(245,158,11,0.5)' }}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>

            {/* Info boxes */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { label: 'Response Time', value: '< 4 Hours' },
                { label: 'Onboarding', value: '< 24 Hours' },
                { label: 'Support', value: '24/7' },
                { label: 'Clients Served', value: '500+' },
              ].map(item => (
                <div
                  key={item.label}
                  style={{
                    background: 'var(--dark-800)',
                    borderRadius: 10,
                    border: '1px solid rgba(255,255,255,0.06)',
                    padding: '20px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1.4rem',
                      color: '#F59E0B',
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      color: 'rgba(255,255,255,0.4)',
                      marginTop: 4,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="reveal gradient-border" style={{ padding: 36, transitionDelay: '0.1s' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: 20 }}>✅</div>
                <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', marginBottom: 12 }}>
                  Request Received!
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 300, lineHeight: 1.7 }}>
                  We'll review your details and get back to you within a few hours. Check your
                  inbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem',
                    color: '#fff',
                    marginBottom: 24,
                  }}
                >
                  Request Access
                </h3>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.78rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: 6,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.78rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: 6,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.78rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: 6,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Company *
                    </label>
                    <input
                      name="company"
                      required
                      value={form.company}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      placeholder="Acme Inc."
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.78rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: 6,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Website
                    </label>
                    <input
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                      placeholder="https://yoursite.com"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.78rem',
                      color: 'rgba(255,255,255,0.5)',
                      marginBottom: 6,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Monthly Ad Spend *
                  </label>
                  <select
                    name="spend"
                    required
                    value={form.spend}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                  >
                    <option value="">Select range...</option>
                    <option>Under $10,000</option>
                    <option>$10,000 – $25,000</option>
                    <option>$25,000 – $100,000</option>
                    <option>$100,000 – $500,000</option>
                    <option>$500,000+</option>
                  </select>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.78rem',
                      color: 'rgba(255,255,255,0.5)',
                      marginBottom: 6,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Tell us about your business
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                    placeholder="What verticals are you running? What are your main pain points?"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    fontSize: '0.95rem',
                    padding: '16px',
                  }}
                >
                  Submit Request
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
                </button>

                <p
                  style={{
                    marginTop: 14,
                    textAlign: 'center',
                    fontSize: '0.78rem',
                    color: 'rgba(255,255,255,0.3)',
                  }}
                >
                  No spam. We review every application manually.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
