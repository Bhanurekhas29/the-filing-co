import { useEffect, useState } from 'react'
import { Outlet, useOutletContext } from 'react-router-dom'
import { brand } from '../../config/brand'
import { useBrand } from '../../config/BrandContext'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import '../styles/layout.css'

const COLLAPSE_KEY = 'admin.sidebarCollapsed'

export default function AdminLayout() {
  const context = useOutletContext()
  const { name } = useBrand()
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE_KEY) === '1')

  useEffect(() => {
    document.title = `${name} | ${brand.adminBadge}`
    return () => { document.title = name }
  }, [name])

  useEffect(() => localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'), [collapsed])

  // While the drawer is open: Esc closes it, the page behind cannot scroll, and widening to desktop closes it.
  useEffect(() => {
    if (!open) return
    const wide = window.matchMedia('(min-width: 1024px)')
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    document.body.style.overflow = 'hidden'
    document.querySelector('.sidebar-close')?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className={`admin-shell${collapsed ? ' is-collapsed' : ''}${open ? ' is-open' : ''}`}>
      <Sidebar admin={context.admin} collapsed={collapsed} onToggleCollapse={() => setCollapsed((c) => !c)} onClose={() => setOpen(false)} />
      <div className="sidebar-overlay" onClick={() => setOpen(false)} />

      <div className="admin-body" inert={open}>
        <Topbar admin={context.admin} menuOpen={open} onMenu={() => setOpen(true)} onError={setError} />
        <main className="admin-main">
          {error && <p className="error" role="alert">{error}</p>}
          <Outlet context={context} />
        </main>
      </div>
    </div>
  )
}
