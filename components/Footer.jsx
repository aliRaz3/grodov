export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--dark-950)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '64px 24px 40px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: 48,
            marginBottom: 56,
          }}
          className="footer-grid"
        >
          {/* Brand col */}
          <div>
            <a
              href="/"
              style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1rem',
                  color: '#080808',
                }}
              >
                G
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  color: '#fff',
                }}
              >
                Grodov
              </span>
            </a>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'rgba(255,255,255,0.4)',
                lineHeight: 1.7,
                maxWidth: 280,
                fontWeight: 300,
              }}
            >
              The leading provider of premium Meta agency ad accounts. Scale without limits, run
              with confidence.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <a
                href={process.env.NEXT_PUBLIC_TELEGRAM_LINK || '#'}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)'
                  e.currentTarget.style.background = 'rgba(245,158,11,0.06)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,0.6)">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.48 14.04l-2.95-.924c-.642-.204-.657-.642.136-.953l11.57-4.461c.537-.194 1.006.131.826.547z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              Services
            </h4>
            {[
              'Meta Agency Accounts',
              'Ban Protection',
              'Account Setup',
              'Pixel Management',
              'Multi-Vertical Ads',
            ].map(item => (
              <a
                key={item}
                href="#services"
                style={{
                  display: 'block',
                  fontSize: '0.88rem',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: 12,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.target.style.color = '#F59E0B')}
                onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.45)')}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              Company
            </h4>
            {['About Us', 'Testimonials', 'How It Works', 'Contact'].map(item => (
              <a
                key={item}
                href="#"
                style={{
                  display: 'block',
                  fontSize: '0.88rem',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: 12,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.target.style.color = '#F59E0B')}
                onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.45)')}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Legal */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 20,
              }}
            >
              Legal
            </h4>
            {['Privacy Policy', 'Terms of Service', 'Service Agreement', 'Cookie Policy'].map(
              item => (
                <a
                  key={item}
                  href="#"
                  style={{
                    display: 'block',
                    fontSize: '0.88rem',
                    color: 'rgba(255,255,255,0.45)',
                    marginBottom: 12,
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.target.style.color = '#F59E0B')}
                  onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.45)')}
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: 28,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>
            © 2025 Grodov. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.2)' }}>grodov.com</p>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
