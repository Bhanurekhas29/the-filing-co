import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useBrand } from '../config/BrandContext'
import { pathFor } from '../config/pages'
import { getHeader } from '../services/api'
import './header.css'

export default function SiteHeader() {
  const { name, headerLogo } = useBrand()
  const [header, setHeader] = useState(null)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    getHeader().then((data) => setHeader(data.header)).catch(() => {})
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const wide = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  // Choosing the current page again closes the menu and goes back to the top.
  const onNavigate = () => { setOpen(false); window.scrollTo(0, 0) }

  // On the Contact page the header button has nowhere to go, so it scrolls to the form.
  function onButton(e) {
    const form = document.getElementById('enquiry')
    if (!form || pathFor(header.button_page) !== pathname) return onNavigate()
    e.preventDefault()
    setOpen(false)
    // Let the phone menu close before measuring where the form is.
    requestAnimationFrame(() => form.scrollIntoView({ behavior: 'smooth' }))
  }

  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <Link to="/" className="site-brand" onClick={onNavigate}>
        {headerLogo && <img src={headerLogo} alt="" />}
        <span>
          <strong>{name}</strong>
          {header?.tagline && <small>{header.tagline}</small>}
        </span>
      </Link>

      <button type="button" className="site-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className="site-menu" id="site-menu">
        <nav aria-label="Main">
          {header?.menu.map((item) => (
            <NavLink key={item.page_key} to={pathFor(item.page_key)} end onClick={onNavigate}>{item.label}</NavLink>
          ))}
        </nav>
        {header?.button_visible && <Link className="site-cta" to={pathFor(header.button_page)} onClick={onButton}>{header.button_text}</Link>}
      </div>
    </header>
  )
}
