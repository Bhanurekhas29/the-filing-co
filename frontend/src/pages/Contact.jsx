import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Faq, Rich } from '../components/sections'
import { mediaUrl } from '../config/brand'
import { getFooter, getPage, sendEnquiry } from '../services/api'
import './home.css'
import './pricing.css'
import './contact.css'

const EMPTY = { name: '', email: '', phone: '', service: '', subject: '', message: '', website: '' }

// The option that matches the link the visitor came from, if any.
function match(options, wanted) {
  const q = wanted.trim().toLowerCase()
  if (!q) return ''
  return options.find((o) => o.toLowerCase() === q) ?? options.find((o) => o.toLowerCase().includes(q)) ?? ''
}

function Hero({ data }) {
  return (
    <section className="pricing-hero">
      {data.image && <img src={mediaUrl(data.image)} alt="" fetchPriority="high" />}
      <div className="wrap">
        <div className="pricing-hero-copy">
          {data.eyebrow && <p className="tag">{data.eyebrow}</p>}
          <h1><Rich text={data.heading} /></h1>
          <p>{data.text}</p>
        </div>
      </div>
    </section>
  )
}

function Details({ data, footer }) {
  const rows = footer ? [
    [Phone, data.phone_label, footer.phone, `tel:${footer.phone?.replace(/[^0-9+]/g, '')}`],
    [Mail, data.email_label, footer.email, `mailto:${footer.email}`],
    [MapPin, data.address_label, footer.address],
  ].filter((row) => row[2]) : []
  return (
    <div className="contact-details">
      <h2><Rich text={data.heading} /></h2>
      <ul>
        {rows.map(([Icon, label, value, href]) => (
          <li key={label}>
            <span><Icon size={22} aria-hidden="true" /></span>
            <div>
              <h3>{label}</h3>
              {href ? <a href={href}>{value}</a> : <address>{value}</address>}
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
    if (!form.name.trim()) found.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(form.email.trim())) found.email = 'Please enter an email like name@domain.com'
    if (!/^(\+91)?\d{10}$/.test(form.phone.replace(/ /g, ''))) found.phone = 'Please enter a 10-digit mobile number (+91 is optional)'
    if (!form.message.trim()) found.message = 'Please enter your message'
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
      setStatus(e.message)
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
    <form className="enquiry" onSubmit={submit} noValidate>
      <h2><Mail size={26} aria-hidden="true" />{data.title}</h2>
      <div className="enquiry-fields">
        {field('name', 100, { autoComplete: 'name' }, true)}
        {field('email', 150, { type: 'email', autoComplete: 'email' }, true)}
        {field('phone', 16, { type: 'tel', autoComplete: 'tel', inputMode: 'tel' }, true)}
        <select id="enquiry-service" aria-label={data.service_label} value={form.service} onChange={(e) => set('service', e.target.value)}>
          <option value="">{data.service_label}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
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
        <div className="office-map">
          <iframe title={data.heading} src={data.map_embed || `https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <div className="map-card">
            <h3>{data.card_title}</h3>
            <p>{data.card_text}</p>
            {data.link_label && <a href={data.map_link || `https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">{data.link_label}</a>}
          </div>
        </div>
      </div>
    </section>
  )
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

  const { hero, details, form, map, faq } = content
  return (
    <main className="home pricing-page contact-page">
      {hero && <Hero data={hero} />}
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
    </main>
  )
}
