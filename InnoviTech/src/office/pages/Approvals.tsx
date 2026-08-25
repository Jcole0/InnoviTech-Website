import { useState } from 'react'
import { useOffice } from '../context'
import { designFiles, projects, users, clients, type DesignFile, type ApprovalStatus } from '../data'


const fileTypeAccent: Record<DesignFile['fileType'], string> = {
  mockup:    'rgba(6,182,212,0.25)',
  prototype: 'rgba(139,92,246,0.25)',
  asset:     'rgba(245,158,11,0.25)',
  document:  'rgba(16,185,129,0.25)',
}

const fileTypeIcon: Record<DesignFile['fileType'], string> = {
  mockup:    '◈',
  prototype: '◎',
  asset:     '▣',
  document:  '▭',
}

function formatDesignFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function UploadDesignModal({
  onClose,
  onCreate,
  uploaderId,
}: {
  onClose: () => void
  onCreate: (f: DesignFile) => void
  uploaderId: string
}) {
  const [file,        setFile]        = useState<File | null>(null)
  const [objectUrl,   setObjectUrl]   = useState<string | null>(null)
  const [title,       setTitle]       = useState('')
  const [description, setDescription] = useState('')
  const [projectId,   setProjectId]   = useState(projects[0]?.id ?? '')
  const [fileType,    setFileType]    = useState<DesignFile['fileType']>('mockup')

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    if (objectUrl) URL.revokeObjectURL(objectUrl)
    setFile(f)
    setObjectUrl(URL.createObjectURL(f))
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, ''))
  }

  function canSubmit() { return file !== null && title.trim() && description.trim() && projectId }

  function handleCreate() {
    if (!canSubmit()) return
    const f: DesignFile = {
      id:            'df-' + Date.now(),
      projectId,
      title:         title.trim(),
      description:   description.trim(),
      uploadedBy:    uploaderId,
      uploadedAt:    new Date().toISOString().split('T')[0],
      fileType,
      status:        'pending',
      version:       1,
      clientComment: '',
      icon:          fileTypeIcon[fileType],
      accent:        fileTypeAccent[fileType],
      objectUrl:     objectUrl ?? undefined,
      fileName:      file?.name,
    }
    onCreate(f)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>Upload Design File</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="new-ticket-form">
          <div className="form-row">
            <label className="settings-label">File</label>
            <label className="file-upload-zone">
              <input type="file" className="file-upload-input" onChange={handleFileChange} />
              {file ? (
                <span className="file-upload-zone__selected">&#10003; {file.name} &mdash; {formatDesignFileSize(file.size)}</span>
              ) : (
                <span className="file-upload-zone__placeholder">Click to browse or drag &amp; drop</span>
              )}
            </label>
          </div>
          <div className="form-row">
            <label className="settings-label">Title</label>
            <input className="pay-input" placeholder="e.g. Dashboard Mockup v1" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Project</label>
            <select className="pay-input" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.name.split(' ').slice(0, 4).join(' ')}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">File Type</label>
            <select className="pay-input" value={fileType} onChange={(e) => setFileType(e.target.value as DesignFile['fileType'])}>
              <option value="mockup">UI Mockup</option>
              <option value="prototype">Prototype</option>
              <option value="asset">Asset Package</option>
              <option value="document">Document</option>
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Description</label>
            <textarea
              className="approval-modal__textarea"
              rows={4}
              placeholder="Describe what this file contains and any notes for the client..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
        <div className="approval-modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleCreate} disabled={!canSubmit()}>
            Upload for Review
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

const statusConfig: Record<ApprovalStatus, { label: string; color: string }> = {
  pending:  { label: 'Awaiting Review', color: '#f59e0b' },
  approved: { label: 'Approved',        color: '#10b981' },
  revision: { label: 'Revision Needed', color: '#ef4444' },
}

const fileTypeLabel: Record<DesignFile['fileType'], string> = {
  mockup:    'UI Mockup',
  prototype: 'Prototype',
  asset:     'Asset Package',
  document:  'Document',
}

function getProject(id: string) {
  return projects.find((p) => p.id === id)
}

function getUser(id: string) {
  return users.find((u) => u.id === id)
}

