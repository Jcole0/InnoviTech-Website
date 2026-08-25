import { useParams, Link, Navigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { blogPosts } from '../data/content'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  const related = blogPosts
    .filter((p) => p.slug !== slug && (p.category === post.category || p.tags.some((t) => post.tags.includes(t))))
    .slice(0, 3)

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  return (
    <>
      <article className="blog-post-page">
        <header className="blog-post-hero blog-post-hero--img">
          <img
            src={post.image}
            alt={post.title}
            className="blog-post-hero__bg-img"
            loading="eager"
          />
          <div
            className="blog-post-hero__overlay"
            style={{ background: `linear-gradient(135deg, rgba(15,23,42,0.82) 30%, ${post.accent} 100%)` }}
          />
          <div className="container blog-post-hero__inner blog-post-hero__inner--over">
            <div className="blog-post-hero__meta">
              <Link to="/blog" className="blog-post-back">
                &larr; Back to Blog
              </Link>
              <span className="blog-card__category">{post.category}</span>
            </div>
            <h1 className="blog-post-hero__title">{post.title}</h1>
            <p className="blog-post-hero__excerpt">{post.excerpt}</p>
            <div className="blog-post-hero__info">
              <div className="blog-card__author blog-card__author--lg">
                <div className="blog-card__avatar blog-card__avatar--lg">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <strong>{post.author}</strong>
                  <span>{post.authorRole}</span>
                </div>
              </div>
              <div className="blog-post-hero__stats">
                <span>{formatDate(post.date)}</span>
                <span className="blog-card__dot">&#183;</span>
                <span>{post.readTime} min read</span>
              </div>
            </div>
            <div className="blog-post-hero__tags">
              {post.tags.map((t) => (
                <span key={t} className="portfolio-card__tag">{t}</span>
              ))}
            </div>
          </div>
        </header>

        <div className="container blog-post-layout">
          <div className="blog-post-content glass">
            {post.body.map((paragraph, i) => (
              <p key={i} className="blog-post-para">
                {paragraph}
              </p>
            ))}

            <div className="blog-post-share">
              <span className="blog-post-share__label">Share this article:</span>
              <div className="blog-post-share__links">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="blog-post-share__btn"
                >
                  Twitter / X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="blog-post-share__btn"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="blog-post-share__btn"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <aside className="blog-post-sidebar">
            <div className="blog-sidebar-card glass">
              <h3>About InoviTech</h3>
              <p>
                We build powerful websites, mobile apps, 3D animations, and
                creative digital experiences for businesses across Africa and
                worldwide.
              </p>
              <Button to="/contact" className="blog-sidebar-card__btn">
                Start a Project
              </Button>
            </div>

            <div className="blog-sidebar-card glass">
              <h3>Our Services</h3>
              <ul className="blog-sidebar-list">
                {['Web Development', 'Mobile Apps', '3D Animation', 'Branding & Design', 'UI/UX Design'].map((s) => (
                  <li key={s}>
                    <Link to="/services">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section blog-related">
          <div className="container">
            <h2 className="blog-related__heading">Related Articles</h2>
            <div className="blog-grid blog-grid--3">
              {related.map((rp) => (
                <Link key={rp.slug} to={`/blog/${rp.slug}`} className="blog-card glass">
                  <div className="blog-card__thumb">
                    <img
                      src={rp.image}
                      alt={rp.title}
                      className="blog-card__img"
                      loading="lazy"
                    />
                    <div
                      className="blog-card__img-overlay"
                      style={{ background: `linear-gradient(180deg, transparent 40%, ${rp.accent})` }}
                    />
                    <span className="blog-card__category blog-card__category--thumb">{rp.category}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span className="blog-card__category">{rp.category}</span>
                      <span className="blog-card__dot">&#183;</span>
                      <span>{rp.readTime} min read</span>
                    </div>
                    <h3 className="blog-card__title">{rp.title}</h3>
                    <p className="blog-card__excerpt blog-card__excerpt--short">
                      {rp.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section cta-banner">
        <div className="container cta-banner__inner glass">
          <div>
            <h2>Ready to build something great?</h2>
            <p>Tell us about your project and we will respond within 24 hours.</p>
          </div>
          <Button to="/contact">Get in Touch</Button>
        </div>
      </section>
    </>
  )
}
