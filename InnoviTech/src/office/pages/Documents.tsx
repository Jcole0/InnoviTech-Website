import { useState } from 'react'
import { useOffice } from '../context'
import { documents as seedDocs, projects, users, type Document, type DocCategory, type DocFileType, type Role } from '../data'

const categoryLabels: Record<DocCategory, string> = {
  contract: 'Contract',
  brief:    'Project Brief',
  design:   'Design File',
  report:   'Report',
  invoice:  'Invoice',
  other:    'Other',
}

const categoryColors: Record<DocCategory, string> = {
  contract: '#ef4444',
  brief:    '#06b6d4',
  design:   '#8b5cf6',
  report:   '#f59e0b',
  invoice:  '#10b981',
  other:    '#6b7280',
}

const fileTypeIcon: Record<string, string> = {
  pdf:   'PDF',
  docx:  'DOC',
  xlsx:  'XLS',
  png:   'PNG',
  zip:   'ZIP',
  figma: 'FIG',
}

const fileTypeColor: Record<string, string> = {
  pdf:   '#ef4444',
  docx:  '#3b82f6',
  xlsx:  '#10b981',
  png:   '#8b5cf6',
  zip:   '#f59e0b',
  figma: '#06b6d4',
}

const ALL_ROLES: Role[] = ['admin', 'management', 'developer', 'designer', 'finance', 'client']

