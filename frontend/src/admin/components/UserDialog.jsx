import { useEffect, useRef, useState } from 'react'
import { Check, Circle, X } from 'lucide-react'
import { checkUserValue, saveUser } from '../../services/api'
import { passwordProblem, passwordRules } from '../../services/passwordRules'
import { menu } from '../config/menu'
import EyeIcon from './EyeIcon'

// Every page someone can be given. Access Control pages are for the Super Admin only.
const PAGES = menu.filter((item) => item.group !== 'access')
const NEW = { id: 0, full_name: '', username: '', email: '', mobile: '', status: 'active', role: 'Custom', permissions: {} }
const RULES = {
  username: [/^[A-Za-z0-9._-]{3,50}$/, 'Use 3 or more letters, numbers, dots, dashes or underscores, with no spaces'],
  email: [/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/, 'Enter an email like name@domain.com'],
}

// Says while typing whether a username or email is free.
function useAvailability(field, value, id) {
  const [result, setResult] = useState({})
  const valid = RULES[field][0].test(value)
  useEffect(() => {
    if (!valid) return
    let stale = false
    const timer = setTimeout(() => {
      checkUserValue(field, value, id).then((r) => !stale && setResult({ value, available: r.available })).catch(() => {})
    }, 400)
    return () => { stale = true; clearTimeout(timer) }
  }, [field, value, id, valid])
  return valid && result.value === value ? result.available : null
}

