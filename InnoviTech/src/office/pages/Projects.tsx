import { useState } from 'react'
import { useOffice } from '../context'
import { projects as seedProjects, clients as seedClients, users, type Project, type ProjectStatus, type Task, type TaskStatus, type Client } from '../data'

const statusColor: Record<string, string> = {
  planning: '#f59e0b',
  active:   '#06b6d4',
  review:   '#8b5cf6',
  complete: '#10b981',
}

const priorityColor: Record<string, string> = {
  low:    '#10b981',
  medium: '#f59e0b',
  high:   '#ef4444',
}

const columns: { id: TaskStatus; label: string }[] = [
  { id: 'backlog',    label: 'Backlog' },
  { id: 'inprogress', label: 'In Progress' },
  { id: 'review',     label: 'Review' },
  { id: 'done',       label: 'Done' },
]

const nextStatus: Record<TaskStatus, TaskStatus | null> = {
  backlog:    'inprogress',
  inprogress: 'review',
  review:     'done',
  done:       null,
}

function getAssignee(id: string) {
  return users.find((u) => u.id === id)
}

// ─── Kanban Board ──────────────────────────────────────────────────────────────

function KanbanBoard({ project, canManage }: { project: Project; canManage: boolean }) {
  const [tasks, setTasks]           = useState<Task[]>(project.tasks)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTitle, setNewTitle]     = useState('')
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium')

  function moveTask(taskId: string) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t
        const next = nextStatus[t.status]
        return next ? { ...t, status: next } : t
      }),
    )
  }

  function addTask() {
    if (!newTitle.trim()) return
    const task: Task = {
      id:          'new-' + Date.now(),
      title:       newTitle.trim(),
      description: '',
      status:      'backlog',
      priority:    newPriority,
      assigneeId:  'u1',
      projectId:   project.id,
      dueDate:     '',
      tags:        [],
    }
    setTasks((prev) => [...prev, task])
    setNewTitle('')
    setShowAddForm(false)
  }

  return (
    <div className="kanban">
      {canManage && (
        <div className="kanban__toolbar">
          <button
            type="button"
            className="btn btn--primary kanban__add-btn"
            onClick={() => setShowAddForm((o) => !o)}
          >
            + Add Task
          </button>
        </div>
      )}

      {canManage && showAddForm && (
        <div className="kanban__add-form glass">
          <input
            className="kanban__add-input"
            placeholder="Task title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            autoFocus
          />
          <select
            className="kanban__add-select"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value as 'low' | 'medium' | 'high')}
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <div className="kanban__add-actions">
            <button type="button" className="btn btn--primary" onClick={addTask}>Add</button>
            <button type="button" className="btn btn--ghost" onClick={() => setShowAddForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="kanban__board">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id)
          return (
            <div key={col.id} className="kanban__column">
              <div className="kanban__column-header">
                <span className="kanban__column-title">{col.label}</span>
                <span className="kanban__column-count">{colTasks.length}</span>
              </div>
              <div className="kanban__cards">
                {colTasks.map((task) => {
                  const assignee = getAssignee(task.assigneeId)
                  return (
                    <div key={task.id} className="kanban__card glass">
                      <div className="kanban__card-header">
                        <span
                          className="kanban__priority"
                          style={{ background: priorityColor[task.priority] }}
                          title={task.priority + ' priority'}
                        />
                        <div className="kanban__card-tags">
                          {task.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="kanban__tag">{tag}</span>
                          ))}
                        </div>
                      </div>
                      <p className="kanban__card-title">{task.title}</p>
                      {task.description && (
                        <p className="kanban__card-desc">{task.description}</p>
                      )}
                      <div className="kanban__card-footer">
                        {assignee && (
                          <span className="kanban__assignee" title={assignee.name}>
                            {assignee.initials}
                          </span>
                        )}
                        {task.dueDate && (
                          <span className="kanban__due">{task.dueDate}</span>
                        )}
                        {nextStatus[task.status] && canManage && (
                          <button
                            type="button"
                            className="kanban__move-btn"
                            onClick={() => moveTask(task.id)}
                            title={'Move to ' + nextStatus[task.status]}
                          >
                            &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })}
                {colTasks.length === 0 && (
                  <div className="kanban__empty">No tasks</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── New Project Modal ─────────────────────────────────────────────────────────

const staff = users.filter((u) => u.role !== 'client')

interface NewProjectModalProps {
  allClients: Client[]
  onClose:    () => void
  onCreate:   (p: Project, newClient?: Client) => void
}

function NewProjectModal({ allClients, onClose, onCreate }: NewProjectModalProps) {
  const [name,           setName]           = useState('')
  const [clientId,       setClientId]       = useState(allClients[0]?.id ?? '')
  const [isNewClient,    setIsNewClient]     = useState(false)
  const [newClientName,  setNewClientName]   = useState('')
  const [description,    setDescription]    = useState('')
  const [status,         setStatus]         = useState<ProjectStatus>('planning')
  const [startDate,      setStartDate]      = useState(new Date().toISOString().split('T')[0])
  const [dueDate,        setDueDate]        = useState('')
  const [budget,         setBudget]         = useState('')
  const [teamIds,        setTeamIds]        = useState<string[]>([])

  function toggleMember(id: string) {
    setTeamIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  const clientOk = isNewClient ? newClientName.trim().length > 0 : Boolean(clientId)

  function canSubmit() {
    return name.trim() && clientOk && dueDate && parseFloat(budget) > 0
  }

  function handleCreate() {
    if (!canSubmit()) return

    let finalClientId = clientId
    let newClientObj: Client | undefined

    if (isNewClient) {
      const words = newClientName.trim().split(' ')
      finalClientId = 'client-' + Date.now()
      newClientObj = {
        id:          finalClientId,
        name:        newClientName.trim(),
        company:     newClientName.trim(),
        email:       '',
        phone:       '',
        initials:    words.map((w) => w[0]?.toUpperCase() ?? '').join('').slice(0, 2),
        projectIds:  [],
        totalPaid:   0,
        status:      'active',
        joinDate:    new Date().toISOString().split('T')[0],
        country:     '',
      }
    }

    const p: Project = {
      id:          'proj-' + Date.now(),
      name:        name.trim(),
      clientId:    finalClientId,
      description: description.trim(),
      status,
      progress:    0,
      startDate,
      dueDate,
      budget:      parseFloat(budget),
      teamIds,
      tasks:       [],
    }
    onCreate(p, newClientObj)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal create-invoice-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>New Project</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>

        <div className="ci-grid">
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">Project Name</label>
            <input
              className="pay-input"
              placeholder="e.g. Brand Refresh 2026"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Client selector */}
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <label className="settings-label" style={{ margin: 0 }}>Client</label>
              <button
                type="button"
                className="btn btn--ghost"
                style={{ fontSize: '0.75rem', padding: '3px 10px' }}
                onClick={() => { setIsNewClient((v) => !v); setNewClientName(''); }}
              >
                {isNewClient ? 'Pick existing' : '+ New client'}
              </button>
            </div>
            {isNewClient ? (
              <input
                className="pay-input"
                placeholder="Enter new client / company name"
                value={newClientName}
                onChange={(e) => setNewClientName(e.target.value)}
                autoFocus
              />
            ) : (
              <select className="pay-input" value={clientId} onChange={(e) => setClientId(e.target.value)}>
                {allClients.map((c) => (
                  <option key={c.id} value={c.id}>{c.company || c.name}</option>
                ))}
              </select>
            )}
          </div>

          <div className="form-row">
            <label className="settings-label">Status</label>
            <select className="pay-input" value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
              <option value="planning">Planning</option>
              <option value="active">Active</option>
              <option value="review">Review</option>
              <option value="complete">Complete</option>
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Start Date</label>
            <input className="pay-input" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Due Date</label>
            <input className="pay-input" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Budget (USD)</label>
            <input
              className="pay-input"
              type="number"
              min={0}
              placeholder="0"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">Description</label>
            <textarea
              className="pay-input"
              rows={3}
              placeholder="Brief project description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>

        <div className="np-team">
          <label className="settings-label">Team Members</label>
          <div className="np-team__grid">
            {staff.map((u) => {
              const selected = teamIds.includes(u.id)
              return (
                <button
                  key={u.id}
                  type="button"
                  className={`np-team__member${selected ? ' np-team__member--selected' : ''}`}
                  onClick={() => toggleMember(u.id)}
                >
                  <span className="office-team-avatar np-team__avatar">{u.initials}</span>
                  <span className="np-team__name">{u.name}</span>
                  <span className="np-team__role">{u.role}</span>
                  {selected && <span className="np-team__check">&#10003;</span>}
                </button>
              )
            })}
          </div>
        </div>

        <div className="approval-modal__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleCreate}
            disabled={!canSubmit()}
          >
            Create Project
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

// ─── OfficeProjects (page) ─────────────────────────────────────────────────────

export function OfficeProjects() {
  const { currentUser } = useOffice()
  const [allProjects,     setAllProjects]     = useState<Project[]>(seedProjects)
  const [allClients,      setAllClients]      = useState<Client[]>(seedClients)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showCreate,      setShowCreate]      = useState(false)

  if (!currentUser) return null

  const isAdmin      = currentUser.role === 'admin'
  const isManager    = currentUser.role === 'management'
  const canCreate    = isAdmin || isManager
  const canSeeDetails = isAdmin || isManager
  const canManageTasks = isAdmin || isManager

  function handleCreate(p: Project, newClient?: Client) {
    if (newClient) setAllClients((prev) => [...prev, newClient])
    setAllProjects((prev) => [p, ...prev])
  }

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Projects</h1>
          <p className="office-page-subtitle">
            {canCreate ? 'Create, manage, and track all active projects.' : 'View projects and manage your assigned tasks.'}
          </p>
        </div>
        {canCreate && (
          <button type="button" className="btn btn--primary" onClick={() => setShowCreate(true)}>
            + New Project
          </button>
        )}
      </div>

      <div className="office-project-cards">
        {allProjects.map((p) => {
          const client = allClients.find((c) => c.id === p.clientId)
          const team   = p.teamIds.map((id) => users.find((u) => u.id === id)).filter(Boolean)
          const isOpen = selectedProject?.id === p.id

          return (
            <div key={p.id} className={`office-project-card glass${isOpen ? ' office-project-card--open' : ''}`}>
              <div className="office-project-card__top">
                <div className="office-project-card__info">
                  <div className="office-project-card__header">
                    <h3>{p.name}</h3>
                    <span
                      className="office-status-badge"
                      style={{
                        color:       statusColor[p.status],
                        borderColor: statusColor[p.status] + '40',
                        background:  statusColor[p.status] + '15',
                      }}
                    >
                      {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                    </span>
                  </div>
                  <p className="office-project-card__desc">{p.description}</p>
                  <div className="office-project-card__meta">
                    <span>Due: {p.dueDate}</span>
                    {canSeeDetails && (
                      <>
                        <span>Budget: ${p.budget.toLocaleString()}</span>
                        {client && <span>Client: {client.company || client.name}</span>}
                      </>
                    )}
                  </div>
                </div>
                <div className="office-project-card__right">
                  {canSeeDetails && (
                    <div className="office-project-progress">
                      <div className="office-progress-bar">
                        <div
                          className="office-progress-bar__fill"
                          style={{ width: p.progress + '%', background: statusColor[p.status] }}
                        />
                      </div>
                      <span className="office-project-card__percent">{p.progress}%</span>
                    </div>
                  )}
                  <div className="office-project-card__team">
                    {team.map((u) => u && (
                      <span key={u.id} className="office-team-avatar" title={u.name}>
                        {u.initials}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setSelectedProject(isOpen ? null : p)}
                  >
                    {isOpen ? 'Close Board' : 'Open Board'}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="office-project-card__board">
                  <KanbanBoard project={p} canManage={canManageTasks} />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {showCreate && (
        <NewProjectModal
          allClients={allClients}
          onClose={() => setShowCreate(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  )
}
