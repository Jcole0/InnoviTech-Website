import { useState } from 'react'
import { useOffice } from '../context'
import { users as seedUsers, leaveRequests, type LeaveStatus, type LeaveRequest, type User, type Role } from '../data'

const PAYROLL_ROLES: Role[] = ['admin', 'management', 'finance']
const FINANCE_OFFICER_ID = 'u6'

const leaveStatusColor: Record<LeaveStatus, string> = {
  pending:  '#f59e0b',
  approved: '#10b981',
  rejected: '#ef4444',
}

const deptColors: Record<string, string> = {
  Leadership:  '#ef4444',
  Operations:  '#f59e0b',
  Engineering: '#06b6d4',
  Design:      '#8b5cf6',
  Finance:     '#3b82f6',
}

type PayrollEntry = {
  userId:     string
  name:       string
  role:       string
  department: string
  salary:     number
  bankName:   string
  bankAccount: string
}

type PayrollRun = {
  id:          string
  month:       string
  processedBy: string
  processedAt: string
  entries:     PayrollEntry[]
  total:       number
}

// ─── Add Employee Modal ───────────────────────────────────────

const DEPT_OPTIONS = ['Leadership', 'Operations', 'Engineering', 'Design', 'Finance']
const ROLE_OPTIONS: Role[] = ['admin', 'management', 'developer', 'designer', 'finance']

