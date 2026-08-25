import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Button } from '../components/ui/Button'
import { services } from '../data/content'

const serviceDetails: Record<string, string[]> = {
  web: [
    'Custom business websites',
    'E-commerce platforms',
    'Admin dashboards',
    'REST & GraphQL APIs',
  ],
  mobile: [
    'Android & iOS apps',
    'Cross-platform (Flutter / React Native)',
    'Business & educational apps',
  ],
  animation: [
    '3D product visualization',
    'Motion graphics & explainers',
    'Brand animation reels',
  ],
  design: [
    'Logo & identity systems',
    'Social media branding',
    'Print & marketing materials',
  ],
  uiux: [
    'Wireframes & prototypes',
    'Design systems',
    'Usability-focused interfaces',
  ],
  solutions: [
    'Church management systems',
    'School management platforms',
    'Booking & online office tools',
  ],
  billboard: [
    'Large-format 3D billboard artwork',
    'Digital signage & LED display graphics',
    'Outdoor advertising mockups & visualizations',
    'Brand activation & campaign creatives',
    'Print-ready files (CMYK, high-res)',
  ],
}

type PricingTier = { label: string; hours: number | null; price: string; note?: string }
type PricingEntry = { tiers: PricingTier[]; from: string }

const servicePricing: Record<string, PricingEntry> = {
  web: {
    from: '$100',
    tiers: [
      { label: 'Consultation',  hours: 2,    price: '$100',     note: 'Scoping, advice, tech planning' },
      { label: 'Deep-dive',     hours: 4,    price: '$190',     note: 'Full requirements workshop' },
      { label: 'Starter Site',  hours: null, price: '$800+',    note: 'Landing page or brochure site' },
      { label: 'Full Project',  hours: null, price: '$2,500+',  note: 'Custom web app or e-commerce' },
    ],
  },
  mobile: {
    from: '$100',
    tiers: [
      { label: 'Consultation',  hours: 2,    price: '$100',     note: 'Platform strategy & scope' },
      { label: 'Deep-dive',     hours: 4,    price: '$190',     note: 'Full feature planning session' },
      { label: 'Basic App',     hours: null, price: '$1,200+',  note: 'Single-platform MVP' },
      { label: 'Full App',      hours: null, price: '$3,500+',  note: 'Cross-platform production app' },
    ],
  },
  animation: {
    from: '$100',
    tiers: [
      { label: 'Consultation',   hours: 2,    price: '$100',    note: 'Concept, style & script review' },
      { label: 'Creative Brief', hours: 4,    price: '$190',    note: 'Storyboard + full brief session' },
      { label: 'Short Clip',     hours: null, price: '$600+',   note: 'Up to 30-second animation' },
      { label: 'Explainer Reel', hours: null, price: '$2,000+', note: '1–2 min branded explainer video' },
    ],
  },
  design: {
    from: '$100',
    tiers: [
      { label: 'Consultation',  hours: 2,    price: '$100',    note: 'Brand direction & mood board' },
      { label: 'Brand Session', hours: 4,    price: '$190',    note: 'Full identity strategy workshop' },
      { label: 'Logo Package',  hours: null, price: '$300+',   note: 'Logo + basic brand guidelines' },
      { label: 'Full Brand Kit', hours: null, price: '$900+',  note: 'Complete visual identity system' },
    ],
  },
  uiux: {
    from: '$100',
    tiers: [
      { label: 'Consultation',   hours: 2,    price: '$100',    note: 'UX audit or concept review' },
      { label: 'Design Sprint',  hours: 4,    price: '$190',    note: 'Rapid wireframing session' },
      { label: 'Wireframes',     hours: null, price: '$500+',   note: 'Low-fi screens & user flows' },
      { label: 'Full UI Design', hours: null, price: '$1,800+', note: 'High-fidelity, handoff-ready designs' },
    ],
  },
  solutions: {
    from: '$100',
    tiers: [
      { label: 'Consultation',    hours: 2,    price: '$100',    note: 'System scoping & requirements' },
      { label: 'Planning Session', hours: 4,   price: '$190',    note: 'Architecture & feature mapping' },
      { label: 'Basic Platform',   hours: null, price: '$1,500+', note: 'Core modules, single org' },
      { label: 'Full Solution',    hours: null, price: '$4,000+', note: 'Multi-user enterprise platform' },
    ],
  },
  billboard: {
    from: '$100',
    tiers: [
      { label: 'Consultation',     hours: 2,    price: '$100',    note: 'Brief, concept & art direction' },
      { label: 'Creative Session', hours: 4,    price: '$190',    note: 'Full concept development & mockups' },
      { label: 'Single Billboard', hours: null, price: '$350+',   note: 'One 3D billboard design, print-ready' },
      { label: 'Campaign Pack',    hours: null, price: '$900+',   note: 'Multiple formats, sizes & variations' },
    ],
  },
}

