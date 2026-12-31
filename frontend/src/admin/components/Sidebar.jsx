import { NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { brand } from '../../config/brand'
import { useBrand } from '../../config/BrandContext'
import { canView, groups, menu } from '../config/menu'

export default function Sidebar({ admin, collapsed, onToggleCollapse, onClose }) {
  const { name, headerLogo } = useBrand()
  return (
    <aside className="sidebar" id="admin-sidebar" aria-label="Admin menu">
      <div className="sidebar-head">
        <button type="button" className="sidebar-collapse" onClick={onToggleCollapse} aria-label={collapsed ? 'Expand menu' : 'Collapse menu'} title={collapsed ? 'Expand menu' : 'Collapse menu'}>
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
        {headerLogo && <span className="sidebar-logo"><img src={headerLogo} alt="" /></span>}
        <strong className="sidebar-name">{name}</strong>
        <span className="sidebar-role">{brand.adminBadge}</span>
        <button type="button" className="sidebar-close" onClick={onClose} aria-label="Close menu"><X size={22} /></button>
      </div>

      <nav className="sidebar-menu">
        {groups.map((group) => {
          const items = menu.filter((item) => item.group === group.key && canView(admin, item))
          if (!items.length) return null
          return (
            <div key={group.key} className="sidebar-group">
              {group.label && <p className="sidebar-group-label"><span>{group.label}</span></p>}
              <ul>
                {items.map(({ key, label, icon: Icon, route }) => (
                  <li key={key}>
                    <NavLink to={route} className="sidebar-link" onClick={onClose} title={collapsed ? label : undefined}>
                      <Icon size={20} aria-hidden="true" />
                      <span className="sidebar-label">{label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
