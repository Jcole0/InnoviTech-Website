import { useState } from 'react'
import { Link } from 'react-router-dom'
import { blogPosts as seedPosts, type BlogPost, blogCategories, type BlogCategory } from '../../data/content'

// ─── Types ────────────────────────────────────────────────────────────────────

type EditablePost = BlogPost & { _new?: boolean }

// ─── BlogPostForm (create / edit) ─────────────────────────────────────────────

function BlogPostForm({
  initial,
  onSave,
  onClose,
}: {
  initial?: EditablePost
  onSave:   (p: EditablePost) => void
  onClose:  () => void
}) {
  const isEdit = Boolean(initial)
  const [title,      setTitle]      = useState(initial?.title      ?? '')
  const [excerpt,    setExcerpt]    = useState(initial?.excerpt     ?? '')
  const [category,   setCategory]   = useState<Exclude<BlogCategory, 'All'>>(initial?.category ?? 'Business')
  const [author,     setAuthor]     = useState(initial?.author      ?? 'InoviTech Team')
  const [authorRole, setAuthorRole] = useState(initial?.authorRole  ?? '')
  const [readTime,   setReadTime]   = useState(String(initial?.readTime ?? 5))
  const [body,       setBody]       = useState(initial?.body?.join('\n\n') ?? '')
  const [tags,       setTags]       = useState(initial?.tags?.join(', ')  ?? '')
  const [featured,   setFeatured]   = useState(initial?.featured ?? false)

  const cats = blogCategories.filter((c) => c !== 'All') as Exclude<BlogCategory, 'All'>[]

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !excerpt.trim()) return
    const slug = initial?.slug ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const post: EditablePost = {
      ...(initial ?? {}),
      slug,
      title:      title.trim(),
      excerpt:    excerpt.trim(),
      category,
      author:     author.trim() || 'InoviTech Team',
      authorRole: authorRole.trim(),
      date:       initial?.date ?? new Date().toISOString().split('T')[0],
      readTime:   parseInt(readTime) || 5,
      featured,
      accent:     initial?.accent ?? 'rgba(6, 182, 212, 0.25)',
      icon:       initial?.icon   ?? '&#9670;',
      image:      initial?.image  ?? `https://picsum.photos/seed/${slug}/800/420`,
      tags:       tags.split(',').map((t) => t.trim()).filter(Boolean),
      body:       body.split('\n\n').map((p) => p.trim()).filter(Boolean),
      _new:       !isEdit,
    }
    onSave(post)
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div
        className="approval-modal create-invoice-modal glass"
        style={{ maxWidth: 680 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="approval-modal__header">
          <h2>{isEdit ? 'Edit Article' : 'New Article'}</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSave}>
          <div className="ci-grid" style={{ padding: '0 0 16px' }}>
            <div className="form-row" style={{ gridColumn: '1 / -1' }}>
              <label className="settings-label">Title *</label>
              <input className="pay-input" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Article title" />
            </div>
            <div className="form-row" style={{ gridColumn: '1 / -1' }}>
              <label className="settings-label">Excerpt / Summary *</label>
              <textarea className="pay-input" rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required placeholder="Short description shown on blog listing" style={{ resize: 'vertical' }} />
            </div>
            <div className="form-row">
              <label className="settings-label">Category</label>
              <select className="pay-input" value={category} onChange={(e) => setCategory(e.target.value as Exclude<BlogCategory, 'All'>)}>
                {cats.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label className="settings-label">Read Time (min)</label>
              <input className="pay-input" type="number" min={1} max={60} value={readTime} onChange={(e) => setReadTime(e.target.value)} />
            </div>
            <div className="form-row">
              <label className="settings-label">Author</label>
              <input className="pay-input" value={author} onChange={(e) => setAuthor(e.target.value)} />
            </div>
            <div className="form-row">
              <label className="settings-label">Author Role</label>
              <input className="pay-input" value={authorRole} onChange={(e) => setAuthorRole(e.target.value)} placeholder="e.g. UI/UX Team" />
            </div>
            <div className="form-row" style={{ gridColumn: '1 / -1' }}>
              <label className="settings-label">Tags (comma separated)</label>
              <input className="pay-input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="React, Design, AI" />
            </div>
            <div className="form-row" style={{ gridColumn: '1 / -1' }}>
              <label className="settings-label">Body Content</label>
              <textarea
                className="pay-input"
                rows={10}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write the article body here. Separate paragraphs with a blank line."
                style={{ resize: 'vertical', fontFamily: 'var(--font-mono, monospace)', fontSize: '0.82rem', lineHeight: 1.6 }}
              />
            </div>
            <div className="form-row">
              <label className="settings-label" style={{ flexDirection: 'row', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  style={{ width: 'auto' }}
                />
                Mark as Featured Article
              </label>
            </div>
          </div>
          <div className="approval-modal__actions">
            <button type="submit" className="btn btn--primary">{isEdit ? 'Save Changes' : 'Publish Article'}</button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── WebsiteAdmin (page) ──────────────────────────────────────────────────────

export function OfficeWebsiteAdmin() {
  const [posts,       setPosts]       = useState<EditablePost[]>(seedPosts)
  const [editing,     setEditing]     = useState<EditablePost | null>(null)
  const [showCreate,  setShowCreate]  = useState(false)
  const [activeTab,   setActiveTab]   = useState<'blog' | 'site'>('blog')

  function handleSave(p: EditablePost) {
    if (editing) {
      setPosts((prev) => prev.map((x) => x.slug === editing.slug ? p : x))
    } else {
      setPosts((prev) => [p, ...prev])
    }
    setEditing(null)
    setShowCreate(false)
  }

  function deletePost(slug: string) {
    setPosts((prev) => prev.filter((p) => p.slug !== slug))
  }

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Website Management</h1>
          <p className="office-page-subtitle">Manage blog articles and public site content.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/" target="_blank" className="btn btn--ghost" style={{ fontSize: '0.8125rem' }}>
            &#8599; View Public Site
          </Link>
          {activeTab === 'blog' && (
            <button type="button" className="btn btn--primary" onClick={() => setShowCreate(true)}>
              + New Article
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>{posts.length}</span>
          <span className="office-stat-card__label">Total Articles</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#8b5cf6' }}>{posts.filter((p) => p.featured).length}</span>
          <span className="office-stat-card__label">Featured</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>{[...new Set(posts.map((p) => p.category))].length}</span>
          <span className="office-stat-card__label">Categories</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#f59e0b' }}>
            {Math.round(posts.reduce((s, p) => s + p.readTime, 0) / posts.length) || 0}
          </span>
          <span className="office-stat-card__label">Avg. Read Time (min)</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="office-tabs">
        <button type="button" className={`office-tab${activeTab === 'blog' ? ' office-tab--active' : ''}`} onClick={() => setActiveTab('blog')}>
          Blog Articles <span className="office-tab__badge">{posts.length}</span>
        </button>
        <button type="button" className={`office-tab${activeTab === 'site' ? ' office-tab--active' : ''}`} onClick={() => setActiveTab('site')}>
          Site Info
        </button>
      </div>

      {activeTab === 'blog' && (
        <div className="office-section glass">
          <table className="office-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Author</th>
                <th>Date</th>
                <th>Read</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.slug}>
                  <td>
                    <div>
                      <strong style={{ display: 'block' }}>{p.title}</strong>
                      <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', display: 'block', maxWidth: 340, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.excerpt}</span>
                    </div>
                  </td>
                  <td>
                    <span className="office-status-badge" style={{ color: '#06b6d4', borderColor: 'rgba(6,182,212,0.3)', background: 'rgba(6,182,212,0.08)' }}>
                      {p.category}
                    </span>
                  </td>
                  <td>{p.author}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{p.date}</td>
                  <td>{p.readTime} min</td>
                  <td>
                    {p.featured
                      ? <span style={{ color: '#f59e0b', fontWeight: 700 }}>&#9733; Yes</span>
                      : <span style={{ color: 'var(--color-text-muted)' }}>—</span>}
                  </td>
                  <td>
                    <div className="office-table__action-row">
                      <Link
                        to={`/blog/${p.slug}`}
                        target="_blank"
                        className="office-table__action"
                        title="View on site"
                      >
                        &#8599;
                      </Link>
                      <button
                        type="button"
                        className="office-table__action"
                        onClick={() => setEditing(p)}
                        title="Edit"
                      >
                        &#9998;
                      </button>
                      <button
                        type="button"
                        className="office-table__action office-table__action--reject"
                        onClick={() => deletePost(p.slug)}
                        title="Delete"
                      >
                        &#10005;
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'site' && (
        <div className="settings-layout">
          <div className="settings-col">
            <div className="settings-section glass">
              <h2 className="settings-section__title">Company Info</h2>
              <p className="settings-section__desc">This data appears in the public website footer, contact page, and meta tags.</p>
              <div className="settings-fields">
                {[
                  ['Company Name', 'InoviTech'],
                  ['Tagline', 'Design. Develop. Transform.'],
                  ['Email', 'hello@inovitech.com'],
                  ['Phone', '+000 000 0000'],
                  ['Address', 'Africa — Remote & On-site'],
                ].map(([label, val]) => (
                  <div className="form-row" key={label}>
                    <label className="settings-label">{label}</label>
                    <input className="pay-input" defaultValue={val} />
                  </div>
                ))}
              </div>
              <div className="settings-actions">
                <button type="button" className="btn btn--primary">Save Changes</button>
              </div>
            </div>
          </div>
          <div className="settings-col">
            <div className="settings-section glass">
              <h2 className="settings-section__title">Social Links</h2>
              <div className="settings-fields">
                {['LinkedIn', 'Instagram', 'Facebook', 'YouTube'].map((s) => (
                  <div className="form-row" key={s}>
                    <label className="settings-label">{s}</label>
                    <input className="pay-input" placeholder={`https://${s.toLowerCase()}.com/inovitech`} />
                  </div>
                ))}
              </div>
              <div className="settings-actions">
                <button type="button" className="btn btn--primary">Save Links</button>
              </div>
            </div>
            <div className="settings-section glass">
              <h2 className="settings-section__title">Navigation</h2>
              <p className="settings-section__desc">Pages shown in the public site navigation.</p>
              <div className="settings-notif-list">
                {['Home', 'About', 'Services', 'Portfolio', 'Blog', 'Contact'].map((page) => (
                  <div key={page} className="settings-notif-row">
                    <span>{page}</span>
                    <span className="office-status-badge" style={{ color: '#10b981', borderColor: 'rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.08)' }}>Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {(showCreate || editing) && (
        <BlogPostForm
          initial={editing ?? undefined}
          onSave={handleSave}
          onClose={() => { setEditing(null); setShowCreate(false) }}
        />
      )}
    </div>
  )
}
