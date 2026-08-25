import { Link } from 'react-router-dom'
import { useOffice } from '../context'
import {
  projects,
  users,
  clients,
  allTasks,
  activityFeed,
  type ActivityItem,
} from '../data'

function greet() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function formatCurrency(n: number) {
  return '$' + n.toLocaleString()
}

function ActivityRow({ item }: { item: ActivityItem }) {
  const user = users.find((u) => u.id === item.userId)
  if (!user) return null
  return (
    <div className="office-activity-row">
      <div className="office-activity-row__avatar">{user.initials}</div>
      <div className="office-activity-row__body">
        <span className="office-activity-row__name">{user.name}</span>
        {' '}
        <span className="office-activity-row__action">{item.action}</span>
        {' '}
        <span className="office-activity-row__target">{item.target}</span>
      </div>
      <span className="office-activity-row__time">{item.time}</span>
    </div>
  )
}

const statusColor: Record<string, string> = {
  planning: '#f59e0b',
  active: '#06b6d4',
  review: '#8b5cf6',
  complete: '#10b981',
}

const statusLabel: Record<string, string> = {
  planning: 'Planning',
  active: 'Active',
  review: 'In Review',
  complete: 'Complete',
}

export function OfficeDashboard() {
  const { currentUser, invoices } = useOffice()
  if (!currentUser) return null

  const activeProjects = projects.filter((p) => p.status !== 'complete')
  const myTasks = allTasks.filter(
    (t) => t.assigneeId === currentUser.id && t.status !== 'done',
  )
  const openInvoices = invoices.filter(
    (i) => i.status === 'sent' || i.status === 'overdue',
  )
  const totalRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((s, i) => s + i.amount, 0)

  const isClient = currentUser.role === 'client'
  const myClient = isClient ? clients.find((c) => c.clientUserId === currentUser.id) : null
  const clientProjects = isClient
    ? projects.filter((p) => myClient ? p.clientId === myClient.id : false)
    : activeProjects.slice(0, 4)

  const myClientProjectIds = clientProjects.map((p) => p.id)
  const myClientPaidTotal = invoices
    .filter((i) => i.status === 'paid' && myClient && i.clientId === myClient.id)
    .reduce((s, i) => s + i.amount, 0)

  const stats = isClient
    ? [
        { label: 'My Projects', value: clientProjects.length.toString(), color: '#06b6d4' },
        { label: 'Completed Tasks', value: allTasks.filter((t) => myClientProjectIds.includes(t.projectId) && t.status === 'done').length.toString(), color: '#10b981' },
        { label: 'Pending Invoices', value: openInvoices.length.toString(), color: '#f59e0b' },
        { label: 'Total Spent', value: formatCurrency(myClientPaidTotal), color: '#8b5cf6' },
      ]
    : [
        { label: 'Active Projects', value: activeProjects.length.toString(), color: '#06b6d4' },
        { label: 'My Open Tasks', value: myTasks.length.toString(), color: '#8b5cf6' },
        { label: 'Open Invoices', value: openInvoices.length.toString(), color: '#f59e0b' },
        { label: 'Revenue (Paid)', value: formatCurrency(totalRevenue), color: '#10b981' },
      ]

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">
            {greet()}, {currentUser.name.split(' ')[0]}!
          </h1>
          <p className="office-page-subtitle">
            Here is what is happening at InoviTech today.
          </p>
        </div>
        <Link to="/office/projects" className="btn btn--primary">
          + New Project
        </Link>
      </div>

      <div className="office-stats-row">
        {stats.map((s) => (
          <div key={s.label} className="office-stat-card glass">
            <span className="office-stat-card__value" style={{ color: s.color }}>
              {s.value}
            </span>
            <span className="office-stat-card__label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="office-dashboard-grid">
        <section className="office-section glass">
          <div className="office-section__header">
            <h2>Projects</h2>
            <Link to="/office/projects" className="office-section__link">
              View all &rarr;
            </Link>
          </div>
          <div className="office-project-list">
            {clientProjects.map((p) => (
              <div key={p.id} className="office-project-row">
                <div className="office-project-row__info">
                  <strong>{p.name}</strong>
                  <span
                    className="office-status-badge"
                    style={{ color: statusColor[p.status], borderColor: statusColor[p.status] + '40', background: statusColor[p.status] + '15' }}
                  >
                    {statusLabel[p.status]}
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
          </div>
        </section>

        {!isClient && (
          <section className="office-section glass">
            <div className="office-section__header">
              <h2>Recent Activity</h2>
            </div>
            <div className="office-activity-list">
              {activityFeed.map((item) => (
                <ActivityRow key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}

        {!isClient && (
          <section className="office-section glass">
            <div className="office-section__header">
              <h2>My Tasks</h2>
              <Link to="/office/projects" className="office-section__link">
                All tasks &rarr;
              </Link>
            </div>
            {myTasks.length === 0 ? (
              <p className="office-empty">No open tasks — great work!</p>
            ) : (
              <div className="office-task-list">
                {myTasks.map((t) => (
                  <div key={t.id} className="office-task-row">
                    <div
                      className="office-priority-dot"
                      style={{
                        background:
                          t.priority === 'high' ? '#ef4444' :
                          t.priority === 'medium' ? '#f59e0b' : '#10b981',
                      }}
                    />
                    <span className="office-task-row__title">{t.title}</span>
                    <span className="office-task-row__date">{t.dueDate}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="office-section glass">
          <div className="office-section__header">
            <h2>Team Online</h2>
          </div>
          <div className="office-team-list">
            {users
              .filter((u) => u.role !== 'client')
              .map((u) => (
                <div key={u.id} className="office-team-row">
                  <div className="office-team-row__avatar">{u.initials}</div>
                  <div className="office-team-row__info">
                    <strong>{u.name}</strong>
                    <span>{u.department}</span>
                  </div>
                  <span
                    className="office-status-dot"
                    style={{
                      background:
                        u.status === 'online' ? '#10b981' :
                        u.status === 'away' ? '#f59e0b' : '#6b7280',
                    }}
                    title={u.status}
                  />
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  )
}
