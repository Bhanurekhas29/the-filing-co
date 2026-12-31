import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { adminRoutes } from './admin/routes'
import { pages } from './config/pages'
import PublicLayout from './layouts/PublicLayout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Services from './pages/Services'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          {pages.filter((p) => p.path !== '/' && p.path !== '/about' && p.path !== '/services' && p.path !== '/pricing' && p.path !== '/contact').map((p) => (
            <Route key={p.key} path={p.path} element={<Placeholder title={p.title} />} />
          ))}
        </Route>
        {adminRoutes}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
