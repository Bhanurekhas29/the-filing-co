import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Check, ChevronDown, ExternalLink, Lock, LogOut, Menu } from 'lucide-react'
import { logout } from '../../services/api'
import { canView, menu } from '../config/menu'
import PasswordDialog from './PasswordDialog'
import TopbarBell from './TopbarBell'
import TopbarSearch from './TopbarSearch'
import '../styles/topbar.css'

export default function Topbar({ admin, menuOpen, onMenu, onError }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [panel, setPanel] = useState(null) // which dropdown is open
  const [toast, setToast] = useState('')
  const bar = useRef(null)
  const logoutDialog = useRef(null)
  const passwordDialog = useRef(null)

  const page = menu.find((item) => item.route === pathname)?.label ?? 'Dashboard'
  const initials = admin.username.split(/[\s._-]+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
  const seesEnquiries = canView(admin, menu.find((item) => item.key === 'enquiries'))
  const close = () => setPanel(null)
  const name = admin.full_name || admin.username

  useEffect(() => setPanel(null), [pathname])

  useEffect(() => {
    if (!panel) return
    const outside = (e) => !e.target.closest('.top-menu, .top-search') && close()
    const escape = (e) => e.key === 'Escape' && close()
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [panel])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  async function handleLogout() {
    logoutDialog.current.close()
    try {
      await logout()
      navigate('/admin/login', { replace: true })
    } catch (e) {
      onError(e.message)
    }
  }

  return (
    <>
      <header ref={bar} className="admin-header topbar">
        <button type="button" className="hamburger" onClick={onMenu} aria-label="Open menu" aria-controls="admin-sidebar" aria-expanded={menuOpen}>
          <Menu size={22} />
        </button>
        <p className="crumb"><span>Admin / </span><strong>{page}</strong></p>

        {seesEnquiries && <TopbarSearch open={panel === 'search'} onOpen={() => setPanel('search')} onClose={close} />}

        <div className="top-tools">
          <a className="top-icon view-site" href="/" target="_blank" rel="noopener" aria-label="View website" title="View website">
            <ExternalLink size={20} />
          </a>
          {seesEnquiries && <TopbarBell open={panel === 'bell'} canEdit={admin.role === 'Super Admin' || !!admin.permissions?.enquiries?.edit} onToggle={() => setPanel((p) => (p === 'bell' ? null : 'bell'))} onClose={close} />}

          <div className="top-menu">
            <button type="button" className="profile-chip" aria-expanded={panel === 'profile'} aria-label="Your account" onClick={() => setPanel((p) => (p === 'profile' ? null : 'profile'))}>
              <span className="avatar">{initials}</span>
              <span className="profile-name">{name}</span>
              <ChevronDown size={16} className="chevron" aria-hidden="true" />
            </button>
            {panel === 'profile' && <div className="top-panel profile-panel">
              <div className="profile-card">
                <span className="avatar large">{initials}</span>
                <strong>{name}</strong>
                {admin.email && <span>{admin.email}</span>}
                <span className="role">{admin.role}</span>
              </div>
              <button type="button" className="panel-action" onClick={() => { close(); passwordDialog.current.showModal() }}><Lock size={18} /> Change password</button>
              <button type="button" className="panel-action danger" onClick={() => { close(); logoutDialog.current.showModal() }}><LogOut size={18} /> Log out</button>
            </div>}
          </div>
        </div>
      </header>

      <dialog ref={logoutDialog} className="confirm" aria-labelledby="logout-question">
        <p id="logout-question">Are you sure you want to log out?</p>
        <div className="confirm-actions">
          <button type="button" className="btn btn-plain" onClick={() => logoutDialog.current.close()}>Cancel</button>
          <button type="button" className="btn" onClick={handleLogout}>Log out</button>
        </div>
      </dialog>
      <PasswordDialog ref={passwordDialog} onDone={() => setToast('Password changed')} />
      {toast && <div className="toast" role="status"><Check size={18} />{toast}</div>}
    </>
  )
}
