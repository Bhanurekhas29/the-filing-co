import { useCallback, useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { Download, ExternalLink, UserPlus } from 'lucide-react'
import { enquiryExportUrl, getDashboard } from '../../services/api'
import person from '../assets/dashboard-person.png'
import { canView, menu } from '../config/menu'
import '../styles/forms.css'
import '../styles/dashboard.css'

const CARDS = [['new', 'New (unread)'], ['today', 'Today'], ['month', 'This month'], ['total', 'Total']]

export default function Dashboard() {
  const { admin } = useOutletContext()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    getDashboard().then((result) => { setData(result); setError('') }).catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    load()
    // Sent by the bell when something arrives or is read.
    window.addEventListener('enquiries:new', load)
    window.addEventListener('enquiries:changed', load)
    return () => {
      window.removeEventListener('enquiries:new', load)
      window.removeEventListener('enquiries:changed', load)
    }
  }, [load])

  const figures = data?.enquiries
  const highest = figures ? Math.max(1, ...figures.months.map((m) => m.total)) : 1
  const topService = figures?.services[0]?.total ?? 1
  // Someone without Enquiries gets buttons for the pages they can open.
  const own = menu.filter((item) => item.key !== 'dashboard' && item.key !== 'enquiries' && canView(admin, item))

  return (
    <div className="page-form dashboard">
      <div className="dash-main">
        <div>
          <h1>Dashboard</h1>
          <p className="page-intro">Welcome, {admin.full_name || admin.username}.</p>
        </div>
        {error && <p className="error" role="alert">{error} <button type="button" className="btn btn-small" onClick={load}>Try again</button></p>}
        {!data && !error && <p role="status">Loading…</p>}

        {figures && <>
          <ul className="stats">
            {CARDS.map(([key, label]) => (
              <li key={key}><Link className={`stat ${key}`} to="/admin/enquiries"><b>{figures.cards[key]}</b><span>{label}</span></Link></li>
            ))}
          </ul>

          <section className="dash-card">
            <h2>Enquiries, last 6 months</h2>
            <ul className="bars">
              {figures.months.map((m) => (
                <li key={m.label}><b>{m.total}</b><i style={{ height: `${(m.total / highest) * 110}px` }} /><span>{m.label}</span></li>
              ))}
            </ul>
          </section>

          <section className="dash-card">
            <h2>Recent enquiries</h2>
            {figures.recent.length === 0 && <p>No enquiries yet.</p>}
            {figures.recent.map((row) => (
              <Link key={row.id} className={`recent${row.unread ? ' unread' : ''}`} to={`/admin/enquiries?open=${row.id}`}>
                <em aria-hidden="true">{row.name[0].toUpperCase()}</em>
                <strong>{row.name}{row.unread && <span className="new-tag">New</span>}</strong>
                <span>{row.service || '—'}</span>
                <span>{row.received}</span>
              </Link>
            ))}
          </section>
        </>}

        {data && !figures && (
          <section className="dash-card">
            <h2>Your pages</h2>
            <div className="own-pages">
              {own.map((item) => <Link key={item.key} to={item.route}><item.icon size={18} aria-hidden="true" />{item.label}</Link>)}
            </div>
          </section>
        )}
      </div>

      <aside className="dash-side">
        <div className="shortcuts">
          <img src={person} alt="" />
          <h2>Shortcuts</h2>
          <a className="key blue" href="/" target="_blank" rel="noopener"><ExternalLink size={18} aria-hidden="true" />View website</a>
          {figures && <a className="key green" href={enquiryExportUrl('')}><Download size={18} aria-hidden="true" />Export to Excel</a>}
          {admin.role === 'Super Admin' && <Link className="key purple" to="/admin/access-control/users?add=1"><UserPlus size={18} aria-hidden="true" />Add user</Link>}
        </div>

        {figures && <section className="dash-card">
          <h2>Most requested services</h2>
          {figures.services.length === 0 && <p>Nothing to show yet.</p>}
          {figures.services.map((s, i) => (
            <div key={s.name} className="service-row">
              <div><span>{s.name}</span><b>{s.total}</b></div>
              <i className={`tone-${i}`} style={{ width: `${(s.total / topService) * 100}%` }} />
            </div>
          ))}
        </section>}
      </aside>
    </div>
  )
}
