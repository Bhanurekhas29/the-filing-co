import { useState } from 'react'
import { Link } from 'react-router-dom'
import { forgotPassword } from '../../services/api'
import AuthCard from '../components/AuthCard'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFieldError('Enter a valid email address')
      return
    }
    setBusy(true)
    try {
      setMessage((await forgotPassword(email.trim())).message)
    } catch (e) {
      setError(e.message)
    }
    setBusy(false)
  }

  return (
    <AuthCard>
      <form onSubmit={handleSubmit} noValidate>
        <div className="auth-in" style={{ '--i': 2 }}>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" value={email} aria-invalid={!!fieldError} aria-describedby="email-error"
            onChange={(e) => { setEmail(e.target.value); setFieldError('') }} />
          <p id="email-error" className="auth-field-error">{fieldError}</p>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
        {message && <p className="auth-notice" role="status">{message}</p>}
        <div className="auth-in" style={{ '--i': 3 }}>
          <button className="auth-btn" disabled={busy}>
            {busy && <span className="auth-spinner" aria-hidden="true" />}
            {busy ? 'Sending…' : 'Reset password'}
          </button>
        </div>
        <div className="auth-in" style={{ '--i': 4 }}>
          <Link className="auth-link center-link" to="/admin/login">Back to login</Link>
        </div>
      </form>
    </AuthCard>
  )
}
