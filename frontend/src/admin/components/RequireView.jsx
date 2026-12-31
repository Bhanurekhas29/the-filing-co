import { Navigate, useOutletContext } from 'react-router-dom'
import { canView } from '../config/menu'

// Typing an address must not open a page the menu hides.
export default function RequireView({ item, children }) {
  const { admin } = useOutletContext()
  return canView(admin, item) ? children : <Navigate to="/admin/dashboard" replace />
}
