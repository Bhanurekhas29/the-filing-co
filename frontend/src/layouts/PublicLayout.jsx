import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import FloatingIcons from '../components/FloatingIcons'
import SiteFooter from '../components/SiteFooter'
import IntroScreen from '../components/IntroScreen'
import SiteHeader from '../components/SiteHeader'
import { pages } from '../config/pages'
import { useScrollReveal } from '../config/useScrollReveal'
import { useSeo } from '../config/useSeo'
import '../styles/motion.css'

export default function PublicLayout() {
  const { pathname } = useLocation()
  useSeo(pathname)
  useScrollReveal(pathname)
  // A new page always opens at the top.
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  // Remember which page and button led to the enquiry form.
  useEffect(() => {
    function remember(event) {
      const link = event.target.closest?.('a')
      if (!link || link.origin !== window.location.origin || link.pathname !== '/contact' || window.location.pathname === '/contact') return
      // Not taken from the tab title, which SEO Settings can change.
      const from = pages.find((p) => p.path === window.location.pathname)?.title ?? document.title
      sessionStorage.setItem('enquirySource', `${from}: ${link.getAttribute('aria-label') || link.textContent.trim()}`)
    }
    document.addEventListener('click', remember, true)
    return () => document.removeEventListener('click', remember, true)
  }, [])

  return (
    <IntroScreen>
      <div className="site">
        <SiteHeader />
        <Outlet />
        <SiteFooter />
        <FloatingIcons />
      </div>
    </IntroScreen>
  )
}
