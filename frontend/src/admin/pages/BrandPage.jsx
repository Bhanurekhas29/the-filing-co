import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { mediaUrl } from '../../config/brand'
import { useBrand } from '../../config/BrandContext'
import { getAdminBrand, saveBrand } from '../../services/api'
import '../styles/forms.css'

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const SLOTS = [
  { key: 'header_logo', label: 'Header logo', use: 'Shown at the top of the website, on the opening screen and in this panel.' },
  { key: 'footer_logo', label: 'Footer logo', use: 'Shown at the bottom of the website. Use a light version.', dark: true },
  { key: 'favicon', label: 'Favicon', use: 'The small square icon in the browser tab.' },
]

function ImageField({ slot, path, file, error, onPick, onRemove }) {
  const input = useRef(null)
  const [preview, setPreview] = useState('')

  useEffect(() => {
    if (!file) return setPreview('')
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const src = preview || (path ? mediaUrl(path) : '')
  return (
    <div className="image-field">
      <h3>{slot.label}</h3>
      <div className={`image-preview${slot.dark ? ' dark' : ''}`}>
        {src ? <img src={src} alt={`${slot.label} preview`} /> : <span>No image</span>}
      </div>
      <div className="image-actions">
        <button type="button" className="btn btn-small" onClick={() => input.current.click()}>{src ? 'Change' : 'Upload'}</button>
        {src && <button type="button" className="btn btn-small btn-plain" onClick={onRemove}>Remove</button>}
      </div>
      <input ref={input} type="file" accept={TYPES.join(',')} hidden aria-label={slot.label}
        onChange={(e) => { if (e.target.files[0]) onPick(e.target.files[0]); e.target.value = '' }} />
      <p className="hint">{slot.use} JPG, PNG, WEBP or GIF, up to 2 MB.</p>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default function BrandPage() {
  const { apply } = useBrand()
  const [form, setForm] = useState(null)
  const [files, setFiles] = useState({})
  const [removed, setRemoved] = useState({})
  const [errors, setErrors] = useState({})
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)

  const fill = (data) => setForm({
    ...data,
    slogan: data.slogan ?? '',
    credit_enabled: !!data.credit_enabled,
    credit_name: data.credit_name ?? '',
    credit_link: data.credit_link ?? '',
  })

  function load() {
    setLoadError('')
    getAdminBrand().then(({ brand }) => fill(brand)).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>Brand &amp; Credit</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>Brand &amp; Credit</h1><p role="status">Loading…</p></>

  const set = (key, value) => { setForm((f) => ({ ...f, [key]: value })); setErrors((e) => ({ ...e, [key]: '' })) }

  function pick(key, file) {
    const problem = !TYPES.includes(file.type) ? 'Choose a JPG, PNG, WEBP or GIF image' : file.size > 2 * 1024 * 1024 ? 'The image must be 2 MB or smaller' : ''
    setErrors((e) => ({ ...e, [key]: problem }))
    if (problem) return
    setFiles((f) => ({ ...f, [key]: file }))
    setRemoved((r) => ({ ...r, [key]: false }))
  }

  function remove(key) {
    setFiles((f) => ({ ...f, [key]: undefined }))
    setRemoved((r) => ({ ...r, [key]: true }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = {}
    if (!form.website_name.trim()) found.website_name = 'Enter the website name'
    if (form.credit_enabled) {
      if (!form.credit_name.trim()) found.credit_name = 'Enter the company name'
      if (!/^https?:\/\/[^\s]+\.[^\s]+$/i.test(form.credit_link.trim())) found.credit_link = 'Enter a full link, for example https://example.com'
    }
    setErrors(found)
    if (Object.keys(found).length) return

    const data = new FormData()
    for (const key of ['website_name', 'slogan', 'credit_name', 'credit_link']) data.append(key, form[key])
    data.append('credit_enabled', form.credit_enabled ? '1' : '0')
    SLOTS.forEach(({ key }) => {
      if (files[key]) data.append(key, files[key])
      if (removed[key]) data.append(`remove_${key}`, '1')
    })

    setBusy(true)
    try {
      const { brand } = await saveBrand(data)
      fill(brand)
      setFiles({})
      setRemoved({})
      apply(brand)
      setToast({ ok: true, text: 'Brand settings saved' })
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
    setBusy(false)
  }

  const text = (key, label, props = {}) => (
    <>
      <label htmlFor={key}>{label}</label>
      <input id={key} value={form[key]} aria-invalid={!!errors[key]} onChange={(e) => set(key, e.target.value)} {...props} />
      {errors[key] && <p className="field-error">{errors[key]}</p>}
    </>
  )

  return (
    <form className="page-form" onSubmit={handleSubmit} noValidate>
      <h1>Brand &amp; Credit</h1>
      <p className="page-intro">Logos, favicon and name used across your website.</p>

      <section className="panel">
        <h2>Brand</h2>
        {text('website_name', 'Website name', { maxLength: 100 })}
        {text('slogan', 'Slogan (optional)', { maxLength: 150 })}
        <p className="hint">Shown with the logo and website name on the opening screen.</p>
        <div className="image-grid">
          {SLOTS.map((slot) => (
            <ImageField key={slot.key} slot={slot} path={removed[slot.key] ? null : form[slot.key]} file={files[slot.key]} error={errors[slot.key]}
              onPick={(file) => pick(slot.key, file)} onRemove={() => remove(slot.key)} />
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Credit</h2>
        <label className="check">
          <input type="checkbox" checked={form.credit_enabled} onChange={(e) => set('credit_enabled', e.target.checked)} />
          <span>Show “Designed &amp; Developed by {form.credit_name.trim() || 'company name'}”</span>
        </label>
        <p className="hint">When ticked, this line appears in its own row at the bottom of the website footer.</p>
        {form.credit_enabled && <>
          {text('credit_name', 'Company name', { maxLength: 100 })}
          {text('credit_link', 'Company link', { maxLength: 255, type: 'url', placeholder: 'https://' })}
        </>}
      </section>

      <div className="form-actions"><button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
