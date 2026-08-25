import { useOffice } from '../context'
import { monthlyStats, invoices, projects, tickets, users } from '../data'

const BAR_H = 160
const BAR_W = 40
const GAP = 18

function RevenueChart() {
  const maxVal = Math.max(...monthlyStats.map((m) => Math.max(m.revenue, m.invoiced)))
  const totalW = monthlyStats.length * (BAR_W * 2 + GAP + 12)

  return (
    <div className="analytics-chart-wrap">
      <h3 className="analytics-chart-title">Revenue vs Invoiced (USD)</h3>
      <div className="analytics-chart-scroll">
        <svg
          width={totalW}
          height={BAR_H + 52}
          xmlns="http://www.w3.org/2000/svg"
          className="analytics-svg"
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const y = Math.round(frac * BAR_H)
            return (
              <g key={frac}>
                <line
                  x1={0} y1={y} x2={totalW} y2={y}
                  stroke="rgba(226,232,240,0.07)" strokeWidth={1}
                />
                <text
                  x={0} y={y - 3}
                  fontSize={9} fill="rgba(148,163,184,0.5)"
                >
                  ${((1 - frac) * maxVal / 1000).toFixed(0)}k
                </text>
              </g>
            )
          })}

          {monthlyStats.map((m, i) => {
            const x = i * (BAR_W * 2 + GAP + 12) + 22
            const rH = Math.round((m.revenue / maxVal) * BAR_H)
            const iH = Math.round((m.invoiced / maxVal) * BAR_H)
            return (
              <g key={m.month}>
                {/* Invoiced bar */}
                <rect
                  x={x} y={BAR_H - iH}
                  width={BAR_W} height={iH}
                  rx={4} ry={4}
                  fill="rgba(139,92,246,0.35)"
                  stroke="rgba(139,92,246,0.6)"
                  strokeWidth={1}
                />
                {/* Revenue bar */}
                <rect
                  x={x + BAR_W + 4} y={BAR_H - rH}
                  width={BAR_W} height={rH}
                  rx={4} ry={4}
                  fill="rgba(6,182,212,0.5)"
                  stroke="rgba(6,182,212,0.8)"
                  strokeWidth={1}
                />
                {/* Month label */}
                <text
                  x={x + BAR_W + 2} y={BAR_H + 16}
                  fontSize={11} fill="rgba(148,163,184,0.7)"
                  textAnchor="middle"
                >
                  {m.month}
                </text>
                {/* Revenue value on top */}
                <text
                  x={x + BAR_W + BAR_W / 2 + 4} y={BAR_H - rH - 5}
                  fontSize={9} fill="rgba(6,182,212,0.9)"
                  textAnchor="middle"
                >
                  ${(m.revenue / 1000).toFixed(1)}k
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="analytics-legend">
        <span className="analytics-legend-item analytics-legend-item--invoiced">Invoiced</span>
        <span className="analytics-legend-item analytics-legend-item--revenue">Collected</span>
      </div>
    </div>
  )
}

function TicketChart() {
  const maxT = Math.max(...monthlyStats.map((m) => m.tickets), 1)
  const pts = monthlyStats.map((m, i) => {
    const x = 30 + i * 60
    const y = 100 - Math.round((m.tickets / maxT) * 80)
    return { x, y, t: m.tickets, label: m.month }
  })
  const polyline = pts.map((p) => `${p.x},${p.y}`).join(' ')
  const area = `${pts[0].x},100 ` + pts.map((p) => `${p.x},${p.y}`).join(' ') + ` ${pts[pts.length - 1].x},100`

  return (
    <div className="analytics-chart-wrap">
      <h3 className="analytics-chart-title">Ticket Volume</h3>
      <svg width="100%" height={140} viewBox="0 0 420 120" preserveAspectRatio="none" className="analytics-svg">
        <defs>
          <linearGradient id="ticketGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#ticketGrad)" />
        <polyline
          points={polyline}
          fill="none"
          stroke="#f59e0b"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {pts.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r={4} fill="#f59e0b" />
            <text x={p.x} y={p.y - 8} fontSize={9} fill="rgba(245,158,11,0.9)" textAnchor="middle">
              {p.t}
            </text>
            <text x={p.x} y={115} fontSize={9} fill="rgba(148,163,184,0.6)" textAnchor="middle">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function DonutChart({ value, total, color, label }: { value: number; total: number; color: string; label: string }) {
  const pct = total > 0 ? value / total : 0
  const r = 38
  const circ = 2 * Math.PI * r
  const dash = pct * circ
  return (
    <div className="analytics-donut">
      <svg width={100} height={100} viewBox="0 0 100 100">
        <circle cx={50} cy={50} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10} />
        <circle
          cx={50} cy={50} r={r}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeDasharray={`${dash} ${circ}`}
          strokeDashoffset={circ / 4}
          strokeLinecap="round"
        />
        <text x={50} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>{value}</text>
        <text x={50} y={60} textAnchor="middle" fontSize={8} fill="rgba(148,163,184,0.7)">of {total}</text>
      </svg>
      <span className="analytics-donut__label">{label}</span>
    </div>
  )
}

export function OfficeAnalytics() {
  const { currentUser } = useOffice()
  if (!currentUser) return null

  const totalRevenue = monthlyStats.reduce((s, m) => s + m.revenue, 0)
  const totalInvoiced = monthlyStats.reduce((s, m) => s + m.invoiced, 0)
  const outstanding = totalInvoiced - totalRevenue

  const projByStatus = {
    active:   projects.filter((p) => p.status === 'active').length,
    complete: projects.filter((p) => p.status === 'complete').length,
    planning: projects.filter((p) => p.status === 'planning').length,
    review:   projects.filter((p) => p.status === 'review').length,
  }

  const tktByStatus = {
    open:        tickets.filter((t) => t.status === 'open').length,
    in_progress: tickets.filter((t) => t.status === 'in_progress').length,
    resolved:    tickets.filter((t) => t.status === 'resolved').length,
  }

  const onlineCount = users.filter((u) => u.status === 'online').length
  const avgProgress = Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length)
  const thisMonthRev = monthlyStats[monthlyStats.length - 1].revenue
  const prevMonthRev = monthlyStats[monthlyStats.length - 2].revenue
  const revGrowth = Math.round(((thisMonthRev - prevMonthRev) / prevMonthRev) * 100)

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Analytics</h1>
          <p className="office-page-subtitle">Key metrics, revenue trends, and performance overview.</p>
        </div>
      </div>

      {/* KPI row */}
      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>
            ${(totalRevenue / 1000).toFixed(1)}k
          </span>
          <span className="office-stat-card__label">Total Revenue (7m)</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#ef4444' }}>
            ${(outstanding / 1000).toFixed(1)}k
          </span>
          <span className="office-stat-card__label">Outstanding</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: revGrowth >= 0 ? '#10b981' : '#ef4444' }}>
            {revGrowth >= 0 ? '+' : ''}{revGrowth}%
          </span>
          <span className="office-stat-card__label">MoM Revenue Growth</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>{avgProgress}%</span>
          <span className="office-stat-card__label">Avg Project Progress</span>
        </div>
      </div>

      {/* Revenue chart */}
      <div className="analytics-section glass">
        <RevenueChart />
      </div>

      {/* Two-column: ticket chart + donuts */}
      <div className="analytics-two-col">
        <div className="analytics-section glass">
          <TicketChart />
        </div>

        <div className="analytics-section glass">
          <h3 className="analytics-chart-title">Project Status</h3>
          <div className="analytics-donuts-row">
            <DonutChart value={projByStatus.active}   total={projects.length} color="#06b6d4" label="Active" />
            <DonutChart value={projByStatus.complete} total={projects.length} color="#10b981" label="Complete" />
            <DonutChart value={projByStatus.review}   total={projects.length} color="#f59e0b" label="Review" />
            <DonutChart value={projByStatus.planning} total={projects.length} color="#6b7280" label="Planning" />
          </div>
        </div>
      </div>

      {/* Bottom row: ticket breakdown + team snapshot */}
      <div className="analytics-two-col">
        <div className="analytics-section glass">
          <h3 className="analytics-chart-title">Ticket Breakdown</h3>
          <div className="analytics-bar-list">
            {(Object.entries(tktByStatus) as [string, number][]).map(([key, val]) => {
              const colorMap: Record<string, string> = { open: '#06b6d4', in_progress: '#f59e0b', resolved: '#10b981' }
              const labelMap: Record<string, string> = { open: 'Open', in_progress: 'In Progress', resolved: 'Resolved' }
              const total = Object.values(tktByStatus).reduce((a, b) => a + b, 0)
              const pct = total > 0 ? Math.round((val / total) * 100) : 0
              return (
                <div key={key} className="analytics-bar-list__item">
                  <div className="analytics-bar-list__label">
                    <span>{labelMap[key]}</span>
                    <span style={{ color: colorMap[key] }}>{val}</span>
                  </div>
                  <div className="office-progress-bar">
                    <div
                      className="office-progress-bar__fill"
                      style={{ width: pct + '%', background: colorMap[key] }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="analytics-section glass">
          <h3 className="analytics-chart-title">Team Snapshot</h3>
          <div className="analytics-team-snap">
            <div className="analytics-snap-item">
              <span className="analytics-snap-value" style={{ color: '#10b981' }}>{onlineCount}</span>
              <span className="analytics-snap-label">Online Now</span>
            </div>
            <div className="analytics-snap-item">
              <span className="analytics-snap-value" style={{ color: '#06b6d4' }}>{users.length}</span>
              <span className="analytics-snap-label">Total Staff</span>
            </div>
            <div className="analytics-snap-item">
              <span className="analytics-snap-value" style={{ color: '#8b5cf6' }}>{invoices.filter((i) => i.status === 'paid').length}</span>
              <span className="analytics-snap-label">Paid Invoices</span>
            </div>
            <div className="analytics-snap-item">
              <span className="analytics-snap-value" style={{ color: '#f59e0b' }}>{invoices.filter((i) => i.status === 'overdue').length}</span>
              <span className="analytics-snap-label">Overdue</span>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Project Progress</p>
            {projects.map((p) => (
              <div key={p.id} className="analytics-bar-list__item">
                <div className="analytics-bar-list__label">
                  <span style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'inline-block' }}>
                    {p.name.split(' ').slice(0, 3).join(' ')}
                  </span>
                  <span style={{ color: '#06b6d4' }}>{p.progress}%</span>
                </div>
                <div className="office-progress-bar">
                  <div
                    className="office-progress-bar__fill"
                    style={{ width: p.progress + '%', background: 'linear-gradient(90deg,#06b6d4,#8b5cf6)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
