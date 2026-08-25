import { useState } from 'react'
import { useOffice } from '../context'
import { calendarEvents as seedEvents, users, type CalendarEvent, type CalendarEventType } from '../data'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const eventTypeColors: Record<CalendarEventType, string> = {
  meeting:  '#06b6d4',
  deadline: '#ef4444',
  review:   '#8b5cf6',
  holiday:  '#10b981',
  other:    '#f59e0b',
}

const eventTypeLabels: Record<CalendarEventType, string> = {
  meeting:  'Meeting',
  deadline: 'Deadline',
  review:   'Review',
  holiday:  'Holiday',
  other:    'Event',
}

type CalDay = { date: number; month: 'current' | 'prev' | 'next'; full: string }

function getMonthDays(year: number, month: number): CalDay[] {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()
  const startOffset = (firstDay + 6) % 7
  const days: CalDay[] = []

  for (let i = startOffset - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i
    const pm = month === 0 ? 11 : month - 1
    const py = month === 0 ? year - 1 : year
    days.push({ date: d, month: 'prev', full: `${py}-${String(pm + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}` })
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ date: i, month: 'current', full: `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}` })
  }

  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    const nm = month === 11 ? 0 : month + 1
    const ny = month === 11 ? year + 1 : year
    days.push({ date: i, month: 'next', full: `${ny}-${String(nm + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}` })
  }

  return days
}

const roleColors: Record<string, string> = {
  admin: '#ef4444', management: '#f59e0b', developer: '#06b6d4',
  designer: '#8b5cf6', client: '#10b981', finance: '#3b82f6',
}

