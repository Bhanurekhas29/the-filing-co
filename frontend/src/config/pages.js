// Public pages. Keys match the admin menu and the database.
export const pages = [
  { key: 'page_home', path: '/', title: 'Home' },
  { key: 'page_about', path: '/about', title: 'About Us' },
  { key: 'page_services', path: '/services', title: 'Our Services' },
  { key: 'page_pricing', path: '/pricing', title: 'Pricing & Packages' },
  { key: 'page_contact', path: '/contact', title: 'Contact Us' },
]
export const pathFor = (key) => pages.find((p) => p.key === key)?.path ?? '/'

// The section of Our Services that a service name belongs to. Order matters: "Tax & Statutory Compliance" is not "Taxation".
const SERVICE_SECTIONS = [['compliance', /compliance|\btds\b|\broc\b/i], ['taxation', /taxation|income tax/i], ['gst', /gst/i], ['accounting', /account|book/i], ['registration', /regist/i], ['financial', /financ/i]]
export function servicePath(label) {
  const section = SERVICE_SECTIONS.find(([, words]) => words.test(label))
  return pathFor('page_services') + (section ? `#${section[0]}` : '')
}

// A link to the enquiry form opens it with the matching service already selected.
export const enquiryPath = (page, service) =>
  pathFor(page) + (page === 'page_contact' && service ? `?service=${encodeURIComponent(service)}` : '')
