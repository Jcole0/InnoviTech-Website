import { useState } from 'react'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Button } from '../components/ui/Button'
import { portfolioProjects, portfolioCategories } from '../data/content'

export function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === active)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            overline="Our work"
            title="Portfolio"
            subtitle="A curated selection of projects we've built across web, mobile, branding, and animation."
          />
        </div>
      </section>

      <section className="section portfolio-section">
        <div className="container">
          <div className="portfolio-filters">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`portfolio-filter-btn${active === cat ? ' portfolio-filter-btn--active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {filtered.map((project) => (
              <article key={project.id} className="portfolio-card glass">
                <div
                  className="portfolio-card__thumb"
                  style={{ '--thumb-color': project.color } as React.CSSProperties}
                >
                  <span className="portfolio-card__icon">{project.icon}</span>
                  <span className="portfolio-card__category">{project.category}</span>
                </div>
                <div className="portfolio-card__body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-card__tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="portfolio-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="portfolio-empty">
              <p>No projects in this category yet — more coming soon.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section cta-banner">
        <div className="container cta-banner__inner glass">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Let&apos;s bring your idea to life — from concept to launch.</p>
          </div>
          <Button to="/contact">Start a Project</Button>
        </div>
      </section>
    </>
  )
}
