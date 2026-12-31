import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MapPin, Star } from 'lucide-react'
import { Button, Faq, Head, Icon, number, Rich } from '../components/sections'
import { mediaUrl } from '../config/brand'
import { pathFor, servicePath } from '../config/pages'
import { getFooter, getPage } from '../services/api'
import './home.css'
import './home-figma.css'

function Hero({ data, highlights }) {
  return (
    <>
      {data && (
        <section className="hero">
          <div className="hero-media">
            {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} fetchPriority="high" />}
            {data.side_note && <p className="hero-note"><Rich text={data.side_note} /></p>}
          </div>
          <div className="wrap hero-copy">
            <Head data={{ ...data, text: '' }} level="h1" center={false} />
            <p className="lead">{data.text}</p>
            <div className="actions">
              <Button label={data.primary_label} page={data.primary_page} arrow />
              <Button label={data.secondary_label} page={data.secondary_page} variant="outline" />
            </div>
          </div>
        </section>
      )}
      {highlights?.items.length > 0 && (
        <ul className={`wrap highlights${data ? ' overlap' : ''}`}>
          {highlights.items.map((item, i) => (
            <li key={i}>
              <span className="big-number" aria-hidden="true">{number(i)}</span>
              <div className="highlight-title"><Icon name={item.icon} size={54} /><h2>{item.title}</h2></div>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function About({ data }) {
  return (
    <section className="about">
      {data.image && <img className="about-image" src={mediaUrl(data.image)} alt={data.image_alt || ''} loading="lazy" />}
      <div className="about-copy reveal">
        <p className="eyebrow">{data.eyebrow}</p>
        <div className="side-rule">
          <h2><Rich text={data.heading} /></h2>
          <p>{data.text}</p>
        </div>
        <Button label={data.button_label} page={data.button_page} arrow />
      </div>
    </section>
  )
}

function Services({ data }) {
  return (
    <section className="section services">
      <div className="wrap">
        <Head data={data} />
        <ul className="service-grid">
          {data.items.map((item, i) => (
            <li className="reveal" key={i}>
              <div className="service-title"><Icon name={item.icon} size={42} /><h3>{item.title}</h3></div>
              <p>{item.text}</p>
              {data.link_label && <Link to={pathFor('page_services')}>{data.link_label}<ArrowRight size={18} aria-hidden="true" /><span className="sr-only">{item.link_name ? `: ${item.link_name}` : ` about ${item.title}`}</span></Link>}
            </li>
          ))}
        </ul>
        <div className="actions center-actions"><Button label={data.button_label} page={data.button_page} arrow /></div>
      </div>
    </section>
  )
}

function Popular({ data }) {
  return (
    <section className="section popular">
      <div className="wrap">
        <Head data={data} />
        <ul className="popular-grid">
          {data.items.map((item, i) => (
            <li className="reveal" key={i}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link to={servicePath(item.title)} aria-label={`Read about ${item.title}`}><ArrowRight size={20} aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
        <div className="actions center-actions"><Button label={data.button_label} page={data.button_page} arrow /></div>
      </div>
    </section>
  )
}

// The phone number is the footer's. The map is the Google embed saved for the Contact page,
// or follows the address written here if there is none.
function Visit({ data }) {
  const [phone, setPhone] = useState('')
  useEffect(() => { getFooter().then((res) => setPhone(res.footer.phone)).catch(() => {}) }, [])
  const [embed, setEmbed] = useState(null)
  useEffect(() => { getPage('page_contact').then((res) => setEmbed(res.content.map?.map_embed ?? '')).catch(() => setEmbed('')) }, [])
  const q = encodeURIComponent(data.address)
  return (
    <section className="section">
      <div className="wrap">
        <div className="visit reveal">
          <div className="visit-copy">
            <h2><Rich text={data.heading} /></h2>
            <p>{data.text}</p>
            <address><MapPin size={20} aria-hidden="true" />{data.address}</address>
            {data.hours && <p className="visit-hours"><Clock size={20} aria-hidden="true" />{data.hours}</p>}
            <div className="actions">
              {data.directions_label && <a className="cta cta-solid" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">{data.directions_label}<ArrowRight size={18} aria-hidden="true" /></a>}
              {data.call_label && phone && <a className="cta cta-outline" href={`tel:${phone.replace(/[^0-9+]/g, '')}`}>{data.call_label}</a>}
            </div>
          </div>
          <iframe title="Map of our office" src={embed === null ? undefined : embed || `https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  )
}

function Why({ data }) {
  return (
    <section className="section why">
      <div className="wrap">
        <Head data={data} />
        <div className="why-grid">
          {data.image && <img className="why-image" src={mediaUrl(data.image)} alt={data.image_alt || ''} loading="lazy" />}
          {data.items.map((item, i) => (
            <div className={`reason reason-${i + 1} reveal`} key={i}>
              <span className="reason-icon"><Icon name={item.icon} size={36} /></span>
              <div>
                <span className="reason-number">{number(i)}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process({ data }) {
  return (
    <section className="section process">
      <div className="wrap">
        <Head data={data} center={false} />
        <ol className="steps" style={{ '--count': data.items.length }}>
          {data.items.map((item, i) => (
            <li className="reveal" key={i}>
              <div className="step-mark">
                <span className="step-icon"><Icon name={item.icon} size={36} /></span>
                <span className="step-number">{number(i)}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Leaf shape of the photos, drawn once and mirrored for the other three corners.
const LEAF = 'M2 2H300C390 2 468 90 468 150C468 215 335 260 200 258C100 254 80 175 66 122C50 62 24 22 2 2Z'
const FLIPS = ['', 'translate(470 0) scale(-1 1)', 'translate(0 260) scale(1 -1)', 'translate(470 260) scale(-1 -1)']

function Serve({ data }) {
  return (
    <section className="section serve-section">
      <div className="wrap">
        <Head data={data} />
        <div className="serve-grid">
          {data.items.map((item, i) => (
            <article className={`serve serve-${i + 1} reveal`} key={i}>
              <svg viewBox="0 0 470 260" {...(item.image_alt ? { role: 'img', 'aria-label': item.image_alt } : { 'aria-hidden': true })}>
                <clipPath id={`leaf-${i}`}><path d={LEAF} transform={FLIPS[i]} /></clipPath>
                {item.image && <image href={mediaUrl(item.image)} width="470" height="260" preserveAspectRatio="xMidYMid slice" clipPath={`url(#leaf-${i})`} />}
                <path d={LEAF} transform={FLIPS[i]} />
              </svg>
              <div className="serve-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="round-link" to={pathFor(item.page)} aria-label={`More for ${item.title}`}><ArrowRight size={20} aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
          {data.center && <p className="serve-center"><Rich text={data.center} /></p>}
        </div>
      </div>
    </section>
  )
}

// Cards shown at once: 3 on desktop, 2 on tablet, 1 on phones.
function usePerView() {
  const read = () => (window.innerWidth < 600 ? 1 : window.innerWidth < 1024 ? 2 : 3)
  const [per, setPer] = useState(read)
  useEffect(() => {
    const onResize = () => setPer(read())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return per
}

function Stories({ data }) {
  const per = usePerView()
  const count = data.items.length
  // "current" is the card in focus; on desktop it sits in the middle.
  const [{ current, direction }, setState] = useState({ current: count > 1 ? 1 : 0, direction: 0 })
  const touch = useRef(null)
  const sliding = count > 1
  const shown = Math.min(per, count)
  const start = shown === 3 ? current - 1 : current
  const visible = Array.from({ length: shown }, (_, i) => (start + i + count) % count)
  const go = (step) => setState((s) => ({ current: (s.current + step + count) % count, direction: step }))

  function onTouchEnd(e) {
    const moved = e.changedTouches[0].clientX - touch.current
    if (sliding && Math.abs(moved) > 40) go(moved < 0 ? 1 : -1)
  }

  return (
    <section className="section stories" aria-roledescription="carousel" aria-label="Client reviews">
      <div className="wrap">
        <Head data={data} />
        <ul className={`story-track${direction ? (direction > 0 ? ' from-right' : ' from-left') : ''}`} key={current} style={{ '--shown': shown }}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX }} onTouchEnd={onTouchEnd}>
          {visible.map((index) => {
            const item = data.items[index]
            return (
              <li key={index}>
                <figure>
                  <div className="stars" role="img" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: Number(item.rating) || 5 }, (_, n) => <Star key={n} size={18} fill="currentColor" />)}
                  </div>
                  <blockquote>“{item.quote}”</blockquote>
                  <figcaption><strong>{item.name}</strong>{item.company}</figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
        {sliding && (
          <div className="carousel-controls">
            <button type="button" className="arrow" onClick={() => go(-1)} aria-label="Previous review"><ChevronLeft size={22} aria-hidden="true" /></button>
            <div className="dots">
              {data.items.map((item, i) => (
                <button type="button" key={i} aria-label={`Show review ${i + 1}`} aria-current={i === current}
                  onClick={() => i !== current && setState({ current: i, direction: i > current ? 1 : -1 })} />
              ))}
            </div>
            <button type="button" className="arrow" onClick={() => go(1)} aria-label="Next review"><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </section>
  )
}

export function CallToAction({ data, second }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="banner reveal">
          <div className="banner-copy">
            <p className="eyebrow">{data.eyebrow}</p>
            <h2><Rich text={data.heading} /></h2>
            <p>{data.text}</p>
            <div className="actions">
              <Button label={data.primary_label} page={data.primary_page} variant="accent" arrow />
              {second ?? <Button label={data.secondary_label} page={data.secondary_page} variant="link" />}
            </div>
          </div>
          {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} loading="lazy" />}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [content, setContent] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    getPage('page_home').then((data) => setContent(data.content)).catch((e) => setError(e.message))
  }, [])

  if (error) return <main className="center"><p className="error" role="alert">{error}</p></main>
  if (!content) return <main className="center"><p role="status">Loading…</p></main>

  const { hero, highlights, about, services, why, process: steps, serve, stories, cta, faq, popular, visit } = content
  return (
    <main className="home home-page">
      <Hero data={hero} highlights={highlights} />
      {about && <About data={about} />}
      {services && <Services data={services} />}
      {popular?.items.length > 0 && <Popular data={popular} />}
      {why && <Why data={why} />}
      {steps?.items.length > 0 && <Process data={steps} />}
      {serve?.items.length > 0 && <Serve data={serve} />}
      {stories?.items.length > 0 && <Stories data={stories} />}
      {faq && <Faq data={faq} />}
      {visit?.address && <Visit data={visit} />}
      {cta && <CallToAction data={cta} />}
    </main>
  )
}
