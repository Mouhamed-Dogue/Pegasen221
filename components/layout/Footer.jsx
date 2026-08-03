import { Link } from 'react-router-dom'

const C = { noirChaud: '#1C1208', or: '#D4A017', vert: '#1A6B3C', rouge: '#C0392B', sable: '#FDF3E3' }

export default function Footer() {
  return (
    <footer style={{ background: C.noirChaud, color: 'rgba(255,255,255,0.7)' }}>

      {/* Bande tricolore */}
      <div style={{ height: '3px', background: `linear-gradient(to right, ${C.vert}, ${C.or}, ${C.rouge})` }} />

      {/* CTA */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.4rem,3vw,2rem)', color: 'white', margin: '0 0 0.5rem' }}>
          Prêt à vivre l'aventure sénégalaise ?
        </p>
        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.05rem', color: 'rgba(212,160,23,0.8)', margin: '0 0 1.75rem' }}>
          Nous répondons sous 24h
        </p>
        <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
          style={{ display: 'inline-block', background: 'white', color: C.noirChaud, fontWeight: 600, fontSize: '0.9rem', padding: '12px 28px', borderRadius: '9999px', textDecoration: 'none', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.background = C.or; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = C.noirChaud }}>
          Réserver sur WhatsApp
        </a>
      </div>

      {/* Grille liens */}
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '3rem 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>

        {/* Logo & description */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
            <img src="/images/logo/pegasen-logo.png" alt="PEGASEN221" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
            <div>
              <p style={{ fontFamily: '"Playfair Display", serif', color: 'white', fontWeight: 700, margin: 0, lineHeight: 1.1 }}>PEGASEN221</p>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: `rgba(212,160,23,0.7)`, fontSize: '0.78rem', margin: 0 }}>Excursions</p>
            </div>
          </div>
          <p style={{ fontSize: '0.84rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.5)', margin: '0 0 1.25rem' }}>
            Votre agence de tourisme locale au Sénégal. Circuits personnalisés, excursions authentiques, hébergements de qualité.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { href: 'https://instagram.com/pegasen221_excursions', label: 'Instagram' },
              { href: 'https://facebook.com/pegasen221_excursions', label: 'Facebook' },
            ].map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '4px', padding: '4px 10px', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.color = C.or; e.currentTarget.style.borderColor = `rgba(212,160,23,0.4)` }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.45)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)' }}>
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Destinations */}
        <div>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 1rem' }}>Destinations</p>
          {['Petite Côte', 'Dakar', 'Sine Saloum', 'Saint-Louis', 'Casamance', 'Sénégal Oriental'].map(d => (
            <Link key={d} to="/destinations" style={{ display: 'block', fontSize: '0.84rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = C.or}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}>
              {d}
            </Link>
          ))}
        </div>

        {/* Navigation */}
        <div>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 1rem' }}>Navigation</p>
          {[
            { to: '/circuits', label: 'Circuits & Forfaits' },
            { to: '/tarifs', label: 'Tarifs' },
            { to: '/brochures', label: 'Brochures' },
            { to: '/solidarite', label: 'Solidarité' },
            { to: '/vlog', label: 'Vlog' },
            { to: '/contact', label: 'Contact' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} style={{ display: 'block', fontSize: '0.84rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = C.or}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}>
              {label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 1rem' }}>Contact</p>
          {[
            { label: '+221 78 893 82 54', href: 'tel:+221788938254' },
            { label: 'pegasenexcursions@gmail.com', href: 'mailto:pegasenexcursions@gmail.com' },
          ].map(({ label, href }) => (
            <a key={label} href={href} style={{ display: 'block', fontSize: '0.84rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: '0.5rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = C.or}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}>
              {label}
            </a>
          ))}
          <p style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', lineHeight: 1.6 }}>
            Dakar, Sénégal<br />Disponible 7j/7
          </p>
        </div>
      </div>

      {/* Bas de page */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', maxWidth: '1320px', margin: '0 auto' }}>
        <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          © {new Date().getFullYear()} PEGASEN221 Excursions. Tous droits réservés.
        </p>
        <Link to="/admin" style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}>
          Administration
        </Link>
      </div>
    </footer>
  )
}