import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { getEmailSettings, saveEmailSettings, sendTestEmail } from '../../services/api'
import EyeIcon from '../components/EyeIcon'
import '../styles/forms.css'

const PROVIDERS = {
  gmail: { host: 'smtp.gmail.com', port: 587, encryption: 'tls' },
  hostinger: { host: 'smtp.hostinger.com', port: 465, encryption: 'ssl' },
  // Any other mail service: its own server name is typed in.
  other: { host: '', port: 587, encryption: 'tls' },
}

export default function EmailPage() {
  const [form, setForm] = useState(null)
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [errors, setErrors] = useState({})
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState('')
  const [testTo, setTestTo] = useState('')
  const [testResult, setTestResult] = useState(null)
  const [changed, setChanged] = useState(false)

  function load() {
    setLoadError('')
    getEmailSettings().then((data) => setForm(data.settings)).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>Email Settings</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>Email Settings</h1><p role="status">Loading…</p></>

  function update(changes) {
    setForm((f) => ({ ...f, ...changes }))
    setErrors({})
    setChanged(true)
    setTestResult(null)
  }

  const field = (name, label, props = {}, hint) => (
    <div>
      <label htmlFor={`mail-${name}`}>{label}</label>
      <input id={`mail-${name}`} value={form[name]} aria-invalid={!!errors[name]} onChange={(e) => update({ [name]: e.target.value })} {...props} />
      {errors[name] && <p className="field-error">{errors[name]}</p>}
      {hint && <p className="hint">{hint}</p>}
    </div>
  )

  async function save(event) {
    event.preventDefault()
    setBusy('save')
    try {
      const { settings } = await saveEmailSettings({ ...form, password })
      setForm(settings)
      setPassword('')
      setChanged(false)
      setErrors({})
      setToast({ ok: true, text: 'Email settings saved' })
    } catch (e) {
      setErrors(e.fields ?? {})
      setToast({ ok: false, text: e.message })
    }
    setBusy('')
  }

  async function test() {
    setBusy('test')
    setTestResult(null)
    try {
      await sendTestEmail(testTo.trim())
      setTestResult({ ok: true, text: `Test email sent to ${testTo.trim()}. Check the spam folder too.` })
    } catch (e) {
      setTestResult({ ok: false, text: e.message })
    }
    setBusy('')
  }

  return (
    <form className="page-form" onSubmit={save} noValidate>
      <h1>Email Settings</h1>
      <p className="page-intro">The mail account your website uses to send emails.</p>

      {form.last_error && <p className="error" role="alert">The last enquiry alert was not sent ({form.last_error_at}): {form.last_error} The enquiry itself is saved under Enquiries.</p>}

      <section className="panel">
        <h2>Mail server</h2>
        <p className="hint">Every new enquiry is emailed to the From email. Customers are never emailed.</p>
        <div className="fields two">
          <div>
            <label htmlFor="mail-provider">Provider</label>
            <select id="mail-provider" value={form.provider} onChange={(e) => update({ provider: e.target.value, ...PROVIDERS[e.target.value] })}>
              <option value="gmail">Gmail</option>
              <option value="hostinger">Hostinger</option>
              <option value="other">Other</option>
            </select>
            {form.provider === 'gmail' && <p className="hint">Gmail needs an app password, not your normal password.</p>}
            {form.provider === 'other' && <p className="hint">Enter the SMTP details given by your mail provider.</p>}
          </div>
          {field('host', 'SMTP host', { maxLength: 150 })}
          {field('port', 'Port', { inputMode: 'numeric', maxLength: 5, onChange: (e) => update({ port: e.target.value.replace(/\D/g, '') }) })}
          <div>
            <label htmlFor="mail-encryption">Encryption</label>
            <select id="mail-encryption" value={form.encryption} onChange={(e) => update({ encryption: e.target.value })}>
              <option value="tls">TLS / STARTTLS</option>
              <option value="ssl">SSL</option>
            </select>
          </div>
          {field('username', 'Email ID', { type: 'email', maxLength: 150, autoComplete: 'off' })}
          <div>
            <label htmlFor="mail-password">Password</label>
            <div className="password-box">
              <input id="mail-password" type={visible ? 'text' : 'password'} value={password} autoComplete="new-password" maxLength={200}
                aria-invalid={!!errors.password} placeholder={form.has_password ? '•••••••••••• (saved)' : ''} onChange={(e) => { setPassword(e.target.value); setChanged(true) }} />
              <button type="button" className="icon-btn" onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Hide password' : 'Show password'}><EyeIcon off={visible} /></button>
            </div>
            {errors.password && <p className="field-error">{errors.password}</p>}
            {form.has_password && <p className="hint">Leave blank to keep the saved password.</p>}
          </div>
          {field('from_name', 'From name', { maxLength: 100 }, 'Empty uses the website name.')}
          {field('from_email', 'From email', { type: 'email', maxLength: 150 }, 'Usually the same as the Email ID. New enquiries arrive here.')}
        </div>
      </section>

      <section className="panel">
        <h2>Test email</h2>
        <p className="hint">Use this to check that your email ID and password work. It sends one sample message using the settings you have saved, so save your changes first. Nothing else is sent.</p>
        <div className="fields two">
          <div>
            <label htmlFor="mail-test">Send test to</label>
            <input id="mail-test" type="email" value={testTo} maxLength={150} onChange={(e) => { setTestTo(e.target.value); setTestResult(null) }} />
            <p className="hint">If it does not arrive, check the spam folder.</p>
          </div>
        </div>
        <button type="button" className="btn btn-small" disabled={!!busy || changed || !testTo.trim()} onClick={test}>{busy === 'test' ? 'Sending…' : 'Send test email'}</button>
        {changed && <p className="hint">Save your changes to enable the test.</p>}
        {testResult && <p className={testResult.ok ? 'hint' : 'error'} role="status">{testResult.text}</p>}
      </section>

      <div className="form-actions"><button className="btn btn-small" disabled={!!busy}>{busy === 'save' ? 'Saving…' : 'Save changes'}</button></div>
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
