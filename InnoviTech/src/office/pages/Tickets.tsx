import { useState } from 'react'
import { useOffice } from '../context'
import { tickets, clients, projects, users, type Ticket, type TicketStatus, type TicketPriority, type Role } from '../data'

const STAFF_ROLES: Role[] = ['admin', 'management', 'developer', 'designer', 'finance']

const statusConfig: Record<TicketStatus, { label: string; color: string }> = {
  open:        { label: 'Open',        color: '#06b6d4' },
  in_progress: { label: 'In Progress', color: '#f59e0b' },
  resolved:    { label: 'Resolved',    color: '#10b981' },
  closed:      { label: 'Closed',      color: '#6b7280' },
}

const priorityColor: Record<string, string> = {
  low:    '#10b981',
  medium: '#f59e0b',
  high:   '#ef4444',
  urgent: '#8b5cf6',
}

function TicketDetail({
  ticket,
  onClose,
  onUpdate,
  onReply,
}: {
  ticket: Ticket
  onClose: () => void
  onUpdate: (id: string, changes: Partial<Ticket>) => void
  onReply: (ticketId: string, reply: { id: string; senderId: string; message: string; time: string; isStaff: boolean }) => void
}) {
  const { currentUser } = useOffice()
  const [reply, setReply] = useState('')
  const [allReplies, setAllReplies] = useState(ticket.replies)
  const [status,   setStatusLocal]   = useState<TicketStatus>(ticket.status)
  const [priority, setPriorityLocal] = useState<TicketPriority>(ticket.priority)

  if (!currentUser) return null
  const isStaff = currentUser.role !== 'client'

  function sendReply() {
    if (!reply.trim()) return
    const r = {
      id:      'r-' + Date.now(),
      senderId: currentUser!.id,
      message: reply.trim(),
      time:    new Date().toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' }),
      isStaff: currentUser!.role !== 'client',
    }
    setAllReplies((prev) => [...prev, r])
    onReply(ticket.id, r)
    setReply('')
  }

  function handleStatusChange(val: TicketStatus) {
    setStatusLocal(val)
    onUpdate(ticket.id, { status: val })
  }

  function handlePriorityChange(val: TicketPriority) {
    setPriorityLocal(val)
    onUpdate(ticket.id, { priority: val })
  }

  const project = projects.find((p) => p.id === ticket.projectId)
  const cfg  = statusConfig[status]
  const pcfg = priorityColor[priority]

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal ticket-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{ticket.number}</span>
            <h2 style={{ marginTop: '4px' }}>{ticket.title}</h2>
          </div>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>

        <div className="ticket-modal__meta">
          {isStaff ? (
            <>
              <div className="ticket-field">
                <label className="ticket-field__label">Status</label>
                <select
                  className="pay-input ticket-field__select"
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value as TicketStatus)}
                  style={{ color: cfg.color }}
                >
                  {(Object.keys(statusConfig) as TicketStatus[]).map((s) => (
                    <option key={s} value={s}>{statusConfig[s].label}</option>
                  ))}
                </select>
              </div>
              <div className="ticket-field">
                <label className="ticket-field__label">Priority</label>
                <select
                  className="pay-input ticket-field__select"
                  value={priority}
                  onChange={(e) => handlePriorityChange(e.target.value as TicketPriority)}
                  style={{ color: priorityColor[priority] }}
                >
                  {(['low','medium','high','urgent'] as TicketPriority[]).map((p) => (
                    <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                  ))}
                </select>
              </div>
            </>
          ) : (
            <>
              <span className="office-status-badge" style={{ color: cfg.color, borderColor: cfg.color + '40', background: cfg.color + '15' }}>
                {cfg.label}
              </span>
              <span className="office-status-badge" style={{ color: pcfg, borderColor: pcfg + '40', background: pcfg + '15' }}>
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </span>
            </>
          )}
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{ticket.category}</span>
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
            Project: <strong>{project?.name.split(' ').slice(0, 3).join(' ')}</strong>
          </span>
        </div>

        <div className="ticket-modal__thread">
          {allReplies.map((r) => {
            const sender = users.find((u) => u.id === r.senderId)
            return (
              <div key={r.id} className={`ticket-reply${r.isStaff ? ' ticket-reply--staff' : ' ticket-reply--client'}`}>
                <div className="ticket-reply__header">
                  <div className="ticket-reply__avatar" style={{ background: r.isStaff ? 'linear-gradient(135deg,#06b6d4,#8b5cf6)' : '#10b981' }}>
                    {sender?.initials ?? '?'}
                  </div>
                  <div>
                    <strong>{sender?.name ?? 'Unknown'}</strong>
                    <span className="ticket-reply__tag">{r.isStaff ? 'Staff' : 'Client'}</span>
                  </div>
                  <span className="ticket-reply__time">{r.time}</span>
                </div>
                <p className="ticket-reply__message">{r.message}</p>
              </div>
            )
          })}
        </div>

        <div className="ticket-modal__compose">
          <textarea
            className="approval-modal__textarea"
            rows={3}
            placeholder="Write a reply..."
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          <div className="approval-modal__actions">
            <button type="button" className="btn btn--primary" onClick={sendReply} disabled={!reply.trim()}>
              Send Reply
            </button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

