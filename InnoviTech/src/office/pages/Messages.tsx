import { useState, useRef, useEffect } from 'react'
import { useOffice } from '../context'
import { conversations, users, type Message, type Conversation, type MessageAttachment } from '../data'

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function getUser(id: string) {
  return users.find((u) => u.id === id)
}

const roleColors: Record<string, string> = {
  admin:      '#ef4444',
  management: '#f59e0b',
  developer:  '#06b6d4',
  designer:   '#8b5cf6',
  client:     '#10b981',
  finance:    '#3b82f6',
}

function NewConversationModal({
  currentUserId,
  onClose,
  onCreate,
}: {
  currentUserId: string
  onClose: () => void
  onCreate: (c: Conversation) => void
}) {
  const [selected, setSelected] = useState<string[]>([])
  const [name,     setName]     = useState('')

  function toggleUser(id: string) {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  function canSubmit() { return selected.length > 0 }

  function handleCreate() {
    if (!canSubmit()) return
    const memberIds = [currentUserId, ...selected]
    let convoName = name.trim()
    if (!convoName) {
      if (selected.length === 1) {
        convoName = users.find((u) => u.id === selected[0])?.name ?? 'Direct Message'
      } else {
        convoName = selected.map((id) => users.find((u) => u.id === id)?.name.split(' ')[0]).join(', ')
      }
    }
    const c: Conversation = {
      id:       'conv-' + Date.now(),
      name:     convoName,
      memberIds,
      messages: [],
      isGroup:  selected.length > 1,
    }
    onCreate(c)
    onClose()
  }

  return (
    <div className="approval-modal-overlay" onClick={onClose}>
      <div className="approval-modal glass" onClick={(e) => e.stopPropagation()}>
        <div className="approval-modal__header">
          <h2>New Conversation</h2>
          <button type="button" className="client-detail__close" onClick={onClose}>&times;</button>
        </div>
        <div className="new-ticket-form">
          <div className="form-row">
            <label className="settings-label">Conversation Name (optional)</label>
            <input
              className="pay-input"
              placeholder="Leave blank to use member names"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label className="settings-label">Add Members</label>
            <div className="np-team__grid" style={{ marginTop: '8px' }}>
              {users.filter((u) => u.id !== currentUserId).map((u) => {
                const sel = selected.includes(u.id)
                return (
                  <button
                    key={u.id}
                    type="button"
                    className={`np-team__member${sel ? ' np-team__member--selected' : ''}`}
                    onClick={() => toggleUser(u.id)}
                  >
                    <span
                      className="office-team-avatar np-team__avatar"
                      style={{ background: roleColors[u.role] ?? '#8b5cf6' }}
                    >
                      {u.initials}
                    </span>
                    <span className="np-team__name">{u.name}</span>
                    <span className="np-team__role">{u.role}</span>
                    {sel && <span className="np-team__check">&#10003;</span>}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        <div className="approval-modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleCreate} disabled={!canSubmit()}>
            Start Conversation
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

const AUTO_REPLIES = [
  'Got it, thanks for the update!',
  'Sure, I will look into that shortly.',
  'Understood. Will follow up soon.',
  'Thanks! On it.',
  'Noted, I will handle this.',
  'Great, appreciate the heads-up.',
  'OK, let me check and confirm.',
  'Received. Will get back to you.',
  'Perfect, thanks!',
  'Acknowledged. On my radar.',
  'Makes sense. I will keep you posted.',
  'Sounds good. Let me take a look.',
  'Got the file, reviewing now.',
  'Received, I will check this shortly.',
  'Thanks for sharing!',
]

function getAutoReply() {
  return AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)]
}

function AttachmentView({ att }: { att: MessageAttachment }) {
  const isImage = att.mimeType.startsWith('image/')
  if (isImage) {
    return (
      <a href={att.url} download={att.name} className="messages-bubble__img-link">
        <img src={att.url} alt={att.name} className="messages-bubble__img" />
        <span className="messages-bubble__img-name">{att.name}</span>
      </a>
    )
  }
  return (
    <a href={att.url} download={att.name} className="messages-bubble__file-chip">
      <span className="messages-bubble__file-icon">&#128196;</span>
      <span className="messages-bubble__file-info">
        <strong>{att.name}</strong>
        <span>{att.size}</span>
      </span>
      <span style={{ flexShrink: 0 }}>&#8595;</span>
    </a>
  )
}

export function OfficeMessages() {
  const { currentUser, addNotification } = useOffice()
  const [convos,          setConvos]          = useState(conversations)
  const [activeId,        setActiveId]        = useState<string>(conversations[0].id)
  const [text,            setText]            = useState('')
  const [showNew,         setShowNew]         = useState(false)
  const [typingUserId,    setTypingUserId]    = useState<string | null>(null)
  const [pendingFile,     setPendingFile]     = useState<File | null>(null)
  const [pendingObjectUrl, setPendingObjectUrl] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const fileInputRef   = useRef<HTMLInputElement>(null)

  const activeConvo = convos.find((c) => c.id === activeId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeConvo?.messages.length, typingUserId])

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    if (pendingObjectUrl) URL.revokeObjectURL(pendingObjectUrl)
    setPendingFile(f)
    setPendingObjectUrl(URL.createObjectURL(f))
    e.target.value = ''
  }

  function clearPendingFile() {
    if (pendingObjectUrl) URL.revokeObjectURL(pendingObjectUrl)
    setPendingFile(null)
    setPendingObjectUrl(null)
  }

  function canSend() { return text.trim() !== '' || pendingFile !== null }

  function sendMessage() {
    if (!canSend() || !currentUser) return
    const now = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    let attachment: MessageAttachment | undefined
    if (pendingFile && pendingObjectUrl) {
      attachment = {
        name:     pendingFile.name,
        url:      pendingObjectUrl,
        size:     formatFileSize(pendingFile.size),
        mimeType: pendingFile.type || 'application/octet-stream',
      }
    }
    const msg: Message = {
      id:       'msg-' + Date.now(),
      senderId: currentUser.id,
      text:     text.trim(),
      time:     now,
      attachment,
    }
    const activeConvoSnapshot = convos.find((c) => c.id === activeId)
    const sentText = text.trim()
    setConvos((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, msg] } : c,
      ),
    )
    if (activeConvoSnapshot) {
      const otherMembers = activeConvoSnapshot.memberIds.filter((id) => id !== currentUser.id)
      otherMembers.forEach((userId) => {
        addNotification({
          userId,
          type:  'message',
          title: 'New message from ' + currentUser.name.split(' ')[0],
          body:  attachment && !sentText
            ? 'Sent a file: ' + attachment.name
            : sentText.slice(0, 60) + (sentText.length > 60 ? '...' : ''),
          time:  'just now',
          read:  false,
          link:  '/office/messages',
        })
      })
      if (otherMembers.length > 0) {
        const replierId = otherMembers[Math.floor(Math.random() * otherMembers.length)]
        const delay = 1400 + Math.random() * 1200
        setTypingUserId(replierId)
        setTimeout(() => {
          const replyMsg: Message = {
            id:       'msg-' + (Date.now() + 1),
            senderId: replierId,
            text:     getAutoReply(),
            time:     new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
          }
          setConvos((prev) =>
            prev.map((c) =>
              c.id === activeId ? { ...c, messages: [...c.messages, replyMsg] } : c,
            ),
          )
          setTypingUserId(null)
        }, delay)
      }
    }
    setText('')
    clearPendingFile()
  }

  if (!currentUser) return null

  return (
    <div className="office-page office-page--messages">
      <div className="messages-layout">
        <aside className="messages-sidebar glass">
          <div className="messages-sidebar__header">
            <h2>Messages</h2>
            <button type="button" className="messages-new-btn" onClick={() => setShowNew(true)} title="New conversation">
              +
            </button>
          </div>
          <div className="messages-convo-list">
            {convos
              .filter((c) => c.memberIds.includes(currentUser.id))
              .map((c) => {
                const lastMsg = c.messages[c.messages.length - 1]
                const sender = lastMsg ? getUser(lastMsg.senderId) : null
                const isActive = c.id === activeId
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`messages-convo-item${isActive ? ' messages-convo-item--active' : ''}`}
                    onClick={() => setActiveId(c.id)}
                  >
                    <div className="messages-convo-item__avatar">
                      {c.name.charAt(0)}
                    </div>
                    <div className="messages-convo-item__info">
                      <strong>{c.name}</strong>
                      {lastMsg && (
                        <span className="messages-convo-item__preview">
                          {sender?.name.split(' ')[0]}:{' '}
                          {lastMsg.attachment && !lastMsg.text
                            ? <span>&#128206; {lastMsg.attachment.name.slice(0, 22)}</span>
                            : lastMsg.text.slice(0, 38) + (lastMsg.text.length > 38 ? '...' : '')
                          }
                        </span>
                      )}
                    </div>
                    {lastMsg && (
                      <span className="messages-convo-item__time">{lastMsg.time}</span>
                    )}
                  </button>
                )
              })}
          </div>
        </aside>

        <div className="messages-chat glass">
          {activeConvo ? (
            <>
              <div className="messages-chat__header">
                <div className="messages-chat__title">
                  <strong>{activeConvo.name}</strong>
                  <span>{activeConvo.memberIds.length} members</span>
                </div>
                <div className="messages-chat__members">
                  {activeConvo.memberIds.map((mid) => {
                    const u = getUser(mid)
                    return u ? (
                      <span
                        key={mid}
                        className="office-team-avatar messages-chat__member-avatar"
                        style={{ background: roleColors[u.role] }}
                        title={u.name}
                      >
                        {u.initials}
                      </span>
                    ) : null
                  })}
                </div>
              </div>

              <div className="messages-chat__body">
                {activeConvo.messages.map((msg) => {
                  const sender = getUser(msg.senderId)
                  const isMe = msg.senderId === currentUser.id
                  return (
                    <div
                      key={msg.id}
                      className={`messages-bubble-row${isMe ? ' messages-bubble-row--me' : ''}`}
                    >
                      {!isMe && sender && (
                        <span
                          className="messages-bubble__avatar"
                          style={{ background: roleColors[sender.role] }}
                          title={sender.name}
                        >
                          {sender.initials}
                        </span>
                      )}
                      <div className="messages-bubble-wrap">
                        {!isMe && sender && (
                          <span className="messages-bubble__name">{sender.name.split(' ')[0]}</span>
                        )}
                        <div className={`messages-bubble${isMe ? ' messages-bubble--me' : ''}`}>
                          {msg.text && <span>{msg.text}</span>}
                          {msg.attachment && (
                            <div className={msg.text ? 'messages-bubble__attachment' : undefined}>
                              <AttachmentView att={msg.attachment} />
                            </div>
                          )}
                        </div>
                        <span className="messages-bubble__time">{msg.time}</span>
                      </div>
                    </div>
                  )
                })}
                {typingUserId && (() => {
                  const typist = getUser(typingUserId)
                  return typist ? (
                    <div className="messages-bubble-row">
                      <span
                        className="messages-bubble__avatar"
                        style={{ background: roleColors[typist.role] ?? '#8b5cf6' }}
                        title={typist.name}
                      >
                        {typist.initials}
                      </span>
                      <div className="messages-bubble-wrap">
                        <span className="messages-bubble__name">{typist.name.split(' ')[0]}</span>
                        <div className="messages-bubble messages-bubble--typing">
                          <span className="typing-dot" />
                          <span className="typing-dot" />
                          <span className="typing-dot" />
                        </div>
                      </div>
                    </div>
                  ) : null
                })()}
                <div ref={messagesEndRef} />
              </div>

              <div className="messages-chat__input-area">
                {pendingFile && (
                  <div className="messages-pending-file">
                    <span>&#128206;</span>
                    <span className="messages-pending-file__name">
                      {pendingFile.name} &mdash; {formatFileSize(pendingFile.size)}
                    </span>
                    <button
                      type="button"
                      className="messages-pending-file__clear"
                      onClick={clearPendingFile}
                    >
                      &times;
                    </button>
                  </div>
                )}
                <div className="messages-chat__input-row">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="file-upload-input"
                    onChange={handleFileSelect}
                  />
                  <button
                    type="button"
                    className="messages-attach-btn"
                    onClick={() => fileInputRef.current?.click()}
                    title="Attach file"
                  >
                    &#128206;
                  </button>
                  <input
                    className="messages-chat__input"
                    placeholder="Type a message..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                  />
                  <button
                    type="button"
                    className="btn btn--primary messages-chat__send"
                    onClick={sendMessage}
                    disabled={!canSend()}
                  >
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="messages-chat__empty">
              <p>Select a conversation to start messaging.</p>
            </div>
          )}
        </div>
      </div>

      {showNew && currentUser && (
        <NewConversationModal
          currentUserId={currentUser.id}
          onClose={() => setShowNew(false)}
          onCreate={(c) => {
            setConvos((prev) => [c, ...prev])
            setActiveId(c.id)
          }}
        />
      )}
    </div>
  )
}
