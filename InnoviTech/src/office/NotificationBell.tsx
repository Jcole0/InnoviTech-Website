import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOffice } from './context'

const typeIcon: Record<string, string> = {
  approval:  '&#9998;',
  invoice:   '$',
  ticket:    '&#9993;',
  milestone: '&#10003;',
  message:   '&#9993;',
  general:   'i',
}

export function NotificationBell() {
  const { currentUser, notifications, markNotifRead, markAllNotifsRead } = useOffice()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const mine   = notifications.filter((n) => n.userId === currentUser?.id)
  const unread = mine.filter((n) => !n.read).length

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  function handleClick(n: { id: string; link: string }) {
    markNotifRead(n.id)
    setOpen(false)
    navigate(n.link)
  }

  return (
    <div className="notif-bell" ref={ref}>
      <button
        type="button"
        className="notif-bell__btn"
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
      >
        <span className="notif-bell__icon">&#128276;</span>
        {unread > 0 && <span className="notif-bell__badge">{unread}</span>}
      </button>

      {open && (
        <div className="notif-dropdown glass">
          <div className="notif-dropdown__header">
            <strong>Notifications</strong>
            {unread > 0 && currentUser && (
              <button
                type="button"
                className="notif-dropdown__mark-read"
                onClick={() => markAllNotifsRead(currentUser.id)}
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="notif-dropdown__list">
            {mine.length === 0 ? (
              <p className="notif-dropdown__empty">No notifications</p>
            ) : (
              mine.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`notif-item${n.read ? ' notif-item--read' : ''}`}
                  onClick={() => handleClick(n)}
                >
                  <span
                    className="notif-item__icon"
                    dangerouslySetInnerHTML={{ __html: typeIcon[n.type] ?? 'i' }}
                  />
                  <div className="notif-item__body">
                    <strong>{n.title}</strong>
                    <span>{n.body}</span>
                    <span className="notif-item__time">{n.time}</span>
                  </div>
                  {!n.read && <span className="notif-item__dot" />}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
