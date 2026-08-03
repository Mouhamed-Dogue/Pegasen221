import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { getDocumentations } from '@/lib/pocketbase'
import { SITES_DOCUMENTABLES } from '@/lib/sitesdocumentables'

const C = {
  or: '#C9960F', orC: '#E8B020', orP: '#F5D98A',
  vert: '#1A6B3C', rouge: '#C0392B',
  noir: '#1C1208', bg: '#F5EFE5',
  card: '#FFFFFF', border: '#E8DDD0',
  muted: '#6B5B48', faint: '#A8957E',
}

const LIEUX = ['Tous', ...new Set(SITES_DOCUMENTABLES.map(s => s.pole))]

const SECTIONS = [
  { key: 'periode_idoine', label: 'Meilleure période', emoji: '🗓️', color: '#059669', bg: '#ECFDF5' },
  { key: 'tenue',          label: 'Tenue recommandée', emoji: '👕', color: '#D97706', bg: '#FFFBEB' },
  { key: 'a_emporter',     label: 'À emporter',         emoji: '🎒', color: '#2563EB', bg: '#EFF6FF' },
  { key: 'difficulte',     label: 'Difficulté',         emoji: '⛰️', color: '#7C3AED', bg: '#F5F3FF' },
  { key: 'securite',       label: 'Sécurité',           emoji: '🛟', color: '#DC2626', bg: '#FEF2F2' },
  { key: 'notes_libres',   label: 'À savoir',           emoji: '📝', color: '#475569', bg: '#F8FAFC' },
]

function aDuContenu(doc) {
  return !!(doc && (doc.periode_idoine || doc.tenue || doc.a_emporter || doc.difficulte || doc.securite || doc.notes_libres))
}

// ── Carte compacte de la grille ──────────────────────────────
function CarteSite({ site, doc, onOpen }) {
  const dispo = aDuContenu(doc)
  const sectionsRemplies = SECTIONS.filter(s => doc && doc[s.key] && doc[s.key].trim())
  const [hov, setHov] = useState(false)

  return (
    <button
      onClick={() => dispo && onOpen(site, doc)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.card, borderRadius: '20px', overflow: 'hidden', border: 'none',
        boxShadow: hov && dispo ? '0 20px 48px rgba(28,18,8,0.18)' : '0 4px 18px rgba(28,18,8,0.08)',
        cursor: dispo ? 'pointer' : 'default',
        textAlign: 'left', fontFamily: 'inherit', padding: 0,
        transform: hov && dispo ? 'translateY(-6px)' : 'none',
        transition: 'all 0.32s cubic-bezier(0.16,1,0.3,1)',
        display: 'flex', flexDirection: 'column',
      }}>

      {/* Image */}
      <div style={{ position: 'relative', height: '178px', overflow: 'hidden', flexShrink: 0 }}>
        <img src={site.image} alt={site.nom_site}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease', transform: hov ? 'scale(1.07)' : 'scale(1)' }} loading="lazy" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,4,0,0.85) 0%, rgba(8,4,0,0.05) 60%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: site.couleur }} />

        {dispo ? (
          <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(255,255,255,0.95)', color: site.couleur, fontSize: '10.5px', fontWeight: 800, padding: '4px 11px', borderRadius: '9999px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
            {sectionsRemplies.length} info{sectionsRemplies.length > 1 ? 's' : ''}
          </span>
        ) : (
          <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.4)', color: 'rgba(255,255,255,0.75)', fontSize: '10px', fontWeight: 600, padding: '4px 11px', borderRadius: '9999px', backdropFilter: 'blur(4px)' }}>
            Bientôt
          </span>
        )}

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 16px 13px' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', fontSize: '0.74rem', margin: '0 0 2px' }}>{site.pole}</p>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.18rem', fontWeight: 700, color: 'white', margin: 0, lineHeight: 1.15, textShadow: '0 2px 10px rgba(0,0,0,0.45)' }}>
            {site.emoji} {site.nom_site}
          </h3>
        </div>
      </div>

      {/* Bandeau pills + CTA */}
      <div style={{ padding: '13px 15px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
        {dispo ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {sectionsRemplies.slice(0, 4).map(s => (
                <span key={s.key} style={{ fontSize: '0.68rem', fontWeight: 700, color: s.color, background: s.bg, padding: '3px 9px', borderRadius: '9999px' }}>
                  {s.emoji} {s.label}
                </span>
              ))}
              {sectionsRemplies.length > 4 && (
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: C.faint, background: '#F3F0E8', padding: '3px 9px', borderRadius: '9999px' }}>
                  +{sectionsRemplies.length - 4}
                </span>
              )}
            </div>
            <span style={{ marginTop: 'auto', fontSize: '0.78rem', fontWeight: 700, color: site.couleur, display: 'flex', alignItems: 'center', gap: '5px' }}>
              Voir le guide complet <span style={{ transition: 'transform 0.25s', transform: hov ? 'translateX(3px)' : 'none', display: 'inline-block' }}>→</span>
            </span>
          </>
        ) : (
          <p style={{ fontSize: '0.78rem', color: C.faint, fontStyle: 'italic', margin: 0 }}>
            Informations pratiques en préparation pour ce site.
          </p>
        )}
      </div>
    </button>
  )
}

