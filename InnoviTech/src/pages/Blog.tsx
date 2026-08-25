import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SectionTitle } from '../components/ui/SectionTitle'
import { blogPosts, blogCategories, type BlogCategory } from '../data/content'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function Blog() {
  const [active, setActive] = useState<BlogCategory>('All')

  const featured = blogPosts.find((p) => p.featured)
  const filtered =
    active === 'All'
      ? blogPosts.filter((p) => !p.featured || active !== 'All' ? true : !p.featured)
      : blogPosts.filter((p) => p.category === active)

  const grid = active === 'All' ? filtered.filter((p) => !p.featured) : filtered

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <SectionTitle
            overline="Insights"
            title="The InoviTech Blog"
            subtitle="Tech tutorials, design trends, startup advice, and digital innovation — written by our team."
          />
        </div>
      </section>

      {featured && active === 'All' && (
        <section className="section blog-featured-section">
          <div className="container">
            <Link to={`/blog/${featured.slug}`} className="blog-featured glass">
              <div className="blog-featured__thumb">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="blog-featured__img"
                  loading="lazy"
                />
                <div
                  className="blog-featured__img-overlay"
                  style={{ background: `linear-gradient(135deg, ${featured.accent}, rgba(139,92,246,0.35))` }}
                />
                <span className="blog-featured__badge">Featured</span>
              </div>
              <div className="blog-featured__body">
                <div className="blog-featured__meta">
                  <span className="blog-card__category">{featured.category}</span>
                  <span className="blog-card__dot">&#183;</span>
                  <span>{formatDate(featured.date)}</span>
                  <span className="blog-card__dot">&#183;</span>
                  <span>{featured.readTime} min read</span>
                </div>
                <h2 className="blog-featured__title">{featured.title}</h2>
                <p className="blog-featured__excerpt">{featured.excerpt}</p>
                <div className="blog-featured__footer">
                  <div className="blog-card__author">
                    <div className="blog-card__avatar">{featured.author.charAt(0)}</div>
                    <div>
                      <strong>{featured.author}</strong>
                      <span>{featured.authorRole}</span>
                    </div>
                  </div>
                  <span className="blog-featured__cta">Read article &rarr;</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="section blog-section">
        <div className="container">
          {active === 'All' && (
            <SectionTitle overline="Latest" title="All Articles" align="left" />
          )}

          <div className="blog-filters">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`portfolio-filter-btn${active === cat ? ' portfolio-filter-btn--active' : ''}`}
                onClick={() => setActive(cat as BlogCategory)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {grid.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="blog-card glass"
              >
                <div className="blog-card__thumb">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="blog-card__img"
                    loading="lazy"
                  />
                  <div
                    className="blog-card__img-overlay"
                    style={{ background: `linear-gradient(180deg, transparent 40%, ${post.accent})` }}
                  />
                  <span className="blog-card__category blog-card__category--thumb">{post.category}</span>
                </div>
                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span className="blog-card__category">{post.category}</span>
                    <span className="blog-card__dot">&#183;</span>
                    <span>{post.readTime} min read</span>
                  </div>
                  <h3 className="blog-card__title">{post.title}</h3>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <div className="blog-card__footer">
                    <div className="blog-card__author">
                      <div className="blog-card__avatar">{post.author.charAt(0)}</div>
                      <div>
                        <strong>{post.author}</strong>
                        <span>{formatDate(post.date)}</span>
                      </div>
                    </div>
                    <span className="blog-card__tags">
                      {post.tags.slice(0, 2).map((t) => (
                        <span key={t} className="portfolio-card__tag">{t}</span>
                      ))}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {grid.length === 0 && (
            <div className="portfolio-empty">
              <p>No articles in this category yet. Check back soon.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section cta-banner">
        <div className="container cta-banner__inner glass">
          <div>
            <h2>Want us to write about a topic?</h2>
            <p>Send us a suggestion and we may feature it in our next article.</p>
          </div>
          <Link to="/contact" className="btn btn--primary">Suggest a Topic</Link>
        </div>
      </section>
    </>
  )
}
