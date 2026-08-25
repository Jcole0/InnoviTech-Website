import { useState } from 'react'
import { useOffice } from '../context'
import { users, type Role } from '../data'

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

const avatarColors = [
  '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6',
  '#ec4899', '#14b8a6', '#f97316', '#6366f1',
]

type NotifPref = { label: string; key: string; on: boolean }

export function OfficeSettings() {
  const { currentUser, loginAs, logout } = useOffice()

  const [name, setName]       = useState(currentUser?.name ?? '')
  const [email, setEmail]     = useState(currentUser?.email ?? '')
  const [phone, setPhone]     = useState(currentUser?.phone ?? '')
  const [status, setStatus]   = useState<'online' | 'away' | 'offline'>(currentUser?.status ?? 'online')
  const [avatarColor, setAvatarColor] = useState(roleColors[currentUser?.role ?? 'developer'])
  const [saved, setSaved]     = useState(false)

  const [notifs, setNotifs]   = useState<NotifPref[]>([
    { label: 'New ticket assigned',       key: 'ticket',    on: true  },
    { label: 'Invoice issued or paid',    key: 'invoice',   on: true  },
    { label: 'Design awaiting approval',  key: 'approval',  on: true  },
    { label: 'Milestone completed',       key: 'milestone', on: false },
    { label: 'Team messages',             key: 'message',   on: true  },
    { label: 'Leave request updates',     key: 'leave',     on: false },
  ])

  const [companyName, setCompanyName]   = useState('InoviTech Ltd')
  const [companyEmail, setCompanyEmail] = useState('hello@inovitech.com')
  const [companyPhone, setCompanyPhone] = useState('+233 20 000 0001')

  if (!currentUser) return null

  const isAdmin = currentUser.role === 'admin'
  const color = roleColors[currentUser.role]

  function toggleNotif(key: string) {
    setNotifs((prev) => prev.map((n) => n.key === key ? { ...n, on: !n.on } : n))
  }

  function saveProfile() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  function switchRole(role: Role) {
    const target = users.find((u) => u.role === role)
    if (target) loginAs(target)
  }

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Settings</h1>
          <p className="office-page-subtitle">Manage your profile, preferences, and account.</p>
        </div>
      </div>

      <div className="settings-layout">
        {/* Left column */}
        <div className="settings-col">

          {/* Profile card */}
          <div className="settings-section glass">
            <h2 className="settings-section__title">Profile</h2>

            <div className="settings-avatar-row">
              <div className="settings-avatar" style={{ background: avatarColor }}>
                {currentUser.initials}
              </div>
              <div className="settings-avatar-colors">
                <p className="settings-label">Avatar colour</p>
                <div className="settings-color-swatches">
                  {avatarColors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`settings-swatch${avatarColor === c ? ' settings-swatch--active' : ''}`}
                      style={{ background: c }}
                      onClick={() => setAvatarColor(c)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="settings-fields">
              <div className="form-row">
                <label className="settings-label">Full Name</label>
                <input className="pay-input" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="form-row">
                <label className="settings-label">Email</label>
                <input className="pay-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="form-row">
                <label className="settings-label">Phone</label>
                <input className="pay-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="form-row">
                <label className="settings-label">Status</label>
                <select
                  className="pay-input"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'online' | 'away' | 'offline')}
                >
                  <option value="online">Online</option>
                  <option value="away">Away</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
            </div>

            <div className="settings-actions">
              <button type="button" className="btn btn--primary" onClick={saveProfile}>
                {saved ? '✓ Saved!' : 'Save Changes'}
              </button>
            </div>
          </div>

          {/* Role switcher — admin only */}
          {isAdmin && (
            <div className="settings-section glass">
              <h2 className="settings-section__title">Switch Account</h2>
              <p className="settings-section__desc">
                Sign in as another team member to view their workspace.
              </p>
              <div className="settings-roles">
                {(Object.entries(roleLabels) as [Role, string][]).map(([role, label]) => {
                  const rc = roleColors[role]
                  const active = currentUser.role === role
                  return (
                    <button
                      key={role}
                      type="button"
                      className={`settings-role-btn${active ? ' settings-role-btn--active' : ''}`}
                      style={active ? { borderColor: rc, color: rc, background: rc + '15' } : {}}
                      onClick={() => switchRole(role)}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="settings-col">

          {/* Notification preferences */}
          <div className="settings-section glass">
            <h2 className="settings-section__title">Notification Preferences</h2>
            <p className="settings-section__desc">Choose which events send you a notification.</p>
            <div className="settings-notif-list">
              {notifs.map((n) => (
                <div key={n.key} className="settings-notif-row">
                  <span>{n.label}</span>
                  <button
                    type="button"
                    className={`settings-toggle${n.on ? ' settings-toggle--on' : ''}`}
                    onClick={() => toggleNotif(n.key)}
                    aria-label={n.on ? 'Disable' : 'Enable'}
                  >
                    <span className="settings-toggle__thumb" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Account */}
          <div className="settings-section glass">
            <h2 className="settings-section__title">Account</h2>
            <div className="settings-account-info">
              <div className="settings-account-row">
                <span>Role</span>
                <strong style={{ color }}>{roleLabels[currentUser.role]}</strong>
              </div>
              <div className="settings-account-row">
                <span>Department</span>
                <strong>{currentUser.department}</strong>
              </div>
              <div className="settings-account-row">
                <span>Joined</span>
                <strong>{currentUser.joinDate}</strong>
              </div>
            </div>
            <div className="settings-actions" style={{ marginTop: 16 }}>
              <button type="button" className="btn btn--ghost settings-logout-btn" onClick={logout}>
                Sign Out
              </button>
            </div>
          </div>

          {/* Company settings (admin only) */}
          {isAdmin && (
            <div className="settings-section glass">
              <h2 className="settings-section__title">Company Settings</h2>
              <p className="settings-section__desc">Visible to admins only.</p>
              <div className="settings-fields">
                <div className="form-row">
                  <label className="settings-label">Company Name</label>
                  <input className="pay-input" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                </div>
                <div className="form-row">
                  <label className="settings-label">Contact Email</label>
                  <input className="pay-input" type="email" value={companyEmail} onChange={(e) => setCompanyEmail(e.target.value)} />
                </div>
                <div className="form-row">
                  <label className="settings-label">Contact Phone</label>
                  <input className="pay-input" value={companyPhone} onChange={(e) => setCompanyPhone(e.target.value)} />
                </div>
              </div>
              <div className="settings-actions">
                <button type="button" className="btn btn--primary" onClick={saveProfile}>
                  {saved ? '✓ Saved!' : 'Update Company Info'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