function EventFormModal({
  currentUserId,
  onSave,
  onClose,
  initial,
}: {
  currentUserId: string
  onSave: (e: CalendarEvent) => void
  onClose: () => void
  initial?: CalendarEvent
}) {
  const isEdit = !!initial
  const today  = new Date().toISOString().split('T')[0]
  const [title,       setTitle]       = useState(initial?.title ?? '')
  const [date,        setDate]        = useState(initial?.date ?? today)
  const [startTime,   setStartTime]   = useState(initial?.startTime ?? '09:00')
  const [endTime,     setEndTime]     = useState(initial?.endTime ?? '10:00')
  const [type,        setType]        = useState<CalendarEventType>(initial?.type ?? 'meeting')
  const [attendeeIds, setAttendeeIds] = useState<string[]>(initial?.attendeeIds ?? [currentUserId])
  const [description, setDescription] = useState(initial?.description ?? '')
  const [location,    setLocation]    = useState(initial?.location ?? '')

  function toggleAttendee(id: string) {
    setAttendeeIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  function handleSave() {
    if (!title.trim() || !date) return
    const ev: CalendarEvent = {
      id:          initial?.id ?? 'ev-' + Date.now(),
      title:       title.trim(),
      date,
      startTime,
      endTime,
      type,
      attendeeIds,
      description: description.trim(),
      location:    location.trim() || undefined,
      createdBy:   initial?.createdBy ?? currentUserId,
    }
    onSave(ev)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal create-invoice-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>{isEdit ? 'Edit Event' : 'New Event'}</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="ci-grid">
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">Event Title</label>
            <input
              className="pay-input"
              placeholder="e.g. Project Kickoff Meeting"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="settings-label">Date</label>
            <input type="date" className="pay-input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Event Type</label>
            <select className="pay-input" value={type} onChange={(e) => setType(e.target.value as CalendarEventType)}>
              <option value="meeting">Meeting</option>
              <option value="deadline">Deadline</option>
              <option value="review">Review</option>
              <option value="holiday">Holiday</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-row">
            <label className="settings-label">Start Time</label>
            <input type="time" className="pay-input" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">End Time</label>
            <input type="time" className="pay-input" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
          </div>
          <div className="form-row">
            <label className="settings-label">Location (optional)</label>
            <input
              className="pay-input"
              placeholder="Virtual / Office / Address"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="form-row" style={{ gridColumn: '1 / -1' }}>
            <label className="settings-label">Description</label>
            <textarea
              className="pay-input"
              rows={3}
              style={{ resize: 'vertical' }}
              placeholder="What is this event about?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="np-team">
          <label className="settings-label">Attendees</label>
          <div className="np-team__grid">
            {users.filter((u) => u.role !== 'client').map((u) => {
              const sel = attendeeIds.includes(u.id)
              return (
                <button
                  key={u.id}
                  type="button"
                  className={`np-team__member${sel ? ' np-team__member--selected' : ''}`}
                  onClick={() => toggleAttendee(u.id)}
                >
                  <span
                    className="office-team-avatar np-team__avatar"
                    style={{ background: roleColors[u.role] ?? '#8b5cf6' }}
                  >
                    {u.initials}
                  </span>
                  <span className="np-team__name">{u.name.split(' ')[0]}</span>
                  <span className="np-team__role">{u.role}</span>
                  {sel && <span className="np-team__check">&#10003;</span>}
                </button>
              )
            })}
          </div>
        </div>

        <div className="approval-modal__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleSave}
            disabled={!title.trim() || !date}
          >
            {isEdit ? 'Update Event' : 'Create Event'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export function OfficeCalendar() {
  const { currentUser } = useOffice()
  const today = new Date()
  const [viewYear,      setViewYear]      = useState(today.getFullYear())
  const [viewMonth,     setViewMonth]     = useState(today.getMonth())
  const [events,        setEvents]        = useState<CalendarEvent[]>(seedEvents)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [showNew,       setShowNew]       = useState(false)
  const [editingEvent,  setEditingEvent]  = useState<CalendarEvent | null>(null)

  if (!currentUser) return null

  const canCreate = currentUser.role !== 'client'
  const days = getMonthDays(viewYear, viewMonth)
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  function prevMonth() {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11) }
    else setViewMonth((m) => m - 1)
  }

  function nextMonth() {
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0) }
    else setViewMonth((m) => m + 1)
  }

  function handleEventSave(ev: CalendarEvent) {
    if (editingEvent) {
      setEvents((prev) => prev.map((e) => e.id === ev.id ? ev : e))
      setEditingEvent(null)
    } else {
      setEvents((prev) => [...prev, ev])
    }
    setShowNew(false)
  }

  const upcomingEvents = events
    .filter((e) => e.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 7)

  const canEditSelected =
    selectedEvent &&
    canCreate &&
    (selectedEvent.createdBy === currentUser.id ||
      currentUser.role === 'admin' ||
      currentUser.role === 'management')

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Calendar</h1>
          <p className="office-page-subtitle">Schedule meetings, track deadlines, and manage events.</p>
        </div>
        {canCreate && (
          <button type="button" className="btn btn--primary" onClick={() => setShowNew(true)}>
            + New Event
          </button>
        )}
      </div>

      <div className="cal-layout">
        <div className="cal-main glass">
          <div className="cal-nav">
            <button type="button" className="cal-nav__btn" onClick={prevMonth} aria-label="Previous month">
              &larr;
            </button>
            <h2 className="cal-nav__title">{MONTH_NAMES[viewMonth]} {viewYear}</h2>
            <button type="button" className="cal-nav__btn" onClick={nextMonth} aria-label="Next month">
              &rarr;
            </button>
          </div>

          <div className="cal-grid">
            {DAY_NAMES.map((d) => (
              <div key={d} className="cal-grid__header">{d}</div>
            ))}
            {days.map((day, i) => {
              const dayEvents = events.filter((e) => e.date === day.full)
              const isToday   = day.full === todayStr && day.month === 'current'
              return (
                <div
                  key={i}
                  className={`cal-cell${day.month !== 'current' ? ' cal-cell--dim' : ''}${isToday ? ' cal-cell--today' : ''}`}
                >
                  <span className="cal-cell__num">{day.date}</span>
                  <div className="cal-cell__events">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        className="cal-event-chip"
                        style={{
                          background:  eventTypeColors[ev.type] + '22',
                          color:       eventTypeColors[ev.type],
                          borderColor: eventTypeColors[ev.type] + '55',
                        }}
                        onClick={() => setSelectedEvent(ev)}
                      >
                        {ev.title}
                      </button>
                    ))}
                    {dayEvents.length > 3 && (
                      <span className="cal-cell__more">+{dayEvents.length - 3} more</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <aside className="cal-sidebar">
          <div className="cal-sidebar__section glass">
            <h3 className="cal-sidebar__title">Upcoming</h3>
            {upcomingEvents.length === 0 ? (
              <p className="office-empty" style={{ padding: '8px 0' }}>No upcoming events.</p>
            ) : (
              upcomingEvents.map((ev) => {
                const color = eventTypeColors[ev.type]
                return (
                  <button
                    key={ev.id}
                    type="button"
                    className="cal-upcoming-item"
                    onClick={() => setSelectedEvent(ev)}
                  >
                    <span className="cal-upcoming-item__dot" style={{ background: color }} />
                    <div className="cal-upcoming-item__info">
                      <strong>{ev.title}</strong>
                      <span>{ev.date}{ev.startTime ? ' · ' + ev.startTime : ''}</span>
                    </div>
                    <span className="cal-upcoming-item__type" style={{ color }}>{eventTypeLabels[ev.type]}</span>
                  </button>
                )
              })
            )}
          </div>

          <div className="cal-sidebar__section glass">
            <h3 className="cal-sidebar__title">Legend</h3>
            {(Object.entries(eventTypeColors) as [CalendarEventType, string][]).map(([type, color]) => (
              <div key={type} className="cal-legend-row">
                <span className="cal-legend-dot" style={{ background: color }} />
                <span>{eventTypeLabels[type]}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {selectedEvent && (
        <div className="approval-modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="approval-modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="approval-modal__header">
              <div>
                <span
                  className="office-status-badge"
                  style={{
                    color:        eventTypeColors[selectedEvent.type],
                    borderColor:  eventTypeColors[selectedEvent.type] + '40',
                    background:   eventTypeColors[selectedEvent.type] + '15',
                    marginBottom: '6px',
                    display:      'inline-block',
                  }}
                >
                  {eventTypeLabels[selectedEvent.type]}
                </span>
                <h2 style={{ margin: 0 }}>{selectedEvent.title}</h2>
              </div>
              <button
                type="button"
                className="client-detail__close"
                onClick={() => setSelectedEvent(null)}
              >
                &times;
              </button>
            </div>

            <div className="cal-event-detail">
              <div className="cal-event-detail__row">
                <span>Date</span>
                <strong>{selectedEvent.date}</strong>
              </div>
              {selectedEvent.startTime && (
                <div className="cal-event-detail__row">
                  <span>Time</span>
                  <strong>
                    {selectedEvent.startTime}
                    {selectedEvent.endTime ? ' – ' + selectedEvent.endTime : ''}
                  </strong>
                </div>
              )}
              {selectedEvent.location && (
                <div className="cal-event-detail__row">
                  <span>Location</span>
                  <strong>{selectedEvent.location}</strong>
                </div>
              )}
              {selectedEvent.description && (
                <div className="cal-event-detail__row cal-event-detail__row--desc">
                  <span>Details</span>
                  <p>{selectedEvent.description}</p>
                </div>
              )}
              {selectedEvent.attendeeIds.length > 0 && (
                <div className="cal-event-detail__row">
                  <span>Attendees</span>
                  <div className="cal-event-detail__attendees">
                    {selectedEvent.attendeeIds.map((id) => {
                      const u = users.find((x) => x.id === id)
                      return u ? (
                        <span key={id} className="cal-attendee-chip" title={u.name}>
                          {u.name.split(' ')[0]}
                        </span>
                      ) : null
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="approval-modal__actions">
              {canEditSelected && (
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => { setEditingEvent(selectedEvent); setSelectedEvent(null) }}
                >
                  Edit Event
                </button>
              )}
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setSelectedEvent(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {(showNew || editingEvent) && (
        <EventFormModal
          currentUserId={currentUser.id}
          initial={editingEvent ?? undefined}
          onClose={() => { setShowNew(false); setEditingEvent(null) }}
          onSave={handleEventSave}
        />
      )}
    </div>
  )
}
