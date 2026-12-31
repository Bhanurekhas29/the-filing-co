import { useCallback, useEffect, useRef, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { Check, Pencil, Plus, Power, Search } from 'lucide-react'
import { getUsers, setUserStatus } from '../../services/api'
import UserDialog from '../components/UserDialog'
import '../styles/forms.css'
import '../styles/enquiries.css'
import '../styles/users.css'

const initials = (name) => name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()

export default function UsersPage() {
  const { admin } = useOutletContext()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [params, setParams] = useSearchParams()
  const [editing, setEditing] = useState(null) // {} for a new user

  // The Dashboard's Add user shortcut arrives with ?add=1.
  useEffect(() => {
    if (!params.get('add')) return
    setEditing({})
    setParams({}, { replace: true })
  }, [params, setParams])
  const [asking, setAsking] = useState(null)
  const [toast, setToast] = useState(null)
  const confirm = useRef(null)
  const latest = useRef(0)

  const load = useCallback(() => {
    const request = ++latest.current
    getUsers(new URLSearchParams({ search, status, page })).then((result) => {
      if (request !== latest.current) return // an older search finished late
      setData(result)
      setError('')
    }).catch((e) => request === latest.current && setError(e.message))
  }, [search, status, page])

  useEffect(() => {
    const timer = setTimeout(load, 250)
    return () => clearTimeout(timer)
  }, [load])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  async function changeStatus(user) {
    const next = user.status === 'active' ? 'inactive' : 'active'
    try {
      await setUserStatus(user.id, next)
      setToast({ ok: true, text: next === 'active' ? 'User activated' : 'User deactivated' })
      load()
    } catch (e) {
      setToast({ ok: false, text: e.message })
    }
  }

  function saved(text) {
    if (editing.id === admin.id) window.dispatchEvent(new Event('admin:changed'))
    setEditing(null)
    setToast({ ok: true, text })
    load()
  }

  const rows = data?.rows ?? []
  const first = data?.total ? (data.page - 1) * data.perPage + 1 : 0
  const pages = data ? Math.ceil(data.total / data.perPage) : 0

  return (
    <div className="page-form enquiries users">
      <div className="enquiries-head">
        <div>
          <h1>Users</h1>
          <p className="page-intro">People who can log in to this admin panel.</p>
        </div>
        <button type="button" className="btn btn-small export-btn" onClick={() => setEditing({})}><Plus size={18} aria-hidden="true" /> Add user</button>
      </div>

      <section className="panel filters" aria-label="Filter users">
        <div>
          <label htmlFor="user-search">Search</label>
          <div className="search-box">
            <Search size={18} aria-hidden="true" />
            <input id="user-search" value={search} maxLength={100} placeholder="Name, username, email or mobile" onChange={(e) => { setSearch(e.target.value); setPage(1) }} />
          </div>
        </div>
        <div>
          <label htmlFor="user-filter">Status</label>
          <select id="user-filter" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}>
            <option value="">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </section>

      {error && <p className="error" role="alert">{error} <button type="button" className="btn btn-small" onClick={load}>Try again</button></p>}
      {!data && !error && <p role="status">Loading…</p>}
      {data && rows.length === 0 && <section className="panel empty"><p>No users match your filters.</p></section>}

      {rows.length > 0 && <>
        <table className="enquiry-table">
          <thead><tr><th>User</th><th>Email</th><th>Mobile</th><th>Page access</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map((user) => {
              const name = user.full_name || user.username
              const off = user.status !== 'active'
              return (
                <tr key={user.id}>
                  <td data-label="User">
                    <span className="user-cell">
                      <span className="user-avatar" aria-hidden="true">{initials(name)}</span>
                      <span><strong>{name}</strong>{user.id === admin.id && <span className="you">You</span>}<small>@{user.username}</small></span>
                    </span>
                  </td>
                  <td data-label="Email">{user.email || '—'}</td>
                  <td data-label="Mobile">{user.mobile || '—'}</td>
                  <td data-label="Page access"><span className="pill-status unread">{user.role}</span></td>
                  <td data-label="Status"><span className={`pill-status ${off ? 'off' : 'read'}`}>{off ? 'Inactive' : 'Active'}</span></td>
                  <td data-label="Actions">
                    <span className="row-actions">
                      <button type="button" className="icon-btn" aria-label={`Edit ${name}`} title="Edit" onClick={() => setEditing(user)}><Pencil size={18} /></button>
                      {user.id !== admin.id && <button type="button" className="icon-btn" aria-label={`${off ? 'Activate' : 'Deactivate'} ${name}`} title={off ? 'Activate' : 'Deactivate'}
                        onClick={() => { if (off) changeStatus(user); else { setAsking(user); confirm.current.showModal() } }}><Power size={18} /></button>}
                    </span>
                  </td>
                </tr>
              )
            })}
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

      {editing && <UserDialog user={editing} onClose={() => setEditing(null)} onSaved={saved} />}

      <dialog ref={confirm} className="confirm" aria-labelledby="off-question">
        <p id="off-question">Deactivate {asking?.full_name || asking?.username}? They will not be able to log in.</p>
        <div className="confirm-actions">
          <button type="button" className="btn btn-small btn-plain" onClick={() => confirm.current.close()}>Cancel</button>
          <button type="button" className="btn btn-small" onClick={() => { confirm.current.close(); changeStatus(asking) }}>Deactivate</button>
        </div>
      </dialog>

      {toast && <div className={`toast${toast.ok ? '' : ' toast-error'}`} role="status">{toast.ok && <Check size={18} />}{toast.text}</div>}
    </div>
  )
}
