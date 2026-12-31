import { Navigate, Route } from 'react-router-dom'
import RequireAdmin from './components/RequireAdmin'
import RequireView from './components/RequireView'
import { menu } from './config/menu'
import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/Dashboard'
import EmailPage from './pages/EmailPage'
import EnquiriesPage from './pages/EnquiriesPage'
import BrandPage from './pages/BrandPage'
import FloatingPage from './pages/FloatingPage'
import FooterPage from './pages/FooterPage'
import ContentPage from './pages/ContentPage'
import ForgotPassword from './pages/ForgotPassword'
import HeaderPage from './pages/HeaderPage'
import Login from './pages/Login'
import Placeholder from './pages/Placeholder'
import SeoPage from './pages/SeoPage'
import UsersPage from './pages/UsersPage'

// Pages that have their own editor. The rest show only their title for now.
const editors = { seo: <SeoPage />, users: <UsersPage />, enquiries: <EnquiriesPage />, email: <EmailPage />, brand: <BrandPage />, page_header: <HeaderPage />, page_footer: <FooterPage />, page_floating_icons: <FloatingPage />, page_home: <ContentPage pageKey="page_home" title="Home" />, page_about: <ContentPage pageKey="page_about" title="About Us" />, page_services: <ContentPage pageKey="page_services" title="Our Services" />, page_pricing: <ContentPage pageKey="page_pricing" title="Pricing & Packages" />, page_contact: <ContentPage pageKey="page_contact" title="Contact Us" /> }

export const adminRoutes = (
  <Route path="/admin">
    <Route index element={<Navigate to="/admin/dashboard" replace />} />
    <Route path="login" element={<Login />} />
    <Route path="forgot-password" element={<ForgotPassword />} />
    <Route element={<RequireAdmin />}>
      <Route element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        {menu.filter((item) => item.key !== 'dashboard').map((item) => (
          <Route key={item.key} path={item.route} element={<RequireView item={item}>{editors[item.key] ?? <Placeholder title={item.label} />}</RequireView>} />
        ))}
      </Route>
    </Route>
  </Route>
)
