import { useState, useEffect, useRef } from 'react'
import {
  getAllVlogPosts, creerVlogPost, modifierVlogPost, supprimerVlogPost,
  getTemoignages, validerTemoignage, supprimerTemoignage, getMediaUrl
} from '@/lib/pocketbase'

const C = {
  or: '#C9960F', orC: '#E8B020', vert: '#1A6B3C', rouge: '#C0392B',
  noir: '#1C1208', border: '#E5E7EB', muted: '#6B7280',
}

const CATEGORIES = ['Événements', 'Coulisses', 'Actualités']
const EMOJI_PAR_CAT = { 'Événements': '🎉', 'Coulisses': '📸', 'Actualités': '📰' }

// ── Modal création/édition post ───────────────────────────
function ModalPost({ post, onClose, onSaved }) {
  const [form, setForm] = useState({
    titre: post?.titre || '',
    categorie: post?.categorie || 'Événements',
    extrait: post?.extrait || '',
    texteComplet: post?.texte_complet || '',
    tags: post?.tags || '',
    emoji: post?.emoji || '🎉',
    publie: post?.publie !== false,
  })
  const [fichier, setFichier] = useState(null)
  const [apercu, setApercu] = useState(null)
  const [saving, setSaving] = useState(false)
  const [erreur, setErreur] = useState('')
  const fileRef = useRef()

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  function handleFichier(e) {
    const f = e.target.files[0]
    if (!f) return

    // Vérification taille : max 50MB
    const MAX_MB = 50
    if (f.size > MAX_MB * 1024 * 1024) {
      setErreur(`Fichier trop volumineux (${(f.size / 1024 / 1024).toFixed(1)} MB). Maximum autorisé : ${MAX_MB} MB.`)
      e.target.value = ''
      return
    }

    setErreur('')
    setFichier(f)
    const url = URL.createObjectURL(f)
    setApercu({ url, type: f.type.startsWith('video') ? 'video' : 'image' })
  }

  async function handleSave() {
    if (!form.titre.trim() || !form.extrait.trim()) {
      setErreur('Le titre et le résumé sont obligatoires.')
      return
    }
    setSaving(true)
    setErreur('')
    const res = post?.id
      ? await modifierVlogPost(post.id, form, fichier)
      : await creerVlogPost(form, fichier)
    setSaving(false)
    if (res.success) { onSaved(); onClose() }
    else {
      const msg = res.error || ''
      if (msg.includes('400') || msg.includes('size') || msg.includes('Failed')) {
        setErreur('Échec de l\'upload. Vérifiez dans PocketBase Admin → vlog_posts → champ media : la taille max doit être ≥ 50MB et les types vidéo (video/mp4, video/webm) doivent être autorisés.')
      } else {
        setErreur(msg || 'Erreur lors de la sauvegarde.')
      }
    }
  }

  const inp = { width: '100%', padding: '10px 12px', borderRadius: '8px', border: `1px solid ${C.border}`, fontSize: '13px', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', color: '#111827' }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: '20px', maxWidth: '640px', width: '100%', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 24px 64px rgba(0,0,0,0.25)' }}>

        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: '#fff', borderRadius: '20px 20px 0 0', zIndex: 1 }}>
          <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '17px', fontWeight: 700, color: '#111827', margin: 0 }}>
            {post?.id ? 'Modifier la publication' : 'Nouvelle publication'}
          </p>
          <button onClick={onClose} style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', background: '#F3F4F6', color: '#6B7280', cursor: 'pointer', fontSize: '16px' }}>✕</button>
        </div>

        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

          {/* Catégorie + Emoji */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '5px', textTransform: 'uppercase' }}>Catégorie *</label>
              <select value={form.categorie} onChange={e => { set('categorie', e.target.value); set('emoji', EMOJI_PAR_CAT[e.target.value] || '🎉') }}
                style={{ ...inp }}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '5px', textTransform: 'uppercase' }}>Emoji</label>
              <input style={inp} value={form.emoji} onChange={e => set('emoji', e.target.value)} placeholder="🎉" />
            </div>
          </div>

          {/* Titre */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '5px', textTransform: 'uppercase' }}>Titre *</label>
            <input style={inp} value={form.titre} onChange={e => set('titre', e.target.value)} placeholder="Titre de la publication..." />
          </div>

          {/* Résumé */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '5px', textTransform: 'uppercase' }}>Résumé * (affiché sur la carte)</label>
            <textarea style={{ ...inp, resize: 'vertical' }} rows={3} value={form.extrait} onChange={e => set('extrait', e.target.value)} placeholder="Court résumé visible sur la carte..." />
          </div>

          {/* Texte complet */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '5px', textTransform: 'uppercase' }}>Texte complet (optionnel)</label>
            <textarea style={{ ...inp, resize: 'vertical' }} rows={5} value={form.texteComplet} onChange={e => set('texteComplet', e.target.value)} placeholder="Contenu détaillé affiché dans la modale..." />
          </div>

          {/* Tags */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '5px', textTransform: 'uppercase' }}>Tags (séparés par des virgules)</label>
            <input style={inp} value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="Ex: Culture, Mbour, Tradition" />
          </div>

          {/* Upload média */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: C.muted, marginBottom: '8px', textTransform: 'uppercase' }}>
              Photo ou vidéo {post?.media && '(laisser vide pour garder l\'existant)'}
            </label>
            <div onClick={() => fileRef.current?.click()}
              style={{ border: `2px dashed ${C.border}`, borderRadius: '12px', padding: '20px', textAlign: 'center', cursor: 'pointer', background: '#FAFAFA', transition: 'border-color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.or}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              {apercu ? (
                apercu.type === 'video'
                  ? <video src={apercu.url} style={{ maxHeight: '160px', borderRadius: '8px' }} controls />
                  : <img src={apercu.url} style={{ maxHeight: '160px', borderRadius: '8px', maxWidth: '100%' }} alt="aperçu" />
              ) : post?.media ? (
                <p style={{ fontSize: '13px', color: C.muted, margin: 0 }}>✓ Média existant — cliquer pour remplacer</p>
              ) : (
                <>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: '#374151', margin: '0 0 4px' }}>Cliquer pour choisir un fichier</p>
                  <p style={{ fontSize: '11px', color: C.muted, margin: 0 }}>Image ou vidéo (JPG, PNG, MP4, MOV...)</p>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleFichier} style={{ display: 'none' }} />
          </div>

          {/* Publié */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '12px 14px', background: form.publie ? '#ECFDF5' : '#F9FAFB', borderRadius: '10px', border: `1px solid ${form.publie ? '#A7F3D0' : C.border}`, transition: 'all 0.2s' }}>
            <input type="checkbox" checked={form.publie} onChange={e => set('publie', e.target.checked)} style={{ width: '16px', height: '16px' }} />
            <span style={{ fontSize: '13px', fontWeight: 600, color: form.publie ? '#065F46' : C.muted }}>
              {form.publie ? '✓ Publié — visible sur le site' : 'Brouillon — non visible'}
            </span>
          </label>

          {erreur && <p style={{ fontSize: '12px', color: '#991B1B', background: '#FEF2F2', padding: '10px 12px', borderRadius: '8px', margin: 0 }}>{erreur}</p>}
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #F3F4F6', display: 'flex', justifyContent: 'flex-end', gap: '10px', position: 'sticky', bottom: 0, background: '#fff', borderRadius: '0 0 20px 20px' }}>
          <button onClick={onClose} style={{ padding: '10px 20px', borderRadius: '9px', border: `1px solid ${C.border}`, background: '#fff', color: C.muted, cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit' }}>Annuler</button>
          <button onClick={handleSave} disabled={saving}
            style={{ padding: '10px 24px', borderRadius: '9px', border: 'none', background: saving ? '#D1D5DB' : C.noir, color: saving ? '#fff' : C.orC, fontWeight: 700, fontSize: '13px', cursor: saving ? 'not-allowed' : 'pointer', fontFamily: 'inherit' }}>
            {saving ? 'Enregistrement...' : post?.id ? 'Modifier' : 'Publier'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Section Publications (Événements / Coulisses / Actualités) ────────────
function SectionPublications() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtreCat, setFiltreCat] = useState('Tous')
  const [modalPost, setModalPost] = useState(null) // null | 'new' | post object
  const [confirmerSup, setConfirmerSup] = useState(null)

  const charger = async () => {
    setLoading(true)
    const data = await getAllVlogPosts()
    setPosts(data)
    setLoading(false)
  }

  useEffect(() => { charger() }, [])

  const filtres = filtreCat === 'Tous' ? posts : posts.filter(p => p.categorie === filtreCat)
  const total = posts.length
  const publiés = posts.filter(p => p.publie).length

  async function handleSupprimer(id) {
    await supprimerVlogPost(id)
    setConfirmerSup(null)
    charger()
  }

  return (
    <div>
      {/* Bandeau */}
      <div style={{ background: C.noir, borderRadius: '14px', padding: '18px 22px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '18px', fontWeight: 700, color: '#fff', margin: 0 }}>Événements · Coulisses · Actualités</p>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.45)', margin: '3px 0 0' }}>Publications visibles sur la page Vlog</p>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '20px', fontWeight: 700, color: C.orC, margin: 0 }}>{publiés}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', margin: '2px 0 0', textTransform: 'uppercase' }}>Publiés</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '20px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', margin: 0 }}>{total}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', margin: '2px 0 0', textTransform: 'uppercase' }}>Total</p>
          </div>
          <button onClick={() => setModalPost('new')}
            style={{ padding: '10px 20px', background: C.orC, color: C.noir, border: 'none', borderRadius: '9px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>
            + Nouvelle publication
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {['Tous', ...CATEGORIES].map(cat => (
          <button key={cat} onClick={() => setFiltreCat(cat)}
            style={{ padding: '5px 14px', borderRadius: '7px', border: `0.5px solid ${filtreCat === cat ? C.noir : 'rgba(0,0,0,0.08)'}`, background: filtreCat === cat ? C.noir : '#fff', color: filtreCat === cat ? '#fff' : C.muted, fontWeight: filtreCat === cat ? 600 : 400, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grille */}
      {loading ? (
        <div style={{ background: '#fff', borderRadius: '10px', padding: '40px', textAlign: 'center' }}><p style={{ color: C.muted, fontSize: '13px' }}>Chargement...</p></div>
      ) : filtres.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: '10px', padding: '40px', textAlign: 'center' }}>
          <p style={{ color: C.muted, fontSize: '13px' }}>Aucune publication. Cliquez sur "+ Nouvelle publication" pour commencer.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
          {filtres.map(post => {
            const mediaUrl = getMediaUrl(post)
            const isVideo = post.media && (post.media.endsWith('.mp4') || post.media.endsWith('.mov') || post.media.endsWith('.webm'))
            return (
              <div key={post.id} style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', border: `1px solid ${post.publie ? '#D1FAE5' : 'rgba(0,0,0,0.07)'}`, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                {/* Aperçu média */}
                <div style={{ position: 'relative', height: '160px', background: '#F3F4F6', overflow: 'hidden' }}>
                  {mediaUrl ? (
                    isVideo
                      ? <video src={mediaUrl} style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#000' }} muted playsInline />
                      : <img src={mediaUrl} alt={post.titre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                      {post.emoji || EMOJI_PAR_CAT[post.categorie] || '📰'}
                    </div>
                  )}
                  <span style={{ position: 'absolute', top: '10px', left: '10px', background: post.publie ? '#059669' : '#9CA3AF', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px' }}>
                    {post.publie ? 'Publié' : 'Brouillon'}
                  </span>
                  <span style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', color: '#fff', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px' }}>
                    {post.categorie}
                  </span>
                </div>
                <div style={{ padding: '12px 14px' }}>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#111827', margin: '0 0 4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.titre}</p>
                  <p style={{ fontSize: '11px', color: C.muted, margin: '0 0 10px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5 }}>{post.extrait}</p>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => setModalPost(post)}
                      style={{ flex: 1, padding: '7px', borderRadius: '7px', border: `1px solid ${C.border}`, background: '#fff', color: '#374151', fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                      Modifier
                    </button>
                    <button onClick={() => setConfirmerSup(post.id)}
                      style={{ padding: '7px 12px', borderRadius: '7px', border: '1px solid #FECACA', background: '#fff', color: '#991B1B', fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal création/édition */}
      {modalPost && (
        <ModalPost
          post={modalPost === 'new' ? null : modalPost}
          onClose={() => setModalPost(null)}
          onSaved={charger}
        />
      )}

      {/* Confirmation suppression */}
      {confirmerSup && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', maxWidth: '380px', width: '100%', textAlign: 'center' }}>
            <p style={{ fontWeight: 700, fontSize: '15px', color: '#111827', margin: '0 0 8px' }}>Supprimer cette publication ?</p>
            <p style={{ fontSize: '13px', color: C.muted, margin: '0 0 20px' }}>Cette action est irréversible.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button onClick={() => setConfirmerSup(null)} style={{ padding: '10px 22px', borderRadius: '8px', border: `1px solid ${C.border}`, background: '#fff', cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit' }}>Annuler</button>
              <button onClick={() => handleSupprimer(confirmerSup)} style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: '#EF4444', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit' }}>Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Section Témoignages ───────────────────────────────────
function SectionTemoignages() {
  const [temoignages, setTemoignages] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtreVal, setFiltreVal] = useState('tous') // tous | valide | attente

  const charger = async () => {
    setLoading(true)
    const data = await getTemoignages(false) // tous, même non validés
    setTemoignages(data)
    setLoading(false)
  }

  useEffect(() => { charger() }, [])

  const filtres = temoignages.filter(t => {
    if (filtreVal === 'valide') return t.valide === true
    if (filtreVal === 'attente') return !t.valide
    return true
  })

  const enAttente = temoignages.filter(t => !t.valide).length

  return (
    <div>
      {/* Bandeau */}
      <div style={{ background: '#1E40AF', borderRadius: '14px', padding: '18px 22px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '18px', fontWeight: 700, color: '#fff', margin: 0 }}>Témoignages clients</p>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', margin: '3px 0 0' }}>Soumis par les clients — à valider avant publication</p>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          {enAttente > 0 && (
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '20px', fontWeight: 700, color: '#FCD34D', margin: 0 }}>{enAttente}</p>
              <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', margin: '2px 0 0', textTransform: 'uppercase' }}>En attente</p>
            </div>
          )}
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: '"Playfair Display",serif', fontSize: '20px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', margin: 0 }}>{temoignages.length}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', margin: '2px 0 0', textTransform: 'uppercase' }}>Total</p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '14px' }}>
        {[{ k: 'tous', l: 'Tous' }, { k: 'attente', l: `En attente (${enAttente})` }, { k: 'valide', l: 'Validés' }].map(({ k, l }) => (
          <button key={k} onClick={() => setFiltreVal(k)}
            style={{ padding: '5px 14px', borderRadius: '7px', border: `0.5px solid ${filtreVal === k ? '#1E40AF' : 'rgba(0,0,0,0.08)'}`, background: filtreVal === k ? '#EFF6FF' : '#fff', color: filtreVal === k ? '#1E40AF' : C.muted, fontWeight: filtreVal === k ? 600 : 400, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
            {l}
          </button>
        ))}
      </div>

      {/* Liste */}
      {loading ? (
        <div style={{ background: '#fff', borderRadius: '10px', padding: '40px', textAlign: 'center' }}><p style={{ color: C.muted, fontSize: '13px' }}>Chargement...</p></div>
      ) : filtres.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: '10px', padding: '40px', textAlign: 'center' }}><p style={{ color: C.muted, fontSize: '13px' }}>Aucun témoignage pour ce filtre.</p></div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filtres.map(t => (
            <div key={t.id} style={{ background: '#fff', borderRadius: '12px', padding: '16px 18px', border: `1px solid ${t.valide ? '#D1FAE5' : '#FEF3C7'}`, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '10px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>{t.prenom} {t.nom}</span>
                    {t.pays && <span style={{ fontSize: '11px', color: C.muted }}>— {t.pays}</span>}
                    {t.excursion && <span style={{ fontSize: '10px', color: '#2563EB', background: '#EFF6FF', padding: '2px 7px', borderRadius: '4px' }}>{t.excursion}</span>}
                  </div>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ fontSize: '13px', color: i < t.etoiles ? '#F59E0B' : '#E5E7EB' }}>★</span>
                    ))}
                  </div>
                </div>
                <span style={{ fontSize: '10px', fontWeight: 700, color: t.valide ? '#065F46' : '#92400E', background: t.valide ? '#ECFDF5' : '#FEF3C7', padding: '3px 10px', borderRadius: '5px', flexShrink: 0 }}>
                  {t.valide ? 'Publié' : 'En attente'}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#374151', lineHeight: 1.6, margin: '0 0 12px', fontStyle: 'italic' }}>"{t.texte}"</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {!t.valide && (
                  <button onClick={async () => { await validerTemoignage(t.id, true); charger() }}
                    style={{ padding: '6px 16px', borderRadius: '7px', border: 'none', background: '#059669', color: '#fff', fontWeight: 700, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                    ✓ Valider et publier
                  </button>
                )}
                {t.valide && (
                  <button onClick={async () => { await validerTemoignage(t.id, false); charger() }}
                    style={{ padding: '6px 16px', borderRadius: '7px', border: `1px solid ${C.border}`, background: '#fff', color: C.muted, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                    Dépublier
                  </button>
                )}
                <button onClick={async () => { if (window.confirm('Supprimer ce témoignage ?')) { await supprimerTemoignage(t.id); charger() } }}
                  style={{ padding: '6px 14px', borderRadius: '7px', border: '1px solid #FECACA', background: '#fff', color: '#991B1B', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Composant principal ───────────────────────────────────
export default function VlogAdmin() {
  const [onglet, setOnglet] = useState('publications')

  return (
    <div>
      {/* Onglets internes */}
      <div style={{ display: 'flex', gap: '4px', background: '#F3F4F6', borderRadius: '10px', padding: '4px', marginBottom: '18px', width: 'fit-content' }}>
        {[
          { id: 'publications', label: 'Publications' },
          { id: 'temoignages', label: 'Témoignages' },
        ].map(({ id, label }) => (
          <button key={id} onClick={() => setOnglet(id)}
            style={{ padding: '7px 18px', borderRadius: '7px', border: 'none', background: onglet === id ? '#fff' : 'transparent', color: onglet === id ? '#111827' : C.muted, fontWeight: onglet === id ? 600 : 400, fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s', boxShadow: onglet === id ? '0 1px 4px rgba(0,0,0,0.08)' : 'none' }}>
            {label}
          </button>
        ))}
      </div>

      {onglet === 'publications' && <SectionPublications />}
      {onglet === 'temoignages' && <SectionTemoignages />}
    </div>
  )
}