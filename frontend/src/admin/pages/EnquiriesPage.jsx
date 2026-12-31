import { useCallback, useEffect, useRef, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { Archive, ArchiveRestore, CalendarDays, Check, Download, Mail, Search, X } from 'lucide-react'
import { enquiryExportUrl, getEnquiries, getEnquiry, updateEnquiry } from '../../services/api'
import '../styles/forms.css'
import '../styles/enquiries.css'

const NONE = { search: '', status: '', from: '', to: '' }

// yyyy-mm-dd <-> dd/mm/yyyy. The browser's own date box would follow the computer's (often US) format.
const toText = (iso) => (iso ? iso.split('-').reverse().join('/') : '')
function toIso(text) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
  if (!match) return ''
  const iso = `${match[3]}-${match[2]}-${match[1]}`
  const date = new Date(`${iso}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso) ? iso : ''
}

// The last 24 months. Picking one fills in its first and last day.
const MONTHS = Array.from({ length: 24 }, (_, back) => {
  const now = new Date()
  const start = new Date(Date.UTC(now.getFullYear(), now.getMonth() - back, 1))
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0))
  return {
    label: start.toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
    from: start.toISOString().slice(0, 10),
    to: end.toISOString().slice(0, 10),
  }
})

function DateFilter({ id, label, value, onChange }) {
  const [text, setText] = useState(toText(value))
  const picker = useRef(null)
  useEffect(() => { setText(toText(value)) }, [value])

  function type(raw) {
    const digits = raw.replace(/\D/g, '').slice(0, 8)
    const next = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/')
    setText(next)
    if (!next) onChange('')
    else if (toIso(next)) onChange(toIso(next))
  }

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className="date-box">
        <input id={id} value={text} inputMode="numeric" placeholder="dd/mm/yyyy" onChange={(e) => type(e.target.value)} onBlur={() => setText(toText(value))} />
        <button type="button" className="icon-btn" aria-label={`Choose the ${label.toLowerCase()}`} onClick={() => picker.current.showPicker()}><CalendarDays size={18} /></button>
        <input ref={picker} className="hidden-picker" type="date" tabIndex={-1} aria-hidden="true" value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  )
}

export default function EnquiriesPage() {
  const { admin } = useOutletContext()
  const can = (action) => admin.role === 'Super Admin' || !!admin.permissions?.enquiries?.[action]
  const [filters, setFilters] = useState(NONE)
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(null)
  const [toast, setToast] = useState(null)
  const detail = useRef(null)
  const latest = useRef(0)

  const [view, setView] = useState('')
  const [params, setParams] = useSearchParams()

  const search = new URLSearchParams(Object.entries(filters).filter(([, v]) => v))
  const filtered = search.toString() !== ''
  if (view) search.set('view', view)
  const query = search.toString()

  const load = useCallback(() => {
    const request = ++latest.current
    getEnquiries(`${query}&page=${page}`).then((result) => {
      if (request !== latest.current) return // an older search finished late
      setData(result)
      setError('')
    }).catch((e) => request === latest.current && setError(e.message))
  }, [query, page])

  // Typing waits a moment before searching.
  useEffect(() => {
    const timer = setTimeout(load, 250)
    return () => clearTimeout(timer)
  }, [load])

  // The bell changed something, or a new enquiry arrived.
  useEffect(() => {
    window.addEventListener('enquiries:new', load)
    return () => window.removeEventListener('enquiries:new', load)
  }, [load])

  // Opened from the search box or the bell: /admin/enquiries?open=12
  const wanted = params.get('open')
  useEffect(() => {
    if (!wanted) return
    getEnquiry(wanted).then(({ row }) => show(row)).catch((e) => setToast({ ok: false, text: e.message }))
    setParams({}, { replace: true })
  }, [wanted]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  function change(changes) {
    setFilters((f) => ({ ...f, ...changes }))
    setPage(1)
  }

  async function act(id, action, message) {
    try {
      await updateEnquiry(id, action)
      window.dispatchEvent(new Event('enquiries:changed'))
      if (message) setToast({ ok: true, text: message })
      load()
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
  }

  function show(row) {
    const wasUnread = row.status === 'unread' && can('edit')
    setOpen(wasUnread ? { ...row, status: 'read' } : row)
    if (!detail.current.open) detail.current.showModal()
    if (wasUnread) act(row.id, 'read')
  }

  const close = () => detail.current.close()

  const rows = data?.rows ?? []
  const first = data?.total ? (data.page - 1) * data.perPage + 1 : 0
  const pages = data ? Math.ceil(data.total / data.perPage) : 0

  return (
    <div className="page-form enquiries">
      <div className="enquiries-head">
        <div>
          <h1>Enquiries</h1>
          <p className="page-intro">Messages sent from the website contact form.</p>
        </div>
        <a className="btn btn-small export-btn" href={enquiryExportUrl(query)}><Download size={18} aria-hidden="true" /> Export to Excel</a>
      </div>

      <div className="enquiry-tabs" role="group" aria-label="Choose a list">
        {[['', 'Inbox', data?.counts.inbox], ['archived', 'Archived', data?.counts.archived]].map(([key, label, count]) => (
          <button key={label} type="button" aria-pressed={view === key} onClick={() => { setView(key); setPage(1) }}>{label}{count != null && <span>{count}</span>}</button>
        ))}
      </div>

      <section className="panel filters" aria-label="Filter enquiries">
        <div>
          <label htmlFor="enquiry-search">Search</label>
          <div className="search-box">
            <Search size={18} aria-hidden="true" />
            <input id="enquiry-search" value={filters.search} maxLength={100} placeholder="Name, email, phone or subject" onChange={(e) => change({ search: e.target.value })} />
          </div>
        </div>
        <div>
          <label htmlFor="enquiry-status">Status</label>
          <select id="enquiry-status" value={filters.status} onChange={(e) => change({ status: e.target.value })}>
            <option value="">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>
        <div>
          <label htmlFor="enquiry-month">Month</label>
          <select id="enquiry-month" value={MONTHS.find((m) => m.from === filters.from && m.to === filters.to)?.from ?? ''}
            onChange={(e) => { const m = MONTHS.find((x) => x.from === e.target.value); change({ from: m?.from ?? '', to: m?.to ?? '' }) }}>
            <option value="">{filters.from || filters.to ? 'Custom dates' : 'All months'}</option>
            {MONTHS.map((m) => <option key={m.from} value={m.from}>{m.label}</option>)}
          </select>
        </div>
        <DateFilter id="enquiry-from" label="From date" value={filters.from} onChange={(from) => change({ from })} />
        <DateFilter id="enquiry-to" label="To date" value={filters.to} onChange={(to) => change({ to })} />
        <button type="button" className="btn btn-small btn-plain" onClick={() => change(NONE)}>Clear</button>
      </section>

      {error && <p className="error" role="alert">{error} <button type="button" className="btn btn-small" onClick={load}>Try again</button></p>}
      {!data && !error && <p role="status">Loading…</p>}

      {data && rows.length === 0 && (
        <section className="panel empty">
          <Mail size={40} aria-hidden="true" />
          <p>{data.all > 0 ? 'No enquiries match your filters.' : view ? 'Nothing is archived.' : 'No enquiries yet.'}</p>
          {data.all > 0 && filtered && <button type="button" className="link-btn" onClick={() => change(NONE)}>Clear filters</button>}
        </section>
      )}

      {rows.length > 0 && <>
        <table className="enquiry-table">
          <thead>
            <tr><th>Name</th><th>Phone</th><th>Service</th><th>Subject</th><th>Date &amp; time</th><th>Status</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className={row.status} onClick={() => show(row)}>
                <td data-label="Name"><button type="button" className="link-btn"><span className="dot" aria-hidden="true" />{row.name}</button></td>
                <td data-label="Phone">{row.phone}</td>
                <td data-label="Service">{row.service || '—'}</td>
                <td data-label="Subject">{row.subject || '—'}</td>
                <td data-label="Date & time">{row.received}</td>
                <td data-label="Status"><span className={`pill-status ${row.status}`}>{row.status === 'unread' ? 'Unread' : 'Read'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pager">
          <p>Showing {first} to {first + rows.length - 1} of {data.total}</p>
          {pages > 1 && <div>
            <button type="button" className="btn btn-small btn-plain" disabled={data.page === 1} onClick={() => setPage(data.page - 1)}>Previous</button>
            <button type="button" className="btn btn-small btn-plain" disabled={data.page === pages} onClick={() => setPage(data.page + 1)}>Next</button>
          </div>}
        </div>
      </>}

      <dialog ref={detail} className="enquiry-detail" aria-labelledby="enquiry-title">
        {open && <>
          <header>
            <h2 id="enquiry-title">{open.name}</h2>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close"><X size={20} /></button>
          </header>
          <div className="detail-body">
            <dl>
              <dt>Email</dt><dd><a href={`mailto:${open.email}`}>{open.email}</a></dd>
              <dt>Phone</dt><dd><a href={`tel:${open.phone.replace(/[^0-9+]/g, '')}`}>{open.phone}</a></dd>
              <dt>Service</dt><dd>{open.service || '—'}</dd>
              <dt>Subject</dt><dd>{open.subject || '—'}</dd>
              <dt>Received</dt><dd>{open.received}</dd>
              <dt>Came from</dt><dd>{open.source || '—'}</dd>
            </dl>
            <h3>Message</h3>
            <p className="detail-message">{open.message}</p>
          </div>
          <footer>
            {can('edit') && (open.archived
              ? <button type="button" className="btn btn-small btn-plain archive" onClick={() => { close(); act(open.id, 'restore', 'Moved back to Inbox') }}><ArchiveRestore size={16} aria-hidden="true" /> Move to Inbox</button>
              : <button type="button" className="btn btn-small btn-plain archive" onClick={() => { close(); act(open.id, 'archive', 'Enquiry archived') }}><Archive size={16} aria-hidden="true" /> Archive</button>)}
            {can('edit') && open.status === 'read' && <button type="button" className="btn btn-small" onClick={() => { close(); act(open.id, 'unread', 'Marked as unread') }}>Mark as unread</button>}
          </footer>
        </>}
      </dialog>

      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </div>
  )
}
