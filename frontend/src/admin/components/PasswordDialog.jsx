import { forwardRef, useState } from 'react'
import { Check, Circle, X } from 'lucide-react'
import { changePassword } from '../../services/api'
import { passwordProblem, passwordRules } from '../../services/passwordRules'
import EyeIcon from './EyeIcon'

const EMPTY = { current: '', password: '', confirm: '' }
const FIELDS = [['current', 'Current password', 'current-password'], ['password', 'New password', 'new-password'], ['confirm', 'Confirm new password', 'new-password']]

const PasswordDialog = forwardRef(function PasswordDialog({ onDone }, ref) {
  const [form, setForm] = useState(EMPTY)
  const [visible, setVisible] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const dirty = busy || Object.values(form).some(Boolean)

  function reset() {
    setForm(EMPTY)
    setVisible({})
    setError('')
  }

  async function save(e) {
    e.preventDefault()
    const problem = !form.current ? 'Enter your current password'
      : passwordProblem(form.password) || (form.password !== form.confirm ? 'The new passwords do not match' : '')
    if (problem) return setError(problem)
    setBusy(true)
    try {
      await changePassword(form)
      ref.current.close()
      onDone()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    // Esc closes the box only while nothing has been typed, so typing is not lost by mistake.
    <dialog ref={ref} className="password-dialog" aria-labelledby="password-title" onClose={reset}
      onKeyDown={(e) => e.key === 'Escape' && dirty && e.preventDefault()} onCancel={(e) => dirty && e.preventDefault()}>
      <form onSubmit={save} noValidate>
        <header>
          <h2 id="password-title">Change password</h2>
          <button type="button" className="top-icon" aria-label="Close" onClick={() => ref.current.close()}><X size={20} /></button>
        </header>
        {FIELDS.map(([name, label, autoComplete]) => (
          <div key={name}>
            <label htmlFor={`pw-${name}`}>{label}</label>
            <div className="password-box">
              <input id={`pw-${name}`} type={visible[name] ? 'text' : 'password'} value={form[name]} autoComplete={autoComplete} maxLength={100}
                onChange={(e) => { setForm((f) => ({ ...f, [name]: e.target.value })); setError('') }} />
              <button type="button" className="top-icon" onClick={() => setVisible((v) => ({ ...v, [name]: !v[name] }))} aria-label={`${visible[name] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}><EyeIcon off={!!visible[name]} /></button>
            </div>
          </div>
        ))}
        <ul className="rules">
          {passwordRules.map(([label, met]) => (
            <li key={label} className={met(form.password) ? 'met' : ''}>{met(form.password) ? <Check size={15} /> : <Circle size={15} />}{label}</li>
          ))}
        </ul>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="confirm-actions">
          <button type="button" className="btn btn-small btn-plain" onClick={() => ref.current.close()}>Cancel</button>
          <button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save password'}</button>
        </div>
      </form>
    </dialog>
  )
})

export default PasswordDialog
