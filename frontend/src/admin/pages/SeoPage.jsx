import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { pages } from '../../config/pages'
import { getAdminSeo, saveSeo } from '../../services/api'
import KeywordInput from '../components/KeywordInput'
import '../styles/forms.css'
import '../styles/seo.css'

export default function SeoPage() {
  const [form, setForm] = useState(null)
  const [tab, setTab] = useState(pages[0].key)
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)

  function load() {
    setLoadError('')
    getAdminSeo().then((data) => setForm(data.pages)).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>SEO Settings</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>SEO Settings</h1><p role="status">Loading…</p></>

  const set = (field, value) => setForm((f) => ({ ...f, [tab]: { ...f[tab], [field]: value } }))
  const row = form[tab]

  // One button saves every tab, so nothing typed on another tab is lost.
  async function save(event) {
    event.preventDefault()
    setBusy(true)
    try {
      setForm((await saveSeo(form)).pages)
      setToast({ ok: true, text: 'SEO settings saved' })
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
    setBusy(false)
  }

  const counted = (field, label, max, advice, Tag, props = {}) => (
    <div>
      <label htmlFor={field}>{label}</label>
      <Tag id={field} value={row[field]} maxLength={max} onChange={(e) => set(field, e.target.value)} {...props} />
      <p className="hint count"><span>{advice}</span><span>{row[field].length} / {max}</span></p>
    </div>
  )

  const keywords = (field, label) => (
    <div>
      <label htmlFor={field}>{label}</label>
      <KeywordInput key={`${tab}-${field}`} id={field} value={row[field]} onChange={(value) => set(field, value)} />
    </div>
  )

  return (
    <form className="page-form seo" onSubmit={save} noValidate>
      <h1>SEO Settings</h1>
      <p className="page-intro">How each page appears in Google and when shared.</p>

      <div className="tab-layout">
        <div className="tabs" role="tablist" aria-orientation="vertical">
          {pages.map((page, i) => (
            <button key={page.key} type="button" role="tab" aria-selected={tab === page.key} className="tab" onClick={() => setTab(page.key)}>{i + 1}. {page.title}</button>
          ))}
        </div>
        <div className="tab-content">
          <section className="panel">
            <h2>{pages.find((p) => p.key === tab).title}</h2>
            <p className="hint">All fields are optional.</p>
            <div className="seo-fields">
              {counted('meta_title', 'Meta title', 70, 'Recommended 50 to 60 characters', 'input')}
              {counted('meta_description', 'Meta description', 200, 'Recommended 150 to 160 characters', 'textarea', { rows: 3 })}
              {keywords('primary_keywords', 'Primary keywords')}
              {keywords('secondary_keywords', 'Secondary keywords')}
            </div>
          </section>
        </div>
      </div>

      <div className="form-actions"><button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
