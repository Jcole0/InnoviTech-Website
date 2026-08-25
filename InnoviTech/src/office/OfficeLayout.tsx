import { useState, useEffect } from 'react'
import { NavLink, Outlet, Navigate, Link } from 'react-router-dom'
import { useOffice } from './context'
import { NotificationBell } from './NotificationBell'
import { type Role, type Notification } from './data'

type NavItem = {
  to: string
  label: string
  icon: string
  roles: Role[]
}

const navItems: NavItem[] = [
  { to: '/office', label: 'Dashboard', icon: '◈', roles: ['admin', 'management', 'developer', 'designer', 'finance'] },
  { to: '/office/projects', label: 'Projects', icon: '◎', roles: ['admin', 'management', 'developer', 'designer'] },
  { to: '/office/clients', label: 'Clients', icon: '◆', roles: ['admin', 'management', 'client'] },
  { to: '/office/finance', label: 'Finance', icon: '◇', roles: ['admin', 'management', 'finance'] },
  { to: '/office/hr', label: 'HR', icon: '▣', roles: ['admin', 'management'] },
  { to: '/office/messages',  label: 'Messages',  icon: '⬡', roles: ['admin', 'management', 'developer', 'designer', 'client', 'finance'] },
  { to: '/office/approvals', label: 'Approvals', icon: '✓', roles: ['admin', 'management', 'designer', 'client'] },
  { to: '/office/payments',  label: 'Payments',  icon: '$', roles: ['admin', 'management', 'finance', 'client'] },
  { to: '/office/timeline',  label: 'Timeline',  icon: '▶', roles: ['admin', 'management', 'developer', 'designer', 'client'] },
  { to: '/office/tickets',   label: 'Tickets',   icon: '✉', roles: ['admin', 'management', 'developer', 'designer', 'client'] },
  { to: '/office/analytics', label: 'Analytics', icon: '◉', roles: ['admin', 'management', 'finance'] },
  { to: '/office/team',      label: 'Team',      icon: '◍', roles: ['admin', 'management', 'developer', 'designer', 'finance'] },
  { to: '/office/calendar',  label: 'Calendar',  icon: '▦', roles: ['admin', 'management', 'developer', 'designer', 'finance', 'client'] },
  { to: '/office/website',   label: 'Website',   icon: '◈', roles: ['admin', 'management'] },
  { to: '/office/meeting',   label: 'Meeting',   icon: '▷', roles: ['admin', 'management', 'developer', 'designer', 'finance', 'client'] },
  { to: '/office/documents', label: 'Documents', icon: '▤', roles: ['admin', 'management', 'developer', 'designer', 'finance', 'client'] },
  { to: '/office/settings',  label: 'Settings',  icon: '⚙', roles: ['admin', 'management', 'developer', 'designer', 'finance', 'client'] },
]

const toastTypeColor: Record<string, string> = {
  message:   '#06b6d4',
  ticket:    '#8b5cf6',
  approval:  '#10b981',
  invoice:   '#f59e0b',
  milestone: '#06b6d4',
  general:   '#94a3b8',
}

function NotifToast({ notif, onDismiss }: { notif: Notification; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4500)
    return () => clearTimeout(t)
  }, [onDismiss])

  return (
    <div className="office-toast-popup glass" onClick={onDismiss} role="alert">
      <span
        className="office-toast-popup__dot"
        style={{ background: toastTypeColor[notif.type] ?? '#94a3b8' }}
      />
      <div className="office-toast-popup__body">
        <strong>{notif.title}</strong>
        {notif.body && <span>{notif.body}</span>}
      </div>
      <button
        type="button"
        className="office-toast-popup__close"
        onClick={(e) => { e.stopPropagation(); onDismiss() }}
      >
        &times;
      </button>
    </div>
  )
}

function NotifToastContainer() {
  const { currentUser, toastQueue, dismissToast } = useOffice()
  const mine = toastQueue.filter((t) => t.userId === currentUser?.id)
  if (mine.length === 0) return null
  return (
    <div className="office-toast-container">
      {mine.map((t) => (
        <NotifToast key={t.id} notif={t} onDismiss={() => dismissToast(t.id)} />
      ))}
    </div>
  )
}

const roleColors: Record<Role, string> = {
  admin: '#ef4444',
  management: '#f59e0b',
  developer: '#06b6d4',
  designer: '#8b5cf6',
  client: '#10b981',
  finance: '#3b82f6',
}

const roleLabels: Record<Role, string> = {
  admin: 'Admin',
  management: 'Manager',
  developer: 'Developer',
  designer: 'Designer',
  client: 'Client',
  finance: 'Finance',
}

export function OfficeLayout() {
  const { currentUser, logout } = useOffice()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!currentUser) return <Navigate to="/office/login" replace />

  const visibleNav = navItems.filter((item) =>
    item.roles.includes(currentUser.role),
  )

  return (
    <div className="office">
      <button
        className="office-sidebar-toggle"
        onClick={() => setSidebarOpen((o) => !o)}
        aria-label="Toggle sidebar"
      >
        &#9776;
      </button>

      {sidebarOpen && (
        <div
          className="office-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`office-sidebar${sidebarOpen ? ' office-sidebar--open' : ''}`}>
        <div className="office-sidebar__logo">
          <Link to="/" className="office-sidebar__brand">
            <img src="/brand/Innovitech logo.png" alt="InoviTech" className="office-sidebar__logo-img" />
          </Link>
          <span className="office-sidebar__label">Virtual Office</span>
        </div>

        <nav className="office-sidebar__nav">
          {visibleNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/office'}
              className={({ isActive }) =>
                `office-sidebar__link${isActive ? ' office-sidebar__link--active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span className="office-sidebar__link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="office-sidebar__user">
          <div
            className="office-sidebar__avatar"
            style={{ background: roleColors[currentUser.role] }}
          >
            {currentUser.initials}
          </div>
          <div className="office-sidebar__user-info">
            <strong>{currentUser.name}</strong>
            <span
              className="office-role-badge"
              style={{ color: roleColors[currentUser.role] }}
            >
              {roleLabels[currentUser.role]}
            </span>
          </div>
          <button
            className="office-sidebar__logout"
            onClick={logout}
            title="Logout"
          >
            &#8594;
          </button>
        </div>
      </aside>

      <div className="office-main">
        <header className="office-topbar">
          <div className="office-topbar__left">
            <Link to="/" className="office-topbar__back">
              &larr; Public Site
            </Link>
          </div>
          <div className="office-topbar__right">
            <div className="office-topbar__status">
              <span
                className="office-status-dot"
                style={{ background: currentUser.status === 'online' ? '#10b981' : currentUser.status === 'away' ? '#f59e0b' : '#6b7280' }}
              />
              <span>{currentUser.status}</span>
            </div>
            <NotificationBell />
            <div
              className="office-topbar__avatar"
              style={{ background: roleColors[currentUser.role] }}
              title={currentUser.name}
            >
              {currentUser.initials}
            </div>
          </div>
        </header>

        <main className="office-content">
          <Outlet />
        </main>
      </div>
      <NotifToastContainer />
    </div>
  )
}
