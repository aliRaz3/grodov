const LOGOS = [
  'Shopify',
  'WooCommerce',
  'Klaviyo',
  'Stripe',
  'Gorgias',
  'Triple Whale',
  'Northbeam',
  'ClickFunnels',
  'GoHighLevel',
  'Hotjar',
]

export default function Ticker() {
  const doubled = [...LOGOS, ...LOGOS]

  return (
    <section
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '28px 0',
        background: 'var(--dark-900)',
        overflow: 'hidden',
      }}
    >
      <div style={{ marginBottom: 14, textAlign: 'center' }}>
        <span
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          Trusted by brands scaling on Meta
        </span>
      </div>
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {doubled.map((name, i) => (
            <div
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                marginRight: 48,
                color: 'rgba(255,255,255,0.3)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '0.9rem',
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ color: 'rgba(245,158,11,0.3)', fontSize: '0.6rem' }}>◆</span>
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