type NewTicketForm = { title: string; description: string; priority: string; category: string }
const emptyForm: NewTicketForm = { title: '', description: '', priority: 'medium', category: 'General Inquiry' }

export function OfficeTickets() {
  const { currentUser, addNotification } = useOffice()
  const [allTickets, setAllTickets] = useState<Ticket[]>(tickets)
  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null)
  const [showNewForm, setShowNewForm] = useState(false)
  const [form, setForm] = useState<NewTicketForm>(emptyForm)
  const [filter, setFilter] = useState<TicketStatus | 'all'>('all')

  if (!currentUser) return null

  const isClient = currentUser.role === 'client'
  const myClient = isClient ? clients.find((c) => c.clientUserId === currentUser.id) : null
  const myClientId = myClient?.id ?? ''
  const visible  = isClient ? allTickets.filter((t) => t.clientId === myClientId) : allTickets
  const filtered = filter === 'all' ? visible : visible.filter((t) => t.status === filter)

  function submitTicket() {
    if (!form.title.trim() || !form.description.trim()) return
    const num = 'TKT-' + String(allTickets.length + 1).padStart(3, '0')
    const myProjectId = myClient?.projectIds[0] ?? (projects[0]?.id ?? 'p1')
    const t: Ticket = {
      id:          'tkt-' + Date.now(),
      number:      num,
      title:       form.title,
      description: form.description,
      clientId:    isClient ? myClientId : (clients[0]?.id ?? ''),
      projectId:   myProjectId,
      status:      'open',
      priority:    form.priority as Ticket['priority'],
      createdAt:   new Date().toISOString().split('T')[0],
      updatedAt:   new Date().toISOString().split('T')[0],
      category:    form.category,
      replies: [{
        id:       'r-' + Date.now(),
        senderId: currentUser!.id,
        message:  form.description,
        time:     new Date().toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' }),
        isStaff:  false,
      }],
    }
    setAllTickets((prev) => [t, ...prev])
    // notify all staff about new ticket
    users
      .filter((u) => STAFF_ROLES.includes(u.role as Role))
      .forEach((u) => {
        addNotification({
          userId: u.id,
          type:   'ticket',
          title:  'New ticket: ' + form.title,
          body:   form.category + ' — ' + form.priority + ' priority',
          time:   'just now',
          read:   false,
          link:   '/office/tickets',
        })
      })
    setForm(emptyForm)
    setShowNewForm(false)
  }

  const filters: { id: TicketStatus | 'all'; label: string }[] = [
    { id: 'all',        label: 'All' },
    { id: 'open',       label: 'Open' },
    { id: 'in_progress',label: 'In Progress' },
    { id: 'resolved',   label: 'Resolved' },
    { id: 'closed',     label: 'Closed' },
  ]

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Support Tickets</h1>
          <p className="office-page-subtitle">
            {isClient ? 'Raise issues or change requests — we respond within 24 hours.' : 'Manage all client support requests.'}
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => setShowNewForm(true)}>
          + New Ticket
        </button>
      </div>

      <div className="office-stats-row">
        {(['open','in_progress','resolved','closed'] as TicketStatus[]).map((s) => {
          const count = visible.filter((t) => t.status === s).length
          const cfg = statusConfig[s]
          return (
            <div key={s} className="office-stat-card glass">
              <span className="office-stat-card__value" style={{ color: cfg.color }}>{count}</span>
              <span className="office-stat-card__label">{cfg.label}</span>
            </div>
          )
        })}
      </div>

      <div className="blog-filters">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`portfolio-filter-btn${filter === f.id ? ' portfolio-filter-btn--active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="tickets-list">
        {filtered.map((t) => {
          const cfg = statusConfig[t.status]
          const client = clients.find((c) => c.id === t.clientId)
          return (
            <button
              key={t.id}
              type="button"
              className="ticket-row glass"
              onClick={() => setActiveTicket(t)}
            >
              <div className="ticket-row__priority" style={{ background: priorityColor[t.priority] }} title={t.priority} />
              <div className="ticket-row__info">
                <div className="ticket-row__header">
                  <span className="ticket-row__number">{t.number}</span>
                  <strong className="ticket-row__title">{t.title}</strong>
                </div>
                <div className="ticket-row__meta">
                  <span>{t.category}</span>
                  <span>{client?.company}</span>
                  <span>{t.createdAt}</span>
                  <span>{t.replies.length} repl{t.replies.length === 1 ? 'y' : 'ies'}</span>
                </div>
              </div>
              <span
                className="office-status-badge"
                style={{ color: cfg.color, borderColor: cfg.color + '40', background: cfg.color + '15' }}
              >
                {cfg.label}
              </span>
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div className="portfolio-empty"><p>No tickets in this category.</p></div>
        )}
      </div>

      {activeTicket && (
        <TicketDetail
          ticket={allTickets.find((t) => t.id === activeTicket.id) ?? activeTicket}
          onClose={() => setActiveTicket(null)}
          onUpdate={(id, changes) =>
            setAllTickets((prev) => prev.map((t) => t.id === id ? { ...t, ...changes } : t))
          }
          onReply={(ticketId, r) => {
            setAllTickets((prev) => prev.map((t) => t.id === ticketId ? { ...t, replies: [...t.replies, r] } : t))
            // if staff replied, notify the client; if client replied, notify staff
            const tkt = allTickets.find((t) => t.id === ticketId)
            if (!tkt || !currentUser) return
            if (r.isStaff) {
              // find the client user for this ticket
              const clientUser = users.find((u) => u.role === 'client')
              if (clientUser) {
                addNotification({
                  userId: clientUser.id,
                  type:   'ticket',
                  title:  'Staff replied to ' + tkt.number,
                  body:   r.message.slice(0, 60) + (r.message.length > 60 ? '...' : ''),
                  time:   'just now',
                  read:   false,
                  link:   '/office/tickets',
                })
              }
            } else {
              // client replied — notify staff
              users.filter((u) => STAFF_ROLES.includes(u.role as Role)).forEach((u) => {
                addNotification({
                  userId: u.id,
                  type:   'ticket',
                  title:  'Client replied on ' + tkt.number,
                  body:   r.message.slice(0, 60) + (r.message.length > 60 ? '...' : ''),
                  time:   'just now',
                  read:   false,
                  link:   '/office/tickets',
                })
              })
            }
          }}
        />
      )}

      {showNewForm && (
        <div className="approval-modal-overlay" onClick={() => setShowNewForm(false)}>
          <div className="approval-modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="approval-modal__header">
              <h2>New Support Ticket</h2>
              <button type="button" className="client-detail__close" onClick={() => setShowNewForm(false)}>&times;</button>
            </div>
            <div className="new-ticket-form">
              <div className="form-row">
                <label>Title</label>
                <input className="pay-input" placeholder="Briefly describe the issue..." value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-row">
                <label>Category</label>
                <select className="pay-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {['Bug Report', 'Change Request', 'General Inquiry', 'Urgent Issue'].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <label>Priority</label>
                <select className="pay-input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                  {['low','medium','high','urgent'].map((p) => (
                    <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <label>Description</label>
                <textarea
                  className="approval-modal__textarea"
                  rows={5}
                  placeholder="Describe the issue in detail..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div className="approval-modal__actions">
                <button type="button" className="btn btn--primary" onClick={submitTicket} disabled={!form.title || !form.description}>
                  Submit Ticket
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setShowNewForm(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
