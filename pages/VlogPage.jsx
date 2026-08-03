import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Calendar, Tag, Play, Star, Camera, X } from 'lucide-react'
import PageHero from '@/components/ui/PageHero'
import CtaSection from '@/components/ui/CtaSection'
import useScrollReveal from '@/hooks/useScrollReveal'
import { getVlogPosts, getTemoignages, soumettreTemoingage, getMediaUrl } from '@/lib/pocketbase'

const C = { or: '#D4A017', orClair: '#F0C040', vert: '#1A6B3C', rouge: '#C0392B', noirChaud: '#1C1208', sable: '#FDF3E3' }
const CATEGORIES = ['Tous', 'Événements', 'Témoignages', 'Coulisses', 'Actualités']

const COULEUR_CAT = {
  'Événements': C.rouge,
  'Coulisses': C.or,
  'Actualités': C.vert,
  'Témoignages': '#8B5CF6',
}

// ── Convertir un post PocketBase en format article ─────────
function postToArticle(post) {
  const mediaUrl = getMediaUrl(post)
  const isVideo = post.media && (post.media.endsWith('.mp4') || post.media.endsWith('.mov') || post.media.endsWith('.webm'))
  return {
    id: post.id,
    titre: post.titre,
    categorie: post.categorie,
    date: new Date(post.created).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
    image: isVideo ? null : mediaUrl,
    video: isVideo ? mediaUrl : null,
    extrait: post.extrait,
    texteComplet: post.texte_complet || post.extrait,
    tags: post.tags ? post.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    couleur: COULEUR_CAT[post.categorie] || C.or,
    emoji: post.emoji || '📰',
    avis: null,
    lien: null,
    dynamique: true,
  }
}

// ── Témoignage → format article ────────────────────────────
function temoToArticle(t) {
  return {
    id: `t-${t.id}`,
    titre: `${t.prenom} ${t.nom} — ${t.excursion || 'Excursion'}`,
    categorie: 'Témoignages',
    date: new Date(t.created).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
    image: null,
    extrait: t.texte,
    texteComplet: t.texte,
    tags: [t.excursion || 'Témoignage', t.pays || ''].filter(Boolean),
    couleur: '#8B5CF6',
    emoji: '⭐',
    avis: t.etoiles || 5,
    lien: null,
  }
}

