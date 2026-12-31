import { useEffect } from 'react'
import { useBrand } from '../config/BrandContext'

// Stands in for a page until its content is built.
export default function Placeholder({ title }) {
  const { name } = useBrand()
  useEffect(() => { document.title = `${title} | ${name}` }, [title, name])
  return <main className="center"><h1>{title}</h1></main>
}
