import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button, Faq, Icon, number, Rich } from '../components/sections'
import { mediaUrl } from '../config/brand'
import { enquiryPath, servicePath } from '../config/pages'
import { getFooter, getPage } from '../services/api'
import { CallToAction } from './Home'
import './home.css'
import './services.css'

const SECTIONS = ['taxation', 'gst', 'accounting', 'registration', 'financial', 'compliance']

function Hero({ data, first }) {
  // The button points at this page, so it scrolls down to the first service.
  function onClick(e) {
    if (data.button_page !== 'page_services' || !first) return
    e.preventDefault()
    document.getElementById(first)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className="services-hero">
      {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} fetchPriority="high" />}
      <div className="wrap">
        <h1><Rich text={data.heading} /></h1>
        <p><Rich text={data.text} /></p>
        <span onClickCapture={onClick}><Button label={data.button_label} page={data.button_page} variant="accent" arrow /></span>
      </div>
    </section>
  )
}

function QuickMenu({ data }) {
  return (
    <nav className="quick-menu" aria-label="Services on this page">
      <ul>
        {data.items.map((item, i) => <li key={i}><Link to={servicePath(item.title)}>{item.title}</Link></li>)}
      </ul>
    </nav>
  )
}

// The call button dials the footer's phone number.
function Enquiry({ data }) {
  const [phone, setPhone] = useState('')
  useEffect(() => { getFooter().then((res) => setPhone(res.footer.phone)).catch(() => {}) }, [])
  const call = phone && data.call_label
    ? <a className="cta cta-link" href={`tel:${phone.replace(/[^0-9+]/g, '')}`}>{data.call_label} {phone}</a>
    : <></>
  return <CallToAction data={data} second={call} />
}

function Service({ id, data, index }) {
  return (
    <section className="service" id={id}>
      <div className="wrap">
        <div className="service-box">
          <div className="service-top">
            <div className="service-intro">
              <p className="tag">{number(index)} — {data.eyebrow}</p>
              <h2><Rich text={data.heading} /></h2>
              <p>{data.text}</p>
            </div>
            {data.image && <div className="service-picture"><img src={mediaUrl(data.image)} alt={data.image_alt || ''} loading="lazy" /></div>}
          </div>

          {data.items.length > 0 && (
            <ul className="service-cards">
              {data.items.map((item, i) => (
                <li className="reveal" key={i}>
                  <div className="card-top">
                    <Icon name={item.icon} size={56} />
                    <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
                      <path className="wave-back" d="M0 14C90-4 170 40 260 36S370 14 400 4V60H0Z" />
                      <path d="M0 60V54C50 38 90 30 140 34S240 58 320 58H400V60Z" />
                    </svg>
                  </div>
                  <div className="card-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <Link to={enquiryPath(item.page, data.eyebrow)} aria-label={`Enquire about ${item.title}`}><ArrowRight size={22} aria-hidden="true" /></Link>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {data.button_label && (
            <div className="service-action">
              <Link to={enquiryPath(data.button_page, data.eyebrow)}>{data.button_label}<span><ArrowRight size={18} aria-hidden="true" /></span></Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  const [content, setContent] = useState(null)
  const [error, setError] = useState('')
  const { hash, key } = useLocation()
  // A link such as /services#gst lands on that section, once the page has arrived.
  useEffect(() => {
    if (content && hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [content, hash, key])
  useEffect(() => {
    getPage('page_services').then((data) => setContent(data.content)).catch((e) => setError(e.message))
  }, [])

  if (error) return <main className="center"><p className="error" role="alert">{error}</p></main>
  if (!content) return <main className="center"><p role="status">Loading…</p></main>

  const shown = SECTIONS.filter((key) => content[key])
  return (
    <main className="home services-page">
      {/* Curved edges for the service pictures, shared by all sections. */}
      <svg width="0" height="0" aria-hidden="true">
        <clipPath id="curve-band" clipPathUnits="objectBoundingBox"><path d="M0 0C.12 .45 .42 1 1 .93V0Z" /></clipPath>
        <clipPath id="curve-image" clipPathUnits="objectBoundingBox"><path d="M.05 0C.17 .42 .45 .91 1 .86V0Z" /></clipPath>
      </svg>
      {content.hero && <Hero data={content.hero} first={shown[0]} />}
      {content.quickmenu && <QuickMenu data={content.quickmenu} />}
      {shown.map((key, i) => <Service key={key} id={key} data={content[key]} index={i} />)}
      {content.faq && <Faq data={content.faq} />}
      {content.cta && <Enquiry data={content.cta} />}
    </main>
  )
}
