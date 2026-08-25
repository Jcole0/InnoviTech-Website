import { useState } from 'react'
import { useOffice } from '../context'
import { clients, projects, payments, type Invoice, type Client } from '../data'

const statusColor: Record<string, string> = {
  draft:   '#6b7280',
  sent:    '#06b6d4',
  paid:    '#10b981',
  overdue: '#ef4444',
}

type PayStep = 'idle' | 'form' | 'success'

function PayModal({ inv, onClose, onPaid }: { inv: Invoice; onClose: () => void; onPaid: (id: string) => void }) {
  const [step, setStep] = useState<PayStep>('form')
  const [method, setMethod] = useState<'card' | 'bank' | 'mobile_money'>('card')
  const [cardNum, setCardNum] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [name, setName] = useState('')

  const client = clients.find((c) => c.id === inv.clientId)
  const subtotal = inv.amount
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + tax

  function handlePay() {
    onPaid(inv.id)
    setStep('success')
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal pay-modal glass" onClick={(e) => e.stopPropagation()}>
        {step === 'form' && (
          <>
            <div className="approval-modal__header">
              <h2>Pay {inv.number}</h2>
              <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
            </div>

            <div className="pay-modal__summary">
              <div className="pay-modal__summary-row">
                <span>Invoice</span>
                <strong>{inv.number}</strong>
              </div>
              <div className="pay-modal__summary-row">
                <span>Client</span>
                <strong>{client?.company}</strong>
              </div>
              <div className="pay-modal__summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="pay-modal__summary-row">
                <span>Tax (5%)</span>
                <span>${tax.toLocaleString()}</span>
              </div>
              <div className="pay-modal__summary-row pay-modal__summary-row--total">
                <span>Total</span>
                <strong>${total.toLocaleString()}</strong>
              </div>
            </div>

            <div className="pay-modal__methods">
              {(['card', 'bank', 'mobile_money'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`pay-method-btn${method === m ? ' pay-method-btn--active' : ''}`}
                  onClick={() => setMethod(m)}
                >
                  {m === 'card' ? 'Credit / Debit Card' : m === 'bank' ? 'Bank Transfer' : 'Mobile Money'}
                </button>
              ))}
            </div>

            {method === 'card' && (
              <div className="pay-modal__form">
                <div className="form-row">
                  <label>Cardholder Name</label>
                  <input
                    className="pay-input"
                    placeholder="John Mensah"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <label>Card Number</label>
                  <input
                    className="pay-input"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                  />
                </div>
                <div className="pay-modal__form-row2">
                  <div className="form-row">
                    <label>Expiry</label>
                    <input className="pay-input" placeholder="MM/YY" maxLength={5} value={expiry} onChange={(e) => setExpiry(e.target.value)} />
                  </div>
                  <div className="form-row">
                    <label>CVV</label>
                    <input className="pay-input" placeholder="123" maxLength={4} value={cvv} onChange={(e) => setCvv(e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {method === 'bank' && (
              <div className="pay-modal__bank-details glass">
                <p className="pay-modal__bank-label">Transfer to the following account:</p>
                <div className="pay-modal__bank-row"><span>Bank</span><strong>GTBank Ghana</strong></div>
                <div className="pay-modal__bank-row"><span>Account Name</span><strong>InoviTech Ltd</strong></div>
                <div className="pay-modal__bank-row"><span>Account No.</span><strong>0123456789</strong></div>
                <div className="pay-modal__bank-row"><span>Reference</span><strong>{inv.number}</strong></div>
                <p className="pay-modal__bank-note">Include the reference number so we can match your payment automatically.</p>
              </div>
            )}

            {method === 'mobile_money' && (
              <div className="pay-modal__bank-details glass">
                <p className="pay-modal__bank-label">Send Mobile Money to:</p>
                <div className="pay-modal__bank-row"><span>Network</span><strong>MTN / Vodafone / AirtelTigo</strong></div>
                <div className="pay-modal__bank-row"><span>Number</span><strong>+233 20 000 0001</strong></div>
                <div className="pay-modal__bank-row"><span>Name</span><strong>InoviTech Ltd</strong></div>
                <div className="pay-modal__bank-row"><span>Reference</span><strong>{inv.number}</strong></div>
              </div>
            )}

            <div className="approval-modal__actions" style={{ marginTop: '16px' }}>
              <button type="button" className="btn btn--primary" onClick={handlePay}>
                Pay ${total.toLocaleString()}
              </button>
              <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
            </div>

            <p className="pay-modal__secure">
              &#128274; Secured by InoviTech Payments. Test mode &mdash; no real charges.
            </p>
          </>
        )}

        {step === 'success' && (
          <div className="pay-modal__success">
            <div className="pay-modal__success-icon">&#10003;</div>
            <h2>Payment Successful!</h2>
            <p>
              Your payment of <strong>${total.toLocaleString()}</strong> for{' '}
              <strong>{inv.number}</strong> has been received.
            </p>
            <p className="pay-modal__ref">
              Reference: <strong>{'TXN-' + Date.now().toString().slice(-8)}</strong>
            </p>
            <button type="button" className="btn btn--primary" onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function OfficePayments() {
  const { currentUser, invoices, markInvoicePaid } = useOffice()
  const [payingInv, setPayingInv] = useState<Invoice | null>(null)

  if (!currentUser) return null

  const isClient = currentUser.role === 'client'
  const myClient: Client | undefined = isClient
    ? clients.find((c) => c.clientUserId === currentUser.id)
    : undefined
  const visible = isClient
    ? invoices.filter((i) => myClient ? i.clientId === myClient.id : false)
    : invoices

  const totalPaid  = visible.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0)
  const totalOwed  = visible.filter((i) => i.status === 'sent').reduce((s, i) => s + i.amount, 0)
  const totalOdue  = visible.filter((i) => i.status === 'overdue').reduce((s, i) => s + i.amount, 0)

  const paymentHistory = payments.filter((p) => visible.some((i) => i.id === p.invoiceId))

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Payments</h1>
          <p className="office-page-subtitle">
            {isClient ? 'View and pay your invoices securely.' : 'Track all client payments and outstanding balances.'}
          </p>
        </div>
      </div>

      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>${totalPaid.toLocaleString()}</span>
          <span className="office-stat-card__label">Total Paid</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>${totalOwed.toLocaleString()}</span>
          <span className="office-stat-card__label">Awaiting Payment</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#ef4444' }}>${totalOdue.toLocaleString()}</span>
          <span className="office-stat-card__label">Overdue</span>
        </div>
      </div>

      <div className="office-section glass">
        <div className="office-section__header">
          <h2>Invoices</h2>
        </div>
        <div className="pay-invoice-list">
          {visible.map((inv) => {
            const project = projects.find((p) => p.id === inv.projectId)
            const cfg = statusColor[inv.status]
            return (
              <div key={inv.id} className="pay-invoice-row">
                <div className="pay-invoice-row__info">
                  <strong>{inv.number}</strong>
                  <span>{project?.name.split(' ').slice(0, 3).join(' ')}</span>
                </div>
                <span className="pay-invoice-row__date">Due {inv.dueDate}</span>
                <strong className="pay-invoice-row__amount">${inv.amount.toLocaleString()}</strong>
                <span
                  className="office-status-badge"
                  style={{ color: cfg, borderColor: cfg + '40', background: cfg + '15' }}
                >
                  {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                </span>
                {(inv.status === 'sent' || inv.status === 'overdue') && (
                  <button
                    type="button"
                    className="btn btn--primary pay-now-btn"
                    onClick={() => setPayingInv(inv)}
                  >
                    Pay Now
                  </button>
                )}
                {inv.status === 'paid' && (
                  <span className="pay-invoice-row__paid-badge">&#10003; Paid</span>
                )}
                {inv.status === 'draft' && (
                  <span className="pay-invoice-row__draft-badge">Draft</span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {paymentHistory.length > 0 && (
        <div className="office-section glass">
          <div className="office-section__header">
            <h2>Payment History</h2>
          </div>
          <table className="office-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Method</th>
                <th>Reference</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.invoiceId.toUpperCase()}</strong></td>
                  <td>{p.date}</td>
                  <td style={{ textTransform: 'capitalize' }}>{p.method.replace('_', ' ')}</td>
                  <td><code style={{ fontSize: '0.8rem', opacity: 0.7 }}>{p.reference}</code></td>
                  <td style={{ color: '#10b981' }}><strong>${p.amount.toLocaleString()}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {payingInv && (
        <PayModal
          inv={invoices.find((i) => i.id === payingInv.id) ?? payingInv}
          onClose={() => setPayingInv(null)}
          onPaid={markInvoicePaid}
        />
      )}
    </div>
  )
}
