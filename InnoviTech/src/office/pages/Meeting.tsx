import { useState, useRef, useEffect } from 'react'
import { useOffice } from '../context'
import { users } from '../data'

type MeetingRoom = {
  id:             string
  name:           string
  topic:          string
  createdBy:      string
  status:         'open' | 'scheduled' | 'ended'
  participantIds: string[]
  scheduledFor?:  string
}

const SEED_ROOMS: MeetingRoom[] = [
  {
    id:             'room-1',
    name:           'Daily Standup',
    topic:          'Daily team sync — all departments',
    createdBy:      'u1',
    status:         'open',
    participantIds: ['u1', 'u2', 'u3'],
  },
  {
    id:             'room-2',
    name:           'Design Review',
    topic:          'Review latest UI mockups and prototypes',
    createdBy:      'u4',
    status:         'open',
    participantIds: ['u2', 'u4'],
  },
  {
    id:             'room-3',
    name:           'Client Call — TechMart',
    topic:          'Project status update with client',
    createdBy:      'u2',
    status:         'scheduled',
    participantIds: ['u2', 'u5'],
    scheduledFor:   '2026-05-30 14:00',
  },
  {
    id:             'room-4',
    name:           'Finance Briefing',
    topic:          'Monthly financial review and payroll update',
    createdBy:      'u6',
    status:         'open',
    participantIds: ['u1', 'u2', 'u6'],
  },
]

const roleColors: Record<string, string> = {
  admin:      '#ef4444',
  management: '#f59e0b',
  developer:  '#06b6d4',
  designer:   '#8b5cf6',
  client:     '#10b981',
  finance:    '#3b82f6',
}