// ── Modale article ──────────────────────────────────────────
function ArticleModal({ article, onClose }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [progression, setProgression] = useState(0)
  const [volume, setVolume] = useState(1)
  const [duree, setDuree] = useState(0)
  const [tempsActuel, setTempsActuel] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) }
    else { v.pause(); setPlaying(false) }
  }

  function handleTimeUpdate() {
    const v = videoRef.current
    if (!v || !v.duration) return
    setTempsActuel(v.currentTime)
    setProgression((v.currentTime / v.duration) * 100)
  }

  function handleSeek(e) {
    const v = videoRef.current
    if (!v) return
    const pct = e.target.value / 100
    v.currentTime = pct * v.duration
    setProgression(e.target.value)
  }

  function handleVolume(e) {
    const v = videoRef.current
    const val = parseFloat(e.target.value)
    if (v) v.volume = val
    setVolume(val)
  }

  function avancer(sec) {
    const v = videoRef.current
    if (v) v.currentTime = Math.min(v.duration, v.currentTime + sec)
  }

  function reculer(sec) {
    const v = videoRef.current
    if (v) v.currentTime = Math.max(0, v.currentTime - sec)
  }

  function fmtTime(s) {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, overflowY: 'auto', padding: '2rem 1rem' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ maxWidth: '720px', margin: '0 auto', background: 'white', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>

        {/* Zone média */}
        <div style={{ position: 'relative', background: '#000' }}>
          {article.video ? (
            <>
              {/* Vidéo sans contrôles natifs */}
              <video
                ref={videoRef}
                src={article.video}
                style={{ width: '100%', maxHeight: '60vh', display: 'block' }}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={e => setDuree(e.target.duration)}
                onEnded={() => setPlaying(false)}
                onClick={togglePlay}
                playsInline
              />

              {/* Overlay bouton play central si pas en lecture */}
              {!playing && (
                <div onClick={togglePlay}
                  style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(255,255,255,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.4)', transition: 'transform 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                    <Play size={28} color="#1C1208" fill="#1C1208" style={{ marginLeft: '4px' }} />
                  </div>
                </div>
              )}

              {/* Barre de contrôles custom */}
              <div style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)', padding: '1.5rem 1rem 0.75rem', position: 'absolute', bottom: 0, left: 0, right: 0 }}>
                {/* Barre de progression */}
                <input type="range" min="0" max="100" value={progression}
                  onChange={handleSeek}
                  style={{ width: '100%', height: '4px', cursor: 'pointer', accentColor: C.or, marginBottom: '8px', display: 'block' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {/* Reculer 10s */}
                  <button onClick={() => reculer(10)}
                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: 700, padding: '4px 6px', borderRadius: '5px' }}>
                    ↩ 10s
                  </button>

                  {/* Play/Pause */}
                  <button onClick={togglePlay}
                    style={{ width: '36px', height: '36px', borderRadius: '50%', background: C.or, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {playing
                      ? <span style={{ color: '#1C1208', fontWeight: 900, fontSize: '14px' }}>⏸</span>
                      : <Play size={14} color="#1C1208" fill="#1C1208" style={{ marginLeft: '2px' }} />
                    }
                  </button>

                  {/* Avancer 10s */}
                  <button onClick={() => avancer(10)}
                    style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '11px', fontWeight: 700, padding: '4px 6px', borderRadius: '5px' }}>
                    10s ↪
                  </button>

                  {/* Temps */}
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', flex: 1 }}>
                    {fmtTime(tempsActuel)} / {fmtTime(duree)}
                  </span>

                  {/* Volume */}
                  <span style={{ color: 'white', fontSize: '14px' }}>{volume === 0 ? '🔇' : '🔊'}</span>
                  <input type="range" min="0" max="1" step="0.05" value={volume}
                    onChange={handleVolume}
                    style={{ width: '70px', cursor: 'pointer', accentColor: C.or }} />
                </div>
              </div>
            </>
          ) : article.image ? (
            <img src={article.image} alt={article.titre} style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div style={{ width: '100%', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', background: `${article.couleur}22` }}>
              {article.emoji}
            </div>
          )}

          {/* Dégradé titre seulement pour les images */}
          {!article.video && (
            <>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent 60%)', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
                <span style={{ background: article.couleur, color: 'white', fontSize: '0.72rem', fontWeight: 700, padding: '4px 12px', borderRadius: '9999px', display: 'inline-block', marginBottom: '8px' }}>
                  {article.emoji} {article.categorie}
                </span>
                <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', color: 'white', margin: 0, lineHeight: 1.2 }}>{article.titre}</h2>
              </div>
            </>
          )}

          {/* Bouton fermer */}
          <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', width: '40px', height: '40px', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '50%', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ padding: '2rem' }}>
          {article.video && (
            <div style={{ marginBottom: '1rem' }}>
              <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: '#111', margin: 0 }}>{article.titre}</h2>
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#888', fontSize: '0.82rem' }}>
              <Calendar size={13} />{article.date}
            </div>
            {article.avis && (
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(article.avis)].map((_, i) => <Star key={i} size={13} color={C.or} fill={C.or} />)}
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {article.tags.map(t => <span key={t} style={{ fontSize: '0.68rem', background: `${article.couleur}15`, color: article.couleur, padding: '2px 8px', borderRadius: '9999px', fontWeight: 600 }}>#{t}</span>)}
            </div>
          </div>
          <p style={{ color: '#444', fontSize: '0.95rem', lineHeight: 1.9, marginBottom: '1.5rem' }}>{article.texteComplet || article.extrait}</p>
          <p style={{ color: '#666', fontSize: '0.88rem', lineHeight: 1.85, fontStyle: 'italic', borderLeft: `3px solid ${article.couleur}`, paddingLeft: '1rem', marginBottom: '2rem' }}>
            Rejoignez-nous pour vivre ces moments uniques au Sénégal. Chaque excursion avec PEGASEN221 est une histoire à raconter.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '1.5rem', borderTop: '1px solid #f0e8d8' }}>
            <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: '#22c55e', color: 'white', fontWeight: 700, padding: '12px 20px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.9rem' }}>
              <Phone size={15} /> Réserver
            </a>
            {article.lien && (
              <Link to={article.lien} onClick={onClose}
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: `2px solid ${article.couleur}`, color: article.couleur, fontWeight: 600, padding: '12px 20px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.9rem', background: 'transparent' }}>
                En savoir plus <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Formulaire témoignage ───────────────────────────────────
