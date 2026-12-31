import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import { Button, Faq, Head, Icon, number, Rich } from '../components/sections'
import { mediaUrl } from '../config/brand'
import { servicePath } from '../config/pages'
import { getPage } from '../services/api'
import './home.css'
import './about.css'
import '../components/banner.css'

function Hero({ data, hasStory }) {
  // A button that points at this same page scrolls down to the story instead.
  function onClick(e) {
    if (data.button_page !== 'page_about' || !hasStory) return
    e.preventDefault()
    document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className="about-hero">
      {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} fetchPriority="high" />}
      <div className="wrap">
        <div className="about-hero-copy">
          {data.eyebrow && <p className="pill">{data.eyebrow}</p>}
          <h1><Rich text={data.heading} /></h1>
          <p>{data.text}</p>
          <span onClickCapture={onClick}><Button label={data.button_label} page={data.button_page} variant="accent" arrow /></span>
        </div>
      </div>
    </section>
  )
}

function Overview({ data }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="overview">
          <div className="overview-copy">
            <p className="mini-label">{data.eyebrow}</p>
            <h2><Rich text={data.heading} /></h2>
            <p>{data.text}</p>
          </div>
          {data.image && <div className="round-image reveal"><img src={mediaUrl(data.image)} alt={data.image_alt || ''} loading="lazy" /></div>}
        </div>
        {data.items.length > 0 && (
          <ul className="pillars reveal">
            {data.items.map((item, i) => (
              <li key={i}>
                <Icon name={item.icon} size={30} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

// Each card opens the part of Our Services that its title names.
function Expertise({ data }) {
  return (
    <section className="section expertise">
      <div className="wrap">
        <Head data={data} />
        <ul className="expertise-grid">
          {data.items.map((item, i) => (
            <li className="reveal" key={i}>
              <Icon name={item.icon} size={40} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.link_label && <Link to={servicePath(item.title)}>{item.link_label}<ArrowRight size={18} aria-hidden="true" /></Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Story({ data }) {
  return (
    <section className="section" id="our-story">
      <div className="wrap">
        <Head data={data} />
        <ol className="timeline" style={{ '--count': data.items.length || 1 }}>
          {data.items.map((item, i) => (
            <li className="reveal" key={i}>
              <span className="timeline-mark">{number(i)}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Purpose({ data }) {
  const box = (kind, label, text) => (
    <div className={`purpose-box ${kind} reveal`}>
      <span className="watermark" aria-hidden="true">{label.charAt(0)}</span>
      <p className="mini-label">{label}</p>
      <p className="purpose-text">{text}</p>
    </div>
  )
  return (
    <section className="section">
      <div className="wrap">
        <Head data={data} />
        <div className="purpose">
          {box('mission', data.mission_label, data.mission_text)}
          {box('vision', data.vision_label, data.vision_text)}
        </div>
      </div>
    </section>
  )
}

function Values({ data }) {
  return (
    <section className="section">
      <div className="wrap">
        <Head data={data} />
        <ul className="values">
          {data.items.map((item, i) => (
            <li className={`${i % 4 === 0 || i % 4 === 3 ? 'light' : 'dark'} reveal`} key={i}>
              <span className="value-icon"><Icon name={item.icon} size={84} /></span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function About() {
  const [content, setContent] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    getPage('page_about').then((data) => setContent(data.content)).catch((e) => setError(e.message))
  }, [])

  if (error) return <main className="center"><p className="error" role="alert">{error}</p></main>
  if (!content) return <main className="center"><p role="status">Loading…</p></main>

  const { hero, overview, expertise, story, purpose, values, cta, faq } = content
  return (
    <main className="home about-page">
      {hero && <Hero data={hero} hasStory={!!story} />}
      {overview && <Overview data={overview} />}
      {expertise && <Expertise data={expertise} />}
      {story && <Story data={story} />}
      {purpose && <Purpose data={purpose} />}
      {values && <Values data={values} />}
      {faq && <Faq data={faq} />}
      {cta && <Banner data={cta} solidPill />}
    </main>
  )
}
