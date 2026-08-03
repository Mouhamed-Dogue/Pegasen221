import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Phone, Check, Plus, X, ShoppingCart, ArrowRight, ChevronDown } from 'lucide-react'
import { usePanier } from '@/context/PanierContext'
import { ZONES_PANIER } from '@/lib/activites'

const C = {
  or: '#C9960F', orC: '#E8B020', orP: '#F5D98A',
  vert: '#1A6B3C', rouge: '#C0392B',
  noir: '#1C1208', bg: '#F5EFE5',
  card: '#FFFFFF', border: '#E8DDD0',
  muted: '#6B5B48', faint: '#A8957E',
}

const FORFAITS = [
  {
    id: 'f5', nom: 'Formule 5 Jours', duree: '5 jours · 4 nuits',
    accroche: 'Première découverte — Petite Côte & Dakar',
    desc: 'La formule idéale pour une première fois au Sénégal. Plages de la Petite Côte, île de Gorée, Lac Rose et tour de la capitale.',
    couleur: C.vert,
    inclus: ['Transport aller-retour', 'Guide francophone', 'Hébergement selon formule', 'Gorée · Lac Rose · Bandia'],
  },
  {
    id: 'f7', nom: 'Formule 7 Jours', duree: '7 jours · 6 nuits',
    accroche: 'La semaine parfaite — Côte, Saloum & Dakar',
    desc: 'Le programme le plus équilibré. Petite Côte, Delta du Saloum en pirogue, safari à Bandia et découverte de Dakar historique.',
    couleur: C.or,
    populaire: true,
    inclus: ['Transport tout inclus', 'Guide francophone', 'Hébergement selon formule', 'Safari Bandia', 'Delta du Saloum', 'Dakar & Gorée'],
  },
  {
    id: 'f10', nom: 'Formule 10 Jours', duree: '10 jours · 9 nuits',
    accroche: 'Grand tour — Côte, Delta, Dakar & intérieur',
    desc: 'Le voyage complet. De la Petite Côte à Saint-Louis ou la Casamance, en passant par le Saloum et Dakar — une immersion totale dans le Sénégal.',
    couleur: C.rouge,
    inclus: ['Transport tout inclus', 'Guide francophone', 'Hébergement selon formule', 'Toutes excursions', 'Saint-Louis ou Casamance'],
  },
]

