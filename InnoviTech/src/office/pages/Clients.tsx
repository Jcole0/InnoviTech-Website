import { useState } from 'react'
import { clients as seedClients, projects, invoices, type Client } from '../data'

const statusColor: Record<string, string> = {
  planning: '#f59e0b',
  active: '#06b6d4',
  review: '#8b5cf6',
  complete: '#10b981',
}

const invStatusColor: Record<string, string> = {
  draft: '#6b7280',
  sent: '#06b6d4',
  paid: '#10b981',
  overdue: '#ef4444',
}

function ClientDetail({ client, onClose }: { client: Client; onClose: () => void }) {
  const clientProjects = projects.filter((p) => client.projectIds.includes(p.id))
  const clientInvoices = invoices.filter((i) => i.clientId === client.id)
  const totalOutstanding = clientInvoices
    .filter((i) => i.status === 'sent' || i.status === 'overdue')
    .reduce((s, i) => s + i.amount, 0)

  return (
    <div className="client-detail glass">
      <div className="client-detail__header">
        <div className="client-detail__avatar">{client.initials}</div>
        <div>
          <h2>{client.name}</h2>
          <p>{client.company} &mdash; {client.country}</p>
        </div>
        <button type="button" className="client-detail__close" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="client-detail__contacts">
        <a href={'mailto:' + client.email}>{client.email}</a>
        <span>{client.phone}</span>
        <span>Client since {client.joinDate}</span>
      </div>

      <div className="client-detail__stats">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>
            ${client.totalPaid.toLocaleString()}
          </span>
          <span className="office-stat-card__label">Total Paid</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#f59e0b' }}>
            ${totalOutstanding.toLocaleString()}
          </span>
          <span className="office-stat-card__label">Outstanding</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>
            {clientProjects.length}
          </span>
          <span className="office-stat-card__label">Projects</span>
        </div>
      </div>

      <h3 className="client-detail__section-title">Projects</h3>
      {clientProjects.map((p) => (
        <div key={p.id} className="office-project-row">
          <div className="office-project-row__info">
            <strong>{p.name}</strong>
            <span
              className="office-status-badge"
              style={{
                color: statusColor[p.status],
                borderColor: statusColor[p.status] + '40',
                background: statusColor[p.status] + '15',
              }}
            >
              {p.status}
            </span>
          </div>
          <div className="office-progress-bar">
            <div
              className="office-progress-bar__fill"
              style={{ width: p.progress + '%', background: statusColor[p.status] }}
            />
          </div>
          <span className="office-project-row__percent">{p.progress}%</span>
        </div>
      ))}

      <h3 className="client-detail__section-title">Invoices</h3>
      <table className="office-table">
        <thead>
          <tr>
            <th>Number</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {clientInvoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.number}</td>
              <td>{inv.date}</td>
              <td>${inv.amount.toLocaleString()}</td>
              <td>
                <span
                  className="office-status-badge"
                  style={{
                    color: invStatusColor[inv.status],
                    borderColor: invStatusColor[inv.status] + '40',
                    background: invStatusColor[inv.status] + '15',
                  }}
                >
                  {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Add Client Modal ─────────────────────────────────────────

function AddClientModal({ onClose, onCreate }: { onClose: () => void; onCreate: (c: Client) => void }) {
  const [name,    setName]    = useState('')
  const [company, setCompany] = useState('')
  const [email,   setEmail]   = useState('')
  const [phone,   setPhone]   = useState('')
  const [country, setCountry] = useState('')
  const [status,  setStatus]  = useState<'active' | 'inactive'>('active')

  function canSubmit() { return name.trim() && company.trim() && email.trim() }

  function handleCreate() {
    if (!canSubmit()) return
    const parts = name.trim().split(' ')
    const initials = (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase()
    const c: Client = {
      id:         'cli-' + Date.now(),
      name:       name.trim(),
      company:    company.trim(),
      email:      email.trim(),
      phone:      phone.trim(),
      country:    country.trim(),
      initials,
      projectIds: [],
      totalPaid:  0,
      status,
      joinDate:   new Date().toISOString().split('T')[0],
    }
    onCreate(c)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal create-invoice-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>Add Client</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="ci-grid">
          <div className="form-row">
            <label className="settings-label">Full Name</label>
            <input className="pay-input" placeholder="e.g. Sarah Johnson" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Company</label>
            <input className="pay-input" placeholder="e.g. Acme Corp" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Email</label>
            <input className="pay-input" type="email" placeholder="client@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Phone</label>
            <input className="pay-input" placeholder="+1 555 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Country</label>
            <input className="pay-input" placeholder="e.g. Nigeria" value={country} onChange={(e) => setCountry(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Status</label>
            <select className="pay-input" value={status} onChange={(e) => setStatus(e.target.value as 'active' | 'inactive')}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
        <div className="approval-modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleCreate} disabled={!canSubmit()}>
            Add Client
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export function OfficeClients() {
  const [allClients,    setAllClients]    = useState<Client[]>(seedClients)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [showAdd,       setShowAdd]       = useState(false)

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Client Portal</h1>
          <p className="office-page-subtitle">Manage client relationships and project visibility.</p>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => setShowAdd(true)}>
          + Add Client
        </button>
      </div>

      <div className="clients-grid">
        {allClients.map((c) => {
          const clientProjects = projects.filter((p) => c.projectIds.includes(p.id))
          const activeCount = clientProjects.filter(
            (p) => p.status !== 'complete',
          ).length
          return (
            <button
              key={c.id}
              type="button"
              className="client-card glass"
              onClick={() => setSelectedClient(c)}
            >
              <div className="client-card__avatar">{c.initials}</div>
              <div className="client-card__info">
                <strong>{c.name}</strong>
                <span>{c.company}</span>
                <span className="client-card__country">{c.country}</span>
              </div>
              <div className="client-card__stats">
                <div>
                  <span className="client-card__stat-value">{clientProjects.length}</span>
                  <span className="client-card__stat-label">Projects</span>
                </div>
                <div>
                  <span className="client-card__stat-value">{activeCount}</span>
                  <span className="client-card__stat-label">Active</span>
                </div>
                <div>
                  <span
                    className="client-card__stat-value"
                    style={{ color: '#10b981' }}
                  >
                    ${c.totalPaid.toLocaleString()}
                  </span>
                  <span className="client-card__stat-label">Paid</span>
                </div>
              </div>
              <span
                className={`client-card__status${c.status === 'active' ? ' client-card__status--active' : ''}`}
              >
                {c.status}
              </span>
            </button>
          )
        })}
      </div>

      {selectedClient && (
        <ClientDetail
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}

      {showAdd && (
        <AddClientModal
          onClose={() => setShowAdd(false)}
          onCreate={(c) => setAllClients((prev) => [...prev, c])}
        />
      )}
    </div>
  )
}
