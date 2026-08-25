import { useState } from 'react'
import { useOffice } from '../context'
import {
  clients, projects, users,
  type Invoice, type InvoiceItem, type InvoiceStatus, type User, type Role,
} from '../data'

const FINANCE_OFFICER_ID = 'u6'

// ─── Local payroll types (Finance owns payroll processing) ────────────────────

type PayrollEntry = {
  userId:      string
  name:        string
  role:        string
  department:  string
  salary:      number
  bankName:    string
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

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  function toast(text: string) {
    setMsg(text)
    setTimeout(() => setMsg(null), 3000)
  }
  return { msg, toast }
}

const statusColor: Record<InvoiceStatus, string> = {
  draft:   '#6b7280',
  sent:    '#06b6d4',
  paid:    '#10b981',
  overdue: '#ef4444',
}

const deptColors: Record<string, string> = {
  Leadership:  '#ef4444',
  Operations:  '#f59e0b',
  Engineering: '#06b6d4',
  Design:      '#8b5cf6',
  Finance:     '#3b82f6',
}

function getClient(id: string)  { return clients.find((c) => c.id === id) }
function getProject(id: string) { return projects.find((p) => p.id === id) }

// ─── Invoice Detail ───────────────────────────────────────────────────────────

function InvoiceDetail({
  inv,
  onClose,
  onMarkPaid,
}: {
  inv:       Invoice
  onClose:   () => void
  onMarkPaid: (id: string) => void
}) {
  const { toast, msg } = useToast()
  const client   = getClient(inv.clientId)
  const project  = getProject(inv.projectId)
  const subtotal = inv.items.reduce((s, i) => s + i.qty * i.rate, 0)
  const tax      = Math.round(subtotal * 0.05)

  return (
    <div className="invoice-detail glass">
      <div className="invoice-detail__header">
        <div>
          <h2>{inv.number}</h2>
          <p>{project?.name}</p>
        </div>
        <div className="invoice-detail__header-right">
          <span
            className="office-status-badge office-status-badge--lg"
            style={{ color: statusColor[inv.status], borderColor: statusColor[inv.status] + '40', background: statusColor[inv.status] + '15' }}
          >
            {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
          </span>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
      </div>

      <div className="invoice-detail__parties">
        <div>
          <span className="invoice-detail__party-label">From</span>
          <strong>InoviTech</strong>
          <span>hello@inovitech.com</span>
          <span>Africa &mdash; Remote &amp; On-site</span>
        </div>
        <div>
          <span className="invoice-detail__party-label">To</span>
          <strong>{client?.name}</strong>
          <span>{client?.company}</span>
          <span>{client?.email}</span>
        </div>
        <div>
          <span className="invoice-detail__party-label">Dates</span>
          <span>Issued: {inv.date}</span>
          <span>Due: {inv.dueDate}</span>
        </div>
      </div>

      <table className="office-table invoice-detail__table">
        <thead>
          <tr><th>Description</th><th>Qty</th><th>Rate</th><th>Total</th></tr>
        </thead>
        <tbody>
          {inv.items.map((item, i) => (
            <tr key={i}>
              <td>{item.description}</td>
              <td>{item.qty}</td>
              <td>${item.rate.toLocaleString()}</td>
              <td>${(item.qty * item.rate).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan={3}>Subtotal</td><td>${subtotal.toLocaleString()}</td></tr>
          <tr><td colSpan={3}>Tax (5%)</td><td>${tax.toLocaleString()}</td></tr>
          <tr className="invoice-detail__total-row">
            <td colSpan={3}><strong>Total</strong></td>
            <td><strong>${(subtotal + tax).toLocaleString()}</strong></td>
          </tr>
        </tfoot>
      </table>

      <div className="invoice-detail__actions">
        <button type="button" className="btn btn--primary" onClick={() => { window.print(); toast('Print dialog opened') }}>
          Download PDF
        </button>
        <button type="button" className="btn btn--secondary" onClick={() => toast('Invoice sent to ' + (client?.email ?? 'client') + ' successfully.')}>
          Send to Client
        </button>
        {inv.status !== 'paid' && (
          <button type="button" className="btn btn--ghost" onClick={() => { onMarkPaid(inv.id); onClose() }}>
            Mark as Paid
          </button>
        )}
      </div>
      {msg && <div className="office-toast">{msg}</div>}
    </div>
  )
}

// ─── Create Invoice Modal ─────────────────────────────────────────────────────

type LineItem = { description: string; qty: string; rate: string }
const blankLine = (): LineItem => ({ description: '', qty: '1', rate: '' })

function CreateInvoiceModal({
  allInvoices,
  onClose,
  onCreate,
}: {
  allInvoices: Invoice[]
  onClose:     () => void
  onCreate:    (inv: Invoice) => void
}) {
  const [clientId,  setClientId]  = useState(clients[0]?.id ?? '')
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '')
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0])
  const [dueDate,   setDueDate]   = useState('')
  const [status,    setStatus]    = useState<'draft' | 'sent'>('draft')
  const [lines,     setLines]     = useState<LineItem[]>([blankLine()])

  function setLine(i: number, field: keyof LineItem, val: string) {
    setLines((prev) => prev.map((l, idx) => idx === i ? { ...l, [field]: val } : l))
  }

  function addLine()         { setLines((prev) => [...prev, blankLine()]) }
  function removeLine(i: number) { setLines((prev) => prev.filter((_, idx) => idx !== i)) }

  const items: InvoiceItem[] = lines
    .filter((l) => l.description.trim() && l.rate)
    .map((l) => ({ description: l.description.trim(), qty: Math.max(1, parseInt(l.qty) || 1), rate: parseFloat(l.rate) || 0 }))

  const subtotal = items.reduce((s, i) => s + i.qty * i.rate, 0)
  const tax      = Math.round(subtotal * 0.05)
  const total    = subtotal + tax

  function canSubmit() { return clientId && projectId && dueDate && items.length > 0 }

  function handleCreate() {
    if (!canSubmit()) return
    const nextNum = 'INV-' + new Date().getFullYear() + '-' + String(allInvoices.length + 1).padStart(3, '0')
    const inv: Invoice = {
      id: 'inv-' + Date.now(),
      number: nextNum,
      clientId, projectId,
      amount: total,
      status,
      date: issueDate,
      dueDate,
      items,
    }
    onCreate(inv)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal create-invoice-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>Create Invoice</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>

        <div className="ci-grid">
          <div className="form-row">
            <label className="settings-label">Client</label>
            <select className="pay-input" value={clientId} onChange={(e) => setClientId(e.target.value)}>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.company}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Project</label>
            <select className="pay-input" value={projectId} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.name.split(' ').slice(0, 4).join(' ')}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Issue Date</label>
            <input className="pay-input" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Due Date</label>
            <input className="pay-input" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Status</label>
            <select className="pay-input" value={status} onChange={(e) => setStatus(e.target.value as 'draft' | 'sent')}>
              <option value="draft">Draft</option>
              <option value="sent">Send immediately</option>
            </select>
          </div>
        </div>

        <div className="ci-items">
          <div className="ci-items__head">
            <span>Description</span><span>Qty</span><span>Rate (USD)</span><span>Total</span><span />
          </div>
          {lines.map((line, i) => (
            <div key={i} className="ci-items__row">
              <input className="pay-input" placeholder="e.g. UI Design Phase 1" value={line.description} onChange={(e) => setLine(i, 'description', e.target.value)} />
              <input className="pay-input ci-items__qty" type="number" min={1} value={line.qty} onChange={(e) => setLine(i, 'qty', e.target.value)} />
              <input className="pay-input" type="number" min={0} placeholder="0.00" value={line.rate} onChange={(e) => setLine(i, 'rate', e.target.value)} />
              <span className="ci-items__line-total">${((parseInt(line.qty) || 1) * (parseFloat(line.rate) || 0)).toLocaleString()}</span>
              {lines.length > 1 && (
                <button type="button" className="ci-items__remove" onClick={() => removeLine(i)}>&times;</button>
              )}
            </div>
          ))}
          <button type="button" className="ci-items__add" onClick={addLine}>+ Add line item</button>
        </div>

        <div className="ci-totals">
          <div className="ci-totals__row"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
          <div className="ci-totals__row"><span>Tax (5%)</span><span>${tax.toLocaleString()}</span></div>
          <div className="ci-totals__row ci-totals__row--total">
            <strong>Total</strong>
            <strong style={{ color: '#10b981' }}>${total.toLocaleString()}</strong>
          </div>
        </div>

        <div className="approval-modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleCreate} disabled={!canSubmit()}>
            {status === 'draft' ? 'Save as Draft' : 'Create & Send'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────

function OverviewTab({ invoices }: { invoices: Invoice[] }) {
  const staff         = users.filter((u) => u.role !== 'client')
  const monthlyPayroll = staff.reduce((s, u) => s + u.salary, 0)
  const totalRevenue  = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0)
  const totalPending  = invoices.filter((i) => i.status === 'sent').reduce((s, i) => s + i.amount, 0)
  const totalOverdue  = invoices.filter((i) => i.status === 'overdue').reduce((s, i) => s + i.amount, 0)
  const annualPayroll = monthlyPayroll * 12
  const netBalance    = totalRevenue - monthlyPayroll
  const ytdProjection = totalRevenue * 12

  const maxBar = Math.max(totalRevenue, monthlyPayroll, 1)

  return (
    <>
      <div className="office-stats-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>${totalRevenue.toLocaleString()}</span>
          <span className="office-stat-card__label">Revenue Collected</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#3b82f6' }}>${monthlyPayroll.toLocaleString()}</span>
          <span className="office-stat-card__label">Monthly Payroll</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: netBalance >= 0 ? '#10b981' : '#ef4444' }}>
            {netBalance >= 0 ? '+' : ''}${netBalance.toLocaleString()}
          </span>
          <span className="office-stat-card__label">Net Balance</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>${totalPending.toLocaleString()}</span>
          <span className="office-stat-card__label">Outstanding (Sent)</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#ef4444' }}>${totalOverdue.toLocaleString()}</span>
          <span className="office-stat-card__label">Overdue</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#8b5cf6' }}>${annualPayroll.toLocaleString()}</span>
          <span className="office-stat-card__label">Annual Payroll</span>
        </div>
      </div>

      <div className="finance-overview-grid">
        <div className="office-section glass">
          <div className="office-section__header"><h2>Revenue vs. Payroll</h2></div>
          <div className="finance-plbar-list">
            <div className="finance-plbar-item">
              <span className="finance-plbar-label">Revenue Received</span>
              <div className="finance-plbar-track">
                <div
                  className="finance-plbar-fill"
                  style={{ width: (totalRevenue / maxBar * 100) + '%', background: '#10b981' }}
                />
              </div>
              <span className="finance-plbar-amount" style={{ color: '#10b981' }}>${totalRevenue.toLocaleString()}</span>
            </div>
            <div className="finance-plbar-item">
              <span className="finance-plbar-label">Monthly Payroll</span>
              <div className="finance-plbar-track">
                <div
                  className="finance-plbar-fill"
                  style={{ width: (monthlyPayroll / maxBar * 100) + '%', background: '#3b82f6' }}
                />
              </div>
              <span className="finance-plbar-amount" style={{ color: '#3b82f6' }}>${monthlyPayroll.toLocaleString()}</span>
            </div>
            <div className="finance-plbar-item">
              <span className="finance-plbar-label">Outstanding (Pipeline)</span>
              <div className="finance-plbar-track">
                <div
                  className="finance-plbar-fill"
                  style={{ width: (totalPending / maxBar * 100) + '%', background: '#06b6d4' }}
                />
              </div>
              <span className="finance-plbar-amount" style={{ color: '#06b6d4' }}>${totalPending.toLocaleString()}</span>
            </div>
            <div className="finance-plbar-item">
              <span className="finance-plbar-label">Overdue Invoices</span>
              <div className="finance-plbar-track">
                <div
                  className="finance-plbar-fill"
                  style={{ width: (totalOverdue / maxBar * 100) + '%', background: '#ef4444' }}
                />
              </div>
              <span className="finance-plbar-amount" style={{ color: '#ef4444' }}>${totalOverdue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="office-section glass">
          <div className="office-section__header"><h2>Company Summary</h2></div>
          <div className="finance-summary-list">
            <div className="finance-summary-row">
              <span>Staff on Payroll</span>
              <strong>{staff.length} employees</strong>
            </div>
            <div className="finance-summary-row">
              <span>Annual Payroll Budget</span>
              <strong>${annualPayroll.toLocaleString()}</strong>
            </div>
            <div className="finance-summary-row">
              <span>YTD Revenue Projection</span>
              <strong style={{ color: '#10b981' }}>${ytdProjection.toLocaleString()}</strong>
            </div>
            <div className="finance-summary-row">
              <span>Total Invoices Issued</span>
              <strong>{invoices.length}</strong>
            </div>
            <div className="finance-summary-row">
              <span>Paid Invoices</span>
              <strong style={{ color: '#10b981' }}>{invoices.filter(i => i.status === 'paid').length}</strong>
            </div>
            <div className="finance-summary-row">
              <span>Collection Rate</span>
              <strong style={{ color: '#06b6d4' }}>
                {invoices.length > 0 ? Math.round(invoices.filter(i => i.status === 'paid').length / invoices.length * 100) : 0}%
              </strong>
            </div>
            <div className="finance-summary-row finance-summary-row--total">
              <span>Net Balance (Revenue &minus; Payroll)</span>
              <strong style={{ color: netBalance >= 0 ? '#10b981' : '#ef4444', fontSize: '1rem' }}>
                {netBalance >= 0 ? '+' : ''}${netBalance.toLocaleString()}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Payroll Tab (Finance processes staff payments) ───────────────────────────

function PayrollTab({ currentUser }: { currentUser: { id: string; name: string; role: string } }) {
  const staff = users.filter((u) => u.role !== 'client') as User[]
  const [payrollRuns,  setPayrollRuns]  = useState<PayrollRun[]>([])
  const [showConfirm,  setShowConfirm]  = useState(false)

  const totalMonthly  = staff.reduce((s, u) => s + u.salary, 0)
  const currentMonth  = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
  const alreadyRan    = payrollRuns.some((r) => r.month === currentMonth)
  const financeOfficer = users.find((u) => u.id === FINANCE_OFFICER_ID)

  function buildEntries(): PayrollEntry[] {
    return staff.map((u) => ({
      userId:      u.id,
      name:        u.name,
      role:        u.role,
      department:  u.department,
      salary:      u.salary,
      bankName:    u.bankName    ?? '—',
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

  const byDept = staff.reduce<Record<string, { count: number; monthly: number }>>((acc, u) => {
    if (!acc[u.department]) acc[u.department] = { count: 0, monthly: 0 }
    acc[u.department].count   += 1
    acc[u.department].monthly += u.salary
    return acc
  }, {})

  return (
    <>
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

      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>${totalMonthly.toLocaleString()}</span>
          <span className="office-stat-card__label">Monthly Payroll</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>${(totalMonthly * 12).toLocaleString()}</span>
          <span className="office-stat-card__label">Annual Payroll</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#8b5cf6' }}>{staff.length}</span>
          <span className="office-stat-card__label">Employees</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#f59e0b' }}>
            ${Math.round(totalMonthly / staff.length).toLocaleString()}
          </span>
          <span className="office-stat-card__label">Avg. Salary</span>
        </div>
      </div>

      <div className="payroll-layout">
        <div className="office-section glass">
          <div className="office-section__header"><h2>Staff Salaries</h2></div>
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
                      <span className="office-team-avatar" style={{ background: deptColors[u.department] ?? '#8b5cf6' }}>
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
                <td colSpan={5}><strong>Total</strong></td>
                <td><strong>${totalMonthly.toLocaleString()}</strong></td>
                <td style={{ color: '#10b981' }}><strong>${(totalMonthly * 12).toLocaleString()}</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="office-section glass payroll-dept-breakdown">
          <div className="office-section__header"><h2>By Department</h2></div>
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
                    <div className="payroll-bar-fill" style={{ width: pct + '%', background: color }} />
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
          <div className="office-section__header"><h2>Payroll History</h2></div>
          {payrollRuns.map((run) => {
            const processor = users.find((u) => u.id === run.processedBy)
            return (
              <div key={run.id} className="payroll-run-item">
                <strong className="payroll-run-item__month">{run.month}</strong>
                <div className="payroll-run-item__info">
                  Processed by {processor?.name.split(' ')[0]} on {run.processedAt}
                  &nbsp;&mdash;&nbsp;{run.entries.length} employees
                </div>
                <span className="payroll-run-item__total">${run.total.toLocaleString()}</span>
                <span className="office-status-badge" style={{ color: '#10b981', borderColor: '#10b98140', background: '#10b98115' }}>
                  &#10003; Paid
                </span>
              </div>
            )
          })}
        </div>
      )}

      {showConfirm && (
        <div className="approval-modal-overlay" onClick={() => setShowConfirm(false)}>
          <div className="approval-modal glass" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '680px' }}>
            <div className="approval-modal__header">
              <h2>Process Payroll &mdash; {currentMonth}</h2>
              <button type="button" className="client-detail__close" onClick={() => setShowConfirm(false)}>&times;</button>
            </div>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px', fontSize: '0.875rem' }}>
              Review all employee salaries below. Confirming will mark payroll as processed for {currentMonth} and
              disburse payments to each employee&#39;s bank account on file.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table className="payroll-confirm-table">
                <thead>
                  <tr><th>Employee</th><th>Role</th><th>Bank</th><th>Amount</th></tr>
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
              <button type="button" className="btn btn--ghost" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// ─── Main Finance page ────────────────────────────────────────────────────────

type FinanceTab = 'overview' | 'invoices' | 'payroll'

export function OfficeFinance() {
  const { currentUser, invoices: allInvoices, addInvoice, markInvoicePaid, addNotification } = useOffice()
  const [activeTab,   setActiveTab]   = useState<FinanceTab>('overview')
  const [selectedInv, setSelectedInv] = useState<Invoice | null>(null)
  const [filter,      setFilter]      = useState<InvoiceStatus | 'all'>('all')
  const [showCreate,  setShowCreate]  = useState(false)

  const filtered = filter === 'all' ? allInvoices : allInvoices.filter((i) => i.status === filter)

  const filters: { id: InvoiceStatus | 'all'; label: string }[] = [
    { id: 'all',     label: 'All' },
    { id: 'paid',    label: 'Paid' },
    { id: 'sent',    label: 'Sent' },
    { id: 'overdue', label: 'Overdue' },
    { id: 'draft',   label: 'Draft' },
  ]

  function handleCreate(inv: Invoice) {
    addInvoice(inv)
    if (inv.status === 'sent') {
      users.filter((u) => u.role === 'client').forEach((u) => {
        addNotification({
          userId: u.id,
          type:   'invoice',
          title:  'New invoice: ' + inv.number,
          body:   '$' + inv.amount.toLocaleString() + ' due ' + inv.dueDate,
          time:   'just now',
          read:   false,
          link:   '/office/payments',
        })
      })
    }
  }

  const isPayrollUser = currentUser && ['admin', 'management', 'finance'].includes(currentUser.role as Role)

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Finance</h1>
          <p className="office-page-subtitle">Company finances — invoices, staff payroll, and P&amp;L overview.</p>
        </div>
        {activeTab === 'invoices' && (
          <button type="button" className="btn btn--primary" onClick={() => setShowCreate(true)}>
            + New Invoice
          </button>
        )}
      </div>

      <div className="office-tabs">
        <button
          type="button"
          className={`office-tab${activeTab === 'overview' ? ' office-tab--active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          type="button"
          className={`office-tab${activeTab === 'invoices' ? ' office-tab--active' : ''}`}
          onClick={() => setActiveTab('invoices')}
        >
          Client Invoices
          <span className="office-tab__badge" style={{ background: 'rgba(6,182,212,0.2)', color: '#06b6d4' }}>
            {allInvoices.length}
          </span>
        </button>
        {isPayrollUser && (
          <button
            type="button"
            className={`office-tab${activeTab === 'payroll' ? ' office-tab--active' : ''}`}
            onClick={() => setActiveTab('payroll')}
          >
            Staff Payroll
          </button>
        )}
      </div>

      {activeTab === 'overview' && <OverviewTab invoices={allInvoices} />}

      {activeTab === 'invoices' && (
        <div className="office-section glass">
          <div className="office-section__header">
            <h2>Invoices</h2>
            <div className="office-filter-row">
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
          </div>

          <table className="office-table">
            <thead>
              <tr>
                <th>Invoice</th><th>Client</th><th>Project</th>
                <th>Issued</th><th>Due</th><th>Amount</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => {
                const client  = getClient(inv.clientId)
                const project = getProject(inv.projectId)
                return (
                  <tr key={inv.id} className="office-table__row--clickable" onClick={() => setSelectedInv(inv)}>
                    <td><strong>{inv.number}</strong></td>
                    <td>{client?.company}</td>
                    <td>{project?.name.split(' ').slice(0, 3).join(' ')}&hellip;</td>
                    <td>{inv.date}</td>
                    <td>{inv.dueDate}</td>
                    <td><strong>${inv.amount.toLocaleString()}</strong></td>
                    <td>
                      <span className="office-status-badge" style={{ color: statusColor[inv.status], borderColor: statusColor[inv.status] + '40', background: statusColor[inv.status] + '15' }}>
                        {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <button type="button" className="office-table__action" onClick={(e) => { e.stopPropagation(); setSelectedInv(inv) }}>
                        View
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <p className="office-empty" style={{ padding: '24px', textAlign: 'center' }}>No invoices in this category.</p>
          )}
        </div>
      )}

      {activeTab === 'payroll' && isPayrollUser && currentUser && (
        <PayrollTab currentUser={currentUser} />
      )}

      {selectedInv && (
        <InvoiceDetail
          inv={allInvoices.find((i) => i.id === selectedInv.id) ?? selectedInv}
          onClose={() => setSelectedInv(null)}
          onMarkPaid={markInvoicePaid}
        />
      )}

      {showCreate && (
        <CreateInvoiceModal
          allInvoices={allInvoices}
          onClose={() => setShowCreate(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  )
}