function getFileTypeFromName(name: string): DocFileType {
  const ext = name.split('.').pop()?.toLowerCase() ?? ''
  if (ext === 'pdf') return 'pdf'
  if (ext === 'docx' || ext === 'doc') return 'docx'
  if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') return 'xlsx'
  if (ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'gif' || ext === 'webp') return 'png'
  if (ext === 'zip' || ext === 'rar' || ext === '7z') return 'zip'
  if (ext === 'fig') return 'figma'
  return 'pdf'
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

// ─── Upload Document Modal ────────────────────────────────────

function UploadDocModal({
  onClose,
  onCreate,
  uploaderId,
}: {
  onClose: () => void
  onCreate: (d: Document) => void
  uploaderId: string
}) {
  const [file,        setFile]        = useState<File | null>(null)
  const [objectUrl,   setObjectUrl]   = useState<string | null>(null)
  const [name,        setName]        = useState('')
  const [description, setDescription] = useState('')
  const [fileType,    setFileType]    = useState<DocFileType>('pdf')
  const [category,    setCategory]    = useState<DocCategory>('brief')
  const [projectId,   setProjectId]   = useState(projects[0]?.id ?? '')
  const [access,      setAccess]      = useState<Role[]>(['admin', 'management'])
  const [size,        setSize]        = useState('')

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    if (objectUrl) URL.revokeObjectURL(objectUrl)
    const url = URL.createObjectURL(f)
    setFile(f)
    setObjectUrl(url)
    setName(f.name)
    setSize(formatFileSize(f.size))
    setFileType(getFileTypeFromName(f.name))
  }

  function toggleRole(r: Role) {
    setAccess((prev) => prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r])
  }

  function canSubmit() { return file !== null && name.trim() && description.trim() && access.length > 0 }

  function handleCreate() {
    if (!canSubmit()) return
    const d: Document = {
      id:          'doc-' + Date.now(),
      name:        name.trim(),
      description: description.trim(),
      fileType,
      category,
      projectId:   projectId || null,
      uploadedBy:  uploaderId,
      uploadedAt:  new Date().toISOString().split('T')[0],
      size:        size || 'Unknown',
      access,
      objectUrl:   objectUrl ?? undefined,
    }
    onCreate(d)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal create-invoice-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>Upload Document</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="ci-grid">
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">File</label>
            <label className="file-upload-zone">
              <input type="file" className="file-upload-input" onChange={handleFileChange} />
              {file ? (
                <span className="file-upload-zone__selected">&#10003; {file.name} &mdash; {formatFileSize(file.size)}</span>
              ) : (
                <span className="file-upload-zone__placeholder">Click to browse or drag &amp; drop</span>
              )}
            </label>
          </div>
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">File Name</label>
            <input className="pay-input" placeholder="Rename file (optional)" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">File Type</label>
            <select className="pay-input" value={fileType} onChange={(e) => setFileType(e.target.value as DocFileType)}>
              <option value="pdf">PDF</option>
              <option value="docx">Word Document</option>
              <option value="xlsx">Spreadsheet</option>
              <option value="png">Image</option>
              <option value="zip">ZIP Archive</option>
              <option value="figma">Figma File</option>
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Category</label>
            <select className="pay-input" value={category} onChange={(e) => setCategory(e.target.value as DocCategory)}>
              {(Object.keys(categoryLabels) as DocCategory[]).map((c) => (
                <option key={c} value={c}>{categoryLabels[c]}</option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Project (optional)</label>
            <select className="pay-input" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              <option value="">— None —</option>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.name.split(' ').slice(0, 4).join(' ')}</option>)}
            </select>
          </div>
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">Description</label>
            <textarea
              className="pay-input"
              rows={3}
              placeholder="What does this document contain?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>

        <div className="np-team">
          <label className="settings-label">Access — who can see this file</label>
          <div className="doc-access-grid">
            {ALL_ROLES.map((r) => {
              const sel = access.includes(r)
              return (
                <button
                  key={r}
                  type="button"
                  className={`doc-access-btn${sel ? ' doc-access-btn--on' : ''}`}
                  onClick={() => toggleRole(r)}
                >
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                  {sel && <span> &#10003;</span>}
                </button>
              )
            })}
          </div>
        </div>

        <div className="approval-modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleCreate} disabled={!canSubmit()}>
            Upload Document
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

// ─── Doc Row ──────────────────────────────────────────────────

function DocRow({ doc }: { doc: Document }) {
  const project  = projects.find((p) => p.id === doc.projectId)
  const uploader = users.find((u) => u.id === doc.uploadedBy)
  const catColor = categoryColors[doc.category]
  const ftColor  = fileTypeColor[doc.fileType]

  return (
    <div className="doc-row glass">
      <div className="doc-row__icon" style={{ background: ftColor + '20', color: ftColor, borderColor: ftColor + '40' }}>
        {fileTypeIcon[doc.fileType]}
      </div>
      <div className="doc-row__info">
        <strong className="doc-row__name">{doc.name}</strong>
        <p className="doc-row__desc">{doc.description}</p>
        <div className="doc-row__meta">
          <span
            className="office-status-badge"
            style={{ color: catColor, borderColor: catColor + '40', background: catColor + '15', fontSize: '0.7rem' }}
          >
            {categoryLabels[doc.category]}
          </span>
          {project && <span>{project.name.split(' ').slice(0, 3).join(' ')}</span>}
          <span>By {uploader?.name.split(' ')[0]}</span>
          <span>{doc.uploadedAt}</span>
          <span>{doc.size}</span>
        </div>
      </div>
      {doc.objectUrl ? (
        <a
          href={doc.objectUrl}
          download={doc.name}
          className="doc-row__download btn btn--ghost"
          onClick={(e) => e.stopPropagation()}
        >
          &#8595; Download
        </a>
      ) : (
        <span className="doc-row__download btn btn--ghost" style={{ opacity: 0.35, cursor: 'default' }}>
          &#8595; No file
        </span>
      )}
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────

export function OfficeDocuments() {
  const { currentUser } = useOffice()
  const [allDocs,  setAllDocs]  = useState<Document[]>(seedDocs)
  const [category, setCategory] = useState<DocCategory | 'all'>('all')
  const [search,   setSearch]   = useState('')
  const [showUpload, setShowUpload] = useState(false)

  if (!currentUser) return null

  const canUpload = currentUser.role === 'admin' || currentUser.role === 'management'
  const accessible = allDocs.filter((d) => d.access.includes(currentUser.role))

  const filtered = accessible.filter((d) => {
    const matchCat    = category === 'all' || d.category === category
    const matchSearch = search === '' ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase()) ||
      categoryLabels[d.category].toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const categoryCounts = (Object.keys(categoryLabels) as DocCategory[]).map((c) => ({
    id:    c,
    label: categoryLabels[c],
    count: accessible.filter((d) => d.category === c).length,
    color: categoryColors[c],
  })).filter((c) => c.count > 0)

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Documents</h1>
          <p className="office-page-subtitle">Contracts, briefs, designs, and reports — all in one place.</p>
        </div>
        {canUpload && (
          <button type="button" className="btn btn--primary" onClick={() => setShowUpload(true)}>
            + Upload File
          </button>
        )}
      </div>

      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>{accessible.length}</span>
          <span className="office-stat-card__label">Accessible Files</span>
        </div>
        {categoryCounts.map((c) => (
          <div key={c.id} className="office-stat-card glass">
            <span className="office-stat-card__value" style={{ color: c.color }}>{c.count}</span>
            <span className="office-stat-card__label">{c.label}s</span>
          </div>
        ))}
      </div>

      <div className="team-filters">
        <input
          className="pay-input team-search"
          placeholder="Search documents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="blog-filters" style={{ marginBottom: 20 }}>
        <button
          type="button"
          className={`portfolio-filter-btn${category === 'all' ? ' portfolio-filter-btn--active' : ''}`}
          onClick={() => setCategory('all')}
        >
          All ({accessible.length})
        </button>
        {categoryCounts.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`portfolio-filter-btn${category === c.id ? ' portfolio-filter-btn--active' : ''}`}
            onClick={() => setCategory(c.id)}
          >
            {c.label} ({c.count})
          </button>
        ))}
      </div>

      <div className="doc-list">
        {filtered.map((doc) => <DocRow key={doc.id} doc={doc} />)}
        {filtered.length === 0 && (
          <div className="portfolio-empty"><p>No documents match your search.</p></div>
        )}
      </div>

      {showUpload && (
        <UploadDocModal
          uploaderId={currentUser.id}
          onClose={() => setShowUpload(false)}
          onCreate={(d) => setAllDocs((prev) => [d, ...prev])}
        />
      )}
    </div>
  )
}
