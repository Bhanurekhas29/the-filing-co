import { useEffect, useState } from 'react'
import { getSeo } from '../services/api'
import { useBrand } from './BrandContext'
import { pages } from './pages'

function setMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!content) return tag?.remove()
  if (!tag) {
    tag = document.head.appendChild(document.createElement('meta'))
    tag.name = name
  }
  tag.content = content
}

// Fills in the tab title and meta tags from SEO Settings. Empty text falls back to the website name.
export function useSeo(pathname) {
  const { name } = useBrand()
  const page = pages.find((p) => p.path === pathname)
  const [seo, setSeo] = useState({})

  useEffect(() => {
    if (!page) return
    getSeo(page.key).then((data) => setSeo({ key: page.key, ...data.seo })).catch(() => {})
  }, [page])

  useEffect(() => {
    if (!page) return
    const own = seo.key === page.key ? seo : {}
    document.title = own.meta_title || (page.path === '/' ? name : `${page.title} | ${name}`)
    setMeta('description', own.meta_description || name)
    setMeta('keywords', [own.primary_keywords, own.secondary_keywords].filter(Boolean).join(', '))
  }, [page, seo, name])
}
