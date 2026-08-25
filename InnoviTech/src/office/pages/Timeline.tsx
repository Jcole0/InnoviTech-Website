import { useState } from 'react'
import { useOffice } from '../context'
import { milestones, projects, clients, type Milestone } from '../data'

const statusConfig: Record<Milestone['status'], { label: string; color: string; bg: string }> = {
  complete: { label: 'Complete',  color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  active:   { label: 'In Progress', color: '#06b6d4', bg: 'rgba(6,182,212,0.12)'  },
  upcoming: { label: 'Upcoming',  color: '#6b7280', bg: 'rgba(107,114,128,0.08)' },
}

export function OfficeTimeline() {
  const { currentUser } = useOffice()

  if (!currentUser) return null

  const isClient = currentUser.role === 'client'
  const myClient = isClient ? clients.find((c) => c.clientUserId === currentUser.id) : null
  const myProjectIds = myClient?.projectIds ?? []

  const availableProjects = isClient
    ? projects.filter((p) => myProjectIds.includes(p.id))
    : projects

  const defaultProjectId = availableProjects[0]?.id ?? 'p1'
  const [selectedProjectId, setSelectedProjectId] = useState(defaultProjectId)

  const projectMilestones = milestones.filter((m) => m.projectId === selectedProjectId)
  const project = projects.find((p) => p.id === selectedProjectId)

  const complete  = projectMilestones.filter((m) => m.status === 'complete').length
  const total     = projectMilestones.length
  const progress  = total > 0 ? Math.round((complete / total) * 100) : 0

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Project Timeline</h1>
          <p className="office-page-subtitle">
            Visual milestone tracker — see what has been done and what is coming next.
          </p>
        </div>
      </div>

      <div className="timeline-project-tabs">
        {availableProjects.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`office-tab${selectedProjectId === p.id ? ' office-tab--active' : ''}`}
            onClick={() => setSelectedProjectId(p.id)}
          >
            {p.name.split(' ').slice(0, 2).join(' ')}
          </button>
        ))}
      </div>

      {project && (
        <div className="timeline-header glass">
          <div className="timeline-header__info">
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </div>
          <div className="timeline-header__stats">
            <div className="timeline-header__stat">
              <span style={{ color: '#10b981', fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700 }}>
                {complete}/{total}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Milestones Done</span>
            </div>
            <div className="timeline-header__progress-wrap">
              <div className="office-progress-bar timeline-header__progress-bar">
                <div
                  className="office-progress-bar__fill"
                  style={{ width: progress + '%', background: 'linear-gradient(90deg,#06b6d4,#8b5cf6)' }}
                />
              </div>
              <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>{progress}%</span>
            </div>
            <div className="timeline-header__dates">
              <span>Start: <strong>{project.startDate}</strong></span>
              <span>Due: <strong>{project.dueDate}</strong></span>
            </div>
          </div>
        </div>
      )}

      <div className="timeline-track">
        {projectMilestones.map((ms, i) => {
          const cfg = statusConfig[ms.status]
          const isLast = i === projectMilestones.length - 1
          return (
            <div key={ms.id} className={`timeline-item${isLast ? '' : ''}`}>
              <div className="timeline-item__spine">
                <div
                  className="timeline-item__dot"
                  style={{ background: cfg.color, boxShadow: ms.status === 'active' ? '0 0 12px ' + cfg.color : 'none' }}
                >
                  {ms.status === 'complete' && <span>&#10003;</span>}
                  {ms.status === 'active' && <span className="timeline-pulse" />}
                </div>
                {!isLast && (
                  <div
                    className="timeline-item__line"
                    style={{ background: ms.status === 'complete' ? cfg.color : 'var(--border-subtle)' }}
                  />
                )}
              </div>

              <div className="timeline-item__card glass" style={{ borderColor: ms.status === 'active' ? cfg.color + '60' : undefined }}>
                <div className="timeline-item__card-header">
                  <div>
                    <h3>{ms.title}</h3>
                    <span
                      className="office-status-badge"
                      style={{ color: cfg.color, borderColor: cfg.color + '40', background: cfg.bg }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                  <div className="timeline-item__dates">
                    <span>Due: <strong>{ms.dueDate}</strong></span>
                    {ms.completedDate && (
                      <span style={{ color: '#10b981' }}>Completed: <strong>{ms.completedDate}</strong></span>
                    )}
                  </div>
                </div>

                <p className="timeline-item__desc">{ms.description}</p>

                <div className="timeline-item__deliverables">
                  <span className="timeline-item__deliverables-label">Deliverables:</span>
                  <div className="timeline-item__deliverable-list">
                    {ms.deliverables.map((d) => (
                      <span key={d} className="timeline-item__deliverable">
                        {ms.status === 'complete' ? (
                          <span style={{ color: '#10b981' }}>&#10003;</span>
                        ) : ms.status === 'active' ? (
                          <span style={{ color: '#06b6d4' }}>&#9654;</span>
                        ) : (
                          <span style={{ color: '#6b7280' }}>&#9675;</span>
                        )}
                        {' '}{d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
