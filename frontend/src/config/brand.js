// Brand details for components. Colour and font VALUES live only in styles/theme.css.
export const brand = {
  name: 'The Filing Co',
  tagline: 'Taxation | Accounts | Finance',
  logo: '/images/logo.png',
  adminBadge: 'Admin Panel',
  colors: {
    primary: 'var(--color-primary)',
    secondary: 'var(--color-secondary)',
    accent: 'var(--color-accent)',
    background: 'var(--color-background)',
    text: 'var(--color-text)',
  },
  fonts: { heading: 'var(--font-heading)', body: 'var(--font-main)' },
  locale: { language: 'en-IN', timeZone: 'Asia/Kolkata' },
}

// Base URLs for the PHP backend. Empty means "same origin" (the Vite proxy in development).
const backendUrl = import.meta.env.VITE_BACKEND_URL ?? ''
export const apiBase = `${backendUrl}/api`
export const mediaUrl = (path) => `${backendUrl}/${path}`
