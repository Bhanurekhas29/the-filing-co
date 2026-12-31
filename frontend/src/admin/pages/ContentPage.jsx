import { Fragment, useEffect, useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from 'lucide-react'
import { iconNames, icons } from '../../components/icons'
import { mediaUrl } from '../../config/brand'
import { pages } from '../../config/pages'
import { getAdminPage, saveAdminPage } from '../../services/api'
import '../styles/forms.css'

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
let nextId = 0
const titleCase = (text) => text.toLowerCase().replace(/(^|[\s|])(\S)/g, (match, gap, letter) => gap + letter.toUpperCase())
const withIds = (content) => Object.fromEntries(Object.entries(content).map(([key, section]) =>
  [key, section.items ? { ...section, items: section.items.map((item) => ({ ...item, uid: ++nextId })) } : section]))

function ImageInput({ id, label, value, disabled, onChange, onError }) {
  const input = useRef(null)
  const [preview, setPreview] = useState('')

  useEffect(() => {
    if (!(value instanceof File)) return setPreview(value ? mediaUrl(value) : '')
    const url = URL.createObjectURL(value)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [value])

  function pick(file) {
    if (!TYPES.includes(file.type)) return onError('Choose a JPG, PNG, WEBP or GIF image')
    if (file.size > 2 * 1024 * 1024) return onError('The image must be 2 MB or smaller')
    onChange(file)
  }

  return (
    <div className="image-field">
      <span className="field-label">{label}</span>
      <div className="image-preview">{preview ? <img src={preview} alt={`${label} preview`} /> : <span>No image</span>}</div>
      {!disabled && <div className="image-actions">
        <button type="button" className="btn btn-small" onClick={() => input.current.click()}>{preview ? 'Change' : 'Upload'}</button>
        {preview && <button type="button" className="btn btn-small btn-plain" onClick={() => onChange('')}>Remove</button>}
      </div>}
      <input ref={input} id={id} type="file" accept={TYPES.join(',')} hidden aria-label={label}
        onChange={(e) => { if (e.target.files[0]) pick(e.target.files[0]); e.target.value = '' }} />
      <p className="hint">JPG, PNG, WEBP or GIF, up to 2 MB.</p>
    </div>
  )
}

// A short list of lines, each with its own icon.
function Rows({ id, label, max, value, iconList, disabled, onChange }) {
  const set = (i, changes) => onChange(value.map((row, n) => (n === i ? { ...row, ...changes } : row)))
  return (
    <fieldset className="wide rows-field">
      <legend className="field-label">{label}</legend>
      {value.map((row, i) => {
        const Icon = icons[row.icon] ?? icons.tax
        return (
          <div className="line-row" key={i}>
            <Icon size={20} aria-hidden="true" />
            <select id={`${id}-${i}-icon`} aria-label={`Icon of line ${i + 1}`} value={row.icon} disabled={disabled} onChange={(e) => set(i, { icon: e.target.value })}>
              {iconList.map((k) => <option key={k} value={k}>{iconNames[k] ?? k}</option>)}
            </select>
            <input id={`${id}-${i}-text`} aria-label={`Text of line ${i + 1}`} value={row.text} maxLength={80} disabled={disabled} onChange={(e) => set(i, { text: e.target.value })} />
            {!disabled && <button type="button" className="icon-btn" onClick={() => onChange(value.filter((_, n) => n !== i))} aria-label={`Remove line ${i + 1}`}><Trash2 size={18} /></button>}
          </div>
        )
      })}
      {!disabled && value.length < max && <button type="button" className="btn btn-small btn-plain add-btn" onClick={() => onChange([...value, { icon: iconList[0], text: '' }])}><Plus size={18} /> Add line</button>}
    </fieldset>
  )
}

function Field({ id, spec, value, iconList, disabled, wide, onChange, onError }) {
  const [type, label, max] = spec
  if (type === 'check') return (
    <label className="check">
      <input id={id} type="checkbox" checked={!!value} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  )
  if (type === 'rows') return <Rows id={id} label={label} max={max} value={value ?? []} iconList={iconList} disabled={disabled} onChange={onChange} />
  if (type === 'image') return <ImageInput id={id} label={label} value={value} disabled={disabled} onChange={onChange} onError={onError} />

  const props = { id, value: value ?? '', disabled, onChange: (e) => onChange(e.target.value) }
  let control = <input {...props} maxLength={max} />
  if (type === 'url') control = <input {...props} type="url" maxLength={max} placeholder="https://" />
  if (type === 'embed') control = <textarea {...props} rows={4} placeholder='<iframe src="https://www.google.com/maps/embed?pb=..."></iframe>' />
  if (type === 'area') control = <textarea {...props} maxLength={max} rows={max > 100 ? 3 : 2} />
  if (type === 'page') control = <select {...props}>{pages.map((p) => <option key={p.key} value={p.key}>{p.title}</option>)}</select>
  if (type === 'rating') control = <select {...props}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={String(n)}>{n}</option>)}</select>
  if (type === 'icon') {
    const Icon = icons[value] ?? icons.tax
    control = <div className="icon-pick"><Icon size={24} aria-hidden="true" /><select {...props}>{iconList.map((k) => <option key={k} value={k}>{iconNames[k] ?? k}</option>)}</select></div>
  }
  return <div className={wide ? 'wide' : undefined}><label htmlFor={id}>{label}</label>{control}</div>
}

