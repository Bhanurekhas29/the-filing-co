// Public pages. Keys match the admin menu and the database.
export const pages = [
  { key: 'page_home', path: '/', title: 'Home' },
  { key: 'page_about', path: '/about', title: 'About Us' },
  { key: 'page_services', path: '/services', title: 'Our Services' },
  { key: 'page_pricing', path: '/pricing', title: 'Pricing & Packages' },
  { key: 'page_contact', path: '/contact', title: 'Contact Us' },
]
export const pathFor = (key) => pages.find((p) => p.key === key)?.path ?? '/'

// A link to the enquiry form opens it with the matching service already selected.
export const enquiryPath = (page, service) =>
  pathFor(page) + (page === 'page_contact' && service ? `?service=${encodeURIComponent(service)}` : '')
