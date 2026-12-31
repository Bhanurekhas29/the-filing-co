import {
  CreditCard, Info, LayoutDashboard, Briefcase, House, Mail, MailOpen, MessageCircle,
  PanelBottom, PanelTop, Phone, Palette, Scale, Search, Users,
} from 'lucide-react'

// The whole admin menu. To add a page, add one entry. Keys are stable: permissions use them.
export const groups = [
  { key: 'main', label: '' },
  { key: 'access', label: 'Access Control', superAdminOnly: true },
  { key: 'pages', label: 'Pages' },
]

const page = (key, label, icon, slug) => ({ key, label, icon, group: 'pages', route: `/admin/pages/${slug}` })

export const menu = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'main', route: '/admin/dashboard' },
  { key: 'enquiries', label: 'Enquiries', icon: MailOpen, group: 'main', route: '/admin/enquiries' },

  { key: 'users', label: 'Users', icon: Users, group: 'access', route: '/admin/access-control/users' },
  { key: 'brand', label: 'Brand & Credit', icon: Palette, group: 'access', route: '/admin/access-control/brand' },
  { key: 'seo', label: 'SEO Settings', icon: Search, group: 'access', route: '/admin/access-control/seo' },
  { key: 'email', label: 'Email Settings', icon: Mail, group: 'access', route: '/admin/access-control/email' },

  page('page_home', 'Home', House, 'home'),
  page('page_about', 'About Us', Info, 'about'),
  page('page_services', 'Our Services', Briefcase, 'services'),
  page('page_pricing', 'Pricing & Packages', CreditCard, 'pricing'),
  page('page_contact', 'Contact Us', Phone, 'contact'),
  page('page_header', 'Header', PanelTop, 'header'),
  page('page_footer', 'Footer', PanelBottom, 'footer'),
  page('page_floating_icons', 'Floating Icons', MessageCircle, 'floating-icons'),
  page('page_legal', 'Legal Pages', Scale, 'legal'),
]

export function canView(admin, item) {
  if (admin.role === 'Super Admin' || item.key === 'dashboard') return true
  if (groups.find((g) => g.key === item.group)?.superAdminOnly) return false
  return !!admin.permissions?.[item.key]?.view
}
