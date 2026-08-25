import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useOffice } from '../context'
import { userCredentials, users } from '../data'

const roleLabels: Record<string, string> = {
  admin: 'Admin', management: 'Manager', developer: 'Developer',
  designer: 'Designer', client: 'Client', finance: 'Finance',
}

export function OfficeLogin() {
  const { currentUser, loginByCredentials } = useOffice()
  const navigate = useNavigate()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  useEffect(() => {
    if (currentUser) navigate('/office', { replace: true })
  }, [currentUser, navigate])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) return
    setError('')
    setLoading(true)
    setTimeout(() => {
      const ok = loginByCredentials(email.trim(), password)
      if (!ok) setError('Invalid email or password. Please try again.')
      else navigate('/office')
      setLoading(false)
    }, 500)
  }

  function fillCredential(em: string, pw: string) {
    setEmail(em)
    setPassword(pw)
    setError('')
  }

  return (
    <div className="office-login">
      <div className="office-login__card">
        <div className="office-login__logo">
          <img src="/brand/Innovitech logo.png" alt="InoviTech" className="office-login__logo-img" />
        </div>

        <div className="office-login__header">
          <h1>Virtual Office</h1>
          <p>Sign in to access your workspace.</p>
        </div>

        <form className="office-login__form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label className="settings-label">Email Address</label>
            <input
              type="email"
              className="pay-input"
              placeholder="you@inovitech.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
          <div className="form-row">
            <label className="settings-label">Password</label>
            <input
              type="password"
              className="pay-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && <p className="office-login__error">{error}</p>}

          <button
            type="submit"
            className="btn btn--primary office-login__submit"
            disabled={loading || !email.trim() || !password}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <details className="office-login__accounts">
          <summary>Team accounts &mdash; click to autofill</summary>
          <div className="office-login__cred-list">
            {userCredentials.map((c) => {
              const u = users.find((x) => x.id === c.userId)
              if (!u) return null
              return (
                <button
                  key={c.userId}
                  type="button"
                  className="office-login__cred-row"
                  onClick={() => fillCredential(c.email, c.password)}
                >
                  <span className="office-login__cred-role">{roleLabels[u.role] ?? u.role}</span>
                  <div className="office-login__cred-info">
                    <span className="office-login__cred-name">{u.name}</span>
                    <span className="office-login__cred-email">{c.email}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </details>

        <div className="office-login__footer">
          <Link to="/" className="office-login__back">
            &larr; Back to InoviTech website
          </Link>
        </div>
      </div>
    </div>
  )
}
