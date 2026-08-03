import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { usePanier } from '@/context/PanierContext'

const NAV = [
  { to: '/excursions', label: 'Excursions' },
  { to: '/circuits-decouverte', label: 'Circuits' },
  { to: '/tarifs', label: 'Tarifs' },
  { to: '/documentation', label: 'Documentation' },
  { to: '/vlog', label: 'Vlog' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { nombreItems } = usePanier()
  const transparent = location.pathname === '/' && !scrolled

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => setOpen(false), [location])

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: transparent ? 'transparent' : 'rgba(18,10,2,0.97)',
      backdropFilter: transparent ? 'none' : 'blur(16px)',
      borderBottom: transparent ? 'none' : '1px solid rgba(212,160,23,0.14)',
      transition: 'all 0.4s ease',
    }}>
      {!transparent && <div style={{ height: '2px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />}

      <nav style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 2rem', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>

        {/* Logo */}
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
          <img src="/images/logo/pegasen-logo.png" alt="PEGASEN221"
            style={{ width: '44px', height: '44px', objectFit: 'contain', filter: 'drop-shadow(0 0 6px rgba(212,160,23,0.4))' }} />
          <div>
            <p style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '1.05rem', color: transparent ? 'white' : '#F0C040', margin: 0, lineHeight: 1.1 }}>
              PEGASEN<span style={{ color: '#D4A017' }}>221</span>
            </p>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '0.65rem', color: transparent ? 'rgba(255,255,255,0.5)' : 'rgba(212,160,23,0.6)', margin: 0, letterSpacing: '0.12em' }}>
              Excursions
            </p>
          </div>
        </Link>

        {/* Liens desktop */}
        <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0, gap: '2px', alignItems: 'center', flex: 1, justifyContent: 'center' }} className="nav-desktop">
          {NAV.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} style={({ isActive }) => ({
                display: 'block', padding: '6px 11px', borderRadius: '6px',
                fontSize: '0.83rem', fontWeight: 500, textDecoration: 'none', transition: 'all 0.2s',
                color: isActive ? '#D4A017' : transparent ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.68)',
                background: isActive ? 'rgba(212,160,23,0.1)' : 'transparent',
              })}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <Link to="/mon-circuit" style={{ display: 'flex', alignItems: 'center', gap: '6px', position: 'relative', background: 'transparent', border: '1px solid rgba(212,160,23,0.35)', color: 'rgba(255,255,255,0.8)', padding: '6px 14px', borderRadius: '6px', textDecoration: 'none', fontSize: '0.82rem', transition: 'all 0.2s' }}
            className="nav-desktop"
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#D4A017'; e.currentTarget.style.color = '#D4A017' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,160,23,0.35)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)' }}>
            <ShoppingCart size={14} />
            Circuit
            {nombreItems > 0 && (
              <span style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#D4A017', color: '#1C1208', borderRadius: '9999px', width: '16px', height: '16px', fontSize: '0.6rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {nombreItems}
              </span>
            )}
          </Link>
          <button onClick={() => setOpen(!open)} className="nav-mobile"
            style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.8)', cursor: 'pointer', padding: '6px', display: 'none' }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {open && (
        <div style={{ background: 'rgba(14,8,2,0.98)', borderTop: '1px solid rgba(212,160,23,0.1)', padding: '1rem 1.5rem 1.5rem' }}>
          {NAV.map(({ to, label }) => (
            <Link key={to} to={to} style={{ display: 'block', padding: '10px 0', fontSize: '1rem', color: 'rgba(255,255,255,0.75)', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.06)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#D4A017'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}>
              {label}
            </Link>
          ))}
          <Link to="/mon-circuit" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '1rem', background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.3)', color: '#D4A017', padding: '10px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
            <ShoppingCart size={15} /> Mon circuit {nombreItems > 0 && `(${nombreItems})`}
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
        @media (min-width: 901px) {
          .nav-mobile { display: none !important; }
        }
      `}</style>
    </header>
  )
}