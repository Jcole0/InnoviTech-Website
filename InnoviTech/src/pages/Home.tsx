import { Link } from 'react-router-dom'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Button } from '../components/ui/Button'
import {
  services,
  stats,
  testimonials,
  team,
  whyChooseUs,
} from '../data/content'

const heroServices = ['Web Dev', 'Mobile Apps', '3D Animation', '3D Billboard', 'Branding', 'UI/UX']

const portfolioPreviews = [
  { title: 'E-Commerce Platform', icon: '◈', bg: 'linear-gradient(135deg,rgba(6,182,212,0.25),rgba(139,92,246,0.15))' },
  { title: 'School Management',   icon: '◎', bg: 'linear-gradient(135deg,rgba(30,58,138,0.35),rgba(139,92,246,0.15))' },
  { title: 'Brand Identity',      icon: '◆', bg: 'linear-gradient(135deg,rgba(245,158,11,0.25),rgba(139,92,246,0.15))' },
  { title: '3D Billboard Design', icon: '▭', bg: 'linear-gradient(135deg,rgba(239,68,68,0.25),rgba(245,158,11,0.15))' },
]

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__dotgrid" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__badge">
              <span className="hero__badge-dot" />
              Innovating the Digital Future
            </span>
            <h1 className="hero__title">
              Building Digital{' '}
              <span className="hero__title-gradient">Solutions</span>{' '}
              for the Future
            </h1>
            <p className="hero__subtitle">
              We create powerful websites, mobile applications, 3D animations,
              and creative digital experiences for businesses worldwide.
            </p>
            <div className="hero__actions">
              <Button to="/contact">Start a Project</Button>
              <Button to="/portfolio" variant="secondary">
                View Our Work
              </Button>
            </div>
            <div className="hero__services-row" aria-hidden="true">
              {heroServices.map((s) => (
                <span key={s} className="hero__service-pill">{s}</span>
              ))}
            </div>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__orb hero__orb--1" />
            <div className="hero__orb hero__orb--2" />
            <div className="hero__orb hero__orb--3" />
            <div className="hero__mockup">
              <div className="hero__screen hero__screen--1">
                <div className="hero__screen-bar" />
                <div className="hero__screen-bar hero__screen-bar--short" />
                <span>Web App</span>
              </div>
              <div className="hero__screen hero__screen--2">
                <div className="hero__screen-bar" />
                <span>Mobile</span>
              </div>
              <div className="hero__screen hero__screen--3">
                <div className="hero__screen-bar" />
                <div className="hero__screen-bar hero__screen-bar--short" />
                <span>3D Studio</span>
              </div>
              <div className="hero__screen hero__screen--4">
                <span>Branding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--trusted">
        <div className="container">
          <p className="trusted__label">Trusted by growing businesses</p>
          <div className="trusted__logos">
            {['Startups', 'SMEs', 'Schools', 'Churches', 'Enterprises'].map(
              (name) => (
                <span key={name} className="trusted__pill">
                  {name}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="section" id="services-preview">
        <div className="container">
          <SectionTitle
            overline="What we do"
            title="Our Services"
            subtitle="Full-stack development, mobile apps, animation, and design — delivered by one team."
          />
          <div className="card-grid">
            {services.map((s) => (
              <article key={s.id} className="card glass">
                <span className="card__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <Link to="/services" className="card__link">
                  Learn more →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            overline="Portfolio"
            title="Featured Work"
            subtitle="From web platforms to mobile apps, branding to 3D — see what we’ve built."
          />
          <div className="portfolio-preview">
            {portfolioPreviews.map(({ title, icon, bg }) => (
              <div key={title} className="portfolio-preview__item glass">
                <div className="portfolio-preview__thumb" style={{ background: bg }}>
                  <span className="portfolio-preview__icon">{icon}</span>
                </div>
                <h3>{title}</h3>
                <Link to="/portfolio" className="card__link">
                  View project &rarr;
                </Link>
              </div>
            ))}
          </div>
          <div className="section-cta-row">
            <Button to="/portfolio" variant="secondary">See All Projects</Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            overline="Why InoviTech"
            title="Why Choose Us"
          />
          <div className="why-grid">
            {whyChooseUs.map((item) => (
              <article key={item.title} className="why-card glass">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle overline="Clients" title="What People Say" />
          <div className="testimonials">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="testimonial glass">
                <p>&ldquo;{t.quote}&rdquo;</p>
                <footer>
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            overline="Our team"
            title="Meet the Team"
            subtitle="Dedicated experts across development, design, and creative media."
          />
          <div className="team-grid">
            {team.map((member) => (
              <article key={member.name} className="team-card glass">
                <div className="team-card__avatar">{member.initials}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-banner">
        <div className="container cta-banner__inner glass">
          <div>
            <h2>Ready to build something great?</h2>
            <p>Tell us about your project — we&apos;ll respond within 24 hours.</p>
          </div>
          <Button to="/contact">Get in Touch</Button>
        </div>
      </section>
    </>
  )
}
