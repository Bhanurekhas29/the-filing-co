import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import Banner from '../components/Banner'
import { Faq, Icon, Rich } from '../components/sections'
import { mediaUrl } from '../config/brand'
import { enquiryPath } from '../config/pages'
import { getPage } from '../services/api'
import './home.css'
import './pricing.css'

function Hero({ data }) {
  return (
    <section className="pricing-hero">
      {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} fetchPriority="high" />}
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

function Packages({ data }) {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="pricing-title"><Rich text={data.heading} /></h2>
        {data.text && <p className="pricing-intro">{data.text}</p>}
        <ul className="packages">
          {data.items.map((item, i) => (
            <li className={item.recommended ? 'recommended' : undefined} key={i}>
              {item.recommended && data.badge_label && <p className="badge"><Star size={14} fill="currentColor" aria-hidden="true" />{data.badge_label}</p>}
              <h3><Icon name={item.icon} size={22} />{item.name}</h3>
              <p className="price">{item.price}</p>
              <p className="package-text">{item.text}</p>
              {item.features?.length > 0 && (
                <div className="includes">
                  <span aria-hidden="true">{data.includes_label}</span>
                  <ul aria-label={data.includes_label}>
                    {item.features.map((feature, n) => <li key={n}><Icon name={feature.icon} size={18} />{feature.text}</li>)}
                  </ul>
                </div>
              )}
              {item.button_label && <Link className="package-btn" to={enquiryPath(item.button_page, item.name)}>{item.button_label}<ArrowRight size={18} aria-hidden="true" /></Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Specific({ data }) {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="pricing-title lined"><Rich text={data.heading} /></h2>
        {data.text && <p className="pricing-intro">{data.text}</p>}
        <ul className="specific">
          {data.items.map((item, i) => (
            <li className="reveal" key={i}>
              <Icon name={item.icon} size={38} />
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
              {item.button_label && <Link to={enquiryPath(item.button_page, item.title)} aria-label={`${item.button_label}: ${item.title}`}>{item.button_label}</Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Pricing() {
  const [content, setContent] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    getPage('page_pricing').then((data) => setContent(data.content)).catch((e) => setError(e.message))
  }, [])

  if (error) return <main className="center"><p className="error" role="alert">{error}</p></main>
  if (!content) return <main className="center"><p role="status">Loading…</p></main>

  const { hero, packages, specific, cta, faq } = content
  return (
    <main className="home pricing-page">
      {hero && <Hero data={hero} />}
      {packages && <Packages data={packages} />}
      {specific && <Specific data={specific} />}
      {cta && <Banner data={cta} />}
      {faq && <Faq data={faq} />}
    </main>
  )
}
