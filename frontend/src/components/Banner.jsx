import { mediaUrl } from '../config/brand'
import { Button, Rich } from './sections'
import './banner.css'

export default function Banner({ data, solidPill, actions }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="wide-banner reveal">
          {data.image && <img src={mediaUrl(data.image)} alt={data.image_alt || ''} loading="lazy" />}
          <div>
            {data.eyebrow && <p className={solidPill ? 'pill solid' : 'pill'}>{data.eyebrow}</p>}
            <h2><Rich text={data.heading} /></h2>
            <p>{data.text}</p>
            <div className="actions center-actions">
              {actions ?? <>
                <Button label={data.primary_label} page={data.primary_page} variant="accent" arrow />
                <Button label={data.secondary_label} page={data.secondary_page} variant="ghost" />
              </>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
