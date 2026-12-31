import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getBrand } from '../services/api'
import { brand, mediaUrl } from './brand'

// Name and logos come from Brand & Credit (database); brand.js is only the fallback.
const fallback = { name: brand.name, slogan: '', headerLogo: brand.logo, footerLogo: null, favicon: brand.logo, loaded: false }
const BrandContext = createContext(fallback)
export const useBrand = () => useContext(BrandContext)

export function BrandProvider({ children }) {
  const [value, setValue] = useState(fallback)
  const url = (path) => (path ? mediaUrl(path) : null)

  const apply = useCallback((data) => setValue({
    name: data.website_name || brand.name,
    slogan: data.slogan ?? '',
    headerLogo: url(data.header_logo),
    footerLogo: url(data.footer_logo),
    favicon: url(data.favicon),
    credit: data.credit_enabled ? { name: data.credit_name, link: data.credit_link } : null,
    loaded: true,
  }), [])

  useEffect(() => {
    getBrand().then(({ brand: data }) => apply(data)).catch(() => setValue((v) => ({ ...v, loaded: true })))
  }, [apply])

  useEffect(() => {
    document.querySelector('link[rel="icon"]')?.setAttribute('href', value.favicon ?? 'data:,')
  }, [value.favicon])

  return <BrandContext.Provider value={{ ...value, apply }}>{children}</BrandContext.Provider>
}
