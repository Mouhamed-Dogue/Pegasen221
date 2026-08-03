import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, Plus, Clock, MapPin, ArrowRight, Bookmark, Star } from 'lucide-react'
import { usePanier } from '@/context/PanierContext'
import { ZONES_PANIER } from '@/lib/activites'

const OR = '#C9960F'
const NOIR = '#1C1208'

// ─────────────────────────────────────────────────────────
// CARTE ACTIVITÉ — mode CLAIR
// ─────────────────────────────────────────────────────────
export function ActiviteCard({ act, couleur, index }) {
  const { items, ajouterItem, supprimerItem, totalVoyageurs } = usePanier()
  const [hov, setHov] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)
  const dans = !!items.find(i => i.id === act.id)
  const tv = totalVoyageurs > 0 ? totalVoyageurs : 1
  const prixUnitaire = act.prixFixeDivise ? act.prixFixeDivise / tv : act.prix
  const total = prixUnitaire ? (prixUnitaire * tv).toFixed(2).replace('.', ',') : null

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.07 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: dans ? '#F0FDF4' : 'white',
        borderRadius: '20px',
        border: `2px solid ${dans ? '#1A6B3C' : hov ? couleur : '#E8DDD0'}`,
        boxShadow: dans
          ? `0 0 0 3px #1A6B3C18, 0 12px 40px rgba(26,107,60,0.1)`
          : hov ? `0 20px 56px rgba(28,18,8,0.14)` : '0 2px 16px rgba(28,18,8,0.07)',
        opacity: visible ? 1 : 0,
        transform: visible ? (hov ? 'translateY(-6px)' : 'translateY(0)') : 'translateY(32px)',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        transitionDelay: visible ? '0ms' : `${index * 60}ms`,
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}>

      {/* Bande couleur top */}
      <div style={{ height: '4px', background: dans ? '#1A6B3C' : `linear-gradient(to right, ${couleur}, ${couleur}66)` }} />

      <div style={{ padding: '1.3rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>

        {/* Emoji + nom + prix */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: dans ? '#DCFCE7' : `${couleur}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
              {act.emoji}
            </div>
            <div>
              <h4 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1rem', fontWeight: 700, color: NOIR, margin: 0, lineHeight: 1.2 }}>
                {act.nom}
              </h4>
              {act.optionnel && (
                <span style={{ fontSize: '0.62rem', color: '#7C3AED', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Guide optionnel
                </span>
              )}
            </div>
          </div>
          {prixUnitaire && (
            <div style={{ textAlign: 'right', flexShrink: 0, background: `${couleur}0e`, borderRadius: '10px', padding: '5px 10px' }}>
              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.1rem', fontWeight: 700, color: couleur, margin: 0, lineHeight: 1 }}>
                {prixUnitaire.toFixed(2).replace('.', ',')} €
              </p>
              <p style={{ fontSize: '0.6rem', color: '#A8957E', margin: '1px 0 0', textAlign: 'right' }}>
                {act.prixFixeDivise ? `(25€ ÷ ${tv})` : '/ pers.'}
              </p>
            </div>
          )}
        </div>

        {/* Séparateur */}
        <div style={{ height: '1px', background: '#F0E8DC' }} />

        {/* Inclus */}
        {act.inclus?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {act.inclus.map(inc => (
              <span key={inc} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#DCFCE7', border: '1px solid #BBF7D0', color: '#1A6B3C', borderRadius: '9999px', padding: '3px 9px', fontSize: '0.67rem', fontWeight: 600 }}>
                <Check size={9} strokeWidth={3} /> {inc}
              </span>
            ))}
          </div>
        )}

        {/* Total voyageurs */}
        {total && tv > 1 && (
          <div style={{ background: `${couleur}08`, borderRadius: '10px', padding: '7px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: `1px solid ${couleur}18` }}>
            <span style={{ fontSize: '0.74rem', color: '#7A6C5A' }}>Pour {tv} voyageurs</span>
            <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '1rem', fontWeight: 700, color: couleur }}>{total} €</span>
          </div>
        )}

        {/* Bouton */}
        <button
          onClick={() => dans ? supprimerItem(act.id) : ajouterItem({ ...act })}
          style={{
            marginTop: 'auto',
            width: '100%', padding: '11px', borderRadius: '12px', border: 'none',
            background: dans ? '#DCFCE7' : couleur,
            color: dans ? '#1A6B3C' : 'white',
            fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
            fontFamily: 'inherit', letterSpacing: '0.01em',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
            transition: 'all 0.25s',
            boxShadow: dans ? 'none' : `0 4px 16px ${couleur}44`,
          }}
          onMouseEnter={e => { if (!dans) { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'scale(1.02)' } }}
          onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'scale(1)' }}
        >
          {dans ? <><Check size={14} strokeWidth={3} /> Ajouté au circuit ✓</> : <><Plus size={14} /> Ajouter au circuit</>}
        </button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// CARTE SECTION — design stylé et dynamique
// ─────────────────────────────────────────────────────────
function SectionCard({ section, couleur, index, zone }) {
  const { items, ajouterItem, supprimerItem } = usePanier()
  const [visible, setVisible] = useState(false)
  const [hov, setHov] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const ref = useRef(null)

  const act = zone?.activites?.find(a => a.id === section.activiteId)
  const dans = act ? !!items.find(i => i.id === act.id) : false

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.07 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div id={section.id} ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'white',
        borderRadius: '28px',
        overflow: 'hidden',
        border: `1.5px solid ${dans ? '#1A6B3C' : hov ? couleur + '55' : '#E8DDD0'}`,
        boxShadow: dans
          ? `0 0 0 3px #1A6B3C22, 0 20px 60px rgba(26,107,60,0.12)`
          : hov ? '0 24px 72px rgba(28,18,8,0.16)' : '0 4px 24px rgba(28,18,8,0.08)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(48px)',
        transition: 'all 0.55s cubic-bezier(0.16,1,0.3,1)',
        transitionDelay: visible ? '0ms' : `${index * 80}ms`,
      }}>

      {/* IMAGE */}
      <div style={{ position: 'relative', height: '280px', overflow: 'hidden' }}>
        <img
          src={section.img} alt={section.titre}
          onLoad={() => setImgLoaded(true)}
          onError={e => e.target.style.display = 'none'}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 7s ease',
            transform: hov ? 'scale(1.06)' : 'scale(1.01)',
            opacity: imgLoaded ? 1 : 0,
          }}
          loading="lazy"
        />
        {/* Fond couleur si pas d'image */}
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${couleur}44, #1C1208cc)`, opacity: imgLoaded ? 0 : 1, transition: 'opacity 0.5s' }} />
        {/* Dégradé bas */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,2,0,0.82) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)' }} />
        {/* Bande couleur top */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: couleur }} />

        {/* Numéro */}
        <div style={{ position: 'absolute', top: '16px', left: '16px', width: '38px', height: '38px', borderRadius: '50%', background: couleur, color: 'white', fontWeight: 800, fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 3px 14px ${couleur}88` }}>
          {index + 1}
        </div>

        {/* Prix */}
        {section.prix && (
          <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(5,2,0,0.65)', backdropFilter: 'blur(10px)', color: 'white', borderRadius: '10px', padding: '5px 12px', fontSize: '0.8rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.12)' }}>
            {section.prix}
          </div>
        )}

        {/* Dans circuit */}
        {dans && (
          <div style={{ position: 'absolute', bottom: '70px', left: '16px', background: '#1A6B3C', color: 'white', borderRadius: '9999px', padding: '4px 12px', fontSize: '0.68rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Check size={10} strokeWidth={3} /> Ajouté
          </div>
        )}

        {/* Titre sur image */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 1.4rem 1.2rem' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', margin: '0 0 3px' }}>
            {section.label}
          </p>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem', fontWeight: 700, color: 'white', margin: 0, lineHeight: 1.1, textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>
            {section.titre}
          </h3>
        </div>
      </div>

      {/* CORPS */}
      <div style={{ padding: '1.4rem', background: dans ? '#F0FDF4' : 'white', transition: 'background 0.3s' }}>

        {/* Texte */}
        <p style={{ fontSize: '0.88rem', color: '#5C4E3E', lineHeight: 1.8, margin: '0 0 1.1rem' }}>
          {section.texte}
        </p>

        {/* Faits clés */}
        {section.faits && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))', gap: '6px', marginBottom: '1.1rem' }}>
            {section.faits.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '7px', background: '#FAF6EE', borderRadius: '10px', padding: '7px 10px', border: `1px solid ${couleur}18` }}>
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: couleur, flexShrink: 0, marginTop: '6px' }} />
                <span style={{ fontSize: '0.77rem', color: NOIR, fontWeight: 500, lineHeight: 1.4 }}>{f}</span>
              </div>
            ))}
          </div>
        )}

        {/* Durée + accès */}
        {section.duree && (
          <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#F5EFE5', border: '1px solid #E8DDD0', borderRadius: '9999px', padding: '4px 11px', fontSize: '0.74rem', fontWeight: 600, color: '#5C4E3E' }}>
              <Clock size={11} color={couleur} /> {section.duree}
            </span>
            {section.acces && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: '#F5EFE5', border: '1px solid #E8DDD0', borderRadius: '9999px', padding: '4px 11px', fontSize: '0.74rem', fontWeight: 600, color: '#5C4E3E' }}>
                <MapPin size={11} color={couleur} /> {section.acces}
              </span>
            )}
          </div>
        )}

        {/* Lien vers la fiche documentation du site */}
        <Link to={`/documentation?site=${section.activiteId || ''}`}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: `${couleur}09`, borderRadius: '12px', padding: '10px 13px', marginBottom: '1rem', border: `1px solid ${couleur}20`, textDecoration: 'none', transition: 'background 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = `${couleur}14`}
          onMouseLeave={e => e.currentTarget.style.background = `${couleur}09`}>
          <span style={{ fontSize: '0.79rem', color: couleur, fontWeight: 600 }}>Période idéale, tenue, conseils pratiques</span>
          <span style={{ fontSize: '0.79rem', color: couleur, fontWeight: 700 }}>→</span>
        </Link>

        {/* Bouton ajouter */}
        {act && (
          <button
            onClick={() => dans ? supprimerItem(act.id) : ajouterItem({ ...act })}
            style={{
              width: '100%', padding: '12px', borderRadius: '13px', border: 'none',
              background: dans ? '#DCFCE7' : couleur,
              color: dans ? '#1A6B3C' : 'white',
              fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
              fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'all 0.25s',
              boxShadow: dans ? 'none' : `0 6px 22px ${couleur}44`,
            }}
            onMouseEnter={e => { if (!dans) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 32px ${couleur}55` } }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = dans ? 'none' : `0 6px 22px ${couleur}44` }}
          >
            {dans ? <><Check size={15} strokeWidth={3} /> Ajouté au circuit ✓</> : <><Plus size={15} /> Ajouter au circuit</>}
          </button>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// LAYOUT PRINCIPAL
