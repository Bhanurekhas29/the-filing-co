import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Check } from 'lucide-react'
import { getAdminFloating, saveFloating } from '../../services/api'
import '../styles/forms.css'

const validNumber = (value) => /^(\+91)?\d{10}$/.test(value.replace(/[\s-]/g, ''))

export default function FloatingPage() {
  const { admin } = useOutletContext()
  const canEdit = admin.role === 'Super Admin' || !!admin.permissions?.page_floating_icons?.edit
  const [form, setForm] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)

  function load() {
    setLoadError('')
    getAdminFloating().then((data) => setForm(data.floating)).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>Floating Icons</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>Floating Icons</h1><p role="status">Loading…</p></>

  const set = (key, value) => { setForm((f) => ({ ...f, [key]: value })); setErrors((e) => ({ ...e, [key]: '' })) }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = {}
    for (const name of ['whatsapp', 'call']) {
      const value = form[`${name}_number`]
      if ((form[`${name}_visible`] || value) && !validNumber(value)) found[`${name}_number`] = 'Enter a 10-digit number (+91 is optional)'
    }
    if ((form.email_visible || form.email_address) && !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(form.email_address.trim())) found.email_address = 'Enter an email address, like name@domain.com'
    setErrors(found)
    if (Object.keys(found).length) { setToast({ ok: false, text: 'Check the highlighted field' }); return }
    setBusy(true)
    try {
      setForm((await saveFloating(form)).floating)
      setToast({ ok: true, text: 'Floating icons saved' })
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
    setBusy(false)
  }

  const show = (key, label) => (
    <label className="check">
      <input type="checkbox" checked={form[key]} disabled={!canEdit} onChange={(e) => set(key, e.target.checked)} />
      {label}
    </label>
  )

  const number = (key, label) => (
    <>
      <label htmlFor={key}>{label}</label>
      <input id={key} type="tel" maxLength={16} value={form[key]} disabled={!canEdit} aria-invalid={!!errors[key]}
        onChange={(e) => set(key, e.target.value.replace(/[^0-9+\- ]/g, ''))} />
      {errors[key] && <p className="field-error">{errors[key]}</p>}
    </>
  )

  return (
    <form className="page-form" onSubmit={handleSubmit} noValidate>
      <h1>Floating Icons</h1>
      <p className="page-intro">The buttons that stay at the bottom right of every page. On phones, visitors can drag them.</p>

      <section className="panel">
        <h2>WhatsApp</h2>
        {show('whatsapp_visible', 'Show the WhatsApp button')}
        {number('whatsapp_number', 'WhatsApp number')}
        <label htmlFor="whatsapp_message">Pre-filled message</label>
        <textarea id="whatsapp_message" rows={3} maxLength={300} value={form.whatsapp_message} disabled={!canEdit} onChange={(e) => set('whatsapp_message', e.target.value)} />
      </section>

      <section className="panel">
        <h2>Call</h2>
        {show('call_visible', 'Show the Call button')}
        {number('call_number', 'Phone number')}
      </section>

      <section className="panel">
        <h2>Email</h2>
        {show('email_visible', 'Show the Email button')}
        <label htmlFor="email_address">Email address</label>
        <input id="email_address" type="email" maxLength={190} value={form.email_address} disabled={!canEdit} aria-invalid={!!errors.email_address} onChange={(e) => set('email_address', e.target.value)} />
        {errors.email_address && <p className="field-error">{errors.email_address}</p>}
      </section>

      {canEdit && <div className="form-actions"><button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>}
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
