import { useState, useEffect, useMemo } from 'react'
import { getDocumentations, sauvegarderDocumentation } from '@/lib/pocketbase'
import { SITES_DOCUMENTABLES } from '@/lib/sitesdocumentables'

const POLES = ['Tous', ...new Set(SITES_DOCUMENTABLES.map(s => s.pole))]

const CHAMPS = [
  { key: 'periodeIdoine', label: 'Meilleure période', emoji: '📅', placeholder: 'Ex: Novembre à Juin, saison sèche', color: '#059669', bg: '#ECFDF5' },
  { key: 'tenue',         label: 'Tenue recommandée', emoji: '👕', placeholder: 'Ex: Chaussures fermées, vêtements légers', color: '#D97706', bg: '#FFFBEB' },
  { key: 'aEmporter',     label: 'À emporter',         emoji: '🎒', placeholder: 'Ex: Crème solaire, eau, appareil photo', color: '#2563EB', bg: '#EFF6FF' },
  { key: 'difficulte',    label: 'Difficulté',         emoji: '⛰️', placeholder: 'Ex: Facile, accessible à tous', color: '#7C3AED', bg: '#F5F3FF' },
  { key: 'securite',      label: 'Sécurité',           emoji: '🛟', placeholder: 'Ex: Rester sur les sentiers balisés', color: '#DC2626', bg: '#FEF2F2' },
  { key: 'notesLibres',   label: 'Autres informations', emoji: '📝', placeholder: 'Toute autre information utile...', color: '#6B7280', bg: '#F9FAFB' },
]

function champsRemplis(doc) {
  if (!doc) return 0
  return [doc.periode_idoine, doc.tenue, doc.a_emporter, doc.difficulte, doc.securite, doc.notes_libres].filter(v => v && v.trim()).length
}

// ── Mini carte résumé dans la grille ──────────────────────
function CarteSiteAdmin({ site, doc, onClick }) {
  const nb = champsRemplis(doc)
  const publie = doc?.publie !== false
  const pct = Math.round((nb / 6) * 100)

  return (
    <button onClick={onClick}
      style={{
        background: '#fff', borderRadius: '14px', border: `1.5px solid ${nb > 0 ? '#D1FAE5' : 'rgba(0,0,0,0.07)'}`,
        padding: '16px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
        display: 'flex', flexDirection: 'column', gap: '10px', transition: 'all 0.18s',
        position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>

      <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: nb === 6 ? '#10B981' : nb > 0 ? '#F59E0B' : '#E5E7EB' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '6px' }}>
        <span style={{ fontSize: '22px' }}>{site.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: '13.5px', fontWeight: 700, color: '#111827', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{site.nom_site}</p>
          <p style={{ fontSize: '11px', color: site.couleur, fontWeight: 600, margin: '1px 0 0' }}>{site.pole}</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '6px' }}>
        <div style={{ flex: 1, height: '5px', borderRadius: '9999px', background: '#F3F4F6', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: nb === 6 ? '#10B981' : '#F59E0B', borderRadius: '9999px', transition: 'width 0.3s' }} />
        </div>
        <span style={{ fontSize: '10.5px', fontWeight: 700, color: nb === 6 ? '#059669' : nb > 0 ? '#D97706' : '#9CA3AF' }}>{nb}/6</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '6px' }}>
        <span style={{ fontSize: '10.5px', fontWeight: 600, color: publie ? '#059669' : '#9CA3AF' }}>
          {nb === 0 ? 'Vide' : publie ? 'Publié' : 'Brouillon'}
        </span>
        <span style={{ fontSize: '11px', color: '#9CA3AF' }}>{nb === 0 ? 'Remplir →' : 'Modifier →'}</span>
      </div>
    </button>
  )
}

