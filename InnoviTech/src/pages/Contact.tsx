import { useState, type FormEvent } from 'react'
import { SectionTitle } from '../components/ui/SectionTitle'
import { site, serviceTypes, socialLinks } from '../data/content'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    void Object.fromEntries(data.entries())
    setSubmitted(true)
    form.reset()
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            overline="Contact"
            title="Let's Start Your Project"
            subtitle="Fill out the form, email us, or chat on WhatsApp — we're here to help."
            align="left"
          />
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <article className="glass contact-info__card">
              <h3>Email</h3>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </article>
            <article className="glass contact-info__card">
              <h3>Location</h3>
              <p>{site.address}</p>
            </article>
            <article className="glass contact-info__card">
              <h3>WhatsApp</h3>
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                Message us directly
              </a>
            </article>
            <article className="glass contact-info__card">
              <h3>Social</h3>
              <ul className="contact-social">
                {socialLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
            <article className="glass contact-info__card">
              <h3>Working Hours</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Monday – Friday<br />
                9:00 AM – 6:00 PM GMT<br />
                <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Response within 24 hours</span>
              </p>
            </article>
          </div>

          <div className="contact-form-wrap glass">
            {submitted ? (
              <div className="form-success">
                <h3>Thank you!</h3>
                <p>
                  We received your message. Our team will get back to you within
                  24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label htmlFor="name">Full name *</label>
                  <input id="name" name="name" type="text" required />
                </div>
                <div className="form-row">
                  <label htmlFor="email">Email *</label>
                  <input id="email" name="email" type="email" required />
                </div>
                <div className="form-row">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" />
                </div>
                <div className="form-row">
                  <label htmlFor="service">Service type *</label>
                  <select id="service" name="service" required>
                    <option value="">Select a service</option>
                    {serviceTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-row">
                  <label htmlFor="budget">Budget range</label>
                  <select id="budget" name="budget">
                    <option value="">Prefer not to say</option>
                    <option value="under-1k">Under $1,000</option>
                    <option value="1k-5k">$1,000 – $5,000</option>
                    <option value="5k-15k">$5,000 – $15,000</option>
                    <option value="15k-plus">$15,000+</option>
                  </select>
                </div>
                <div className="form-row">
                  <label htmlFor="message">Project details *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us about your goals, timeline, and any references..."
                  />
                </div>
                <button type="submit" className="btn btn--primary">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