function CreateRoomModal({
  onClose,
  onCreate,
  currentUserId,
}: {
  onClose: () => void
  onCreate: (room: MeetingRoom) => void
  currentUserId: string
}) {
  const [name,         setName]         = useState('')
  const [topic,        setTopic]        = useState('')
  const [isScheduled,  setIsScheduled]  = useState(false)
  const [scheduledFor, setScheduledFor] = useState('')
  const [inviteeIds,   setInviteeIds]   = useState<string[]>([currentUserId])

  function toggleInvitee(id: string) {
    setInviteeIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  function handleCreate() {
    if (!name.trim()) return
    const room: MeetingRoom = {
      id:             'room-' + Date.now(),
      name:           name.trim(),
      topic:          topic.trim() || name.trim(),
      createdBy:      currentUserId,
      status:         isScheduled ? 'scheduled' : 'open',
      participantIds: inviteeIds,
      scheduledFor:   isScheduled ? scheduledFor : undefined,
    }
    onCreate(room)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>Create Meeting Room</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="new-ticket-form">
          <div className="form-row">
            <label className="settings-label">Room Name</label>
            <input
              className="pay-input"
              placeholder="e.g. Project Kickoff"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="settings-label">Topic / Agenda</label>
            <input
              className="pay-input"
              placeholder="What is this meeting about?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="settings-label" style={{ flexDirection: 'row', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={isScheduled}
                onChange={(e) => setIsScheduled(e.target.checked)}
                style={{ width: 'auto' }}
              />
              Schedule for a specific time
            </label>
          </div>
          {isScheduled && (
            <div className="form-row">
              <label className="settings-label">Date &amp; Time</label>
              <input
                type="datetime-local"
                className="pay-input"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
              />
            </div>
          )}
          <div className="form-row">
            <label className="settings-label">Invite Participants</label>
            <div className="np-team__grid" style={{ marginTop: '8px' }}>
              {users.filter((u) => u.id !== currentUserId).map((u) => {
                const sel = inviteeIds.includes(u.id)
                return (
                  <button
                    key={u.id}
                    type="button"
                    className={`np-team__member${sel ? ' np-team__member--selected' : ''}`}
                    onClick={() => toggleInvitee(u.id)}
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
        </div>
        <div className="approval-modal__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleCreate}
            disabled={!name.trim()}
          >
            Create Room
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

function MeetingView({
  room,
  currentUserId,
  onLeave,
}: {
  room:          MeetingRoom
  currentUserId: string
  onLeave:       () => void
}) {
  const videoRef    = useRef<HTMLVideoElement>(null)
  const [stream,    setStream]    = useState<MediaStream | null>(null)
  const [isMuted,   setIsMuted]   = useState(false)
  const [videoOff,  setVideoOff]  = useState(false)
  const [camError,  setCamError]  = useState(false)
  const [elapsed,   setElapsed]   = useState(0)

  useEffect(() => {
    let local: MediaStream | null = null
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((s) => {
        local = s
        setStream(s)
        if (videoRef.current) videoRef.current.srcObject = s
      })
      .catch(() => setCamError(true))
    return () => { local?.getTracks().forEach((t) => t.stop()) }
  }, [])

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [])

  function toggleMute() {
    stream?.getAudioTracks().forEach((t) => { t.enabled = isMuted })
    setIsMuted((m) => !m)
  }

  function toggleVideo() {
    stream?.getVideoTracks().forEach((t) => { t.enabled = videoOff })
    setVideoOff((v) => !v)
  }

  function fmt(s: number) {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  const me = users.find((u) => u.id === currentUserId)
  const participants = room.participantIds.map((id) => users.find((u) => u.id === id)).filter(Boolean)
  const jitsiName = ('InoviTech-' + room.name).replace(/[^a-zA-Z0-9-]/g, '-').replace(/-+/g, '-')
  const jitsiUrl  = `https://meet.jit.si/${jitsiName}`

  return (
    <div className="meeting-view">
      <div className="meeting-view__header glass">
        <div className="meeting-view__header-left">
          <span className="meeting-live-dot" />
          <div>
            <h2 className="meeting-view__title">{room.name}</h2>
            <span className="meeting-view__elapsed">{fmt(elapsed)} &mdash; {participants.length} participant{participants.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
        <div className="meeting-view__header-right">
          <a
            href={jitsiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
            style={{ fontSize: '0.8125rem' }}
          >
            &#8599; Launch Full Video Call
          </a>
          <button
            type="button"
            className="btn btn--ghost"
            style={{ borderColor: 'rgba(239,68,68,0.4)', color: '#ef4444', fontSize: '0.8125rem' }}
            onClick={onLeave}
          >
            Leave
          </button>
        </div>
      </div>

      <div className="meeting-view__body">
        <div className="meeting-view__stage">
          {camError ? (
            <div className="meeting-view__no-cam glass">
              <span style={{ fontSize: '3.5rem', opacity: 0.5 }}>&#128247;</span>
              <p style={{ fontWeight: 600 }}>Camera unavailable</p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', maxWidth: '280px', textAlign: 'center' }}>
                Grant camera permission in your browser, or launch the full video call above for HD video.
              </p>
              <a href={jitsiUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary" style={{ marginTop: '8px' }}>
                &#8599; Open Video Call
              </a>
            </div>
          ) : (
            <div className="meeting-view__cam-wrap">
              {videoOff ? (
                <div className="meeting-view__cam-off">
                  <div
                    className="office-team-avatar"
                    style={{
                      width: '80px',
                      height: '80px',
                      fontSize: '1.6rem',
                      background: roleColors[me?.role ?? 'developer'],
                    }}
                  >
                    {me?.initials ?? '?'}
                  </div>
                  <span style={{ marginTop: '12px', color: '#94a3b8' }}>Camera off</span>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="meeting-view__video"
                />
              )}
              <div className="meeting-view__cam-label">
                {me?.name.split(' ')[0] ?? 'You'}
                {isMuted && <span style={{ marginLeft: '6px', opacity: 0.7 }}>&#128263;</span>}
              </div>
            </div>
          )}
        </div>

        <aside className="meeting-view__participants glass">
          <h3 className="meeting-view__participants-title">
            Participants
            <span className="meeting-view__participants-count">{participants.length}</span>
          </h3>
          <div className="meeting-view__participant-list">
            {participants.map((u) => {
              if (!u) return null
              const isMe = u.id === currentUserId
              return (
                <div key={u.id} className="meeting-view__participant">
                  <div
                    className="meeting-view__participant-avatar"
                    style={{ background: roleColors[u.role] ?? '#8b5cf6' }}
                  >
                    {u.initials}
                  </div>
                  <div className="meeting-view__participant-info">
                    <strong>{u.name.split(' ')[0]}{isMe ? ' (You)' : ''}</strong>
                    <span style={{ textTransform: 'capitalize' }}>{u.role}</span>
                  </div>
                  <span
                    className="office-status-dot"
                    style={{ background: '#10b981', width: '8px', height: '8px', flexShrink: 0 }}
                  />
                </div>
              )
            })}
          </div>

          <div className="meeting-view__jitsi-promo">
            <p>Multi-person HD video &amp; screen share:</p>
            <a
              href={jitsiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              style={{ width: '100%', textAlign: 'center', fontSize: '0.8rem', marginTop: '6px' }}
            >
              &#8599; Open Full Video Call
            </a>
          </div>
        </aside>
      </div>

      <div className="meeting-view__controls">
        <button
          type="button"
          className={`meeting-ctrl-btn${isMuted ? ' meeting-ctrl-btn--off' : ''}`}
          onClick={toggleMute}
        >
          <span style={{ fontSize: '1.25rem' }}>{isMuted ? '&#128263;' : '&#127908;'}</span>
          <span>{isMuted ? 'Unmute' : 'Mute'}</span>
        </button>
        <button
          type="button"
          className={`meeting-ctrl-btn${videoOff ? ' meeting-ctrl-btn--off' : ''}`}
          onClick={toggleVideo}
        >
          <span style={{ fontSize: '1.25rem' }}>&#128247;</span>
          <span>{videoOff ? 'Start Video' : 'Stop Video'}</span>
        </button>
        <button
          type="button"
          className="meeting-ctrl-btn meeting-ctrl-btn--danger"
          onClick={onLeave}
        >
          <span style={{ fontSize: '1.25rem' }}>&#128222;</span>
          <span>End</span>
        </button>
      </div>
    </div>
  )
}

export function OfficeMeeting() {
  const { currentUser } = useOffice()
  const [rooms,       setRooms]       = useState<MeetingRoom[]>(SEED_ROOMS)
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null)
  const [showCreate,  setShowCreate]  = useState(false)

  if (!currentUser) return null

  const activeRoom = rooms.find((r) => r.id === activeRoomId)

  function joinRoom(roomId: string) {
    setRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              status: 'open' as const,
              participantIds: r.participantIds.includes(currentUser!.id)
                ? r.participantIds
                : [...r.participantIds, currentUser!.id],
            }
          : r,
      ),
    )
    setActiveRoomId(roomId)
  }

  function leaveRoom() {
    setActiveRoomId(null)
  }

  function handleCreateRoom(room: MeetingRoom) {
    setRooms((prev) => [room, ...prev])
    setActiveRoomId(room.id)
  }

  if (activeRoom) {
    return (
      <MeetingView
        room={activeRoom}
        currentUserId={currentUser.id}
        onLeave={leaveRoom}
      />
    )
  }

  const openRooms      = rooms.filter((r) => r.status === 'open')
  const scheduledRooms = rooms.filter((r) => r.status === 'scheduled')

  return (
    <div className="office-page">
      <div className="office-page-header">
        <div>
          <h1 className="office-page-title">Meeting Rooms</h1>
          <p className="office-page-subtitle">Start or join a video call with your team — real camera &amp; mic in-browser.</p>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => setShowCreate(true)}>
          + New Room
        </button>
      </div>

      <div className="office-stats-row">
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#10b981' }}>{openRooms.length}</span>
          <span className="office-stat-card__label">Live Now</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#f59e0b' }}>{scheduledRooms.length}</span>
          <span className="office-stat-card__label">Scheduled</span>
        </div>
        <div className="office-stat-card glass">
          <span className="office-stat-card__value" style={{ color: '#06b6d4' }}>
            {rooms.reduce((s, r) => s + r.participantIds.length, 0)}
          </span>
          <span className="office-stat-card__label">Total Participants</span>
        </div>
      </div>

      {openRooms.length > 0 && (
        <div className="meeting-rooms-section">
          <h2 className="meeting-section-title">
            <span className="meeting-live-dot" style={{ display: 'inline-block', marginRight: '8px' }} />
            Live Rooms
          </h2>
          <div className="meeting-rooms-grid">
            {openRooms.map((room) => {
              const creator = users.find((u) => u.id === room.createdBy)
              return (
                <div key={room.id} className="meeting-room-card glass">
                  <div className="meeting-room-card__live-dot" />
                  <div className="meeting-room-card__body">
                    <h3>{room.name}</h3>
                    <p>{room.topic}</p>
                    <div className="meeting-room-card__meta">
                      <div className="meeting-room-card__avatars">
                        {room.participantIds.slice(0, 5).map((uid) => {
                          const u = users.find((x) => x.id === uid)
                          return u ? (
                            <span
                              key={uid}
                              className="office-team-avatar meeting-room-card__avatar"
                              style={{ background: roleColors[u.role] ?? '#8b5cf6' }}
                              title={u.name}
                            >
                              {u.initials}
                            </span>
                          ) : null
                        })}
                        {room.participantIds.length > 5 && (
                          <span className="meeting-room-card__extra">
                            +{room.participantIds.length - 5}
                          </span>
                        )}
                      </div>
                      <span className="meeting-room-card__count">
                        {room.participantIds.length} in room
                      </span>
                    </div>
                    <span className="meeting-room-card__creator">
                      Created by {creator?.name.split(' ')[0]}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary meeting-room-card__join"
                    onClick={() => joinRoom(room.id)}
                  >
                    Join
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {scheduledRooms.length > 0 && (
        <div className="meeting-rooms-section">
          <h2 className="meeting-section-title" style={{ color: '#f59e0b' }}>
            Scheduled
          </h2>
          <div className="meeting-rooms-grid">
            {scheduledRooms.map((room) => {
              const creator = users.find((u) => u.id === room.createdBy)
              return (
                <div key={room.id} className="meeting-room-card meeting-room-card--scheduled glass">
                  <div className="meeting-room-card__body">
                    <h3>{room.name}</h3>
                    <p>{room.topic}</p>
                    {room.scheduledFor && (
                      <span className="meeting-room-card__time">
                        &#128337; {room.scheduledFor}
                      </span>
                    )}
                    <div className="meeting-room-card__meta">
                      <div className="meeting-room-card__avatars">
                        {room.participantIds.slice(0, 5).map((uid) => {
                          const u = users.find((x) => x.id === uid)
                          return u ? (
                            <span
                              key={uid}
                              className="office-team-avatar meeting-room-card__avatar"
                              style={{ background: roleColors[u.role] ?? '#8b5cf6' }}
                              title={u.name}
                            >
                              {u.initials}
                            </span>
                          ) : null
                        })}
                      </div>
                      <span className="meeting-room-card__creator">
                        By {creator?.name.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn--secondary meeting-room-card__join"
                    onClick={() => joinRoom(room.id)}
                  >
                    Join Early
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {showCreate && (
        <CreateRoomModal
          currentUserId={currentUser.id}
          onClose={() => setShowCreate(false)}
          onCreate={handleCreateRoom}
        />
      )}
    </div>
  )
}