// ── Modale détail — fenêtre élégante ──────────────────────────
function ModaleDetail({ site, doc, onClose }) {
  const sections = SECTIONS.filter(s => doc && doc[s.key] && doc[s.key].trim())

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <div onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(10,6,0,0.62)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(12px, 4vw, 32px)', animation: 'fadeIn 0.25s ease' }}>

      <div onClick={e => e.stopPropagation()}
        style={{ background: C.card, borderRadius: '24px', maxWidth: '600px', width: '100%', maxHeight: '85vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 30px 80px rgba(0,0,0,0.4)', animation: 'slideUp 0.3s cubic-bezier(0.16,1,0.3,1)' }}>

        {/* Image header avec titre */}
        <div style={{ position: 'relative', height: '190px', flexShrink: 0, overflow: 'hidden' }}>
          <img src={site.image} alt={site.nom_site} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,4,0,0.9) 0%, rgba(8,4,0,0.15) 55%, rgba(8,4,0,0.25) 100%)' }} />
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: site.couleur }} />

          <button onClick={onClose}
            style={{ position: 'absolute', top: '14px', right: '14px', width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.4)'}>
            <X size={16} />
          </button>

          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 22px 16px' }}>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', margin: '0 0 3px' }}>{site.pole}</p>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.4rem, 4vw, 1.7rem)', fontWeight: 700, color: 'white', margin: 0, lineHeight: 1.1, textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
              {site.emoji} {site.nom_site}
            </h2>
          </div>
        </div>

        {/* Contenu scrollable */}
        <div style={{ overflowY: 'auto', padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {sections.map(s => (
            <div key={s.key} style={{ background: s.bg, borderRadius: '14px', padding: '0.9rem 1.05rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.95rem' }}>{s.emoji}</span>
                <p style={{ fontSize: '0.68rem', fontWeight: 800, color: s.color, textTransform: 'uppercase', letterSpacing: '0.07em', margin: 0 }}>{s.label}</p>
              </div>
              <p style={{ fontSize: '0.88rem', color: C.noir, margin: 0, lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>{doc[s.key]}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px) scale(0.97) } to { opacity: 1; transform: translateY(0) scale(1) } }
      `}</style>
    </div>
  )
}

export default function DocumentationPage() {
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtreLieu, setFiltreLieu] = useState('Tous')
  const [recherche, setRecherche] = useState('')
  const [modale, setModale] = useState(null)
  const [searchParams] = useSearchParams()
  const siteCible = searchParams.get('site')

  useEffect(() => {
    (async () => {
      const data = await getDocumentations()
      setDocs(data.filter(d => d.publie !== false))
      setLoading(false)
    })()
  }, [])

  const docsParSite = useMemo(() => {
    const map = {}
    docs.forEach(d => { map[d.site_id] = d })
    return map
  }, [docs])

  // Ouvre directement la modale si on arrive avec ?site=xxx
  useEffect(() => {
    if (!siteCible || loading) return
    const site = SITES_DOCUMENTABLES.find(s => s.site_id === siteCible)
    const doc = docsParSite[siteCible]
    if (site && aDuContenu(doc)) setModale({ site, doc })
  }, [siteCible, loading, docsParSite])

  const sitesFiltres = useMemo(() => {
    return SITES_DOCUMENTABLES.filter(s => {
      if (filtreLieu !== 'Tous' && s.pole !== filtreLieu) return false
      if (recherche.trim() && !s.nom_site.toLowerCase().includes(recherche.toLowerCase())) return false
      return true
    })
  }, [filtreLieu, recherche])

  const sitesTries = useMemo(() => {
    return [...sitesFiltres].sort((a, b) => {
      const da = aDuContenu(docsParSite[a.site_id]) ? 1 : 0
      const db = aDuContenu(docsParSite[b.site_id]) ? 1 : 0
      return db - da
    })
  }, [sitesFiltres, docsParSite])

  const nbAvecContenu = sitesFiltres.filter(s => aDuContenu(docsParSite[s.site_id])).length

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>

      {/* HERO */}
      <div style={{ background: `linear-gradient(155deg, ${C.noir} 0%, #2a1500 100%)`, padding: 'clamp(7rem,13vw,9rem) 1.5rem 4.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />
        <div style={{ position: 'absolute', top: '12%', right: '8%', width: '240px', height: '240px', borderRadius: '50%', border: `1px solid ${C.or}14`, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '4%', width: '140px', height: '140px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', fontSize: '1.05rem', margin: '0 0 0.6rem' }}>
          Tout pour bien préparer votre voyage
        </p>
        <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.6rem, 6.5vw, 4.4rem)', color: 'white', margin: '0 0 0.85rem', lineHeight: 1.05, letterSpacing: '-0.01em' }}>
          Guide de <span style={{ color: C.orC }}>voyage</span>
        </h1>
        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1rem, 2.2vw, 1.3rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.5)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.65 }}>
          Période idéale, tenue, équipement et conseils — préparez chaque excursion en toute confiance
        </p>
      </div>

      <div style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Barre de filtres flottante */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '1.1rem 1.3rem', marginTop: '-2.5rem', marginBottom: '2.5rem', boxShadow: '0 12px 40px rgba(28,18,8,0.12)', position: 'relative', zIndex: 5, display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search size={15} color={C.faint} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              value={recherche} onChange={e => setRecherche(e.target.value)}
              placeholder="Rechercher un site..."
              style={{ width: '100%', padding: '10px 14px 10px 38px', borderRadius: '9999px', border: `1px solid ${C.border}`, background: C.bg, fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
            {LIEUX.map(lieu => (
              <button key={lieu} onClick={() => setFiltreLieu(lieu)}
                style={{ padding: '8px 15px', borderRadius: '9999px', border: 'none', background: filtreLieu === lieu ? C.noir : C.bg, color: filtreLieu === lieu ? C.orC : C.muted, fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
                {lieu}
              </button>
            ))}
          </div>
        </div>

        {!loading && (
          <p style={{ fontSize: '0.84rem', color: C.faint, margin: '0 0 1.5rem', textAlign: 'center' }}>
            <strong style={{ color: C.vert }}>{nbAvecContenu}</strong> fiche{nbAvecContenu > 1 ? 's' : ''} disponible{nbAvecContenu > 1 ? 's' : ''} sur {sitesFiltres.length} site{sitesFiltres.length > 1 ? 's' : ''}
          </p>
        )}

        {/* Grille de cartes */}
        {loading ? (
          <p style={{ textAlign: 'center', color: C.faint, padding: '3rem 0' }}>Chargement des fiches...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '1.4rem', paddingBottom: '4rem' }}>
            {sitesTries.map(site => (
              <CarteSite key={site.site_id} site={site} doc={docsParSite[site.site_id]} onOpen={(s, d) => setModale({ site: s, doc: d })} />
            ))}
          </div>
        )}

        {/* CTA bas */}
        <div style={{ marginBottom: '4rem', background: 'white', borderRadius: '24px', padding: '2.5rem', textAlign: 'center', border: `1px solid ${C.border}`, boxShadow: '0 4px 24px rgba(28,18,8,0.06)' }}>
          <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem', color: C.noir, margin: '0 0 0.5rem' }}>Une question avant de partir ?</p>
          <p style={{ fontSize: '0.88rem', color: C.muted, margin: '0 0 1.5rem' }}>Notre équipe répond sous 24h sur WhatsApp.</p>
          <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#22c55e', color: 'white', fontWeight: 700, padding: '12px 28px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.9rem', boxShadow: '0 4px 20px rgba(34,197,94,0.3)' }}>
            Nous contacter
          </a>
        </div>
      </div>

      {modale && <ModaleDetail site={modale.site} doc={modale.doc} onClose={() => setModale(null)} />}
    </div>
  )
}