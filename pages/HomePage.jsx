import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Compass } from 'lucide-react'
import useScrollReveal from '@/hooks/useScrollReveal'

const C = {
  or: '#D4A017', orClair: '#F0C040',
  vert: '#1A6B3C', rouge: '#C0392B',
  noirChaud: '#1C1208', sable: '#FDF3E3',
}

const HERO_SLIDES = [
  { image: 'https://images.unsplash.com/photo-1504019347908-b45f9b0b8dd5?w=1600&q=85', titre: 'Petite Côte', lieu: 'Nianing, Sénégal', sous: 'Plages dorées de l\'Atlantique' },
  { image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1600&q=85', titre: 'Savane & Safari', lieu: 'Réserve de Bandia', sous: 'Girafes, lions, rhinocéros' },
  { image: 'https://images.unsplash.com/photo-1574068468398-5e4b5aa61b29?w=1600&q=85', titre: 'Delta du Saloum', lieu: 'Sine Saloum', sous: 'Bolongs, pirogues & mangroves' },
  { image: 'https://images.unsplash.com/photo-1559521783-1d1599583485?w=1600&q=85', titre: 'Lac Rose', lieu: 'Lac Retba, Dakar', sous: 'Eaux roses & extraction de sel' },
]

const ZONES = [
  { id: 'petite-cote', nom: 'Petite Côte', accroche: 'Plages, villages de pêcheurs & réserves', image: '/images/destinations/petite-cote.jpg', couleur: C.vert },
  { id: 'dakar', nom: 'Dakar', accroche: 'La capitale vibrante du Sénégal', image: '/images/destinations/dakar.jpg', couleur: C.rouge },
  { id: 'saloum', nom: 'Sine Saloum', accroche: 'Delta enchanteur, bolongs & UNESCO', image: '/images/destinations/saloum.jpg', couleur: C.vert },
  { id: 'saint-louis', nom: 'Saint-Louis', accroche: 'Île coloniale classée UNESCO', image: '/images/destinations/saint-louis.jpg', couleur: C.or },
  { id: 'casamance', nom: 'Casamance', accroche: 'Le Sénégal vert & mystérieux', image: '/images/destinations/casamance.jpg', couleur: '#2E7D32' },
  { id: 'oriental', nom: 'Sénégal Oriental', accroche: 'Savane sauvage & Kédougou', image: '/images/destinations/senegal-oriental.jpg', couleur: '#8B4513' },
]

// ── PRIX EN EUROS ─────────────────────────────────────────
const EXCURSIONS = [
  { nom: 'Safari Réserve de Bandia', duree: 'Journée', prix: 'Dès 110,99 €', image: '/images/excursions/bandia.jpg', badge: 'Populaire', badgeColor: C.rouge },
  { nom: 'Île aux Coquillages – Joal-Fadiouth', duree: 'Demi-journée', prix: 'Dès 40,99 €', image: '/images/excursions/joal-fadiouth.jpg', badge: 'Incontournable', badgeColor: '#8B6914' },
  { nom: 'Lac Rose & Quad', duree: 'Journée complète', prix: 'Dès 80,99 €', image: '/images/excursions/lac-rose.jpg', badge: 'Aventure', badgeColor: '#8B6914' },
  { nom: 'Delta du Saloum en Pirogue', duree: 'Journée', prix: 'Dès 70,99 €', image: '/images/excursions/saloum-excursion.jpg', badge: 'Nature', badgeColor: C.vert },
]

// ── STATS sans icônes ─────────────────────────────────────
const STATS = [
  { valeur: '6', label: 'Zones touristiques' },
  { valeur: '100%', label: 'Clients satisfaits' },
  { valeur: '11', label: 'Places confort' },
  { valeur: '24h', label: 'Réponse garantie' },
]

// ─────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────
function HeroSection() {
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 120)
    const t = setInterval(() => go((current + 1) % HERO_SLIDES.length), 6500)
    return () => clearInterval(t)
  }, [current])

  function go(next) {
    setFading(true)
    setTimeout(() => { setCurrent(next); setFading(false) }, 700)
  }

  const s = HERO_SLIDES[current]

  return (
    <section style={{ position: 'relative', height: '100vh', minHeight: '600px', overflow: 'hidden' }}>

      {HERO_SLIDES.map((slide, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${slide.image})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: i === current ? (fading ? 0 : 1) : 0,
          transform: i === current ? (fading ? 'scale(1.06)' : 'scale(1)') : 'scale(1.02)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }} />
      ))}

      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,6,0,0.88) 0%, rgba(10,6,0,0.45) 55%, rgba(10,6,0,0.65) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,6,0,0.95) 0%, transparent 45%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,6,0,0.5) 0%, transparent 25%)' }} />

      {/* Ligne tricolore gauche */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: `linear-gradient(to bottom, ${C.vert} 0%, ${C.or} 50%, ${C.rouge} 100%)`, zIndex: 5 }} />

      {/* Contenu */}
      <div style={{
        position: 'relative', zIndex: 10, height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 clamp(1.5rem, 5vw, 5rem)',
        maxWidth: '1400px', margin: '0 auto',
        boxSizing: 'border-box',
      }}>

        {/* Badge lieu */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: '9999px', padding: '7px 16px',
          marginBottom: '1.5rem', width: 'fit-content',
          opacity: loaded ? 1 : 0, transition: 'all 0.7s ease 0.1s',
        }}>
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: C.or, animation: 'pulse 2s ease-in-out infinite' }} />
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(0.68rem, 2vw, 0.78rem)', fontWeight: 500, letterSpacing: '0.06em' }}>
            📍 {s.lieu} — {s.sous}
          </span>
        </div>

        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem', opacity: loaded ? 1 : 0, transition: 'all 0.7s ease 0.25s' }}>
          <div style={{ height: '1px', width: '40px', background: `linear-gradient(to right, transparent, ${C.or})` }} />
          <span style={{ color: C.or, fontSize: 'clamp(0.6rem, 1.5vw, 0.7rem)', textTransform: 'uppercase', letterSpacing: '0.4em', fontWeight: 600 }}>
            Sénégal · Excursions · Authenticité
          </span>
        </div>

        {/* Titre */}
        <div style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s ease 0.35s', marginBottom: '1.25rem' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', color: 'rgba(255,255,255,0.7)', margin: '0 0 0.2rem' }}>
            Bienvenue chez
          </p>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(3rem, 9vw, 7.5rem)', lineHeight: 0.92, fontWeight: 900, margin: '0 0 0.3rem', letterSpacing: '-0.02em' }}>
            <span style={{ color: 'white' }}>Péga</span>
            <span style={{ color: C.or, filter: 'drop-shadow(0 0 30px rgba(212,160,23,0.7))' }}>sen</span>
            <span style={{ color: C.orClair, fontSize: '0.75em' }}>221</span>
          </h1>
          <div style={{ height: '3px', width: loaded ? 'min(400px, 80%)' : '0px', background: `linear-gradient(to right, ${C.or}, ${C.vert}, transparent)`, borderRadius: '9999px', transition: 'width 1.2s ease 0.8s', marginTop: '0.6rem' }} />
        </div>

        {/* Sous-titre */}
        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(1rem, 2.8vw, 1.55rem)', color: 'rgba(255,255,255,0.82)', marginBottom: '2.5rem', maxWidth: '560px', lineHeight: 1.5, opacity: loaded ? 1 : 0, transition: 'all 0.9s ease 0.6s' }}>
          où vos vacances de rêve deviennent réalité.
        </p>

        {/* 2 boutons — responsive */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '0.85rem',
          marginBottom: '3rem',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.9s ease 0.8s',
        }}>
          <Link to="/mon-circuit" style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.28)',
            color: 'white', padding: 'clamp(12px,2vw,16px) clamp(16px,3vw,26px)',
            borderRadius: '14px', textDecoration: 'none', transition: 'all 0.35s',
            flex: '1 1 220px', maxWidth: '320px',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 'clamp(0.85rem,2vw,0.95rem)', margin: '0 0 2px' }}>Je connais le Sénégal</p>
              <p style={{ color: 'rgba(255,255,255,0.58)', fontSize: 'clamp(0.72rem,1.5vw,0.78rem)', margin: 0 }}>Je compose mon propre circuit</p>
            </div>
            <ArrowRight size={16} style={{ opacity: 0.6, flexShrink: 0 }} />
          </Link>

          <Link to="/remets-a-vous" style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            background: `linear-gradient(135deg, rgba(212,160,23,0.82), rgba(180,130,15,0.9))`,
            border: `1px solid rgba(212,160,23,0.5)`,
            color: 'white', padding: 'clamp(12px,2vw,16px) clamp(16px,3vw,26px)',
            borderRadius: '14px', textDecoration: 'none', transition: 'all 0.35s',
            flex: '1 1 220px', maxWidth: '320px',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg, ${C.or}, #c4920f)`; e.currentTarget.style.transform = 'translateY(-4px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = `linear-gradient(135deg, rgba(212,160,23,0.82), rgba(180,130,15,0.9))`; e.currentTarget.style.transform = 'translateY(0)' }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 'clamp(0.85rem,2vw,0.95rem)', margin: '0 0 2px' }}>Je m'en remets à vous</p>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'clamp(0.72rem,1.5vw,0.78rem)', margin: 0 }}>Formulaire → WhatsApp</p>
            </div>
            <ArrowRight size={16} style={{ flexShrink: 0 }} />
          </Link>
        </div>

        {/* Scroll */}
        <a href="#destinations" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '6px', textDecoration: 'none', width: 'fit-content' }}>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>Défiler</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ height: '1px', background: C.or, borderRadius: '9999px', opacity: 1 - i * 0.3, width: `${28 - i * 6}px` }} />
            ))}
          </div>
        </a>
      </div>

      {/* Info slide droite */}
      <div style={{ position: 'absolute', bottom: '3.5rem', right: '1.5rem', zIndex: 10, textAlign: 'right' }}>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.15em', margin: '0 0 2px' }}>Destination</p>
        <p style={{ color: C.orClair, fontWeight: 700, fontSize: '0.95rem', margin: 0, fontFamily: '"Playfair Display", serif' }}>{s.titre}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end', marginTop: '8px' }}>
          <span style={{ color: C.or, fontWeight: 700, fontSize: '1rem', fontFamily: '"Playfair Display", serif' }}>{String(current + 1).padStart(2,'0')}</span>
          <div style={{ height: '1px', width: '24px', background: 'rgba(255,255,255,0.3)' }} />
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>{String(HERO_SLIDES.length).padStart(2,'0')}</span>
        </div>
      </div>

      {/* Contrôles */}
      {[
        { side: 'left', fn: () => go((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length), icon: <ChevronLeft size={20} /> },
        { side: 'right', fn: () => go((current + 1) % HERO_SLIDES.length), icon: <ChevronRight size={20} /> },
      ].map(({ side, fn, icon }) => (
        <button key={side} onClick={fn} style={{
          position: 'absolute', [side]: '1.5rem', top: '50%', transform: 'translateY(-50%)',
          zIndex: 10, width: '44px', height: '44px',
          background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', cursor: 'pointer', transition: 'all 0.25s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = C.or; e.currentTarget.style.transform = 'translateY(-50%) scale(1.12)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)' }}>
          {icon}
        </button>
      ))}

      {/* Indicateurs */}
      <div style={{ position: 'absolute', bottom: '5.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: '8px' }}>
        {HERO_SLIDES.map((_, i) => (
          <button key={i} onClick={() => go(i)} style={{ height: '6px', width: i === current ? '32px' : '6px', borderRadius: '9999px', background: i === current ? C.or : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.4s ease' }} />
        ))}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// STATS — sans icônes, style chiffres élégants
// ─────────────────────────────────────────────────────────
function StatsSection() {
  return (
    <section style={{ background: `linear-gradient(135deg, ${C.noirChaud} 0%, #2a1000 100%)`, padding: 'clamp(2.5rem,5vw,3.5rem) 1.5rem', borderTop: `3px solid ${C.or}` }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0' }}>
        {STATS.map(({ valeur, label }, i) => (
          <div key={label} className="reveal" style={{
            textAlign: 'center',
            padding: 'clamp(1rem,3vw,1.75rem) clamp(0.75rem,2vw,1rem)',
            borderRight: i < STATS.length - 1 ? '1px solid rgba(212,160,23,0.15)' : 'none',
            animationDelay: `${i * 0.1}s`,
          }}>
            <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,2.8rem)', fontWeight: 700, color: C.orClair, margin: '0 0 6px', lineHeight: 1 }}>{valeur}</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(0.68rem,1.5vw,0.78rem)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em', lineHeight: 1.3 }}>{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// DESTINATIONS
// ─────────────────────────────────────────────────────────
function DestinationsSection() {
  return (
    <section id="destinations" style={{ padding: 'clamp(4rem,8vw,6rem) 1.5rem', background: C.sable }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <p style={{ color: C.vert, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.vert }} />
            Explorez le Sénégal
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.vert }} />
          </p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,3rem)', color: C.noirChaud, margin: '0 0 0.75rem' }}>Nos 6 Destinations</h2>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(1rem,2.5vw,1.25rem)', color: '#666', margin: 0 }}>6 zones d'exception au cœur du Sénégal</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem' }}>
          {ZONES.map((zone, i) => (
            <Link key={zone.id} to={`/destinations#${zone.id}`}
              className="reveal img-zoom-wrap"
              style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', aspectRatio: '16/10', display: 'block', textDecoration: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.18)', animationDelay: `${i * 0.1}s` }}
              onMouseEnter={e => { e.currentTarget.querySelector('.zone-overlay').style.opacity = '1'; e.currentTarget.querySelector('.zone-arrow').style.opacity = '1'; e.currentTarget.querySelector('.zone-arrow').style.transform = 'translateY(0)' }}
              onMouseLeave={e => { e.currentTarget.querySelector('.zone-overlay').style.opacity = '0'; e.currentTarget.querySelector('.zone-arrow').style.opacity = '0'; e.currentTarget.querySelector('.zone-arrow').style.transform = 'translateY(8px)' }}>
              <img src={zone.image} alt={zone.nom} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }} loading="lazy" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)' }} />
              <div className="zone-overlay" style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${zone.couleur}cc 0%, transparent 60%)`, opacity: 0, transition: 'opacity 0.4s' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(to right, ${zone.couleur}, transparent)` }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'clamp(1rem,3vw,1.5rem)' }}>
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', fontWeight: 700, color: 'white', margin: '0 0 4px', textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>{zone.nom}</h3>
                <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 'clamp(0.78rem,1.5vw,0.85rem)', margin: '0 0 10px' }}>{zone.accroche}</p>
                <div className="zone-arrow" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: C.orClair, fontSize: '0.82rem', fontWeight: 700, opacity: 0, transform: 'translateY(8px)', transition: 'all 0.3s' }}>
                  Découvrir <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="reveal" style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/destinations" className="btn-secondary">Voir toutes les destinations <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// EXCURSIONS — prix en euros, sans emoji dans les badges
