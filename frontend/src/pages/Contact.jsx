import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Banner from '../components/Banner'
import { Faq, Rich } from '../components/sections'
import { mailLink } from '../components/SiteFooter'
import { mediaUrl } from '../config/brand'
import { getFooter, getPage, sendEnquiry } from '../services/api'
import './home.css'
import './pricing.css'
import './contact.css'
import '../components/banner.css'

const EMPTY = { name: '', email: '', phone: '', service: '', subject: '', message: '', website: '' }

// The option that matches the link the visitor came from, if any.
function match(options, wanted) {
  const q = wanted.trim().toLowerCase()
  if (!q) return ''
  return options.find((o) => o.toLowerCase() === q) ?? options.find((o) => o.toLowerCase().includes(q)) ?? ''
}

function Hero({ data, phone }) {
  return (
    <section className="pricing-hero">
      {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} fetchPriority="high" />}
      <div className="wrap">
        <div className="pricing-hero-copy">
          {data.eyebrow && <p className="tag">{data.eyebrow}</p>}
          <h1><Rich text={data.heading} /></h1>
          <p>{data.text}</p>
          <div className="actions">
            {phone && data.call_label && <a className="cta cta-accent" href={`tel:${phone.replace(/[^0-9+]/g, '')}`}>{data.call_label}</a>}
            {data.form_label && <button type="button" className="cta cta-outline" onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}>{data.form_label}</button>}
          </div>
        </div>
      </div>
    </section>
  )
}