// ─────────────────────────────────────────────────────────
export default function ExcursionLayout({
  poleId, nom, emoji, couleur,
  heroImg, tagline, sousTitre, stats,
  sections, children,
}) {
  const navigate = useNavigate()
  const { items, totalActivites } = usePanier()
  const [scrollY, setScrollY] = useState(0)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [activeNav, setActiveNav] = useState(sections[0]?.id)

  const zone = ZONES_PANIER.find(z => z.id === poleId)
  const nbAjoutes = zone ? items.filter(i => zone.activites?.some(a => a.id === i.id)).length : 0

  useEffect(() => {
    window.scrollTo(0, 0)
    const fn = () => {
      setScrollY(window.scrollY)
      for (const s of [...sections].reverse()) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < 200) { setActiveNav(s.id); break }
      }
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [sections])

  return (
    <div style={{ minHeight: '100vh', background: '#F5EFE5' }}>

      {/* ══ BOUTON RETOUR FIXE ══ */}
      <button
        onClick={() => navigate('/destinations')}
        style={{
          position: 'fixed', top: '90px', left: '1.5rem', zIndex: 100,
          display: 'flex', alignItems: 'center', gap: '7px',
          background: 'rgba(28,18,8,0.75)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: 'white', padding: '9px 18px', borderRadius: '9999px',
          cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem',
          fontFamily: 'inherit', transition: 'all 0.25s',
          boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(28,18,8,0.92)'; e.currentTarget.style.transform = 'scale(1.04)' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(28,18,8,0.75)'; e.currentTarget.style.transform = 'scale(1)' }}
      >
        <ArrowLeft size={14} /> Retour
      </button>

      {/* ══ HERO ══ */}
      <div style={{ position: 'relative', height: '100vh', minHeight: '600px', maxHeight: '900px', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center', transform: `translateY(${scrollY * 0.28}px) scale(1.1)`, opacity: heroLoaded ? 1 : 0, transition: 'opacity 1.4s ease', transformOrigin: 'center top' }} />
        <img src={heroImg} alt="" style={{ display: 'none' }} onLoad={() => setHeroLoaded(true)} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(145deg, ${couleur}88, ${NOIR})` }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 30%, rgba(5,2,0,0.9) 85%, rgba(5,2,0,1) 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)', zIndex: 5 }} />

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 2rem 4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: couleur + 'bb', backdropFilter: 'blur(12px)', borderRadius: '9999px', padding: '5px 18px', marginBottom: '1.1rem', border: '1px solid rgba(255,255,255,0.15)' }}>
            <span>{emoji}</span>
            <span style={{ color: 'white', fontSize: '0.66rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.22em' }}>Pôle touristique · Sénégal</span>
          </div>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(4rem,13vw,9rem)', color: 'white', margin: '0 0 0.4rem', lineHeight: 0.88, letterSpacing: '-0.03em', textShadow: '0 4px 60px rgba(0,0,0,0.6)' }}>
            {nom}
          </h1>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1.1rem,2.8vw,1.75rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', margin: '0 0 0.35rem' }}>
            {tagline}
          </p>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(0.9rem,1.8vw,1.1rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.35)', margin: '0 0 2.5rem' }}>
            {sousTitre}
          </p>
          <div style={{ display: 'inline-flex', background: 'rgba(5,3,0,0.55)', backdropFilter: 'blur(24px)', borderRadius: '18px', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
            {stats.map(({ l, v }, i) => (
              <div key={l} style={{ padding: '13px 24px', borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none', textAlign: 'center', minWidth: '120px' }}>
                <p style={{ fontSize: '0.54rem', textTransform: 'uppercase', letterSpacing: '0.14em', fontWeight: 700, color: OR, margin: '0 0 5px' }}>{l}</p>
                <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'white', margin: 0 }}>{v}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.4 }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.18em' }}>Découvrir</span>
            <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)' }} />
          </div>
        </div>
      </div>

      {/* ══ BARRE CIRCUIT ══ */}
      {nbAjoutes > 0 && (
        <div style={{ position: 'sticky', top: '68px', zIndex: 50, background: '#1A6B3C', padding: '10px 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', boxShadow: '0 4px 24px rgba(26,107,60,0.3)' }}>
          <p style={{ color: 'white', fontWeight: 600, fontSize: '0.88rem', margin: 0 }}>
            ✓ {nbAjoutes} activité{nbAjoutes > 1 ? 's' : ''} dans votre circuit
            <span style={{ color: '#A7F3D0', marginLeft: '8px' }}>· {totalActivites.toFixed(2).replace('.', ',')} €</span>
          </p>
          <Link to="/mon-circuit" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: OR, color: NOIR, fontWeight: 700, padding: '7px 20px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.82rem' }}>
            Voir mon circuit <ArrowRight size={12} />
          </Link>
        </div>
      )}

      {/* ══ NAV SECTIONS ══ */}
      <div style={{ position: 'sticky', top: nbAjoutes > 0 ? '112px' : '68px', zIndex: 40, background: 'rgba(253,248,240,0.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #E8DDD0', display: 'flex', justifyContent: 'center', gap: 0, overflowX: 'auto', boxShadow: '0 2px 16px rgba(28,18,8,0.07)' }}>
        {sections.map(s => (
          <button key={s.id}
            onClick={() => { const el = document.getElementById(s.id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 160, behavior: 'smooth' }); setActiveNav(s.id) }}
            style={{ padding: '14px 18px', background: 'transparent', border: 'none', borderBottom: `2.5px solid ${activeNav === s.id ? couleur : 'transparent'}`, color: activeNav === s.id ? NOIR : '#A8957E', fontWeight: activeNav === s.id ? 700 : 500, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.25s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => { if (activeNav !== s.id) e.currentTarget.style.color = '#5C4E3E' }}
            onMouseLeave={e => { if (activeNav !== s.id) e.currentTarget.style.color = '#A8957E' }}>
            {s.label}
          </button>
        ))}
      </div>

      {/* ══ GRILLE CARTES SECTIONS ══ */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem 2rem' }}>

        {/* Intro / 1ère section en pleine largeur */}
        {sections[0] && (
          <div style={{ marginBottom: '2rem' }}>
            <SectionCard section={sections[0]} couleur={couleur} index={0} zone={zone} />
          </div>
        )}

        {/* Reste des sections en grille 3 colonnes */}
        {sections.length > 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            {sections.slice(1).map((section, i) => (
              <SectionCard key={section.id} section={section} couleur={couleur} index={i + 1} zone={zone} />
            ))}
          </div>
        )}
      </div>

      {/* ══ SECTION ACTIVITÉS — MODE CLAIR ══ */}
      {children && (
        <div style={{ background: '#EDE7DA', borderTop: '1px solid #E0D4C0', borderBottom: '1px solid #E0D4C0' }}>
          {children}
        </div>
      )}

      {/* ══ CTA FINAL ══ */}
      <div style={{ background: `linear-gradient(160deg, ${NOIR}, #12100a)`, padding: '6rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(to right, ${couleur}, ${OR}, #C0392B)` }} />
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 40% at 50% 100%, ${couleur}18, transparent)` }} />
        <div style={{ position: 'absolute', bottom: '-100px', right: '-80px', fontSize: '26rem', opacity: 0.018, lineHeight: 1, userSelect: 'none' }}>{emoji}</div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '660px', margin: '0 auto' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.25)', margin: '0 0 0.5rem' }}>Votre aventure commence ici</p>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.2rem,5vw,3.8rem)', color: 'white', margin: '0 0 0.6rem', lineHeight: 1.05 }}>
            Prêt pour <span style={{ color: OR }}>{nom}</span> ?
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '0.92rem', margin: '0 0 2.8rem' }}>
            {nbAjoutes > 0
              ? `${nbAjoutes} activité${nbAjoutes > 1 ? 's' : ''} dans votre circuit · ${totalActivites.toFixed(2).replace('.', ',')} €`
              : `${sections.length} expériences inoubliables vous attendent`}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/mon-circuit"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: OR, color: NOIR, fontWeight: 700, padding: '15px 36px', borderRadius: '14px', textDecoration: 'none', fontSize: '0.97rem', transition: 'all 0.3s', boxShadow: `0 8px 32px ${OR}44` }}
              onMouseEnter={e => { e.currentTarget.style.background = '#FFD54F'; e.currentTarget.style.transform = 'scale(1.04) translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = OR; e.currentTarget.style.transform = 'none' }}>
              Composer mon circuit →
            </Link>
            <Link to="/destinations"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: 'rgba(255,255,255,0.45)', fontWeight: 600, padding: '15px 36px', borderRadius: '14px', textDecoration: 'none', fontSize: '0.97rem', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = OR; e.currentTarget.style.color = OR }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}>
              Autres destinations
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}