function FormulaireTemoignage() {
  const [form, setForm] = useState({ prenom: '', nom: '', pays: '', etoiles: 5, excursion: '', texte: '' })
  const [envoi, setEnvoi] = useState(false)
  const [envoye, setEnvoye] = useState(false)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const valide = form.prenom.trim() && form.texte.trim() && form.texte.length >= 20

  async function soumettre() {
    if (!valide || envoi) return
    setEnvoi(true)
    await soumettreTemoingage(form)
    setEnvoi(false)
    setEnvoye(true)
  }

  const inp = { width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1.5px solid #E8DDD0', fontSize: '0.88rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', color: '#1C1208', transition: 'border-color 0.2s' }

  if (envoye) return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🙏</div>
      <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.3rem', color: C.noirChaud, margin: '0 0 0.5rem' }}>Merci pour votre témoignage !</h3>
      <p style={{ color: '#666', fontSize: '0.88rem' }}>Il sera publié après validation par notre équipe.</p>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '0.75rem' }}>
        {[['prenom','Prénom *','Jean'],['nom','Nom','Dupont'],['pays','Pays','France'],['excursion','Excursion visitée','Île de Gorée, Bandia...']].map(([k,l,ph]) => (
          <div key={k}>
            <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#7A6C5A', marginBottom:'5px', textTransform:'uppercase' }}>{l}</label>
            <input style={inp} value={form[k]} onChange={e=>set(k,e.target.value)} placeholder={ph}
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor='#E8DDD0'} />
          </div>
        ))}
      </div>

      {/* Étoiles */}
      <div>
        <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#7A6C5A', marginBottom:'8px', textTransform:'uppercase' }}>Note *</label>
        <div style={{ display:'flex', gap:'6px' }}>
          {[1,2,3,4,5].map(n => (
            <button key={n} onClick={() => set('etoiles', n)}
              style={{ fontSize:'1.6rem', background:'none', border:'none', cursor:'pointer', transition:'transform 0.15s', transform: n <= form.etoiles ? 'scale(1.15)' : 'scale(1)' }}>
              <span style={{ color: n <= form.etoiles ? C.or : '#D1D5DB' }}>★</span>
            </button>
          ))}
          <span style={{ color:'#666', fontSize:'0.82rem', alignSelf:'center', marginLeft:'4px' }}>{form.etoiles}/5</span>
        </div>
      </div>

      {/* Texte */}
      <div>
        <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:'#7A6C5A', marginBottom:'5px', textTransform:'uppercase' }}>Votre témoignage * (20 caractères minimum)</label>
        <textarea style={{ ...inp, resize:'vertical' }} rows={4} value={form.texte} onChange={e=>set('texte',e.target.value)}
          placeholder="Partagez votre expérience avec PEGASEN221..."
          onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor='#E8DDD0'} />
        <p style={{ fontSize:'0.72rem', color:'#9CA3AF', margin:'4px 0 0', textAlign:'right' }}>{form.texte.length} / min. 20</p>
      </div>

      <button onClick={soumettre} disabled={!valide||envoi}
        style={{ padding:'13px', borderRadius:'9999px', border:'none', background:!valide?'#E5E7EB':envoi?'#9CA3AF':'#22c55e', color:'white', fontWeight:700, fontSize:'0.92rem', cursor:(!valide||envoi)?'not-allowed':'pointer', fontFamily:'inherit', transition:'all 0.3s' }}>
        {envoi ? 'Envoi en cours...' : !valide ? 'Remplissez les champs obligatoires (*)' : 'Soumettre mon témoignage'}
      </button>
      <p style={{ fontSize:'0.75rem', color:'#9CA3AF', textAlign:'center', margin:0 }}>
        Votre témoignage sera vérifié par notre équipe avant publication.
      </p>
    </div>
  )
}

