import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { pathFor } from '../config/pages'
import { icons } from './icons'

export const number = (i) => String(i + 1).padStart(2, '0')

// New lines break the line; *words* are shown in the accent colour.
export function Rich({ text = '' }) {
  return text.split('\n').map((line, i) => (
    <span className="line" key={i}>
      {line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, n) => {
        if (n % 2 === 0) return part
        return part.startsWith('**') ? <strong key={n}>{part.slice(2, -2)}</strong> : <em key={n}>{part.slice(1, -1)}</em>
      })}
    </span>
  ))
}

export function Icon({ name, size = 34 }) {
  const Svg = icons[name] ?? icons.tax
  return <Svg size={size} strokeWidth={1.6} aria-hidden="true" />
}

export function Head({ data, level: Level = 'h2', center = true }) {
  return (
    <div className={`section-head${center ? ' center-head' : ''}`}>
      <p className="eyebrow">{data.eyebrow && <span>{data.eyebrow}</span>}</p>
      <Level><Rich text={data.heading} /></Level>
      {data.text && <p className="lead">{data.text}</p>}
    </div>
  )
}

export function Button({ label, page, variant = 'solid', arrow }) {
  if (!label) return null
  return <Link className={`cta cta-${variant}`} to={pathFor(page)}>{label}{arrow && <ArrowRight size={18} aria-hidden="true" />}</Link>
}

export function Faq({ data }) {
  const items = data.items.filter((item) => item.question && item.answer)
  if (!items.length) return null
  return (
    <section className="section">
      <div className="wrap faq">
        <Head data={data} />
        {items.map((item, i) => (
          <details key={i} name="faq">
            <summary>{item.question}<ChevronDown size={20} aria-hidden="true" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
