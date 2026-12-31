import { brand } from '../../config/brand'
import { useBrand } from '../../config/BrandContext'
import '../styles/auth.css'

// Shared frame for the login and forgot-password screens.
export default function AuthCard({ shake, onShakeEnd, children }) {
  const { name, headerLogo } = useBrand()
  return (
    <div className="auth">
      {[1, 2, 3, 4].map((n) => <i key={n} className={`auth-shape s${n}`} aria-hidden="true" />)}
      <div className="auth-rise">
        <main className={`auth-card${shake ? ' shake' : ''}`} onAnimationEnd={(e) => e.animationName === 'auth-shake' && onShakeEnd?.()}>
          {headerLogo && <img className="auth-logo" src={headerLogo} alt={`${name} logo`} />}
          <h1 className="auth-in" style={{ '--i': 0 }}>{name}</h1>
          <p className="auth-role auth-in" style={{ '--i': 1 }}><span>{brand.adminBadge}</span></p>
          {children}
        </main>
      </div>
    </div>
  )
}
