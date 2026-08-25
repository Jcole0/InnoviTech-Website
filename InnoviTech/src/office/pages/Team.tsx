import { useState } from 'react'
import { useOffice } from '../context'
import { users, type User, type Role } from '../data'

const roleColors: Record<Role, string> = {
  admin:      '#ef4444',
  management: '#f59e0b',
  developer:  '#06b6d4',
  designer:   '#8b5cf6',
  client:     '#10b981',
  finance:    '#3b82f6',
}

const roleLabels: Record<Role, string> = {
  admin:      'Admin',
  management: 'Manager',
  developer:  'Developer',
  designer:   'Designer',
  client:     'Client',
  finance:    'Finance',
}

const statusDot: Record<string, string> = {
  online:  '#10b981',
  away:    '#f59e0b',
  offline: '#6b7280',
}

const departments = ['All', ...Array.from(new Set(users.map((u) => u.department)))]

function MemberCard({ user, canSeePrivate }: { user: User; canSeePrivate: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const color = roleColors[user.role]

  return (
    <div className={`team-card glass${expanded ? ' team-card--expanded' : ''}`}>
      <div className="team-card__top">
        <div className="team-card__avatar" style={{ background: color }}>
          {user.initials}
          <span className="team-card__status-dot" style={{ background: statusDot[user.status] }} />
        </div>
        <div className="team-card__info">
          <strong>{user.name}</strong>
          <span
            className="office-role-badge"
            style={{ color, borderColor: color + '40', background: color + '15', border: '1px solid', padding: '2px 8px', borderRadius: 99, fontSize: '0.7rem', fontWeight: 700 }}
          >
            {roleLabels[user.role]}
          </span>
          <span className="team-card__dept">{user.department}</span>
        </div>
        <button
          type="button"
          className="team-card__toggle"
          onClick={() => setExpanded((e) => !e)}
          aria-label="Toggle details"
        >
          {expanded ? '&#9650;' : '&#9660;'}
        </button>
      </div>

      {expanded && (
        <div className="team-card__detail">
          <div className="team-card__detail-row">
            <span>Email</span>
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </div>
          <div className="team-card__detail-row">
            <span>Joined</span>
            <strong>{user.joinDate}</strong>
          </div>
          <div className="team-card__detail-row">
            <span>Status</span>
            <strong style={{ color: statusDot[user.status], textTransform: 'capitalize' }}>{user.status}</strong>
          </div>
          {canSeePrivate && (
            <>
              <div className="team-card__detail-row">
                <span>Phone</span>
                <strong>{user.phone}</strong>
              </div>
              <div className="team-card__detail-row">
                <span>Salary</span>
                <strong style={{ color: '#10b981' }}>${user.salary.toLocaleString()}/mo</strong>
              </div>
              {user.bankName && (
                <div className="team-card__detail-row team-card__detail-row--private">
                  <span>Bank</span>
                  <strong>{user.bankName}</strong>
                </div>
              )}
              {user.bankAccount && (
                <div className="team-card__detail-row team-card__detail-row--private">
                  <span>Account No.</span>
                  <strong>{user.bankAccount}</strong>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export function OfficeTeam() {
  const { currentUser } = useOffice()
  const [dept, setDept] = useState('All')
  const [search, setSearch] = useState('')

  if (!currentUser) return null

  const canSeePrivate = currentUser.role === 'admin' || currentUser.role === 'management'
  const staff = users.filter((u) => u.role !== 'client')

  const filtered = staff.filter((u) => {
    const matchDept = dept === 'All' || u.department === dept
    const matchSearch = search === '' ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase()) ||
      roleLabels[u.role].toLowerCase().includes(search.toLowerCase())
    return matchDept && matchSearch
  })

  const byDept = Array.from(new Set(staff.map((u) => u.department))).map((d) => ({
    dept: d,
    count: staff.filter((u) => u.department === d).length,
    online: staff.filter((u) => u.department === d && u.status === 'online').length,
  }))

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Team Directory</h1>
          <p className="office-page-subtitle">All staff members, departments, and availability at a glance.</p>
        </div>
      </div>

      {/* Department summary */}
      <div className="team-dept-row">
        {byDept.map((d) => (
          <div key={d.dept} className="team-dept-card glass">
            <strong>{d.dept}</strong>
            <div className="team-dept-card__stats">
              <span>{d.count} member{d.count !== 1 ? 's' : ''}</span>
              <span style={{ color: '#10b981' }}>{d.online} online</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="team-filters">
        <input
          className="pay-input team-search"
          placeholder="Search by name, role, or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="blog-filters" style={{ flex: 1 }}>
          {departments.map((d) => (
            <button
              key={d}
              type="button"
              className={`portfolio-filter-btn${dept === d ? ' portfolio-filter-btn--active' : ''}`}
              onClick={() => setDept(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Cards grid */}
      <div className="team-grid">
        {filtered.map((u) => (
          <MemberCard key={u.id} user={u} canSeePrivate={canSeePrivate} />
        ))}
        {filtered.length === 0 && (
          <div className="portfolio-empty" style={{ gridColumn: '1 / -1' }}>
            <p>No team members match your search.</p>
          </div>
        )}
      </div>

      {/* Org summary bar */}
      <div className="team-org-bar glass">
        {(Object.entries(roleLabels) as [Role, string][])
          .filter(([r]) => r !== 'client')
          .map(([role, label]) => {
            const count = staff.filter((u) => u.role === role).length
            if (count === 0) return null
            const color = roleColors[role]
            return (
              <div key={role} className="team-org-bar__item">
                <span className="team-org-bar__dot" style={{ background: color }} />
                <span className="team-org-bar__label">{label}</span>
                <span className="team-org-bar__count" style={{ color }}>{count}</span>
              </div>
            )
          })}
        <span className="team-org-bar__total">{staff.length} total</span>
      </div>
    </div>
  )
}
