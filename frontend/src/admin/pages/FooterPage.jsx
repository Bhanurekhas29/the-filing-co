import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from 'lucide-react'
import { getAdminFooter, saveFooter } from '../../services/api'
import '../styles/forms.css'

const TABS = [['content', 'Footer content'], ['social', 'Social Media']]
// One field per network. The word finds its saved link, and also picks the icon on the website.
const NETWORKS = [['YouTube', 'youtube'], ['Instagram', 'instagram'], ['LinkedIn', 'linkedin'], ['Facebook', 'facebook'], ['Twitter', 'twitter'], ['Google Business Profile', 'google']]
let nextId = 0
const withIds = (footer) => ({
  ...footer,
  services: footer.services.map((r) => ({ ...r, uid: ++nextId })),
  social: NETWORKS.map(([title, word]) => ({ title, url: footer.social.find((r) => r.title.toLowerCase().includes(word))?.url ?? '' })),
})

export default function FooterPage() {
  const { admin } = useOutletContext()
  const canEdit = admin.role === 'Super Admin' || !!admin.permissions?.page_footer?.edit
  const [form, setForm] = useState(null)
  const [tab, setTab] = useState('content')
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)

  function load() {
    setLoadError('')
    getAdminFooter().then(({ footer }) => setForm(withIds(footer))).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>Footer</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>Footer</h1><p role="status">Loading…</p></>

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))
  const setRow = (list, i, changes) => set(list, form[list].map((row, n) => (n === i ? { ...row, ...changes } : row)))
  const move = (list, i, step) => {
    const rows = [...form[list]]
    ;[rows[i], rows[i + step]] = [rows[i + step], rows[i]]
    set(list, rows)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    try {
      setForm(withIds((await saveFooter(form)).footer))
      setToast({ ok: true, text: 'Footer saved' })
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
    setBusy(false)
  }

  const field = (key, label, props = {}, Tag = 'input') => (
    <>
      <label htmlFor={key}>{label}</label>
      <Tag id={key} value={form[key]} disabled={!canEdit} onChange={(e) => set(key, e.target.value)} {...props} />
    </>
  )

  const arrows = (list, i, name) => (
    <>
      <button type="button" className="icon-btn" disabled={!canEdit || i === 0} onClick={() => move(list, i, -1)} aria-label={`Move ${name} up`}><ArrowUp size={18} /></button>
      <button type="button" className="icon-btn" disabled={!canEdit || i === form[list].length - 1} onClick={() => move(list, i, 1)} aria-label={`Move ${name} down`}><ArrowDown size={18} /></button>
    </>
  )

  const remove = (list, i, name) => (
    <button type="button" className="icon-btn" disabled={!canEdit} onClick={() => set(list, form[list].filter((_, n) => n !== i))} aria-label={`Remove ${name}`}><Trash2 size={18} /></button>
  )

  const linkRows = (list, removable) => (
    <ul className="menu-rows">
      {form[list].map((row, i) => (
        <li key={row.uid ?? row.page_key}>
          <div className="menu-name">
            <input aria-label={`Name ${i + 1}`} maxLength={60} value={row.label} disabled={!canEdit} onChange={(e) => setRow(list, i, { label: e.target.value })} />
          </div>
          <label className="check">
            <input type="checkbox" checked={row.is_visible} disabled={!canEdit} onChange={(e) => setRow(list, i, { is_visible: e.target.checked })} />
            Show
          </label>
          {arrows(list, i, row.label)}
          {removable && remove(list, i, row.label)}
        </li>
      ))}
    </ul>
  )

  const addButton = (list, row, label) => canEdit && form[list].length < 20 && (
    <button type="button" className="btn btn-small btn-plain add-btn" onClick={() => set(list, [...form[list], { ...row, uid: ++nextId }])}><Plus size={18} /> {label}</button>
  )

  return (
    <form className="page-form" onSubmit={handleSubmit} noValidate>
      <h1>Footer</h1>
      <p className="page-intro">The bottom section of every page.</p>

      <div className="tab-layout">
      <div className="tabs" role="tablist" aria-orientation="vertical">
        {TABS.map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} className="tab" onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>

      <div className="tab-content">
      {tab === 'content' ? <>
        <section className="panel">
          <h2>About</h2>
          <p className="hint">The footer logo and website name come from <Link to="/admin/access-control/brand">Brand &amp; Credit</Link>.</p>
          {field('about', 'Description', { maxLength: 300, rows: 3 }, 'textarea')}
        </section>
        <section className="panel">
          <h2>Quick links</h2>
          {field('links_heading', 'Heading', { maxLength: 40 })}
          {linkRows('quick_links', false)}
        </section>
        <section className="panel">
          <h2>Services</h2>
          {field('services_heading', 'Heading', { maxLength: 40 })}
          {linkRows('services', true)}
          {addButton('services', { label: '', is_visible: true }, 'Add service')}
        </section>
        <section className="panel">
          <h2>Contact</h2>
          {field('contact_heading', 'Heading', { maxLength: 40 })}
          {field('phone', 'Phone', { maxLength: 20, inputMode: 'tel', onChange: (e) => set('phone', e.target.value.replace(/[^0-9+\- ]/g, '')) })}
          {field('email', 'Email', { maxLength: 190, type: 'email' })}
          {field('email_subject', 'Pre-filled email subject (optional)', { maxLength: 150 })}
          {field('email_body', 'Pre-filled email message (optional)', { maxLength: 500, rows: 3 }, 'textarea')}
          {field('address', 'Address', { maxLength: 300, rows: 3 }, 'textarea')}
        </section>
        <section className="panel">
          <h2>Copyright</h2>
          {field('copyright_text', 'Copyright line', { maxLength: 200 })}
          <p className="hint">{'{year}'} is replaced with the current year.</p>
        </section>
      </> : (
        <section className="panel">
          <h2>Social Media</h2>
          <p className="hint">Paste the full link, starting with https://. A network with no link is hidden on the website.</p>
          {field('follow_label', 'Label above the icons', { maxLength: 40 })}
          <div className="fields two">
            {form.social.map((row, i) => (
              <div key={row.title}>
                <label htmlFor={`social-${i}`}>{row.title}</label>
                <input id={`social-${i}`} type="url" placeholder="https://" maxLength={255} value={row.url} disabled={!canEdit} onChange={(e) => setRow('social', i, { url: e.target.value })} />
              </div>
            ))}
          </div>
        </section>
      )}
      </div>
      </div>

      {canEdit && <div className="form-actions"><button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>}
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