// ── Modal d'édition ────────────────────────────────────────
function ModalEdition({ site, docExistant, onClose, onSaved }) {
  const [valeurs, setValeurs] = useState({
    periodeIdoine: docExistant?.periode_idoine || '',
    tenue: docExistant?.tenue || '',
    aEmporter: docExistant?.a_emporter || '',
    difficulte: docExistant?.difficulte || '',
    securite: docExistant?.securite || '',
    notesLibres: docExistant?.notes_libres || '',
  })
  const [publie, setPublie] = useState(docExistant?.publie !== false)
  const [saving, setSaving] = useState(false)

  const set = (k, v) => setValeurs(p => ({ ...p, [k]: v }))

  async function handleSave() {
    setSaving(true)
    const res = await sauvegarderDocumentation(site.site_id, { ...valeurs, nomSite: site.nom_site, pole: site.pole, publie })
    setSaving(false)
    if (res.success) { onSaved(); onClose() }
  }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px', backdropFilter: 'blur(3px)' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: '20px', maxWidth: '640px', width: '100%', maxHeight: '88vh', overflowY: 'auto', boxShadow: '0 24px 64px rgba(0,0,0,0.25)' }}>

        {/* Header */}
        <div style={{ padding: '22px 26px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: '14px', position: 'sticky', top: 0, background: '#fff', borderRadius: '20px 20px 0 0', zIndex: 1 }}>
          <span style={{ fontSize: '30px' }}>{site.emoji}</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '17px', fontWeight: 700, color: '#111827', margin: 0 }}>{site.nom_site}</p>
            <p style={{ fontSize: '12px', color: site.couleur, fontWeight: 600, margin: '2px 0 0' }}>{site.pole}</p>
          </div>
          <button onClick={onClose} style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', background: '#F3F4F6', color: '#6B7280', cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>

        {/* Champs */}
        <div style={{ padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {CHAMPS.map(({ key, label, emoji, placeholder, color, bg }) => (
            <div key={key}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: 700, color, marginBottom: '6px' }}>
                <span>{emoji}</span> {label}
              </label>
              <textarea
                value={valeurs[key]}
                onChange={e => set(key, e.target.value)}
                placeholder={placeholder}
                rows={key === 'notesLibres' ? 3 : 2}
                style={{ width: '100%', padding: '10px 13px', borderRadius: '10px', border: `1.5px solid ${valeurs[key] ? color + '40' : '#E5E7EB'}`, background: valeurs[key] ? bg : '#fff', fontSize: '13.5px', fontFamily: 'inherit', outline: 'none', resize: 'vertical', boxSizing: 'border-box', color: '#111827', transition: 'all 0.15s' }}
                onFocus={e => { e.target.style.borderColor = color; e.target.style.background = bg }}
                onBlur={e => { if (!valeurs[key]) e.target.style.background = '#fff' }}
              />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: '18px 26px', borderTop: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', bottom: 0, background: '#fff', borderRadius: '0 0 20px 20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#374151', cursor: 'pointer', fontWeight: 500 }}>
            <input type="checkbox" checked={publie} onChange={e => setPublie(e.target.checked)} style={{ width: '16px', height: '16px' }} />
            Visible sur le site public
          </label>
          <button onClick={handleSave} disabled={saving}
            style={{ padding: '11px 26px', background: saving ? '#D1D5DB' : '#1C1208', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '13.5px', cursor: saving ? 'not-allowed' : 'pointer', fontFamily: 'inherit', transition: 'opacity 0.15s' }}
            onMouseEnter={e => { if (!saving) e.currentTarget.style.opacity = '0.85' }}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function DocumentationAdmin() {
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtrePole, setFiltrePole] = useState('Tous')
  const [recherche, setRecherche] = useState('')
  const [filtreEtat, setFiltreEtat] = useState('tous')
  const [siteOuvert, setSiteOuvert] = useState(null)

  const charger = async () => {
    setLoading(true)
    const data = await getDocumentations()
    setDocs(data)
    setLoading(false)
  }

  useEffect(() => { charger() }, [])

  const docsParSite = useMemo(() => {
    const map = {}
    docs.forEach(d => { map[d.site_id] = d })
    return map
  }, [docs])

  const sitesFiltres = useMemo(() => {
    return SITES_DOCUMENTABLES.filter(s => {
      if (filtrePole !== 'Tous' && s.pole !== filtrePole) return false
      if (recherche.trim() && !s.nom_site.toLowerCase().includes(recherche.toLowerCase())) return false
      const nb = champsRemplis(docsParSite[s.site_id])
      if (filtreEtat === 'rempli' && nb === 0) return false
      if (filtreEtat === 'vide' && nb > 0) return false
      return true
    })
  }, [filtrePole, recherche, filtreEtat, docsParSite])

  const totalSites = SITES_DOCUMENTABLES.length
  const totalRemplis = SITES_DOCUMENTABLES.filter(s => champsRemplis(docsParSite[s.site_id]) > 0).length
  const totalComplets = SITES_DOCUMENTABLES.filter(s => champsRemplis(docsParSite[s.site_id]) === 6).length

  return (
    <div>
      {/* Bandeau résumé */}
      <div style={{ background: '#1C1208', borderRadius: '16px', padding: '20px 26px', marginBottom: '18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '18px' }}>
        <div>
          <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Documentation des sites</p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', margin: '4px 0 0' }}>Cliquez sur une carte pour remplir ou modifier ses informations</p>
        </div>
        <div style={{ display: 'flex', gap: '26px' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '22px', fontWeight: 700, color: '#D4A017', margin: 0 }}>{totalRemplis}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', margin: '2px 0 0', textTransform: 'uppercase' }}>Commencées</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '22px', fontWeight: 700, color: '#10B981', margin: 0 }}>{totalComplets}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', margin: '2px 0 0', textTransform: 'uppercase' }}>Complètes</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '22px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', margin: 0 }}>{totalSites}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', margin: '2px 0 0', textTransform: 'uppercase' }}>Sites au total</p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.07)', borderRadius: '12px', padding: '12px 16px', marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
        <input
          value={recherche} onChange={e => setRecherche(e.target.value)}
          placeholder="Rechercher un site..."
          style={{ padding: '7px 13px', borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12.5px', outline: 'none', minWidth: '180px', fontFamily: 'inherit' }}
        />
        <div style={{ width: '1px', height: '18px', background: '#F3F4F6' }} />
        <select value={filtrePole} onChange={e => setFiltrePole(e.target.value)}
          style={{ padding: '7px 11px', borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12.5px', fontFamily: 'inherit', color: '#374151', cursor: 'pointer' }}>
          {POLES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <div style={{ display: 'flex', gap: '5px' }}>
          {[{ k: 'tous', l: 'Tous' }, { k: 'rempli', l: 'Remplis' }, { k: 'vide', l: 'À faire' }].map(({ k, l }) => (
            <button key={k} onClick={() => setFiltreEtat(k)}
              style={{ padding: '6px 13px', borderRadius: '7px', border: `0.5px solid ${filtreEtat === k ? '#059669' : 'rgba(0,0,0,0.08)'}`, background: filtreEtat === k ? '#ECFDF5' : '#fff', color: filtreEtat === k ? '#065F46' : '#6B7280', fontWeight: filtreEtat === k ? 600 : 400, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
              {l}
            </button>
          ))}
        </div>
        <span style={{ marginLeft: 'auto', fontSize: '11.5px', color: '#9CA3AF' }}>{sitesFiltres.length} résultat{sitesFiltres.length > 1 ? 's' : ''}</span>
      </div>

      {/* Grille de cartes */}
      {loading ? (
        <div style={{ background: '#fff', borderRadius: '12px', padding: '60px', textAlign: 'center' }}><p style={{ fontSize: '13px', color: '#9CA3AF' }}>Chargement...</p></div>
      ) : sitesFiltres.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: '12px', padding: '50px', textAlign: 'center' }}><p style={{ fontSize: '13px', color: '#9CA3AF' }}>Aucun site pour ce filtre.</p></div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '12px' }}>
          {sitesFiltres.map(site => (
            <CarteSiteAdmin key={site.site_id} site={site} doc={docsParSite[site.site_id]} onClick={() => setSiteOuvert(site)} />
          ))}
        </div>
      )}

      {/* Modal */}
      {siteOuvert && (
        <ModalEdition
          site={siteOuvert}
          docExistant={docsParSite[siteOuvert.site_id]}
          onClose={() => setSiteOuvert(null)}
          onSaved={charger}
        />
      )}
    </div>
  )
}