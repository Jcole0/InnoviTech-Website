import { SectionTitle } from '../components/ui/SectionTitle'
import { Button } from '../components/ui/Button'
import { team, values, whyChooseUs } from '../data/content'

export function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            overline="About us"
            title="Turning Ideas Into Digital Reality"
            subtitle="InoviTech is a full-service digital company helping businesses grow through technology and creative excellence."
            align="left"
          />
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <div className="glass about-story__card">
            <h2>Our Story</h2>
            <p>
              Founded with a vision to lead digital innovation in Africa,
              InoviTech combines software engineering, mobile development, 3D
              animation, and graphic design under one roof. We partner with
              startups, schools, churches, and enterprises to deliver solutions
              that look exceptional and work flawlessly.
            </p>
          </div>
          <div className="about-vm">
            <article className="glass">
              <h3>Vision</h3>
              <p>
                To become one of Africa&apos;s leading digital innovation
                companies by building impactful software, creative experiences,
                and intelligent business systems.
              </p>
            </article>
            <article className="glass">
              <h3>Mission</h3>
              <p>
                To help businesses and organizations grow through modern
                technology — websites, mobile apps, branding, animation, and
                digital transformation.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle title="Our Values" />
          <ul className="values-list">
            {values.map((v) => (
              <li key={v} className="values-list__item">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle title="Why Choose InoviTech" />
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

      <section className="section section--alt">
        <div className="container">
          <SectionTitle title="Leadership & Teams" />
          <div className="team-grid">
            {team.map((member) => (
              <article key={member.name} className="team-card glass">
                <div className="team-card__avatar">{member.initials}</div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
          <p className="about-note">
            Meet the people behind InoviTech — reach out via the contact page to connect with our team directly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container cta-banner__inner glass cta-banner__inner--inline">
          <div>
            <h2>Work with us</h2>
            <p>Let&apos;s discuss your next website, app, or brand project.</p>
          </div>
          <Button to="/contact">Contact Us</Button>
        </div>
      </section>
    </>
  )
}
