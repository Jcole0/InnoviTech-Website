import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'
import {
  users,
  userCredentials,
  notifications as seedNotifs,
  invoices as seedInvoices,
  type User,
  type Notification,
  type Invoice,
} from './data'

type OfficeContextValue = {
  currentUser: User | null
  login: (userId: string) => void
  loginAs: (user: User) => void
  loginByCredentials: (email: string, password: string) => boolean
  logout: () => void
  notifications: Notification[]
  addNotification: (n: Omit<Notification, 'id'>) => void
  markNotifRead: (id: string) => void
  markAllNotifsRead: (userId: string) => void
  invoices: Invoice[]
  addInvoice: (inv: Invoice) => void
  markInvoicePaid: (id: string) => void
  toastQueue: Notification[]
  dismissToast: (id: string) => void
}

const OfficeContext = createContext<OfficeContextValue | null>(null)

const STORAGE_KEY = 'inovitech_office_user'

export function OfficeProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return null
    return users.find((u) => u.id === saved) ?? null
  })

  const [notifications, setNotifications] = useState<Notification[]>(seedNotifs)
  const [invoices,      setInvoices]      = useState<Invoice[]>(seedInvoices)
  const [toastQueue,    setToastQueue]    = useState<Notification[]>([])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, currentUser.id)
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [currentUser])

  function login(userId: string) {
    const user = users.find((u) => u.id === userId)
    if (user) setCurrentUser(user)
  }

  function loginAs(user: User) { setCurrentUser(user) }
  function logout()             { setCurrentUser(null) }

  function loginByCredentials(email: string, password: string): boolean {
    const cred = userCredentials.find(
      (c) => c.email.toLowerCase() === email.toLowerCase() && c.password === password,
    )
    if (!cred) return false
    const user = users.find((u) => u.id === cred.userId)
    if (!user) return false
    setCurrentUser(user)
    return true
  }

  function addNotification(n: Omit<Notification, 'id'>) {
    const notif: Notification = { ...n, id: 'notif-' + Date.now() + '-' + Math.random() }
    setNotifications((prev) => [notif, ...prev])
    setToastQueue((prev) => [...prev, notif])
  }

  function dismissToast(id: string) {
    setToastQueue((prev) => prev.filter((t) => t.id !== id))
  }

  function markNotifRead(id: string) {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n))
  }

  function markAllNotifsRead(userId: string) {
    setNotifications((prev) => prev.map((n) => n.userId === userId ? { ...n, read: true } : n))
  }

  function addInvoice(inv: Invoice) {
    setInvoices((prev) => [inv, ...prev])
  }

  function markInvoicePaid(id: string) {
    setInvoices((prev) => prev.map((inv) => inv.id === id ? { ...inv, status: 'paid' } : inv))
  }

  return (
    <OfficeContext.Provider value={{
      currentUser, login, loginAs, loginByCredentials, logout,
      notifications, addNotification, markNotifRead, markAllNotifsRead,
      invoices, addInvoice, markInvoicePaid,
      toastQueue, dismissToast,
    }}>
      {children}
    </OfficeContext.Provider>
  )
}

export function useOffice() {
  const ctx = useContext(OfficeContext)
  if (!ctx) throw new Error('useOffice must be used inside <OfficeProvider>')
  return ctx
}
