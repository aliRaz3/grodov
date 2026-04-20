import { useState, useRef, useEffect } from 'react'

const FAQ_DATA = [
  {
    category: 'Account Information',
    items: [
      {
        question: 'Is there a limit on the number of ad accounts I can request from Grodov?',
        answer:
          'No, you will never face artificial limits on the number of accounts you can manage. Grodov provides unlimited access to premium agency accounts, provided they are actively utilized for your campaigns.',
      },
      {
        question: 'Are there any restrictions on the types of campaigns I can run?',
        answer:
          "In most cases, no. We support a wide array of verticals, business models, and risk profiles. However, please note that the ultimate approval of any advertisement remains under the jurisdiction of the respective ad platform's policies.",
      },
      {
        question: 'Do you enforce a minimum monthly ad spend?',
        answer:
          'Absolutely not. We are proud to empower businesses at every stage of their journey, whether you are a growing startup or a multinational enterprise.',
      },
      {
        question: 'Do you offer white-labeling or reseller options?',
        answer:
          "Yes, we do. Our team can fully white-label the accounts and dashboards, replacing our branding with your agency's name. Reach out to our strategy team to discuss reseller packages.",
      },
      {
        question: 'Is it still possible for whitelisted accounts to get disabled?',
        answer:
          'While our agency accounts come from high-reputation, official partners and are far more resilient than standard accounts, severe policy violations can still lead to restrictions. That said, our team actively provides pre-launch compliance reviews to minimize this risk.',
      },
      {
        question: 'What is the process if my account gets restricted?',
        answer:
          'Our internal experts will immediately handle the appeal process, which successfully resolves the majority of cases. If an account cannot be recovered, we will instantly issue an exact replacement and seamlessly transfer your remaining balance.',
      },
      {
        question: 'What kind of customer support is included?',
        answer:
          'Every client is paired with a dedicated account manager upon onboarding. Think of them as your personal advertising concierge, available 24/7 via private chat or Telegram to resolve any issues.',
      },
    ],
  },
  {
    category: 'Payment Information',
    items: [
      {
        question: 'Which payment methods are supported?',
        answer:
          'We accommodate almost all popular transfer methods, including major credit and debit cards, international wires, bank transfers, and cryptocurrencies.',
      },
      {
        question: 'Do you offer a cashback program?',
        answer:
          'Yes! Depending on the platform and volume of your advertising spend, we offer highly competitive quarterly cashback tiers to directly improve your bottom line.',
      },
      {
        question: 'Are there any hidden fees for account top-ups?',
        answer:
          'We do not charge hidden fees for standard top-ups. Select payment gateways (like specific credit card transactions) may carry their standard processing fees, which are transparently passed along at cost.',
      },
    ],
  },
  {
    category: 'Getting Started',
    items: [
      {
        question: 'Why is Grodov the right choice for my agency?',
        answer:
          'As a premier advertising infrastructure partner, we provide unparalleled account stability and top-tier support. Our localized expertise and robust enterprise-grade accounts enable our clients to achieve massive, long-term scale without operational headaches.',
      },
      {
        question: 'How quickly can I launch my first campaign?',
        answer:
          'The onboarding process takes incredibly little time. Once you submit a request through our application process, we aim to provision and transfer your premium accounts in under 24 hours.',
      },
      {
        question: 'How can I get answers to any additional questions?',
        answer:
          'Simply drop us a message on Telegram or book a strategy call using the links provided. Our experts are online 24/7 and ready to help.',
      },
    ],
  },
]

function AccordionItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)
  const contentRef = useRef(null)

  return (
    <div
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="faq-button"
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'transparent',
          border: 'none',
          color: isOpen ? '#fff' : 'rgba(255,255,255,0.8)',
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          textAlign: 'left',
          cursor: 'pointer',
          transition: 'color 0.2s',
        }}
      >
        <span style={{ paddingRight: '24px' }}>{question}</span>
        <div
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: isOpen ? 'rgba(245,158,11,0.1)' : 'var(--dark-800)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'all 0.3s ease',
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOpen ? '#F59E0B' : 'rgba(255,255,255,0.4)'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease',
        }}
      >
        <p
          style={{
            paddingBottom: '24px',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.9rem',
            lineHeight: 1.7,
            fontWeight: 300,
            maxWidth: '100%',
          }}
        >
          {answer}
        </p>
      </div>

      <style jsx>{`
        .faq-button {
          padding: 24px 0;
          font-size: 1.05rem;
        }
        @media (max-width: 768px) {
          .faq-button {
            padding: 20px 0;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </div>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState(FAQ_DATA[0].category)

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

  const activeCategoryData = FAQ_DATA.find(c => c.category === activeCategory) || FAQ_DATA[0]

  return (
    <section
      id="faq"
      ref={sectionRef}
      style={{
        padding: '120px 24px',
        background: 'var(--dark-950)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="section-label" style={{ marginBottom: 16 }}>
            FAQ
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              color: '#fff',
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            Common Questions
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
            Everything you need to know about scaling with our whitelisted agency accounts.
          </p>
        </div>

        <div className="reveal faq-tabs-wrapper">
          {FAQ_DATA.map(data => (
            <button
              key={data.category}
              onClick={() => setActiveCategory(data.category)}
              style={{
                padding: '12px 24px',
                borderRadius: '100px',
                background:
                  activeCategory === data.category ? 'rgba(245,158,11,0.1)' : 'transparent',
                border:
                  activeCategory === data.category
                    ? '1px solid rgba(245,158,11,0.2)'
                    : '1px solid transparent',
                color: activeCategory === data.category ? '#F59E0B' : 'rgba(255,255,255,0.5)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {data.category}
            </button>
          ))}
        </div>

        <div
          className="reveal faq-container"
          style={{
            background: 'var(--dark-900)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.04)',
          }}
        >
          {activeCategoryData.items.map((item, index) => (
            <AccordionItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .faq-tabs-wrapper {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin: 0 auto 48px auto;
          background: var(--dark-800);
          padding: 8px;
          border-radius: 100px;
          width: fit-content;
        }
        .faq-container {
          padding: 12px 40px;
        }
        @media (max-width: 768px) {
          .faq-tabs-wrapper {
            flex-direction: column;
            border-radius: 16px;
            width: 100%;
          }
          .faq-container {
            padding: 12px 20px;
          }
        }
      `}</style>
    </section>
  )
}