function AddEmployeeModal({ onClose, onCreate }: { onClose: () => void; onCreate: (u: User) => void }) {
  const [name,       setName]       = useState('')
  const [email,      setEmail]      = useState('')
  const [phone,      setPhone]      = useState('')
  const [role,       setRole]       = useState<Role>('developer')
  const [department, setDepartment] = useState(DEPT_OPTIONS[2])
  const [salary,     setSalary]     = useState('')
  const [joinDate,   setJoinDate]   = useState(new Date().toISOString().split('T')[0])
  const [status,     setStatus]     = useState<'online' | 'away' | 'offline'>('offline')

  function canSubmit() { return name.trim() && email.trim() && parseFloat(salary) > 0 }

  function handleCreate() {
    if (!canSubmit()) return
    const parts = name.trim().split(' ')
    const initials = (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase()
    const u: User = {
      id:         'u-' + Date.now(),
      name:       name.trim(),
      email:      email.trim(),
      phone:      phone.trim(),
      role,
      department,
      initials,
      salary:     parseFloat(salary),
      joinDate,
      status,
    }
    onCreate(u)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal create-invoice-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>Add Employee</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="ci-grid">
          <div className="form-row">
            <label className="settings-label">Full Name</label>
            <input className="pay-input" placeholder="e.g. Ama Asante" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Email</label>
            <input className="pay-input" type="email" placeholder="ama@inovitech.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Phone</label>
            <input className="pay-input" placeholder="+233 00 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Role</label>
            <select className="pay-input" value={role} onChange={(e) => setRole(e.target.value as Role)}>
              {ROLE_OPTIONS.map((r) => <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Department</label>
            <select className="pay-input" value={department} onChange={(e) => setDepartment(e.target.value)}>
              {DEPT_OPTIONS.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Monthly Salary (USD)</label>
            <input className="pay-input" type="number" min={0} placeholder="0" value={salary} onChange={(e) => setSalary(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Join Date</label>
            <input className="pay-input" type="date" value={joinDate} onChange={(e) => setJoinDate(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Initial Status</label>
            <select className="pay-input" value={status} onChange={(e) => setStatus(e.target.value as 'online' | 'away' | 'offline')}>
              <option value="online">Online</option>
              <option value="away">Away</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>
        <div className="approval-modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleCreate} disabled={!canSubmit()}>
            Add Employee
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export function OfficeHR() {
  const { currentUser } = useOffice()
  const [allUsers, setAllUsers] = useState<User[]>(seedUsers)
  const [leaves,   setLeaves]   = useState<LeaveRequest[]>(leaveRequests)
  const [activeTab, setActiveTab] = useState<'employees' | 'leave' | 'payroll'>('employees')
  const [showAdd,   setShowAdd]   = useState(false)

  const staff = allUsers.filter((u) => u.role !== 'client')

  const deptCounts = staff.reduce<Record<string, number>>((acc, u) => {
    acc[u.department] = (acc[u.department] ?? 0) + 1
    return acc
  }, {})

  function updateLeave(id: string, status: LeaveStatus) {
    setLeaves((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status } : l)),
    )
  }

  function getEmployee(id: string) {
    return allUsers.find((u) => u.id === id)
  }

  const canSeePayroll = currentUser && PAYROLL_ROLES.includes(currentUser.role as Role)

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Human Resources</h1>
          <p className="office-page-subtitle">Employees, leave management, and payroll overview.</p>
        </div>
        {canSeePayroll && (
          <button type="button" className="btn btn--primary" onClick={() => setShowAdd(true)}>
            + Add Employee
          </button>
        )}
      </div>

      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>{staff.length}</span>
          <span className="office-stat-card__label">Total Staff</span>
        </div>
        {Object.entries(deptCounts).map(([dept, count]) => (
          <div key={dept} className="office-stat-card glass">
            <span className="office-stat-card__value" style={{ color: deptColors[dept] ?? '#8b5cf6' }}>
              {count}
            </span>
            <span className="office-stat-card__label">{dept}</span>
          </div>
        ))}
      </div>

      <div className="office-tabs">
        <button
          type="button"
          className={`office-tab${activeTab === 'employees' ? ' office-tab--active' : ''}`}
          onClick={() => setActiveTab('employees')}
        >
          Employees
        </button>
        <button
          type="button"
          className={`office-tab${activeTab === 'leave' ? ' office-tab--active' : ''}`}
          onClick={() => setActiveTab('leave')}
        >
          Leave Requests
          {leaves.filter((l) => l.status === 'pending').length > 0 && (
            <span className="office-tab__badge">
              {leaves.filter((l) => l.status === 'pending').length}
            </span>
          )}
        </button>
        {canSeePayroll && (
          <button
            type="button"
            className={`office-tab${activeTab === 'payroll' ? ' office-tab--active' : ''}`}
            onClick={() => setActiveTab('payroll')}
          >
            Payroll
          </button>
        )}
      </div>

      {activeTab === 'employees' && (
        <div className="office-section glass">
          <table className="office-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Department</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined</th>
                <th>Salary</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="office-employee-cell">
                      <span
                        className="office-team-avatar"
                        style={{ background: deptColors[u.department] ?? '#8b5cf6' }}
                      >
                        {u.initials}
                      </span>
                      <strong>{u.name}</strong>
                    </div>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                  <td>{u.department}</td>
                  <td>
                    <a href={'mailto:' + u.email}>{u.email}</a>
                  </td>
                  <td>{u.phone}</td>
                  <td>{u.joinDate}</td>
                  <td>${u.salary.toLocaleString()}/mo</td>
                  <td>
                    <span className="office-online-status">
                      <span
                        className="office-status-dot"
                        style={{
                          background:
                            u.status === 'online' ? '#10b981' :
                            u.status === 'away'   ? '#f59e0b' : '#6b7280',
                        }}
                      />
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'leave' && (
        <div className="office-section glass">
          <table className="office-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>From</th>
                <th>To</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((lr) => {
                const emp = getEmployee(lr.employeeId)
                return (
                  <tr key={lr.id}>
                    <td>
                      <div className="office-employee-cell">
                        <span className="office-team-avatar">{emp?.initials}</span>
                        <strong>{emp?.name}</strong>
                      </div>
                    </td>
                    <td style={{ textTransform: 'capitalize' }}>{lr.type}</td>
                    <td>{lr.from}</td>
                    <td>{lr.to}</td>
                    <td>{lr.days}</td>
                    <td>{lr.reason}</td>
                    <td>
                      <span
                        className="office-status-badge"
                        style={{
                          color:       leaveStatusColor[lr.status],
                          borderColor: leaveStatusColor[lr.status] + '40',
                          background:  leaveStatusColor[lr.status] + '15',
                        }}
                      >
                        {lr.status.charAt(0).toUpperCase() + lr.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      {lr.status === 'pending' && (
                        <div className="office-table__action-row">
                          <button
                            type="button"
                            className="office-table__action office-table__action--approve"
                            onClick={() => updateLeave(lr.id, 'approved')}
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            className="office-table__action office-table__action--reject"
                            onClick={() => updateLeave(lr.id, 'rejected')}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'payroll' && canSeePayroll && currentUser && (
        <PayrollTab staff={staff} currentUser={currentUser} />
      )}

      {showAdd && (
        <AddEmployeeModal
          onClose={() => setShowAdd(false)}
          onCreate={(u) => setAllUsers((prev) => [...prev, u])}
        />
      )}
    </div>
  )
}

function PayrollTab({ staff, currentUser }: { staff: User[]; currentUser: User }) {
  const [payrollRuns, setPayrollRuns] = useState<PayrollRun[]>([])
  const [showConfirm, setShowConfirm] = useState(false)

  const totalMonthly = staff.reduce((s, u) => s + u.salary, 0)
  const totalAnnual  = totalMonthly * 12

  const currentMonth = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const alreadyRan   = payrollRuns.some((r) => r.month === currentMonth)

  const byDept = staff.reduce<Record<string, { count: number; monthly: number }>>((acc, u) => {
    if (!acc[u.department]) acc[u.department] = { count: 0, monthly: 0 }
    acc[u.department].count   += 1
    acc[u.department].monthly += u.salary
    return acc
  }, {})

  function buildEntries(): PayrollEntry[] {
    return staff.map((u) => ({
      userId:     u.id,
      name:       u.name,
      role:       u.role,
      department: u.department,
      salary:     u.salary,
      bankName:   u.bankName    ?? '—',
      bankAccount: u.bankAccount ?? '—',
    }))
  }

  function processPayroll() {
    const run: PayrollRun = {
      id:          'pr-' + Date.now(),
      month:       currentMonth,
      processedBy: currentUser.id,
      processedAt: new Date().toLocaleDateString('en-GB'),
      entries:     buildEntries(),
      total:       totalMonthly,
    }
    setPayrollRuns((prev) => [run, ...prev])
    setShowConfirm(false)
  }

  const financeOfficer = seedUsers.find((u) => u.id === FINANCE_OFFICER_ID)

  return (
    <>
      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>${totalMonthly.toLocaleString()}</span>
          <span className="office-stat-card__label">Monthly Payroll</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>${totalAnnual.toLocaleString()}</span>
          <span className="office-stat-card__label">Annual Payroll</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#8b5cf6' }}>{staff.length}</span>
          <span className="office-stat-card__label">Employees on Payroll</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#f59e0b' }}>
            ${Math.round(totalMonthly / staff.length).toLocaleString()}
          </span>
          <span className="office-stat-card__label">Avg. Monthly Salary</span>
        </div>
      </div>

      <div className="payroll-run-header">
        {financeOfficer && (
          <div className="payroll-officer-badge">
            <span
              className="office-team-avatar"
              style={{ background: '#3b82f6', width: '30px', height: '30px', fontSize: '0.7rem', flexShrink: 0 }}
            >
              {financeOfficer.initials}
            </span>
            <div>
              <strong>{financeOfficer.name}</strong>
              <span> &mdash; Finance Officer &amp; Payroll Handler</span>
            </div>
          </div>
        )}
        <button
          type="button"
          className={`btn${alreadyRan ? ' btn--ghost' : ' btn--primary'}`}
          onClick={() => setShowConfirm(true)}
          disabled={alreadyRan}
        >
          {alreadyRan ? '&#10003; Payroll Processed' : 'Process Monthly Payroll'}
        </button>
      </div>

      <div className="payroll-layout">
        <div className="office-section glass">
          <div className="office-section__header">
            <h2>Employee Salaries</h2>
          </div>
          <table className="office-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Role</th>
                <th>Bank</th>
                <th>Account No.</th>
                <th>Monthly</th>
                <th>Annual</th>
              </tr>
            </thead>
            <tbody>
              {[...staff].sort((a, b) => b.salary - a.salary).map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="office-employee-cell">
                      <span
                        className="office-team-avatar"
                        style={{ background: deptColors[u.department] ?? '#8b5cf6' }}
                      >
                        {u.initials}
                      </span>
                      <strong>{u.name}</strong>
                    </div>
                  </td>
                  <td>{u.department}</td>
                  <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                  <td>{u.bankName ?? <span style={{ color: '#475569' }}>—</span>}</td>
                  <td>
                    {u.bankAccount
                      ? <code style={{ fontSize: '0.78rem', opacity: 0.8 }}>{u.bankAccount}</code>
                      : <span style={{ color: '#475569' }}>—</span>
                    }
                  </td>
                  <td><strong>${u.salary.toLocaleString()}</strong></td>
                  <td style={{ color: '#10b981' }}>${(u.salary * 12).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ borderTop: '2px solid rgba(255,255,255,0.1)' }}>
                <td colSpan={5}><strong>Total Payroll</strong></td>
                <td><strong>${totalMonthly.toLocaleString()}</strong></td>
                <td style={{ color: '#10b981' }}><strong>${totalAnnual.toLocaleString()}</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="office-section glass payroll-dept-breakdown">
          <div className="office-section__header">
            <h2>By Department</h2>
          </div>
          <div className="payroll-dept-list">
            {Object.entries(byDept).sort((a, b) => b[1].monthly - a[1].monthly).map(([dept, info]) => {
              const pct   = Math.round((info.monthly / totalMonthly) * 100)
              const color = deptColors[dept] ?? '#8b5cf6'
              return (
                <div key={dept} className="payroll-dept-item">
                  <div className="payroll-dept-item__header">
                    <span style={{ color }}>{dept}</span>
                    <span>{info.count} {info.count === 1 ? 'employee' : 'employees'}</span>
                  </div>
                  <div className="payroll-dept-item__amounts">
                    <strong>${info.monthly.toLocaleString()}<span>/mo</span></strong>
                    <span>${(info.monthly * 12).toLocaleString()}/yr</span>
                  </div>
                  <div className="payroll-bar-track">
                    <div
                      className="payroll-bar-fill"
                      style={{ width: pct + '%', background: color }}
                    />
                  </div>
                  <span className="payroll-dept-item__pct">{pct}% of payroll</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {payrollRuns.length > 0 && (
        <div className="office-section glass payroll-run-history">
          <div className="office-section__header">
            <h2>Payroll History</h2>
          </div>
          {payrollRuns.map((run) => {
            const processor = seedUsers.find((u) => u.id === run.processedBy)
            return (
              <div key={run.id} className="payroll-run-item">
                <strong className="payroll-run-item__month">{run.month}</strong>
                <div className="payroll-run-item__info">
                  Processed by {processor?.name.split(' ')[0]} on {run.processedAt}
                  &nbsp;&mdash;&nbsp;{run.entries.length} employees
                </div>
                <span className="payroll-run-item__total">${run.total.toLocaleString()}</span>
                <span
                  className="office-status-badge"
                  style={{ color: '#10b981', borderColor: '#10b98140', background: '#10b98115' }}
                >
                  &#10003; Paid
                </span>
              </div>
            )
          })}
        </div>
      )}

      {showConfirm && (
        <div className="approval-modal-overlay" onClick={() => setShowConfirm(false)}>
          <div
            className="approval-modal glass"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '680px' }}
          >
            <div className="approval-modal__header">
              <h2>Process Payroll &mdash; {currentMonth}</h2>
              <button
                type="button"
                className="client-detail__close"
                onClick={() => setShowConfirm(false)}
              >
                &times;
              </button>
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px', fontSize: '0.875rem' }}>
              Review all employee salaries below. Confirming will mark payroll as processed for {currentMonth}.
              Payments will be disbursed to the bank accounts on file.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table className="payroll-confirm-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Role</th>
                    <th>Bank</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {buildEntries().map((e) => (
                    <tr key={e.userId}>
                      <td><strong>{e.name}</strong></td>
                      <td style={{ textTransform: 'capitalize', color: 'var(--color-text-muted)' }}>{e.role}</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{e.bankName}</td>
                      <td><strong>${e.salary.toLocaleString()}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="payroll-confirm-total">
              <span>Total Monthly Payroll</span>
              <span style={{ color: '#10b981', fontSize: '1.15rem', fontWeight: 700 }}>
                ${totalMonthly.toLocaleString()}
              </span>
            </div>
            <div className="approval-modal__actions" style={{ marginTop: '20px' }}>
              <button type="button" className="btn btn--primary" onClick={processPayroll}>
                Confirm &amp; Process
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
