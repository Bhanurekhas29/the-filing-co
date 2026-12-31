import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { ArrowDown, ArrowUp, Check } from 'lucide-react'
import { mediaUrl } from '../../config/brand'
import { getAdminHeader, saveHeader } from '../../services/api'
import '../styles/forms.css'

export default function HeaderPage() {
  const { admin } = useOutletContext()
  const canEdit = admin.role === 'Super Admin' || !!admin.permissions?.page_header?.edit
  const [brandData, setBrandData] = useState(null)
  const [form, setForm] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)

  function load() {
    setLoadError('')
    getAdminHeader()
      .then(({ brand, header }) => { setBrandData(brand); setForm(header) })
      .catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>Header</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>Header</h1><p role="status">Loading…</p></>

  const set = (key, value) => { setForm((f) => ({ ...f, [key]: value })); setErrors((e) => ({ ...e, [key]: '' })) }
  const setItem = (index, changes) => {
    setForm((f) => ({ ...f, menu: f.menu.map((item, i) => (i === index ? { ...item, ...changes } : item)) }))
    setErrors((e) => ({ ...e, [form.menu[index].page_key]: '' }))
  }
  const move = (index, step) => setForm((f) => {
    const menu = [...f.menu]
    ;[menu[index], menu[index + step]] = [menu[index + step], menu[index]]
    return { ...f, menu }
  })

  async function handleSubmit(event) {
    event.preventDefault()
    const found = {}
    form.menu.forEach((item) => { if (!item.label.trim()) found[item.page_key] = 'Enter a menu name' })
    if (form.button_visible && !form.button_text.trim()) found.button_text = 'Enter the button text'
    setErrors(found)
    if (Object.keys(found).length) return
    setBusy(true)
    try {
      setForm((await saveHeader(form)).header)
      setToast({ ok: true, text: 'Header saved' })
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
    setBusy(false)
  }

  return (
    <form className="page-form" onSubmit={handleSubmit} noValidate>
      <h1>Header</h1>
      <p className="page-intro">The logo, menu and button at the top of every page.</p>

      <section className="panel">
        <h2>Logo and name</h2>
        <div className="brand-preview">
          {brandData.header_logo && <img src={mediaUrl(brandData.header_logo)} alt="Header logo" />}
          <div>
            <strong>{brandData.website_name}</strong>
            <span>{form.tagline}</span>
          </div>
        </div>
        <p className="hint">The website name and header logo come from <Link to="/admin/access-control/brand">Brand &amp; Credit</Link>.</p>
        <label htmlFor="tagline">Tagline under the name</label>
        <input id="tagline" maxLength={80} value={form.tagline} disabled={!canEdit} onChange={(e) => set('tagline', e.target.value)} />
      </section>

      <section className="panel">
        <h2>Menu</h2>
        <p className="hint">Rename, reorder or hide the links shown in the header.</p>
        <ul className="menu-rows">
          {form.menu.map((item, i) => (
            <li key={item.page_key}>
              <div className="menu-name">
                <input aria-label={`Menu name ${i + 1}`} maxLength={40} value={item.label} disabled={!canEdit} aria-invalid={!!errors[item.page_key]}
                  onChange={(e) => setItem(i, { label: e.target.value })} />
                {errors[item.page_key] && <p className="field-error">{errors[item.page_key]}</p>}
              </div>
              <label className="check">
                <input type="checkbox" checked={item.is_visible} disabled={!canEdit} onChange={(e) => setItem(i, { is_visible: e.target.checked })} />
                Show
              </label>
              <button type="button" className="icon-btn" disabled={!canEdit || i === 0} onClick={() => move(i, -1)} aria-label={`Move ${item.label} up`}><ArrowUp size={18} /></button>
              <button type="button" className="icon-btn" disabled={!canEdit || i === form.menu.length - 1} onClick={() => move(i, 1)} aria-label={`Move ${item.label} down`}><ArrowDown size={18} /></button>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Button</h2>
        <label className="check">
          <input type="checkbox" checked={form.button_visible} disabled={!canEdit} onChange={(e) => set('button_visible', e.target.checked)} />
          Show the button
        </label>
        <label htmlFor="button_text">Button text</label>
        <input id="button_text" maxLength={40} value={form.button_text} disabled={!canEdit} aria-invalid={!!errors.button_text} onChange={(e) => set('button_text', e.target.value)} />
        {errors.button_text && <p className="field-error">{errors.button_text}</p>}
        <label htmlFor="button_page">Opens the page</label>
        <select id="button_page" value={form.button_page} disabled={!canEdit} onChange={(e) => set('button_page', e.target.value)}>
          {form.menu.map((item) => <option key={item.page_key} value={item.page_key}>{item.label}</option>)}
        </select>
      </section>

      {canEdit && <div className="form-actions"><button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>}
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
