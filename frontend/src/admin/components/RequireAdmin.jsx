import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { currentAdmin } from '../../services/api'

// Renders the admin pages only after the server confirms the session.
export default function RequireAdmin() {
  const [state, setState] = useState({ loading: true })

  useEffect(() => {
    const load = () => currentAdmin()
      .then(({ admin }) => setState({ admin }))
      .catch((e) => setState({ error: e }))
    load()
    // Sent when the logged-in person edits their own details on the Users page.
    window.addEventListener('admin:changed', load)
    return () => window.removeEventListener('admin:changed', load)
  }, [])

  if (state.loading) return <div className="center" role="status">Loading…</div>
  if (state.error?.status === 401) return <Navigate to="/admin/login" replace />
  if (state.error) return <div className="center"><p className="error">{state.error.message}</p></div>
  return <Outlet context={{ admin: state.admin }} />
}