function PricingDropdown({ serviceId }: { serviceId: string }) {
  const [open, setOpen] = useState(false)
  const pricing = servicePricing[serviceId]
  if (!pricing) return null

  return (
    <div className="svc-pricing">
      <button
        type="button"
        className={`svc-pricing__toggle${open ? ' svc-pricing__toggle--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>View Pricing</span>
        <span className="svc-pricing__from">from {pricing.from}</span>
        <span className="svc-pricing__arrow">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="svc-pricing__panel">
          <div className="svc-pricing__table">
            <div className="svc-pricing__head">
              <span>Session / Package</span>
              <span>Duration</span>
              <span>Price</span>
            </div>
            {pricing.tiers.map((t) => (
              <div key={t.label} className="svc-pricing__row">
                <div className="svc-pricing__row-info">
                  <strong>{t.label}</strong>
                  {t.note && <span>{t.note}</span>}
                </div>
                <span className="svc-pricing__hours">
                  {t.hours ? `${t.hours} hrs` : 'Custom'}
                </span>
                <span className="svc-pricing__price">{t.price}</span>
              </div>
            ))}
          </div>
          <p className="svc-pricing__note">
            All rates are in USD. Hourly sessions booked in 2-hour blocks minimum.
            Final project quotes provided after consultation.
          </p>
        </div>
      )}
    </div>
  )
}

const consultTiers = [
  {
    hours: 2,
    price: 100,
    label: '2-Hour Session',
    desc: 'Focused scoping call — ideal for quick advice, feature planning, or a tech audit.',
    tag: 'Most Popular',
  },
  {
    hours: 3,
    price: 150,
    label: '3-Hour Session',
    desc: 'In-depth workshop — cover requirements, roadmap, and early design direction.',
    tag: '',
  },
  {
    hours: 4,
    price: 200,
    label: '4-Hour Session',
    desc: 'Full strategy session — complete scope, wireframe walkthrough, and project plan.',
    tag: 'Best Value',
  },
]

function ConsultationModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(0)

  const tier = consultTiers[selected]

  function book() {
    onClose()
    navigate('/contact')
  }

  return (
    <div className="consult-overlay" onClick={onClose}>
      <div className="consult-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="consult-modal__header">
          <div>
            <p className="consult-modal__overline">Consultation Pricing</p>
            <h2 className="consult-modal__title">Book a Session</h2>
          </div>
          <button type="button" className="consult-modal__close" onClick={onClose}>&times;</button>
        </div>

        <p className="consult-modal__sub">
          All sessions are 1-on-1 with a senior InoviTech specialist. Choose your session length below.
        </p>

        <div className="consult-tiers">
          {consultTiers.map((t, i) => (
            <button
              key={t.hours}
              type="button"
              className={`consult-tier${selected === i ? ' consult-tier--active' : ''}`}
              onClick={() => setSelected(i)}
            >
              {t.tag && <span className="consult-tier__tag">{t.tag}</span>}
              <div className="consult-tier__top">
                <span className="consult-tier__hours">{t.hours} hrs</span>
                <span className="consult-tier__price">${t.price}</span>
              </div>
              <strong className="consult-tier__label">{t.label}</strong>
              <p className="consult-tier__desc">{t.desc}</p>
            </button>
          ))}
        </div>

        <div className="consult-modal__summary">
          <div className="consult-modal__summary-row">
            <span>Session</span>
            <strong>{tier.label}</strong>
          </div>
          <div className="consult-modal__summary-row">
            <span>Rate</span>
            <strong>${Math.round(tier.price / tier.hours)}/hr</strong>
          </div>
          <div className="consult-modal__summary-row consult-modal__summary-row--total">
            <span>Total</span>
            <strong>${tier.price}</strong>
          </div>
        </div>

        <div className="consult-modal__actions">
          <button type="button" className="btn btn--primary consult-book-btn" onClick={book}>
            Book {tier.label} &rarr;
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>

        <p className="consult-modal__note">
          Payment is collected at the start of the session. Sessions available Mon–Fri, 9am–6pm GMT.
        </p>
      </div>
    </div>
  )
}

export function Services() {
  const [showConsult, setShowConsult] = useState(false)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            overline="Services"
            title="Everything You Need to Go Digital"
            subtitle="From code to creative — we design, develop, and deliver."
            align="left"
          />
        </div>
      </section>

      <section className="section">
        <div className="container services-list">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`service-block glass ${i % 2 === 1 ? 'service-block--reverse' : ''}`}
            >
              <div className="service-block__icon">{s.icon}</div>
              <div className="service-block__body">
                <h2>{s.title}</h2>
                <p>{s.description}</p>
                <ul>
                  {(serviceDetails[s.id] ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <PricingDropdown serviceId={s.id} />
                <Button to="/contact" variant="secondary">
                  Request this service
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section cta-banner">
        <div className="container cta-banner__inner glass">
          <div>
            <h2>Not sure which service fits?</h2>
            <p>Book a consultation — sessions from <strong style={{ color: 'var(--color-accent)' }}>$100 for 2 hrs</strong> up to 4 hrs.</p>
          </div>
          <button type="button" className="btn btn--primary" onClick={() => setShowConsult(true)}>
            Book a Consultation
          </button>
        </div>
      </section>

      {showConsult && <ConsultationModal onClose={() => setShowConsult(false)} />}
    </>
  )
}
