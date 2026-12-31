import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useBrand } from '../config/BrandContext'
import { pathFor } from '../config/pages'
import { getFooter } from '../services/api'
import SocialIcon from './SocialIcon'
import './footer.css'

// Filled icons, as in the design.
const SOLID = {
  phone: 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.2 1z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7 8-5H4zm0 2L4 8v10h16V8z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.200 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z',
}
const Solid = ({ name }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={SOLID[name]} /></svg>

const toTop = () => window.scrollTo(0, 0)

function mailLink({ email, email_subject: subject, email_body: body }) {
  const query = [['subject', subject], ['body', body]].filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
  return `mailto:${email}${query ? `?${query}` : ''}`
}

function Column({ heading, children }) {
  return (
    <div className="footer-col">
      <h2>{heading}</h2>
      {children}
    </div>
  )
}

export default function SiteFooter() {
  const { name, headerLogo, footerLogo, credit } = useBrand()
  const [footer, setFooter] = useState(null)

  useEffect(() => {
    getFooter().then((data) => setFooter(data.footer)).catch(() => {})
  }, [])

  if (!footer) return null
  const logo = footerLogo ?? headerLogo

  const links = (rows, path) => (
    <ul className="footer-links">
      {rows.map((row) => (
        <li key={row.label}>
          <Link to={path(row)} onClick={toTop}><ChevronRight size={18} aria-hidden="true" />{row.label}</Link>
        </li>
      ))}
    </ul>
  )

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-col">
          <Link to="/" className="footer-brand" onClick={toTop}>
            {logo && <img src={logo} alt="" />}
            <strong>{`${name.replace(/^the /i, '$&\n').replace(' \n', '\n')}`.replace(/\.?$/, '.')}</strong>
          </Link>
          {footer.about && <p className="footer-about">{footer.about}</p>}
          {footer.social.length > 0 && <>
            <p>{footer.follow_label}</p>
            <ul className="footer-social">
              {footer.social.map((s) => (
                <li key={s.title}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.title} title={s.title}><SocialIcon title={s.title} /></a></li>
              ))}
            </ul>
          </>}
        </div>

        {footer.quick_links.length > 0 && <Column heading={footer.links_heading}>{links(footer.quick_links, (row) => pathFor(row.page_key))}</Column>}
        {footer.services.length > 0 && <Column heading={footer.services_heading}>{links(footer.services, () => pathFor('page_services'))}</Column>}

        <Column heading={footer.contact_heading}>
          <ul className="footer-contact">
            {footer.phone && <li><span><Solid name="phone" /></span><a href={`tel:${footer.phone.replace(/[^0-9+]/g, '')}`}>{footer.phone}</a></li>}
            {footer.email && <li><span><Solid name="mail" /></span><a href={mailLink(footer)}>{footer.email}</a></li>}
            {footer.address && <li><span><Solid name="pin" /></span><address>{footer.address}</address></li>}
          </ul>
        </Column>
      </div>

      <div className="footer-bottom">
        <p>{footer.copyright_text.replace('{year}', new Date().getFullYear())}</p>
      </div>
      {credit && <div className="footer-credit"><p>Designed &amp; Developed by <a href={credit.link} target="_blank" rel="noopener noreferrer">{credit.name}</a></p></div>}
    </footer>
  )
}
