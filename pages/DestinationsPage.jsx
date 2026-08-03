import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock, Calendar } from 'lucide-react'
import { POLES_DATA } from '@/lib/polesData'

export default function DestinationsPage() {
  const poles = Object.entries(POLES_DATA)
  const [active, setActive] = useState(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const observers = []
    cardRefs.current.forEach((ref, i) => {
      if (!ref) return
      ref.style.opacity = '0'
      ref.style.transform = 'translateY(28px)'
      const obs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            ref.style.opacity = '1'
            ref.style.transform = 'translateY(0)'
          }, i * 80)
          obs.disconnect()
        }
      }, { threshold: 0.08 })
      obs.observe(ref)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <div style={{ background: '#F5EFE5', minHeight: '100vh' }}>

      {/* ── HERO sobre et élégant ── */}
      <div style={{ position: 'relative', background: 'linear-gradient(160deg, #1C1208 0%, #2a1a08 60%, #1a2a10 100%)', padding: 'clamp(7rem,14vw,10rem) 1.5rem 5rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />
        {/* Décoration subtile */}
        <div style={{ position: 'absolute', top: '30%', right: '8%', width: '320px', height: '320px', borderRadius: '50%', border: '1px solid rgba(212,160,23,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '5%', width: '180px', height: '180px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(212,160,23,0.12)', border: '1px solid rgba(212,160,23,0.25)', borderRadius: '9999px', padding: '6px 18px', marginBottom: '1.5rem' }}>
            <MapPin size={12} color="#D4A017" />
            <span style={{ color: '#D4A017', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.18em' }}>6 pôles · Sénégal</span>
          </div>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.8rem,7vw,5rem)', color: 'white', margin: '0 0 1rem', lineHeight: 1.05 }}>
            Nos <span style={{ color: '#D4A017', fontStyle: 'italic' }}>Destinations</span>
          </h1>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', margin: '0 0 2.5rem', lineHeight: 1.65 }}>
            Du désert de Lompoul aux plages de Casamance — découvrez le Sénégal dans toute sa splendeur
          </p>
          {/* Stats */}
          <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
            {[
              { v: '6', l: 'Pôles' }, { v: '25+', l: 'Sites' }, { v: '100%', l: 'Authenticité' }, { v: '24h', l: 'Devis' }
            ].map(({ v, l }, i) => (
              <div key={l} style={{ padding: '14px 22px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none', textAlign: 'center' }}>
                <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', fontWeight: 700, color: '#D4A017', margin: '0 0 2px', lineHeight: 1 }}>{v}</p>
                <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.38)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── GRILLE MOSAÏQUE ── */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem 5rem' }}>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#1C1208', margin: '0 0 0.5rem' }}>
            Explorez nos pôles touristiques
          </h2>
          <p style={{ color: '#7A6C5A', fontSize: '0.95rem', margin: 0 }}>
            Cliquez sur un pôle pour découvrir son histoire, ses sites et ses activités
          </p>
        </div>

        {/* Grille 3 colonnes × 2 rangées — images bien visibles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(2, 340px)', gap: '16px', marginBottom: '4rem' }}>
          {poles.map(([id, pole], i) => {
            const isActive = active === id
            return (
              <Link key={id} to={`/excursion/${id}`}
                ref={el => cardRefs.current[i] = el}
                onMouseEnter={() => setActive(id)}
                onMouseLeave={() => setActive(null)}
                style={{
                  borderRadius: '20px', overflow: 'hidden', position: 'relative',
                  display: 'block', textDecoration: 'none',
                  transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
                  transform: isActive ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
                  boxShadow: isActive ? `0 20px 56px rgba(0,0,0,0.25)` : '0 4px 20px rgba(0,0,0,0.1)',
                }}>

                {/* IMAGE — visible, pas cachée par couleurs */}
                <img src={pole.image} alt={pole.nom}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease', transform: isActive ? 'scale(1.07)' : 'scale(1)' }}
                  loading="lazy"
                  onError={e => { e.target.style.display = 'none' }} />

                {/* Dégradé LÉGER — laisse voir l'image */}
                <div style={{ position: 'absolute', inset: 0, background: isActive
                  ? 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.05) 100%)'
                  : 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.02) 100%)',
                  transition: 'background 0.4s'
                }} />

                {/* Bande couleur fine en bas */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: pole.couleur, opacity: isActive ? 1 : 0.5, transition: 'opacity 0.3s' }} />

                {/* Badge discret en haut à gauche */}
                <div style={{ position: 'absolute', top: '14px', left: '14px', background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: '0.9rem' }}>{pole.emoji}</span>
                  <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Pôle</span>
                </div>

                {/* Nb sites en haut à droite */}
                <div style={{ position: 'absolute', top: '14px', right: '14px', background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '4px 10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ color: 'white', fontSize: '0.62rem', fontWeight: 700 }}>{pole.sites.length} sites</span>
                </div>

                {/* Contenu bas */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.25rem' }}>

                  {/* Sites en badges — visible seulement au hover */}
                  <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '0.65rem', opacity: isActive ? 1 : 0, transform: isActive ? 'translateY(0)' : 'translateY(8px)', transition: 'all 0.35s ease' }}>
                    {pole.sites.slice(0, 3).map(s => (
                      <span key={s.id} style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)', color: 'rgba(255,255,255,0.9)', borderRadius: '6px', padding: '3px 9px', fontSize: '0.65rem', fontWeight: 600 }}>
                        {s.emoji} {s.nom.split(' ')[0]}
                      </span>
                    ))}
                  </div>

                  <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.55rem', fontWeight: 700, color: 'white', margin: '0 0 4px', lineHeight: 1.1, textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>
                    {pole.nom}
                  </h3>
                  <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', margin: '0 0 12px', lineHeight: 1.35 }}>
                    {pole.tagline}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: isActive ? 'white' : 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', borderRadius: '9999px', padding: '8px 16px', width: 'fit-content', transition: 'all 0.35s' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: isActive ? pole.couleur : 'white', transition: 'color 0.35s' }}>
                      Explorer
                    </span>
                    <ArrowRight size={13} color={isActive ? pole.couleur : 'white'} style={{ transition: 'transform 0.35s', transform: isActive ? 'translateX(3px)' : 'none' }} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* ── Section Pourquoi ── */}
        <div style={{ background: '#1C1208', borderRadius: '28px', padding: '3.5rem 2rem', position: 'relative', overflow: 'hidden', marginBottom: '3rem' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem,3vw,2.4rem)', color: 'white', margin: '0 0 0.5rem' }}>
              Pourquoi choisir <span style={{ color: '#D4A017' }}>PEGASEN221</span> ?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.88rem', margin: 0 }}>Votre agence locale de confiance</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {[
              { emoji: '🇸🇳', titre: 'Experts locaux', desc: 'Une équipe sénégalaise qui connaît chaque recoin du pays.', color: '#1A6B3C' },
              { emoji: '✨', titre: 'Sur mesure', desc: 'Circuit composé selon vos envies, rythme et budget.', color: '#D4A017' },
              { emoji: '💰', titre: 'Prix transparents', desc: 'Tarifs en euros sans surprise. Devis gratuit sous 24h.', color: '#C0392B' },
              { emoji: '🤝', titre: 'Support 7j/7', desc: 'Notre équipe vous accompagne avant et pendant le voyage.', color: '#8E44AD' },
            ].map(({ emoji, titre, desc, color }) => (
              <div key={titre}
                style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '18px', padding: '1.5rem', border: `1px solid ${color}20`, transition: 'all 0.3s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.background = color + '10'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.transform = 'translateY(0)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.85rem' }}>{emoji}</div>
                <div style={{ width: '24px', height: '2px', background: color, borderRadius: '2px', marginBottom: '0.75rem' }} />
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1rem', color: 'white', margin: '0 0 0.4rem' }}>{titre}</h3>
                <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.42)', margin: 0, lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/mon-circuit"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#1C1208', color: '#F0C040', fontWeight: 700, padding: '14px 32px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.95rem', transition: 'all 0.3s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#D4A017'; e.currentTarget.style.color = '#1C1208' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#1C1208'; e.currentTarget.style.color = '#F0C040' }}>
            Composer mon circuit →
          </Link>
          <Link to="/remets-a-vous"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#1C1208', fontWeight: 600, padding: '14px 32px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.95rem', border: '1.5px solid #E8DDD0', transition: 'all 0.3s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#D4A017'; e.currentTarget.style.color = '#D4A017' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8DDD0'; e.currentTarget.style.color = '#1C1208' }}>
            Je m'en remets à vous
          </Link>
        </div>
      </div>
    </div>
  )
}