// ── PAGE PRINCIPALE ─────────────────────────────────────────
export default function VlogPage() {
  useScrollReveal()
  const [articleOuvert, setArticleOuvert] = useState(null)
  const [categorie, setCategorie] = useState('Tous')
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFormTemo, setShowFormTemo] = useState(false)

  useEffect(() => {
    (async () => {
      setLoading(true)
      // Charger posts et témoignages en parallèle
      const [posts, temos] = await Promise.all([
        getVlogPosts(),
        getTemoignages(true),
      ])
      const articlesPost = posts.map(postToArticle)
      const articlesTemo = temos.map(temoToArticle)
      // Mélanger et trier par date de création (plus récents en premier)
      const tous = [...articlesPost, ...articlesTemo].sort((a, b) => {
        // Les ID PocketBase sont chronologiques, on garde l'ordre du serveur
        return 0
      })
      setArticles(tous)
      setLoading(false)
    })()
  }, [])

  const filtres = categorie === 'Tous' ? articles : articles.filter(a => a.categorie === categorie)
  const vedette = articles[0]

  return (
    <div style={{ background: C.sable, minHeight: '100vh' }}>
      <PageHero tag="Actualités & témoignages" titre="Notre" orMot="Vlog" description="Événements, témoignages clients et coulisses de PEGASEN221 Excursions." />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem' }}>

        {loading ? (
          <div style={{ textAlign:'center', padding:'4rem 0', color:'#888' }}>
            <p style={{ fontSize:'1rem' }}>Chargement du Vlog...</p>
          </div>
        ) : articles.length === 0 ? (
          <div style={{ textAlign:'center', padding:'4rem 0', color:'#888' }}>
            <p style={{ fontSize:'3rem', margin:'0 0 1rem' }}>📝</p>
            <p style={{ fontSize:'1rem', fontWeight:600, color:C.noirChaud }}>Les publications arrivent bientôt !</p>
            <p style={{ fontSize:'0.88rem' }}>Notre équipe prépare les premiers articles et événements.</p>
          </div>
        ) : (
          <>
            {/* Article vedette */}
            {vedette && (
              <div className="reveal" style={{ marginBottom: '4rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                  <Star size={16} color={C.or} fill={C.or} />
                  <span style={{ color: C.or, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700 }}>À la une</span>
                </div>
                <div onClick={() => setArticleOuvert(vedette)}
                  style={{ position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', height: '420px', cursor: 'pointer', boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}
                  onMouseEnter={e => { const img = e.currentTarget.querySelector('.vimg'); const btn = e.currentTarget.querySelector('.vbtn'); if(img) img.style.transform='scale(1.05)'; if(btn) btn.style.background=C.or }}
                  onMouseLeave={e => { const img = e.currentTarget.querySelector('.vimg'); const btn = e.currentTarget.querySelector('.vbtn'); if(img) img.style.transform='scale(1)'; if(btn) btn.style.background='rgba(255,255,255,0.15)' }}>
                  {vedette.video ? (
                    <video className="vimg" src={vedette.video} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'contain', background:'#000', transition:'transform 0.6s ease' }} muted playsInline loop />
                  ) : vedette.image ? (
                    <img className="vimg" src={vedette.image} alt={vedette.titre} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.6s ease' }} />
                  ) : (
                    <div style={{ position:'absolute', inset:0, background:`${vedette.couleur}22`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'6rem' }}>{vedette.emoji}</div>
                  )}
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
                  <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'2.5rem' }}>
                    <span style={{ background:vedette.couleur, color:'white', fontSize:'0.72rem', fontWeight:700, padding:'5px 14px', borderRadius:'9999px', display:'inline-block', marginBottom:'1rem' }}>
                      {vedette.emoji} {vedette.categorie}
                    </span>
                    <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.5rem,3.5vw,2.2rem)', color:'white', margin:'0 0 0.75rem', lineHeight:1.2 }}>{vedette.titre}</h2>
                    <p style={{ color:'rgba(255,255,255,0.72)', fontSize:'0.9rem', margin:'0 0 1.5rem', maxWidth:'600px', lineHeight:1.6 }}>{vedette.extrait?.substring(0,150)}...</p>
                    <button className="vbtn"
                      style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.15)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.3)', color:'white', fontWeight:600, padding:'10px 22px', borderRadius:'9999px', cursor:'pointer', fontSize:'0.9rem', transition:'all 0.3s' }}>
                      <Play size={14} fill="white" /> Voir l'article
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Filtres */}
            <div className="reveal" style={{ display:'flex', flexWrap:'wrap', gap:'0.75rem', marginBottom:'2.5rem', alignItems:'center' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'6px', color:'#888', fontSize:'0.85rem', marginRight:'0.5rem' }}>
                <Camera size={14} /> Filtrer :
              </div>
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setCategorie(cat)}
                  style={{ padding:'7px 18px', borderRadius:'9999px', border:`2px solid ${categorie===cat?C.or:'#e8d8b8'}`, background:categorie===cat?C.or:'white', color:categorie===cat?C.noirChaud:'#666', fontWeight:600, fontSize:'0.82rem', cursor:'pointer', transition:'all 0.2s' }}>
                  {cat}
                </button>
              ))}
            </div>

            {/* Grille */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap:'1.5rem', marginBottom:'4rem' }}>
              {filtres.length === 0 ? (
                <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'3rem', color:'#888' }}>
                  <p>Aucune publication dans cette catégorie pour le moment.</p>
                </div>
              ) : filtres.map((article, idx) => (
                <div key={article.id} onClick={() => setArticleOuvert(article)}
                  style={{ background:'white', borderRadius:'1.25rem', overflow:'hidden', boxShadow:'0 4px 16px rgba(0,0,0,0.08)', cursor:'pointer', transition:'all 0.35s', border:'1px solid #f0e8d8' }}
                  onMouseEnter={e => { e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,0.14)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(0,0,0,0.08)' }}>
                  <div style={{ position:'relative', height:'200px', overflow:'hidden', background:`${article.couleur}15` }}>
                    {article.video ? (
                      <video src={article.video} style={{ width:'100%', height:'100%', objectFit:'contain', background:'#000' }} muted playsInline />
                    ) : article.image ? (
                      <img src={article.image} alt={article.titre} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s' }}
                        onMouseEnter={e=>e.target.style.transform='scale(1.06)'} onMouseLeave={e=>e.target.style.transform='scale(1)'} loading="lazy" />
                    ) : (
                      <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'4rem' }}>{article.emoji}</div>
                    )}
                    <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.5), transparent 55%)' }} />
                    <span style={{ position:'absolute', top:'12px', left:'12px', background:article.couleur, color:'white', fontSize:'0.68rem', fontWeight:700, padding:'4px 10px', borderRadius:'9999px' }}>{article.emoji} {article.categorie}</span>
                    <div style={{ position:'absolute', bottom:'10px', left:'12px', display:'flex', alignItems:'center', gap:'5px', color:'rgba(255,255,255,0.8)', fontSize:'0.75rem' }}>
                      <Calendar size={11} />{article.date}
                    </div>
                  </div>
                  <div style={{ padding:'1.25rem' }}>
                    {article.avis && (
                      <div style={{ display:'flex', gap:'2px', marginBottom:'0.5rem' }}>
                        {[...Array(article.avis)].map((_,i) => <Star key={i} size={13} color={C.or} fill={C.or} />)}
                      </div>
                    )}
                    <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1rem', fontWeight:700, color:C.noirChaud, marginBottom:'0.5rem', lineHeight:1.35 }}>{article.titre}</h3>
                    <p style={{ color:'#777', fontSize:'0.82rem', lineHeight:1.6, marginBottom:'0.85rem', display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{article.extrait}</p>
                    <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginBottom:'0.75rem' }}>
                      {article.tags.map(t => <span key={t} style={{ fontSize:'0.65rem', background:`${article.couleur}12`, color:article.couleur, padding:'2px 7px', borderRadius:'9999px', fontWeight:600 }}><Tag size={8} style={{ display:'inline', marginRight:'2px' }} />{t}</span>)}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'5px', color:article.couleur, fontSize:'0.82rem', fontWeight:600 }}>
                      Lire la suite <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Section témoignage — formulaire client */}
        <div className="reveal" style={{ background:`linear-gradient(135deg,${C.noirChaud},#2a1500)`, borderRadius:'1.5rem', padding:'3rem', marginBottom:'2rem' }}>
          <div style={{ textAlign:'center', marginBottom: showFormTemo ? '2rem' : '0' }}>
            <div style={{ fontSize:'3rem', marginBottom:'1rem' }}>📸</div>
            <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.8rem', color:'white', marginBottom:'0.75rem' }}>
              Vous êtes venu avec <span style={{ color:C.or }}>PEGASEN221</span> ?
            </h3>
            <p style={{ color:'rgba(255,255,255,0.65)', fontSize:'0.95rem', lineHeight:1.7, marginBottom:'2rem', maxWidth:'500px', margin:'0 auto 2rem' }}>
              Partagez votre expérience ! Votre témoignage sera validé par notre équipe puis publié ici.
            </p>
            {!showFormTemo && (
              <button onClick={() => setShowFormTemo(true)}
                style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'#22c55e', color:'white', fontWeight:700, padding:'13px 28px', borderRadius:'9999px', border:'none', cursor:'pointer', fontSize:'0.95rem', fontFamily:'inherit' }}>
                ✍️ Laisser un témoignage
              </button>
            )}
          </div>

          {showFormTemo && (
            <div style={{ background:'white', borderRadius:'1.25rem', padding:'2rem', marginTop:'1.5rem' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.5rem' }}>
                <h4 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.2rem', color:C.noirChaud, margin:0 }}>Votre témoignage</h4>
                <button onClick={() => setShowFormTemo(false)} style={{ background:'none', border:'none', color:'#9CA3AF', cursor:'pointer', fontSize:'1.2rem' }}>✕</button>
              </div>
              <FormulaireTemoignage />
            </div>
          )}
        </div>
      </div>

      {articleOuvert && <ArticleModal article={articleOuvert} onClose={() => setArticleOuvert(null)} />}
      <CtaSection titre="Prêt pour votre" orMot="prochain voyage ?" whatsappText="Bonjour, je souhaite réserver une excursion avec PEGASEN221" />
    </div>
  )
}