export function OfficeApprovals() {
  const { currentUser, addNotification } = useOffice()
  const [files, setFiles] = useState<DesignFile[]>(designFiles)
  const [activeFile, setActiveFile] = useState<DesignFile | null>(null)
  const [comment, setComment] = useState('')
  const [filterStatus, setFilterStatus] = useState<ApprovalStatus | 'all'>('all')
  const [showUpload, setShowUpload] = useState(false)

  if (!currentUser) return null

  const isClient = currentUser.role === 'client'
  const myClient = isClient ? clients.find((c) => c.clientUserId === currentUser.id) : null
  const myProjectIds = myClient?.projectIds ?? []

  const visible = isClient
    ? files.filter((f) => myProjectIds.includes(f.projectId))
    : files

  const filtered =
    filterStatus === 'all' ? visible : visible.filter((f) => f.status === filterStatus)

  function handleApprove(fileId: string) {
    const f = files.find((x) => x.id === fileId)
    setFiles((prev) =>
      prev.map((x) => x.id === fileId ? { ...x, status: 'approved', clientComment: comment || 'Approved.' } : x),
    )
    // notify the uploader
    if (f) {
      addNotification({
        userId: f.uploadedBy,
        type:   'approval',
        title:  'Design approved: ' + f.title,
        body:   comment || 'Client approved this file.',
        time:   'just now',
        read:   false,
        link:   '/office/approvals',
      })
    }
    setActiveFile(null)
    setComment('')
  }

  function handleRevision(fileId: string) {
    if (!comment.trim()) return
    const f = files.find((x) => x.id === fileId)
    setFiles((prev) =>
      prev.map((x) => x.id === fileId ? { ...x, status: 'revision', clientComment: comment } : x),
    )
    // notify the uploader
    if (f) {
      addNotification({
        userId: f.uploadedBy,
        type:   'approval',
        title:  'Revision requested: ' + f.title,
        body:   comment.slice(0, 70),
        time:   'just now',
        read:   false,
        link:   '/office/approvals',
      })
    }
    setActiveFile(null)
    setComment('')
  }

  const pending  = visible.filter((f) => f.status === 'pending').length
  const approved = visible.filter((f) => f.status === 'approved').length
  const revision = visible.filter((f) => f.status === 'revision').length

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Design Approvals</h1>
          <p className="office-page-subtitle">
            {isClient
              ? 'Review and approve design files from the InoviTech team.'
              : 'Track all design files awaiting client approval.'}
          </p>
        </div>
        {!isClient && (
          <button type="button" className="btn btn--primary" onClick={() => setShowUpload(true)}>
            + Upload Design
          </button>
        )}
      </div>

      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#f59e0b' }}>{pending}</span>
          <span className="office-stat-card__label">Awaiting Review</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>{approved}</span>
          <span className="office-stat-card__label">Approved</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#ef4444' }}>{revision}</span>
          <span className="office-stat-card__label">Needs Revision</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#8b5cf6' }}>{visible.length}</span>
          <span className="office-stat-card__label">Total Files</span>
        </div>
      </div>

      <div className="approval-filters">
        {(['all', 'pending', 'approved', 'revision'] as const).map((s) => (
          <button
            key={s}
            type="button"
            className={`portfolio-filter-btn${filterStatus === s ? ' portfolio-filter-btn--active' : ''}`}
            onClick={() => setFilterStatus(s)}
          >
            {s === 'all' ? 'All' : statusConfig[s]?.label ?? s}
          </button>
        ))}
      </div>

      <div className="approval-grid">
        {filtered.map((file) => {
          const project = getProject(file.projectId)
          const uploader = getUser(file.uploadedBy)
          const cfg = statusConfig[file.status]
          return (
            <div key={file.id} className="approval-card glass">
              <div
                className="approval-card__thumb"
                style={{ background: `linear-gradient(135deg, ${file.accent}, rgba(139,92,246,0.15))` }}
              >
                <span className="approval-card__icon">{file.icon}</span>
                <span className="approval-card__type">{fileTypeLabel[file.fileType]}</span>
                <span
                  className="approval-card__version"
                  style={{ background: cfg.color + '22', color: cfg.color, border: '1px solid ' + cfg.color + '44' }}
                >
                  v{file.version}
                </span>
              </div>

              <div className="approval-card__body">
                <div className="approval-card__header">
                  <h3>{file.title}</h3>
                  <span
                    className="office-status-badge"
                    style={{ color: cfg.color, borderColor: cfg.color + '40', background: cfg.color + '15' }}
                  >
                    {cfg.label}
                  </span>
                </div>

                <p className="approval-card__desc">{file.description}</p>

                <div className="approval-card__meta">
                  <span>Project: <strong>{project?.name.split(' ').slice(0, 2).join(' ')}</strong></span>
                  <span>By: <strong>{uploader?.name.split(' ')[0]}</strong></span>
                  <span>{file.uploadedAt}</span>
                </div>

                {file.clientComment && (
                  <div className={`approval-card__comment approval-card__comment--${file.status}`}>
                    <span className="approval-card__comment-label">
                      {file.status === 'approved' ? 'Client feedback:' : 'Revision request:'}
                    </span>
                    <p>{file.clientComment}</p>
                  </div>
                )}

                <div className="approval-card__actions">
                  {file.objectUrl && (
                    <a
                      href={file.objectUrl}
                      download={file.fileName ?? file.title}
                      className="btn btn--ghost approval-card__download"
                      onClick={(e) => e.stopPropagation()}
                    >
                      &#8595; Download
                    </a>
                  )}
                  {file.status === 'pending' && isClient && (
                    <button
                      type="button"
                      className="btn btn--secondary approval-card__review-btn"
                      onClick={() => { setActiveFile(file); setComment('') }}
                    >
                      Review &amp; Respond
                    </button>
                  )}
                  {file.status !== 'pending' && isClient && (
                    <button
                      type="button"
                      className="btn btn--ghost approval-card__review-btn"
                      onClick={() => { setActiveFile(file); setComment(file.clientComment) }}
                    >
                      Update Response
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="portfolio-empty">
          <p>No design files in this category yet.</p>
        </div>
      )}

      {activeFile && (
        <div className="approval-modal-overlay" onClick={() => setActiveFile(null)}>
          <div className="approval-modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="approval-modal__header">
              <h2>{activeFile.title}</h2>
              <button
                type="button"
                className="client-detail__close"
                onClick={() => setActiveFile(null)}
              >
                &times;
              </button>
            </div>

            <p className="approval-modal__desc">{activeFile.description}</p>

            <div className="approval-modal__preview">
              <div
                className="approval-modal__preview-box"
                style={{ background: `linear-gradient(135deg, ${activeFile.accent}, rgba(139,92,246,0.15))` }}
              >
                <span style={{ fontSize: '5rem' }}>{activeFile.icon}</span>
                <span className="approval-modal__preview-label">
                  {fileTypeLabel[activeFile.fileType]} &mdash; v{activeFile.version}
                </span>
              </div>
            </div>

            <div className="approval-modal__comment-section">
              <label className="approval-modal__label">
                Your feedback (required for revision request):
              </label>
              <textarea
                className="approval-modal__textarea"
                rows={4}
                placeholder="Leave a comment for the team..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>

            <div className="approval-modal__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => handleApprove(activeFile.id)}
              >
                Approve Design
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                style={{ borderColor: '#ef444440', color: '#ef4444' }}
                onClick={() => handleRevision(activeFile.id)}
                disabled={!comment.trim()}
              >
                Request Revision
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setActiveFile(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showUpload && currentUser && (
        <UploadDesignModal
          uploaderId={currentUser.id}
          onClose={() => setShowUpload(false)}
          onCreate={(f) => {
            setFiles((prev) => [f, ...prev])
            // notify all clients about the new design awaiting review
            users.filter((u) => u.role === 'client').forEach((u) => {
              addNotification({
                userId: u.id,
                type:   'approval',
                title:  'Design ready for review',
                body:   f.title + ' is awaiting your approval.',
                time:   'just now',
                read:   false,
                link:   '/office/approvals',
              })
            })
          }}
        />
      )}
    </div>
  )
}