// ─────────────────────────────────────────────────────────
function ExcursionsSection() {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,6rem) 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <p style={{ color: C.rouge, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.rouge }} />
            Nos circuits
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.rouge }} />
          </p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,3rem)', color: C.noirChaud, margin: '0 0 0.75rem' }}>Excursions Phares</h2>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(1rem,2.5vw,1.25rem)', color: '#666', margin: 0 }}>Des expériences inoubliables, soigneusement préparées</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
          {EXCURSIONS.map((exc, i) => (
            <div key={exc.nom} className="card reveal img-zoom-wrap" style={{ animationDelay: `${i * 0.12}s` }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: 'clamp(160px,22vw,210px)' }}>
                <img src={exc.image} alt={exc.nom} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s ease' }} loading="lazy" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent 60%)' }} />
                {/* Badge sans icône */}
                <span style={{ position: 'absolute', top: '12px', left: '12px', background: exc.badgeColor, color: 'white', fontSize: '0.72rem', fontWeight: 700, padding: '4px 11px', borderRadius: '9999px', letterSpacing: '0.04em' }}>
                  {exc.badge}
                </span>
              </div>
              <div style={{ padding: 'clamp(1rem,2.5vw,1.35rem)' }}>
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(0.95rem,2vw,1.05rem)', fontWeight: 700, color: C.noirChaud, marginBottom: '0.75rem', lineHeight: 1.35 }}>{exc.nom}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid rgba(212,160,23,0.15)' }}>
                  <span style={{ color: '#999', fontSize: 'clamp(0.76rem,1.5vw,0.82rem)' }}>⏱ {exc.duree}</span>
                  <span style={{ color: C.vert, fontWeight: 700, fontSize: 'clamp(0.88rem,2vw,0.95rem)' }}>{exc.prix}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal" style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/tarifs" className="btn-primary">Voir tous les circuits <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// VÉHICULE
