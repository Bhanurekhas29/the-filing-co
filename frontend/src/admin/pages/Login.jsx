import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { currentAdmin, login } from '../../services/api'
import AuthCard from '../components/AuthCard'
import EyeIcon from '../components/EyeIcon'

export default function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    currentAdmin().then(() => navigate('/admin/dashboard', { replace: true })).catch(() => {})
  }, [navigate])

  async function handleSubmit(event) {
    event.preventDefault()
    const missing = {
      username: username.trim() ? '' : 'Enter your username or email',
      password: password ? '' : 'Enter your password',
    }
    setFieldErrors(missing)
    setError('')
    if (missing.username || missing.password) return
    setBusy(true)
    try {
      await login(username.trim(), password)
      navigate('/admin/dashboard', { replace: true })
    } catch (e) {
      setError(e.message)
      setShake(true)
      setBusy(false)
    }
  }

  return (
    <AuthCard shake={shake} onShakeEnd={() => setShake(false)}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="auth-in" style={{ '--i': 2 }}>
          <label htmlFor="username">Username or email</label>
          <input id="username" autoComplete="username" autoCapitalize="none" spellCheck="false" value={username}
            aria-invalid={!!fieldErrors.username} aria-describedby="username-error"
            onChange={(e) => { setUsername(e.target.value); setFieldErrors((f) => ({ ...f, username: '' })) }} />
          <p id="username-error" className="auth-field-error">{fieldErrors.username}</p>
        </div>
        <div className="auth-in" style={{ '--i': 3 }}>
          <label htmlFor="password">Password</label>
          <div className="auth-password">
            <input id="password" type={visible ? 'text' : 'password'} autoComplete="current-password" value={password}
              aria-invalid={!!fieldErrors.password} aria-describedby="password-error"
              onChange={(e) => { setPassword(e.target.value); setFieldErrors((f) => ({ ...f, password: '' })) }} />
            <button type="button" className="auth-eye" onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Hide password' : 'Show password'}>
              <EyeIcon off={visible} />
            </button>
          </div>
          <p id="password-error" className="auth-field-error">{fieldErrors.password}</p>
        </div>
        <div className="auth-in" style={{ '--i': 4 }}>
          <Link className="auth-link right" to="/admin/forgot-password">Forgot password?</Link>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="auth-in" style={{ '--i': 5 }}>
          <button className="auth-btn" disabled={busy}>
            {busy && <span className="auth-spinner" aria-hidden="true" />}
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </div>
      </form>
    </AuthCard>
  )
}