function Details({ data, footer }) {
  const rows = footer ? [
    [Phone, data.phone_label, footer.phone, `tel:${footer.phone?.replace(/[^0-9+]/g, '')}`],
    [Mail, data.email_label, footer.email, `mailto:${footer.email}`],
    [MapPin, data.address_label, footer.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(footer.address ?? '')}`],
  ].filter((row) => row[2]) : []
  return (
    <div className="contact-details">
      <h2><Rich text={data.heading} /></h2>
      {data.text && <p>{data.text}</p>}
      <ul>
        {rows.map(([Icon, label, value, href]) => (
          <li key={label}>
            <span><Icon size={22} aria-hidden="true" /></span>
            <div>
              <h3>{label}</h3>
              {href ? <a href={href} {...(href.startsWith('https') && { target: '_blank', rel: 'noopener noreferrer' })}>{value}</a> : <address>{value}</address>}
            </div>
          </li>
        ))}
      </ul>
      {data.hours && (
        <div className="hours">
          <span><Clock size={22} aria-hidden="true" /></span>
          <div><h3>{data.hours_label}</h3><p>{data.hours}</p></div>
        </div>
      )}
    </div>
  )
}

function EnquiryForm({ data }) {
  const [params] = useSearchParams()
  const options = (data.options ?? '').split('\n').map((o) => o.trim()).filter(Boolean)
  const [form, setForm] = useState(() => ({ ...EMPTY, service: match(options, params.get('service') ?? '') }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  const thanks = useRef(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  function set(name, value) {
    // Only digits, spaces and a leading + can be typed or pasted into the mobile number.
    if (name === 'phone') value = value.replace(/[^0-9+ ]/g, '').replace(/(?!^)\+/g, '')
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((e) => ({ ...e, [name]: '' }))
    setStatus(null)
  }

  async function submit(event) {
    event.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(form.email.trim())) found.email = 'Please enter a valid email address.'
    if (!/^(\+91)?\d{10}$/.test(form.phone.replace(/ /g, ''))) found.phone = 'Please enter a valid phone number.'
    if (options.length && !form.service) found.service = 'Please choose a service.'
    if (!form.message.trim()) found.message = 'Please add a short message.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(`enquiry-${first}`)?.focus()

    setBusy(true)
    try {
      await sendEnquiry({ ...form, source: sessionStorage.getItem('enquirySource') || 'Contact page (direct visit)' })
      sessionStorage.removeItem('enquirySource')
      setForm(EMPTY)
      thanks.current.showModal()
      // The thank-you message goes away by itself.
      timer.current = setTimeout(() => thanks.current?.close(), 5000)
    } catch (e) {
      // The spam limit says to wait, so that message is kept.
      setStatus(e.message.startsWith('Too many') ? e.message : data.failure_message || e.message)
    }
    setBusy(false)
  }

  const field = (name, max, props = {}, required = false) => {
    const label = data[`${name}_label`]
    const common = {
      id: `enquiry-${name}`, value: form[name], maxLength: max, placeholder: label, 'aria-label': label, required,
      'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined,
      onChange: (e) => set(name, e.target.value),
    }
    return (
      <div>
        {name === 'message' ? <textarea {...common} rows={5} /> : <input {...common} {...props} />}
        {errors[name] && <p className="field-error" id={`enquiry-${name}-error`}>{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form className="enquiry" id="enquiry" onSubmit={submit} noValidate>
      <h2><Mail size={26} aria-hidden="true" />{data.title}</h2>
      <div className="enquiry-fields">
        {data.text && <p className="enquiry-intro">{data.text}</p>}
        {field('name', 100, { autoComplete: 'name' }, true)}
        {field('email', 150, { type: 'email', autoComplete: 'email' }, true)}
        {field('phone', 16, { type: 'tel', autoComplete: 'tel', inputMode: 'tel' }, true)}
        <div>
          <select id="enquiry-service" aria-label={data.service_label} required aria-invalid={!!errors.service} aria-describedby={errors.service ? 'enquiry-service-error' : undefined} value={form.service} onChange={(e) => set('service', e.target.value)}>
            <option value="">{data.service_label}</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          {errors.service && <p className="field-error" id="enquiry-service-error">{errors.service}</p>}
        </div>
        {field('subject', 150)}
        {field('message', 2000, {}, true)}
        {/* Hidden from people; only bots fill it in. */}
        <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={(e) => set('website', e.target.value)} />
        <button type="submit" disabled={busy}>{busy ? 'Sending…' : data.button_label}</button>
        <p className="form-status" role="alert">{status}</p>
      </div>

      <dialog ref={thanks} className="thanks" aria-labelledby="thanks-text" onClick={() => thanks.current.close()} onClose={() => clearTimeout(timer.current)}>
        <span className="thanks-icon"><Check size={34} aria-hidden="true" /></span>
        <p id="thanks-text">{data.success_message}</p>
        <button type="button" onClick={() => thanks.current.close()}>Close</button>
        <span className="thanks-bar" aria-hidden="true" />
      </dialog>
    </form>
  )
}

function OfficeMap({ data, address }) {
  const query = data.map_query || address
  if (!query && !data.map_embed) return null
  const q = encodeURIComponent(query)
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="pricing-title"><Rich text={data.heading} /></h2>
        {data.text && <p className="pricing-intro">{data.text}</p>}
        <div className="office-map">
          <iframe title={data.map_title || data.heading} src={data.map_embed || `https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <div className="map-card">
            <h3>{data.card_title}</h3>
            <p>{data.card_text}</p>
            {data.link_label && <a href={data.map_link || `https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">{data.link_label}</a>}
            {data.directions_label && <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer">{data.directions_label}</a>}
          </div>
        </div>
      </div>
    </section>
  )
}

// Calls and emails go to the footer's phone number and address.
function Talk({ data, footer }) {
  const actions = (
    <>
      {footer.phone && data.call_label && <a className="cta cta-accent" href={`tel:${footer.phone.replace(/[^0-9+]/g, '')}`}>{data.call_label} {footer.phone}</a>}
      {footer.email && data.email_label && <a className="cta cta-ghost" href={mailLink(footer)}>{data.email_label}</a>}
    </>
  )
  return <Banner data={data} actions={actions} />
}

export default function Contact() {
  const [content, setContent] = useState(null)
  const [footer, setFooter] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    getPage('page_contact').then((data) => setContent(data.content)).catch((e) => setError(e.message))
    getFooter().then((data) => setFooter(data.footer)).catch(() => {})
  }, [])

  if (error) return <main className="center"><p className="error" role="alert">{error}</p></main>
  if (!content) return <main className="center"><p role="status">Loading…</p></main>

  const { hero, details, form, map, faq, cta } = content
  return (
    <main className="home pricing-page contact-page">
      {hero && <Hero data={hero} phone={footer?.phone} />}
      {(details || form) && (
        <section className="section">
          <div className={`wrap${details && form ? ' contact-grid' : ''}`}>
            {details && <Details data={details} footer={footer} />}
            {form && <EnquiryForm data={form} />}
          </div>
        </section>
      )}
      {map && footer && <OfficeMap data={map} address={footer.address} />}
      {faq && <Faq data={faq} />}
      {cta && footer && <Talk data={cta} footer={footer} />}
    </main>
  )
}