export default function UserDialog({ user, onClose, onSaved }) {
  const dialog = useRef(null)
  const start = { ...NEW, ...user, password: '', confirm: '' }
  const [form, setForm] = useState(start)
  const [errors, setErrors] = useState({})
  const [visible, setVisible] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const dirty = busy || JSON.stringify(form) !== JSON.stringify(start)
  const free = { username: useAvailability('username', form.username, form.id), email: useAvailability('email', form.email, form.id) }

  useEffect(() => { dialog.current.showModal() }, [])

  function update(name, value) {
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((e) => ({ ...e, [name]: undefined }))
    setError('')
  }

  function tick(key, action, on) {
    const row = { ...form.permissions[key], [action]: on }
    if (action === 'edit' && on) row.view = true
    if (action === 'view' && !on) row.edit = false
    update('permissions', { ...form.permissions, [key]: row })
  }

  function problems() {
    const found = {}
    if (!form.full_name.trim()) found.full_name = 'Enter the full name'
    for (const [name, [pattern, message]] of Object.entries(RULES)) {
      if (!pattern.test(form[name])) found[name] = message
      else if (free[name] === false) found[name] = `This ${name} is already used`
    }
    if (form.mobile && !/^(\+91)?\d{10}$/.test(form.mobile.replace(/ /g, ''))) found.mobile = 'Enter a 10-digit mobile number (+91 is optional)'
    if (form.password || !form.id) {
      const weak = passwordProblem(form.password)
      if (weak) found.password = weak
      if (form.password !== form.confirm) found.confirm = 'The passwords do not match'
    }
    if (form.role === 'Custom' && !PAGES.some((p) => p.key !== 'dashboard' && form.permissions[p.key]?.view)) found.permissions = 'Tick at least one page'
    return found
  }

  async function submit(e) {
    e.preventDefault()
    const found = problems()
    setErrors(found)
    if (Object.keys(found).length) return setError('Please correct the highlighted fields')
    setBusy(true)
    try {
      await saveUser(form)
      onSaved(form.id ? 'User saved' : 'User added')
    } catch (err) {
      setErrors(err.fields ?? {})
      setError(err.message)
      setBusy(false)
    }
  }

  const message = (name) => errors[name] && <p className="field-error">{errors[name]}</p>

  const input = (name, label, props = {}, extra) => (
    <div>
      <label htmlFor={`user-${name}`}>{label}</label>
      <input id={`user-${name}`} value={form[name]} aria-invalid={!!errors[name]} autoComplete="off" onChange={(e) => update(name, e.target.value)} {...props} />
      {message(name) || extra}
    </div>
  )

  const availability = (name) => free[name] !== null && !errors[name] && (
    <p className={free[name] ? 'free' : 'field-error'} role="status">{free[name] ? `✓ This ${name} is available` : `This ${name} is already used`}</p>
  )

  const secret = (name, label) => (
    <div>
      <label htmlFor={`user-${name}`}>{label}</label>
      <div className="password-box">
        <input id={`user-${name}`} type={visible[name] ? 'text' : 'password'} value={form[name]} maxLength={72} autoComplete="new-password" aria-invalid={!!errors[name]} onChange={(e) => update(name, e.target.value)} />
        <button type="button" className="icon-btn" onClick={() => setVisible((v) => ({ ...v, [name]: !v[name] }))} aria-label={`${visible[name] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}><EyeIcon off={!!visible[name]} /></button>
      </div>
      {message(name)}
    </div>
  )

  return (
    // Esc closes the box only while nothing has been changed, so typing is not lost by mistake.
    <dialog ref={dialog} className="user-dialog" aria-labelledby="user-title" onClose={onClose}
      onKeyDown={(e) => e.key === 'Escape' && dirty && e.preventDefault()} onCancel={(e) => dirty && e.preventDefault()}>
      <form onSubmit={submit} noValidate>
        <header>
          <h2 id="user-title">{form.id ? 'Edit user' : 'Add user'}</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialog.current.close()}><X size={20} /></button>
        </header>
        <div className="user-body">
          <div className="fields two">
            {input('full_name', 'Full name *', { maxLength: 100 })}
            {input('username', 'Username *', { maxLength: 50, autoCapitalize: 'none', onChange: (e) => update('username', e.target.value.replace(/\s/g, '')) }, availability('username'))}
            {input('email', 'Email *', { type: 'email', maxLength: 190, onChange: (e) => update('email', e.target.value.replace(/\s/g, '')) }, availability('email'))}
            {input('mobile', 'Mobile number (optional)', { inputMode: 'tel', maxLength: 16, onChange: (e) => update('mobile', e.target.value.replace(/[^0-9+ ]/g, '').replace(/(?!^)\+/g, '')) })}
            {secret('password', form.id ? 'New password' : 'Password *')}
            {secret('confirm', form.id ? 'Confirm new password' : 'Confirm password *')}
          </div>
          {form.id > 0 && <p className="hint">Leave both password boxes empty to keep the current password.</p>}
          {(!form.id || form.password) && <ul className="rules">
            {passwordRules.map(([label, met]) => (
              <li key={label} className={met(form.password) ? 'met' : ''}>{met(form.password) ? <Check size={15} /> : <Circle size={15} />}{label}</li>
            ))}
          </ul>}
          <div className="fields two">
            <div>
              <label htmlFor="user-status">Status *</label>
              <select id="user-status" value={form.status} onChange={(e) => update('status', e.target.value)}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              {message('status')}
            </div>
            <div>
              <label htmlFor="user-role">Access *</label>
              <select id="user-role" value={form.role} onChange={(e) => update('role', e.target.value)}>
                <option value="Custom">Custom (choose pages)</option>
                <option value="Super Admin">Super Admin (everything)</option>
              </select>
              {message('role')}
            </div>
          </div>

          {form.role === 'Custom' && <>
            <h3>Page access</h3>
            <p className="hint">Tick what this person can do on each page. Pages left empty are hidden from them.</p>
            <table className="access-table">
              <thead><tr><th>Page</th><th>View</th><th>Edit</th></tr></thead>
              <tbody>
                {PAGES.map((page) => {
                  const home = page.key === 'dashboard' // everyone sees it
                  return (
                    <tr key={page.key}>
                      <th scope="row">{page.label}</th>
                      <td><label><input type="checkbox" aria-label={`View ${page.label}`} disabled={home} checked={home || !!form.permissions[page.key]?.view} onChange={(e) => tick(page.key, 'view', e.target.checked)} /></label></td>
                      <td>{home ? '—' : <label><input type="checkbox" aria-label={`Edit ${page.label}`} checked={!!form.permissions[page.key]?.edit} onChange={(e) => tick(page.key, 'edit', e.target.checked)} /></label>}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {message('permissions')}
          </>}
        </div>
        <footer>
          {error && <p className="field-error" role="alert">{error}</p>}
          <button type="button" className="btn btn-small btn-plain" onClick={() => dialog.current.close()}>Cancel</button>
          <button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : form.id ? 'Save' : 'Add user'}</button>
        </footer>
      </form>
    </dialog>
  )
}