// ─────────────────────────────────────────────────────────
function VehiculeSection() {
  const caracteristiques = [
    { image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=85', titre: '11 places climatisées', desc: 'Kia Carnival spacieux, sièges confortables, climatisation puissante pour tous.', couleur: C.vert },
    { image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=85', titre: 'Eau fraîche à bord', desc: 'Bouteilles d\'eau fraîche offertes à bord pour chaque excursion.', couleur: '#0E7496' },
    { image: 'https://images.unsplash.com/photo-1627483262268-9c2b5b2834b5?w=600&q=85', titre: 'Souvenirs offerts', desc: 'Des souvenirs artisanaux sénégalais offerts à nos passagers.', couleur: C.rouge },
    { image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=85', titre: 'Formule Bokkalé', desc: 'Réservez une place individuelle et partagez les frais avec d\'autres voyageurs.', couleur: C.or },
    { image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&q=85', titre: 'Petits véhicules', desc: 'Véhicules confortables disponibles pour les groupes de 1 à 5 personnes.', couleur: '#7A5016' },
  ]

  return (
    <section style={{ padding: 'clamp(4rem,8vw,6rem) 1.5rem', background: 'white', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <p style={{ color: C.or, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.or }} />
            Notre flotte
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.or }} />
          </p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,3rem)', color: C.noirChaud, margin: '0 0 0.75rem' }}>
            Le confort au cœur <span style={{ color: C.or }}>de chaque voyage</span>
          </h2>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(1rem,2.5vw,1.25rem)', color: '#666', margin: 0 }}>
            Kia Carnival 11 places climatisée, eau fraîche et souvenirs à bord.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
          {caracteristiques.map((item, i) => (
            <div key={item.titre} className="reveal"
              style={{ borderRadius: '1.25rem', overflow: 'hidden', background: 'white', boxShadow: '0 6px 24px rgba(0,0,0,0.10)', border: `2px solid ${item.couleur}25`, transition: 'all 0.35s ease', animationDelay: `${i * 0.1}s` }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.15)`; e.currentTarget.style.border = `2px solid ${item.couleur}` }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.10)'; e.currentTarget.style.border = `2px solid ${item.couleur}25` }}>
              <div style={{ position: 'relative', height: 'clamp(140px,18vw,190px)', overflow: 'hidden' }}>
                <img src={item.image} alt={item.titre} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} loading="lazy" />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${item.couleur}dd 0%, ${item.couleur}44 40%, transparent 70%)` }} />
                <div style={{ position: 'absolute', top: '10px', right: '12px', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.8rem', color: item.couleur }}>{i + 1}</div>
              </div>
              <div style={{ padding: 'clamp(1rem,2vw,1.25rem)' }}>
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(0.88rem,1.8vw,0.95rem)', fontWeight: 700, color: C.noirChaud, margin: '0 0 0.5rem', lineHeight: 1.3 }}>{item.titre}</h3>
                <p style={{ color: '#666', fontSize: 'clamp(0.77rem,1.5vw,0.82rem)', lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
              </div>
              <div style={{ height: '4px', background: `linear-gradient(to right, ${item.couleur}, ${item.couleur}44)` }} />
            </div>
          ))}
        </div>

        <div className="reveal" style={{ textAlign: 'center' }}>
          <Link to="/tarifs" className="btn-primary">Voir nos formules <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// VIDÉO
// ─────────────────────────────────────────────────────────
function VideoSection() {
  const ios = typeof navigator !== 'undefined' &&
    (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

  return (
    <section style={{ position: 'relative', overflow: 'hidden', height: 'clamp(360px, 55vw, 520px)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, #2a1500 0%, #1C1208 60%, #060300 100%)' }} />
      {ios && <img src="/videos/deploreailes.gif" alt="" aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7, pointerEvents: 'none' }} />}
      {!ios && (
        <video autoPlay muted loop playsInline controls={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}>
          <source src="/videos/deploreailes.mp4" type="video/mp4" />
        </video>
      )}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(28,18,8,0.75) 0%, rgba(26,107,60,0.4) 50%, rgba(28,18,8,0.75) 100%)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #C0392B, #D4A017, #1A6B3C)' }} />

      <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 1.5rem' }}>
        <img src="/images/logo/pegasen-logo.png" alt="PEGASEN221" style={{ width: 'clamp(80px,20vw,140px)', height: 'auto', marginBottom: '1.25rem', filter: 'drop-shadow(0 0 20px rgba(212,160,23,0.85))', animation: 'float 5s ease-in-out infinite' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.85rem' }}>
          <div style={{ height: '1px', width: '40px', background: 'linear-gradient(to right, transparent, #D4A017)' }} />
          <span style={{ color: '#F0C040', fontSize: 'clamp(0.6rem,1.5vw,0.7rem)', textTransform: 'uppercase', letterSpacing: '0.3em', fontWeight: 600 }}>L'esprit PEGASEN221</span>
          <div style={{ height: '1px', width: '40px', background: 'linear-gradient(to left, transparent, #D4A017)' }} />
        </div>
        <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.4rem,4vw,3.2rem)', color: 'white', lineHeight: 1.1, marginBottom: '0.85rem', textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
          Le Sénégal s'ouvre<br /><span style={{ color: '#D4A017' }}>devant vous</span>
        </h2>
        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(0.95rem,2.5vw,1.3rem)', color: 'rgba(255,255,255,0.78)', maxWidth: '480px', marginBottom: '1.75rem', lineHeight: 1.6 }}>
          Comme le cheval ailé déploie ses ailes, laissez-vous porter vers des horizons nouveaux.
        </p>
        <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(212,160,23,0.88)', border: '1px solid rgba(212,160,23,0.6)', color: 'white', fontWeight: 700, padding: 'clamp(10px,2vw,13px) clamp(18px,3vw,28px)', borderRadius: '9999px', textDecoration: 'none', fontSize: 'clamp(0.85rem,2vw,0.95rem)', transition: 'all 0.3s' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#D4A017'; e.currentTarget.style.transform = 'translateY(-3px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,160,23,0.88)'; e.currentTarget.style.transform = 'translateY(0)' }}>
          ✈️ Planifier mon voyage
        </a>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// POURQUOI NOUS — sans icônes flottantes
// ─────────────────────────────────────────────────────────
function PourquoiNousSection() {
  const raisons = [
    { numero: '01', titre: 'Expertise locale', texte: 'Des guides passionnés qui connaissent chaque recoin du Sénégal.', couleur: C.vert },
    { numero: '02', titre: 'Tout inclus disponible', texte: 'Transport, guides, entrées, pirogues, repas. Vous ne payez rien sur place.', couleur: C.or },
    { numero: '03', titre: 'Tourisme responsable', texte: 'Excursions solidaires, plantation d\'arbres, respect des communautés.', couleur: '#2E7D32' },
    { numero: '04', titre: 'Réponse en 24h', texte: 'Devis personnalisé sous 24h. Paiement Wave, Orange Money ou virement.', couleur: C.rouge },
  ]
  return (
    <section style={{ padding: 'clamp(4rem,8vw,6rem) 1.5rem', background: C.sable }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <p style={{ color: C.or, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.or }} />
            Notre différence
            <span style={{ display: 'inline-block', width: '20px', height: '1px', background: C.or }} />
          </p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,3rem)', color: C.noirChaud, margin: '0 0 0.75rem' }}>Pourquoi nous choisir ?</h2>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(1rem,2.5vw,1.25rem)', color: '#666', margin: 0 }}>L'excellence au service de votre découverte</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.25rem' }}>
          {raisons.map(({ numero, titre, texte, couleur }, i) => (
            <div key={titre} className="reveal"
              style={{ background: 'white', borderRadius: '1.25rem', padding: 'clamp(1.5rem,3vw,2rem) clamp(1.25rem,2.5vw,1.5rem)', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', borderTop: `4px solid ${couleur}`, transition: 'all 0.35s', animationDelay: `${i * 0.1}s` }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.14)` }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)' }}>
              {/* Numéro à la place de l'icône */}
              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.5rem,5vw,3.5rem)', fontWeight: 700, color: couleur, opacity: 0.15, margin: '0 0 0.5rem', lineHeight: 1 }}>{numero}</p>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1rem,2vw,1.1rem)', fontWeight: 700, color: C.noirChaud, marginBottom: '0.75rem' }}>{titre}</h3>
              <div style={{ width: '28px', height: '2px', background: couleur, borderRadius: '2px', marginBottom: '0.75rem' }} />
              <p style={{ color: '#666', fontSize: 'clamp(0.82rem,1.5vw,0.875rem)', lineHeight: 1.7, margin: 0 }}>{texte}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// CTA FINAL
// ─────────────────────────────────────────────────────────
function CtaSection() {
  return (
    <section style={{ position: 'relative', padding: 'clamp(5rem,10vw,8rem) 1.5rem', overflow: 'hidden', backgroundImage: 'url(https://images.unsplash.com/photo-1504019347908-b45f9b0b8dd5?w=1600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, rgba(28,18,8,0.88) 0%, rgba(26,107,60,0.65) 100%)` }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <img src="/images/logo/pegasen-logo.png" alt="" aria-hidden style={{ width: 'min(70vw, 600px)', opacity: 0.06, filter: 'brightness(0) invert(1)' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(to right, ${C.vert}, ${C.or}, ${C.rouge})` }} />
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
        <div className="reveal">
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', color: C.orClair, fontStyle: 'italic', marginBottom: '0.75rem' }}>Prêt pour l'aventure ?</p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,4rem)', lineHeight: 1.1, color: 'white', marginBottom: '1.5rem' }}>
            Votre voyage de rêve<br /><span style={{ color: C.or }}>commence ici</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.72)', marginBottom: '3rem', maxWidth: '480px', margin: '0 auto 3rem', fontSize: 'clamp(0.9rem,2vw,1rem)', lineHeight: 1.7 }}>
            Contactez-nous sur WhatsApp pour un devis personnalisé. Nous répondons sous 24 heures.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-glow">
              <Phone size={20} /> Réserver sur WhatsApp
            </a>
            <Link to="/tarifs" className="btn-secondary"
              style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <Compass size={20} /> Voir les circuits
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────────────────
export default function HomePage() {
  useScrollReveal()
  return (
    <>
      <HeroSection />
      <StatsSection />
      <DestinationsSection />
      <ExcursionsSection />
      <VehiculeSection />
      <VideoSection />
      <PourquoiNousSection />
      <CtaSection />
    </>
  )
}