// ── Carte pôle ────────────────────────────────────────────
function PoleCard({ zone, index }) {
  const { items, ajouterItem, supprimerItem, totalVoyageurs, clientInfo } = usePanier()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hov, setHov] = useState(false)
  const ref = useRef(null)

  const formulaireRempli = !!(clientInfo?.prenom?.trim() && clientInfo?.nom?.trim() && clientInfo?.telephone?.trim())
  const destinations = zone.activites?.filter(a => !a.optionnel) || []
  const guides = zone.activites?.filter(a => a.optionnel) || []
  const nbChoisis = items.filter(i => destinations.some(a => a.id === i.id)).length
  const nbGuides = items.filter(i => guides.some(a => a.id === i.id)).length
  const nb = nbChoisis + nbGuides

  function handleAjouter(act) {
    if (!formulaireRempli) { navigate('/mon-circuit'); return }
    ajouterItem({ ...act })
  }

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
        borderRadius: '24px',
        overflow: 'hidden',
        background: C.card,
        border: `1.5px solid ${nb > 0 ? C.vert : hov ? C.or + '66' : C.border}`,
        boxShadow: nb > 0
          ? `0 0 0 3px ${C.vert}22, 0 16px 48px rgba(26,107,60,0.12)`
          : hov ? '0 20px 56px rgba(28,18,8,0.14)' : '0 4px 20px rgba(28,18,8,0.07)',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        opacity: visible ? 1 : 0,
        transform: visible ? (hov ? 'translateY(-6px)' : 'translateY(0)') : 'translateY(40px)',
        transitionDelay: visible ? '0ms' : `${index * 70}ms`,
        display: 'flex', flexDirection: 'column',
      }}>

      {/* IMAGE */}
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden', flexShrink: 0 }}>
        <img src={zone.image} alt={zone.nom}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 7s ease', transform: hov ? 'scale(1.06)' : 'scale(1.01)', display: 'block' }}
          loading="lazy" onError={e => { e.target.style.display = 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,2,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: zone.couleur }} />

        {/* Badge sélectionné */}
        {nb > 0 && (
          <div style={{ position: 'absolute', top: '14px', right: '14px', background: C.vert, color: 'white', borderRadius: '9999px', padding: '4px 12px', fontSize: '0.68rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Check size={10} strokeWidth={3} /> {nb} sélectionné{nb > 1 ? 's' : ''}
          </div>
        )}

        {/* Lien vers page dédiée */}
        <Link to={`/excursion/${zone.id}`}
          style={{ position: 'absolute', top: '14px', left: '14px', background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', color: 'white', borderRadius: '9999px', padding: '4px 12px', fontSize: '0.68rem', fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.12)', transition: 'all 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = zone.couleur}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.45)'}>
          Voir la page →
        </Link>

        {/* Titre */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 16px 14px' }}>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem', fontWeight: 700, color: 'white', margin: '0 0 3px', lineHeight: 1.1, textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            {zone.emoji} {zone.nom}
          </h3>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', margin: 0 }}>
            {zone.description}
          </p>
        </div>
      </div>

      {/* CORPS */}
      <div style={{ padding: '1.1rem 1.25rem', flex: 1, display: 'flex', flexDirection: 'column', background: nb > 0 ? 'linear-gradient(160deg,#F7FFF9,#F0FDF4)' : C.card, transition: 'background 0.4s' }}>

        {/* En-tête compteur */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '3px', height: '16px', background: zone.couleur, borderRadius: '2px' }} />
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {destinations.length} destination{destinations.length > 1 ? 's' : ''}
            </span>
          </div>
          {nb > 0 && (
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: C.vert }}>
              {nbChoisis}/{destinations.length} choisies
            </span>
          )}
        </div>

        {/* Barre progression */}
        {destinations.length > 0 && (
          <div style={{ height: '3px', background: C.border, borderRadius: '9999px', overflow: 'hidden', marginBottom: '1rem' }}>
            <div style={{ height: '100%', width: `${Math.round(nbChoisis / destinations.length * 100)}%`, background: `linear-gradient(to right, ${C.vert}, ${C.or})`, borderRadius: '9999px', transition: 'width 0.5s ease' }} />
          </div>
        )}

        {/* Liste destinations compacte — toggle */}
        <button onClick={() => setOpen(!open)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: `${zone.couleur}0c`, border: `1px solid ${zone.couleur}22`, borderRadius: '10px', padding: '9px 13px', cursor: 'pointer', fontFamily: 'inherit', marginBottom: open ? '0.75rem' : '0.85rem', transition: 'all 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = `${zone.couleur}18`}
          onMouseLeave={e => e.currentTarget.style.background = `${zone.couleur}0c`}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: zone.couleur }}>
            {open ? 'Masquer les destinations' : 'Choisir mes destinations'}
          </span>
          <ChevronDown size={14} color={zone.couleur} style={{ transition: 'transform 0.3s', transform: open ? 'rotate(180deg)' : 'none' }} />
        </button>

        {/* Destinations */}
        <div style={{ maxHeight: open ? '600px' : '0', overflow: 'hidden', transition: 'max-height 0.45s ease' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: guides.length > 0 ? '0.6rem' : '0.85rem' }}>
            {destinations.map((act, idx) => {
              const dans = !!items.find(i => i.id === act.id)
              const prixTv = act.prix && totalVoyageurs > 1 ? act.prix * totalVoyageurs : null
              return (
                <div key={act.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 11px', background: dans ? '#EEF9F4' : '#F9F7F3', borderRadius: '10px', border: `1px solid ${dans ? '#A7F3D0' : C.border}`, transition: 'all 0.18s' }}>
                  <span style={{ fontSize: '0.6rem', fontWeight: 800, color: dans ? C.vert : C.faint, width: '14px', textAlign: 'center', flexShrink: 0 }}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span style={{ fontSize: '0.85rem', flexShrink: 0 }}>{act.emoji || '📍'}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: '0.83rem', color: C.noir, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', lineHeight: 1.2 }}>{act.nom}</p>
                    <p style={{ fontSize: '0.69rem', color: dans ? C.vert : C.faint, fontWeight: 600, margin: '1px 0 0' }}>
                      {act.prix ? `${act.prix.toFixed(2).replace('.', ',')} €/pers.` : 'Sur devis'}
                      {prixTv && <span style={{ color: C.or }}> · {prixTv.toFixed(2).replace('.', ',')} €</span>}
                    </p>
                  </div>
                  <button onClick={() => dans ? supprimerItem(act.id) : handleAjouter(act)}
                    style={{ width: '28px', height: '28px', borderRadius: '50%', border: 'none', background: dans ? '#FDEAEA' : zone.couleur, color: dans ? C.rouge : 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s', boxShadow: dans ? 'none' : `0 2px 8px ${zone.couleur}44` }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.2)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                    {dans ? <X size={11} /> : <Plus size={11} />}
                  </button>
                </div>
              )
            })}
          </div>

          {/* Guide optionnel */}
          {guides.length > 0 && (
            <div style={{ marginBottom: '0.85rem' }}>
              <p style={{ fontSize: '0.62rem', fontWeight: 700, color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 6px' }}>Guide — 1 seul suffit</p>
              {guides.map(act => {
                const dans = !!items.find(i => i.id === act.id)
                return (
                  <div key={act.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 11px', background: dans ? '#F5F3FF' : C.border + '44', borderRadius: '10px', border: `1px dashed ${dans ? '#C4B5FD' : '#DDD3C4'}`, transition: 'all 0.18s' }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.8rem', color: '#5B21B6', margin: 0 }}>{act.nom}</p>
                      <p style={{ fontSize: '0.68rem', color: '#8B5CF6', fontWeight: 600, margin: '1px 0 0' }}>{act.prix?.toFixed(2).replace('.', ',')} € · Francophone</p>
                    </div>
                    <button onClick={() => dans ? supprimerItem(act.id) : handleAjouter(act)}
                      style={{ width: '26px', height: '26px', borderRadius: '50%', border: 'none', background: dans ? '#FDEAEA' : '#7C3AED', color: dans ? C.rouge : 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                      {dans ? <X size={10} /> : <Plus size={10} />}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Boutons bas */}
        <div style={{ display: 'flex', gap: '7px', marginTop: 'auto' }}>
          <Link to={`/excursion/${zone.id}`}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: `${zone.couleur}0e`, color: zone.couleur, fontWeight: 700, padding: '10px 8px', borderRadius: '12px', textDecoration: 'none', fontSize: '0.78rem', border: `1px solid ${zone.couleur}2a`, transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = zone.couleur; e.currentTarget.style.color = 'white' }}
            onMouseLeave={e => { e.currentTarget.style.background = `${zone.couleur}0e`; e.currentTarget.style.color = zone.couleur }}>
            Détails
          </Link>
          <Link to="/mon-circuit"
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: C.noir, color: C.orC, fontWeight: 700, padding: '10px 8px', borderRadius: '12px', textDecoration: 'none', fontSize: '0.78rem', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = C.or; e.currentTarget.style.color = C.noir }}
            onMouseLeave={e => { e.currentTarget.style.background = C.noir; e.currentTarget.style.color = C.orC }}>
            <ShoppingCart size={11} /> {nb > 0 ? `Circuit (${nb})` : 'Circuit'}
          </Link>
        </div>
      </div>
    </div>
  )
}

// ── Carte forfait ─────────────────────────────────────────
function ForfaitCard({ f, index }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.07 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref}
      style={{
        borderRadius: '24px', overflow: 'hidden',
        background: C.card,
        border: `1.5px solid ${f.populaire ? C.or : C.border}`,
        boxShadow: f.populaire ? `0 0 0 3px ${C.or}22, 0 20px 56px rgba(201,150,15,0.15)` : '0 4px 20px rgba(28,18,8,0.07)',
        position: 'relative',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: visible ? '0ms' : `${index * 100}ms`,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = f.populaire ? `0 0 0 3px ${C.or}33, 0 28px 70px rgba(201,150,15,0.22)` : '0 24px 64px rgba(28,18,8,0.14)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = f.populaire ? `0 0 0 3px ${C.or}22, 0 20px 56px rgba(201,150,15,0.15)` : '0 4px 20px rgba(28,18,8,0.07)' }}>

      {/* Bande couleur */}
      <div style={{ height: '5px', background: f.couleur }} />

      {/* Badge populaire */}
      {f.populaire && (
        <div style={{ position: 'absolute', top: '20px', right: '20px', background: C.or, color: C.noir, fontSize: '0.66rem', fontWeight: 800, padding: '3px 12px', borderRadius: '9999px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Le plus populaire
        </div>
      )}

      <div style={{ padding: '2rem 1.75rem' }}>
        {/* Durée */}
        <p style={{ fontSize: '0.68rem', fontWeight: 700, color: f.couleur, textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 0.6rem' }}>
          {f.duree}
        </p>

        {/* Nom */}
        <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', fontWeight: 700, color: C.noir, margin: '0 0 0.3rem', lineHeight: 1.1 }}>
          {f.nom}
        </h3>

        {/* Ligne déco */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '0.85rem' }}>
          <div style={{ width: '28px', height: '2px', background: f.couleur, borderRadius: '2px' }} />
          <div style={{ width: '10px', height: '2px', background: C.orP, borderRadius: '2px' }} />
        </div>

        {/* Accroche */}
        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1rem', color: C.muted, margin: '0 0 0.75rem' }}>{f.accroche}</p>

        {/* Description */}
        <p style={{ fontSize: '0.88rem', color: C.muted, lineHeight: 1.75, margin: '0 0 1.5rem' }}>{f.desc}</p>

        {/* Séparateur */}
        <div style={{ height: '1px', background: C.border, margin: '0 0 1.25rem' }} />

        {/* Inclus */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '1.75rem' }}>
          {f.inclus.map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: f.couleur, flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem', color: C.noir, fontWeight: 500 }}>{item}</span>
            </div>
          ))}
        </div>

        {/* Bouton */}
        <a href={`https://wa.me/+221788938254?text=Bonjour, je suis intéressé par le ${f.nom} PEGASEN221`}
          target="_blank" rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: f.populaire ? f.couleur : C.noir, color: f.populaire ? C.noir : C.orC, fontWeight: 700, padding: '13px', borderRadius: '14px', textDecoration: 'none', fontSize: '0.9rem', transition: 'all 0.3s', boxShadow: f.populaire ? `0 6px 20px ${f.couleur}44` : 'none', letterSpacing: '0.01em' }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = `0 10px 30px ${f.couleur}55` }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = f.populaire ? `0 6px 20px ${f.couleur}44` : 'none' }}>
          Demander un devis →
        </a>
      </div>
    </div>
  )
}

// ── PAGE ──────────────────────────────────────────────────
export default function CircuitsPage() {
  const [onglet, setOnglet] = useState('excursions')
  const { nombreItems } = usePanier()

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>

      {/* ══ HERO ══ */}
      <div style={{ position: 'relative', background: `linear-gradient(160deg, ${C.noir} 0%, #2a1500 100%)`, padding: 'clamp(7rem,15vw,10rem) 1.5rem 5rem', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />

        {/* Déco cercles */}
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: '280px', height: '280px', borderRadius: '50%', border: `1px solid ${C.or}12`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '5%', left: '2%', width: '160px', height: '160px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          {/* Eyebrow */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
            <div style={{ height: '1px', width: '36px', background: `linear-gradient(to right, transparent, ${C.or})` }} />
            <span style={{ color: C.or, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.28em', fontWeight: 700 }}>Pôles touristiques · Sénégal</span>
            <div style={{ height: '1px', width: '36px', background: `linear-gradient(to left, transparent, ${C.or})` }} />
          </div>

          {/* Titre */}
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', color: 'white', margin: '0 0 1rem', lineHeight: 1.05, letterSpacing: '-0.01em' }}>
            Circuits &<br /><span style={{ color: C.orC }}>Destinations</span>
          </h1>

          {/* Sous-titre */}
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', maxWidth: '480px', margin: '0 auto 2.5rem', lineHeight: 1.65 }}>
            6 pôles touristiques — de la Petite Côte à la Casamance en passant par Saint-Louis
          </p>

          {/* Boutons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <Link to="/mon-circuit" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: C.orC, color: C.noir, fontWeight: 700, padding: 'clamp(11px,2vw,14px) clamp(20px,3vw,28px)', borderRadius: '9999px', textDecoration: 'none', fontSize: 'clamp(0.85rem,2vw,0.95rem)', transition: 'all 0.3s', boxShadow: `0 6px 24px ${C.or}44` }}
              onMouseEnter={e => { e.currentTarget.style.background = '#FFD54F'; e.currentTarget.style.transform = 'scale(1.04)' }}
              onMouseLeave={e => { e.currentTarget.style.background = C.orC; e.currentTarget.style.transform = 'scale(1)' }}>
              <ShoppingCart size={15} /> Composer mon circuit {nombreItems > 0 && `(${nombreItems})`}
            </Link>
            <Link to="/remets-a-vous" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: 'rgba(255,255,255,0.75)', fontWeight: 600, padding: 'clamp(11px,2vw,14px) clamp(20px,3vw,28px)', borderRadius: '9999px', textDecoration: 'none', fontSize: 'clamp(0.85rem,2vw,0.95rem)', border: '1px solid rgba(255,255,255,0.18)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.orC; e.currentTarget.style.color = C.orC }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)' }}>
              Je m'en remets à vous
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
            {[
              { val: '6', label: 'Pôles touristiques' },
              { val: '30+', label: 'Destinations' },
              { val: '24h', label: 'Réponse garantie' },
            ].map(({ val, label }, i) => (
              <div key={label} style={{ padding: '13px 22px', textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                <p style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.3rem,3vw,1.6rem)', fontWeight: 700, color: C.orC, margin: '0 0 2px', lineHeight: 1 }}>{val}</p>
                <p style={{ fontSize: 'clamp(0.6rem,1.2vw,0.68rem)', color: 'rgba(255,255,255,0.4)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ ONGLETS ══ */}
      <div style={{ background: 'rgba(253,248,240,0.97)', backdropFilter: 'blur(16px)', borderBottom: `1px solid ${C.border}`, position: 'sticky', top: '68px', zIndex: 40, boxShadow: '0 2px 16px rgba(28,18,8,0.07)' }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', overflowX: 'auto', gap: 0 }}>
          {[
            { id: 'excursions', label: 'Destinations & Excursions', count: ZONES_PANIER.length },
            { id: 'forfaits', label: 'Forfaits multi-jours', count: FORFAITS.length },
            { id: 'bokkale', label: 'Formule Bokkalé' },
          ].map(({ id, label, count }) => (
            <button key={id} onClick={() => setOnglet(id)}
              style={{ padding: '14px 18px', border: 'none', background: 'transparent', cursor: 'pointer', fontSize: 'clamp(0.8rem,1.8vw,0.88rem)', fontWeight: 600, color: onglet === id ? C.noir : C.faint, borderBottom: `2.5px solid ${onglet === id ? C.or : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {label}
              {count && <span style={{ fontSize: '0.6rem', background: onglet === id ? C.or : C.border, color: onglet === id ? C.noir : C.faint, padding: '1px 6px', borderRadius: '9999px', fontWeight: 700 }}>{count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ══ CONTENU ══ */}
      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: 'clamp(2.5rem,5vw,4rem) 1.5rem' }}>

        {/* DESTINATIONS */}
        {onglet === 'excursions' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem,4vw,2.4rem)', color: C.noir, margin: '0 0 0.4rem' }}>
                Choisissez vos destinations
              </h2>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: C.or, fontSize: 'clamp(0.95rem,2vw,1.05rem)', margin: 0 }}>
                Ouvrez un pôle — ajoutez les sites que vous souhaitez visiter
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1.5rem', alignItems: 'start' }}>
              {ZONES_PANIER.map((zone, i) => <PoleCard key={zone.id} zone={zone} index={i} />)}
            </div>

            {/* Bandeau récap */}
            {nombreItems > 0 && (
              <div style={{ marginTop: '2rem', background: C.vert, borderRadius: '16px', padding: '1.25rem 1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', boxShadow: '0 4px 24px rgba(26,107,60,0.25)' }}>
                <div>
                  <p style={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>
                    {nombreItems} activité{nombreItems > 1 ? 's' : ''} dans votre circuit
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.8rem', margin: '2px 0 0' }}>Continuez à sélectionner ou finalisez votre circuit</p>
                </div>
                <Link to="/mon-circuit" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: C.orC, color: C.noir, fontWeight: 700, padding: '10px 22px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.88rem' }}>
                  Finaliser mon circuit <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* FORFAITS */}
        {onglet === 'forfaits' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem,4vw,2.4rem)', color: C.noir, margin: '0 0 0.4rem' }}>
                Forfaits Multi-jours
              </h2>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: C.or, fontSize: 'clamp(0.95rem,2vw,1.05rem)', margin: 0 }}>
                Programmes sur mesure — devis personnalisé sous 24h
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              {FORFAITS.map((f, i) => <ForfaitCard key={f.id} f={f} index={i} />)}
            </div>

            {/* Info bas */}
            <div style={{ background: 'white', borderRadius: '20px', padding: '2rem 2.5rem', border: `1px solid ${C.border}`, textAlign: 'center', boxShadow: '0 4px 20px rgba(28,18,8,0.06)' }}>
              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.2rem', color: C.noir, margin: '0 0 0.4rem' }}>Programme entièrement personnalisable</p>
              <p style={{ fontSize: '0.88rem', color: C.muted, margin: '0 0 1.5rem', lineHeight: 1.65 }}>
                Notre équipe finalise le programme avec vous sur WhatsApp — hébergement, dates, budget, tout s'adapte.
              </p>
              <a href="https://wa.me/+221788938254?text=Bonjour, je souhaite composer un forfait personnalisé PEGASEN221" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#22c55e', color: 'white', fontWeight: 700, padding: '12px 28px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.92rem', boxShadow: '0 4px 20px rgba(34,197,94,0.3)', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(34,197,94,0.4)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(34,197,94,0.3)' }}>
                Composer mon forfait sur WhatsApp
              </a>
            </div>
          </div>
        )}

        {/* BOKKALÉ */}
        {onglet === 'bokkale' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem,4vw,2.4rem)', color: C.noir, margin: '0 0 0.4rem' }}>
                Formule Bokkalé
              </h2>
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: C.or, fontSize: 'clamp(0.95rem,2vw,1.05rem)', margin: 0 }}>
                Réservez une place — partagez les frais avec d'autres voyageurs
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem', alignItems: 'start' }}>

              {/* C'est quoi */}
              <div style={{ background: 'white', borderRadius: '24px', overflow: 'hidden', border: `1.5px solid ${C.border}`, boxShadow: '0 4px 20px rgba(28,18,8,0.07)' }}>
                <div style={{ height: '4px', background: `linear-gradient(to right, ${C.vert}, ${C.or})` }} />
                <div style={{ padding: '2rem 1.75rem' }}>
                  <p style={{ fontSize: '0.65rem', fontWeight: 700, color: C.or, textTransform: 'uppercase', letterSpacing: '0.14em', margin: '0 0 0.6rem' }}>Le concept</p>
                  <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.45rem', color: C.noir, margin: '0 0 0.3rem', lineHeight: 1.1 }}>C'est quoi le Bokkalé ?</h3>
                  <div style={{ display: 'flex', gap: '6px', margin: '0 0 1rem' }}>
                    <div style={{ width: '28px', height: '2px', background: C.or, borderRadius: '2px' }} />
                    <div style={{ width: '10px', height: '2px', background: C.orP, borderRadius: '2px' }} />
                  </div>
                  <p style={{ color: C.muted, fontSize: '0.9rem', lineHeight: 1.8, margin: '0 0 1.5rem' }}>
                    Réservez une ou plusieurs places dans notre Kia Carnival 11 places climatisé. Les frais de transport sont partagés entre tous les passagers — même confort, prix réduit.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                    {['9 places ouvertes à la réservation', 'Même confort que la location privée', 'Idéal solo, duo ou petit groupe', 'Eau fraîche et souvenirs à bord'].map(item => (
                      <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.vert, flexShrink: 0 }} />
                        <span style={{ fontSize: '0.86rem', color: C.noir, fontWeight: 500 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Comment réserver */}
              <div>
                <div style={{ background: C.noir, borderRadius: '24px', padding: '2rem 1.75rem', marginBottom: '1.25rem', border: `1px solid rgba(255,255,255,0.05)` }}>
                  <p style={{ fontSize: '0.65rem', fontWeight: 700, color: C.or, textTransform: 'uppercase', letterSpacing: '0.14em', margin: '0 0 1.25rem' }}>Étapes</p>
                  <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.3rem', color: 'white', margin: '0 0 1.5rem', lineHeight: 1.1 }}>Comment réserver ?</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {[
                      { n: '01', titre: 'Choisissez votre destination', desc: 'Sélectionnez le site que vous souhaitez visiter' },
                      { n: '02', titre: 'Contactez-nous sur WhatsApp', desc: 'Disponibilités, horaires et détails pratiques' },
                      { n: '03', titre: 'Versez l\'acompte', desc: '25% à la réservation pour confirmer votre place' },
                      { n: '04', titre: 'Profitez du voyage', desc: 'Rejoignez le groupe le jour J — départ garanti' },
                    ].map(({ n, titre, desc }) => (
                      <div key={n} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: C.or, color: C.noir, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: '0.7rem', flexShrink: 0 }}>{n}</div>
                        <div>
                          <p style={{ fontWeight: 700, color: 'white', margin: 0, fontSize: '0.88rem' }}>{titre}</p>
                          <p style={{ fontSize: '0.77rem', color: 'rgba(255,255,255,0.45)', margin: '2px 0 0', lineHeight: 1.45 }}>{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <a href="https://wa.me/+221788938254?text=Bonjour, je suis intéressé par la formule Bokkalé PEGASEN221" target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: '#22c55e', color: 'white', fontWeight: 700, padding: '14px', borderRadius: '14px', textDecoration: 'none', fontSize: '0.95rem', boxShadow: '0 4px 20px rgba(34,197,94,0.3)', transition: 'all 0.3s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 10px 32px rgba(34,197,94,0.4)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(34,197,94,0.3)' }}>
                  Réserver une place Bokkalé
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ══ CTA FINAL ══ */}
      <div style={{ background: C.noir, padding: 'clamp(4rem,8vw,6rem) 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(to right, ${C.vert}, ${C.or}, ${C.rouge})` }} />
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 40% at 50% 100%, ${C.or}12, transparent)` }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.3)', fontSize: '1.05rem', margin: '0 0 0.4rem' }}>
            Prêt pour l'aventure ?
          </p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem,5vw,3rem)', color: 'white', margin: '0 0 0.5rem', lineHeight: 1.05 }}>
            Votre voyage au <span style={{ color: C.orC }}>Sénégal</span> commence ici
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', margin: '0 0 2.5rem' }}>
            Composez votre circuit ou laissez-nous vous proposer un programme — réponse sous 24h garantie
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/mon-circuit"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: C.orC, color: C.noir, fontWeight: 700, padding: '14px 32px', borderRadius: '12px', textDecoration: 'none', fontSize: '0.96rem', transition: 'all 0.3s', boxShadow: `0 8px 28px ${C.or}44` }}
              onMouseEnter={e => { e.currentTarget.style.background = '#FFD54F'; e.currentTarget.style.transform = 'scale(1.04) translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = C.orC; e.currentTarget.style.transform = 'none' }}>
              <ShoppingCart size={15} /> Composer mon circuit
            </Link>
            <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: 'rgba(255,255,255,0.5)', fontWeight: 600, padding: '14px 32px', borderRadius: '12px', textDecoration: 'none', fontSize: '0.96rem', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.orC; e.currentTarget.style.color = C.orC }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}>
              Devis gratuit sous 24h
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}