export default function ContentPage({ pageKey, title }) {
  const { admin } = useOutletContext()
  const canEdit = admin.role === 'Super Admin' || !!admin.permissions?.[pageKey]?.edit
  const [meta, setMeta] = useState(null)
  const [form, setForm] = useState(null)
  const [tab, setTab] = useState('')
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)

  function load() {
    setLoadError('')
    getAdminPage(pageKey).then(({ schema, icons: iconList, content }) => {
      setMeta({ schema, iconList })
      setForm(withIds(content))
      setTab(Object.keys(schema)[0])
    }).catch((e) => setLoadError(e.message))
  }
  useEffect(load, [pageKey])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (loadError) return <><h1>{title}</h1><p className="error" role="alert">{loadError}</p><button type="button" className="btn btn-small" onClick={load}>Try again</button></>
  if (!form) return <><h1>{title}</h1><p role="status">Loading…</p></>

  const onError = (text) => setToast({ ok: false, text })
  // A tab is named after the section's small heading, unless the section has a fixed name.
  const tabName = (key) => {
    const { label, fixed } = meta.schema[key]
    const eyebrow = form[key]?.eyebrow?.trim()
    return !fixed && key !== 'faq' && eyebrow ? titleCase(eyebrow) : label
  }
  const tabs = Object.keys(meta.schema).filter((key) => !meta.schema[key].inside)
  // Some sections are edited inside another section's tab.
  const shown = [tab, ...Object.keys(meta.schema).filter((key) => meta.schema[key].inside === tab)]

  function renderSection(key) {
    const spec = meta.schema[key]
    const section = form[key] ?? {}
    const items = section.items ?? []
    const update = (changes) => setForm((f) => ({ ...f, [key]: { ...f[key], ...changes } }))
    const setItem = (i, changes) => update({ items: items.map((item, n) => (n === i ? { ...item, ...changes } : item)) })
    const move = (i, step) => {
      const rows = [...items]
      ;[rows[i], rows[i + step]] = [rows[i + step], rows[i]]
      update({ items: rows })
    }

    return (
      <Fragment key={key}>
        <section className="panel">
          <h2>{tabName(key)}</h2>
          <label className="check">
            <input type="checkbox" checked={!!section.show} disabled={!canEdit} onChange={(e) => update({ show: e.target.checked })} />
            <span>Show this on the website</span>
          </label>
          {'heading' in spec.fields && <p className="hint">In headings, press Enter for a new line and put *stars* around words to show them in green.</p>}
          <div className="fields">
            {Object.entries(spec.fields).map(([name, field]) => (
              <Field key={`${key}-${name}`} id={`${key}-${name}`} spec={field} value={section[name]} iconList={meta.iconList} disabled={!canEdit}
                wide={name === 'eyebrow' || name === 'link_label' || name === 'map_embed'} onChange={(value) => update({ [name]: value })} onError={onError} />
            ))}
          </div>
        </section>

        {spec.list && <>
          {items.map((item, i) => (
            <section className="panel" key={item.uid}>
              <h2>{spec.list.name} {i + 1}</h2>
              {canEdit && <div className="item-tools">
                <button type="button" className="icon-btn" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move ${spec.list.name} ${i + 1} up`}><ArrowUp size={18} /></button>
                <button type="button" className="icon-btn" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label={`Move ${spec.list.name} ${i + 1} down`}><ArrowDown size={18} /></button>
                <button type="button" className="icon-btn" onClick={() => update({ items: items.filter((_, n) => n !== i) })} aria-label={`Remove ${spec.list.name} ${i + 1}`}><Trash2 size={18} /></button>
              </div>}
              <div className="fields">
                {Object.entries(spec.list.fields).map(([name, field]) => (
                  <Field key={name} id={`${key}-${item.uid}-${name}`} spec={field} value={item[name]} iconList={meta.iconList} disabled={!canEdit}
                    wide={field[0] === 'area'} onChange={(value) => setItem(i, { [name]: value })} onError={onError} />
                ))}
              </div>
            </section>
          ))}
          {items.length === 0 && <p className="hint">Nothing added yet. It stays hidden on the website until you add one.</p>}
          {canEdit && items.length < spec.list.max && (
            <button type="button" className="btn btn-small btn-plain add-btn" onClick={() => update({ items: [...items, { uid: ++nextId, icon: meta.iconList[0], rating: '5', page: 'page_services' }] })}>
              <Plus size={18} /> Add {spec.list.name.toLowerCase()}
            </button>
          )}
        </>}
      </Fragment>
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const body = new FormData()
    let count = 0
    // New images travel as files; the JSON points at them.
    const json = JSON.stringify(form, (key, value) => {
      if (!(value instanceof File)) return value
      const name = `f${count++}`
      body.append(name, value)
      return `upload:${name}`
    })
    body.append('data', json)
    setBusy(true)
    try {
      const { content } = await saveAdminPage(pageKey, body)
      setForm(withIds(content))
      setToast({ ok: true, text: `${title} page saved` })
    } catch (e) {
      onError(e.message)
    }
    setBusy(false)
  }

  return (
    <form className="page-form" onSubmit={handleSubmit} noValidate>
      <h1>{title}</h1>
      <p className="page-intro">Text and images of the {title} page.</p>

      <div className="tab-layout">
        <div className="tabs" role="tablist" aria-orientation="vertical">
          {tabs.map((key, i) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} className="tab" onClick={() => setTab(key)}>{i + 1}. {tabName(key)}</button>
          ))}
        </div>

        <div className="tab-content">{shown.map(renderSection)}</div>
      </div>

      {canEdit && <div className="form-actions"><button className="btn btn-small" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>}
      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </form>
  )
}
