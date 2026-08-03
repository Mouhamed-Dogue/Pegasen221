import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { sauvegarderTransfert } from '@/lib/pocketbase'

const C = {
  or: '#C9960F', orC: '#E8B020', orP: '#F5D98A',
  vert: '#1A6B3C', rouge: '#C0392B',
  noir: '#1C1208', bg: '#F5EFE5',
  card: '#FFFFFF', border: '#E8DDD0',
  muted: '#6B5B48', faint: '#A8957E',
}

const EXCURSIONS = [
  { nom: 'Île de Gorée', lieu: 'Dakar', prix: 80.99, couleur: C.rouge, detail: 'Ferry A/R · Guide · Maison des Esclaves · UNESCO', desc: 'L\'île la plus chargée d\'histoire d\'Afrique, à 3,5 km de Dakar.' },
  { nom: 'Lac Rose', lieu: 'Dakar', prix: 80.99, couleur: '#8E44AD', detail: 'Quad · Dromadaire · Pirogue · Déjeuner inclus', desc: 'Eaux roses uniques au monde, 10x plus salées que la mer.' },
  { nom: 'Tour de Ville Dakar', lieu: 'Dakar', prix: 80.99, couleur: C.rouge, detail: 'Monument Renaissance · Sandaga · Almadies · Guide', desc: 'Monument de 52m, marché centenaire, bout du continent.' },
  { nom: 'Réserve de Bandia', lieu: 'Petite Côte', prix: 110.99, couleur: '#E67E22', detail: 'Safari 4x4 · Guide animalier · Entrée réserve', desc: 'Rhinocéros, girafes, buffles — safari à 1h de Dakar.' },
  { nom: 'Lagune de Somone', lieu: 'Petite Côte', prix: 50.99, couleur: C.vert, detail: 'Pirogue · Guide · 200 espèces d\'oiseaux', desc: 'Mangroves centenaires et oiseaux migrateurs en pirogue.' },
  { nom: 'Port de pêche de Mbour', lieu: 'Petite Côte', prix: 30.99, couleur: C.vert, detail: 'Guide local · Marché aux poissons', desc: '10 000 pêcheurs Lébous, pirogues colorées à l\'aube.' },
  { nom: 'Joal-Fadiouth', lieu: 'Delta du Saloum', prix: 40.99, couleur: '#27AE60', detail: 'Guide · Pirogue retour · Île aux coquillages', desc: 'Île entière construite sur des coquillages d\'huîtres.' },
  { nom: 'Pirogue vers Mar Lodj', lieu: 'Delta du Saloum', prix: 70.99, couleur: '#27AE60', detail: 'Pirogue · Guide · Déjeuner pieds dans l\'eau inclus', desc: 'Navigation dans les bolongs du delta classé UNESCO.' },
  { nom: 'Pont Faidherbe & Calèche', lieu: 'Saint-Louis', prix: 23.99, couleur: C.or, detail: 'Calèche guidée · Vieille ville coloniale', desc: 'Pont des ateliers Eiffel (1897), ville classée UNESCO.' },
  { nom: 'Désert de Lompoul', lieu: 'Saint-Louis', prix: 155.99, couleur: C.or, detail: 'Dromadaire · Camp nomade · Thé traditionnel', desc: 'Dunes sahariennes de 30m à quelques km de l\'Atlantique.' },
  { nom: 'Touba — Ville Sainte', lieu: 'Saint-Louis', prix: 7.99, couleur: C.or, detail: 'Guide francophone · Transport', desc: 'Grande Mosquée à 5 minarets — cœur de la confrérie Mouride.' },
  { nom: 'Cascade de Dindefelo', lieu: 'Sénégal Oriental', prix: 110.99, couleur: '#8E44AD', detail: 'Guide trek · Forêt primaire · Baignade naturelle', desc: 'Trek de 1h30 jusqu\'à une cascade de 100m en pleine jungle.' },
  { nom: 'Cap Skirring', lieu: 'Casamance', prix: 12.99, couleur: '#E67E22', detail: 'Transport · Guide local', desc: 'La plus belle plage du Sénégal — sable blanc et Atlantique.' },
  { nom: 'Roi d\'Usuy', lieu: 'Casamance', prix: 18.99, couleur: '#E67E22', detail: 'Audience royale · Interprète · Cérémonie Diola', desc: 'Cérémonie royale exclusive — percussions et danses rituelles.' },
  { nom: 'Île Caravane', lieu: 'Casamance', prix: 22.99, couleur: '#E67E22', detail: 'Pirogue · Déjeuner inclus · Plage vierge', desc: 'Île accessible uniquement en pirogue, nature préservée.' },
  { nom: 'Parc des Crocodiles', lieu: 'Casamance', prix: 12.99, couleur: '#E67E22', detail: 'Guide gardien · Village de Diembéreng', desc: 'Pacte ancestral Diola avec des crocodiles du Nil de 5m.' },
]

const TRANSPORT = [
  { dest: 'Saly / Mbour', km: 80, min: 70, max: 90 },
  { dest: 'Somone / Bandia', km: 90, min: 80, max: 100 },
  { dest: 'Joal-Fadiouth', km: 120, min: 90, max: 110 },
  { dest: 'Dakar · Gorée · Lac Rose', km: 250, min: 130, max: 160 },
  { dest: 'Saint-Louis', km: 450, min: 180, max: 220 },
  { dest: 'Désert de Lompoul', km: 380, min: 160, max: 195 },
  { dest: 'Casamance / Ziguinchor', km: 700, min: 210, max: 260 },
  { dest: 'Kédougou / Dindefelo', km: 800, min: 230, max: 280 },
]

const CONDITIONS = [
  { titre: 'Acompte', texte: '30% du total à la réservation pour confirmer votre circuit. Le solde est réglé le jour du départ, en espèces ou par virement.' },
  { titre: 'Paiement', texte: 'Espèces (euros ou FCFA), virement bancaire, Wave et Orange Money acceptés. Aucun frais supplémentaire sur aucun mode de paiement.' },
  { titre: 'Annulation', texte: 'Annulation gratuite jusqu\'à 48h avant. Entre 48h et 24h : 50% retenu. Moins de 24h ou no-show : la totalité est retenue.' },
  { titre: 'Groupes', texte: 'Tarifs dégressifs à partir de 6 personnes. Devis personnalisé envoyé sous 24h sur WhatsApp, adapté à vos dates et préférences.' },
  { titre: 'Transport', texte: 'Prix par véhicule climatisé (jusqu\'à 8 personnes), eau fraîche à bord, chauffeur professionnel. Non inclus dans les excursions sauf mention.' },
  { titre: 'Guide', texte: 'Un seul guide francophone suffit pour tout votre groupe. Son tarif est déjà compris dans le prix de l\'excursion — aucun supplément.' },
]

const LIEUX_EXCURSIONS = ['Dakar', 'Petite Côte', 'Delta du Saloum']
const LIEUX_CIRCUITS = ['Saint-Louis', 'Sénégal Oriental', 'Casamance']
const fmt = n => n.toFixed(2).replace('.', ',') + ' €'


const SENS = [
  { id: 'arrivee', label: 'Aéroport → Hôtel', desc: "Je viens d'arriver, on vient me chercher", emoji: '🛬' },
  { id: 'depart',  label: 'Hôtel → Aéroport', desc: "Je repars, on m'amène à l'aéroport", emoji: '🛫' },
  { id: 'allerretour', label: 'Aller-retour', desc: 'Arrivée ET départ', emoji: '🔄' },
]

function TransfertFormulaire() {
  const [sens, setSens] = useState('arrivee')
  const [f, setF] = useState({
    prenom:'', nom:'', telephone:'', email:'',
    dateHeure:'', numeroVol:'',
    lieuPriseEnCharge:'', lieuDepose:'',
    nbPersonnes:'1', nbBagages:'',
    dateHeureRetour:'', numeroVolRetour:'',
    notes:'',
  })
  const [envoi, setEnvoi] = useState(false)
  const [envoye, setEnvoye] = useState(false)

  const set = (k,v) => setF(p => ({...p,[k]:v}))
  const valide = f.prenom.trim() && f.nom.trim() && f.telephone.trim() && f.dateHeure.trim() && f.lieuPriseEnCharge.trim() && f.lieuDepose.trim()

  const inp = {
    width:'100%', padding:'11px 14px', borderRadius:'10px',
    border:`1.5px solid ${C.border}`, fontSize:'0.88rem',
    fontFamily:'inherit', outline:'none', boxSizing:'border-box',
    color:C.noir, background:'#fff', transition:'border-color 0.2s',
  }
  const lbl = { display:'block', fontSize:'0.72rem', fontWeight:700, color:C.muted, marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.07em' }

  async function soumettre() {
    if (!valide || envoi || envoye) return
    setEnvoi(true)
    const sensLabel = SENS.find(s=>s.id===sens)?.label || sens
    const lignes = [
      `Bonjour ! Demande de transfert PEGASEN221`,
      ``,
      `Type : ${sensLabel}`,
      `Voyageur : ${f.prenom} ${f.nom}`,
      `Téléphone : ${f.telephone}`,
      f.email && `Email : ${f.email}`,
      ``,
      `Prise en charge : ${f.lieuPriseEnCharge}`,
      `Destination : ${f.lieuDepose}`,
      `Date et heure : ${f.dateHeure ? new Date(f.dateHeure).toLocaleString('fr-FR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}) : '—'}`,
      f.numeroVol && `Numéro de vol : ${f.numeroVol}`,
      sens === 'allerretour' && f.dateHeureRetour && `Retour : ${new Date(f.dateHeureRetour).toLocaleString('fr-FR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}`,
      sens === 'allerretour' && f.numeroVolRetour && `Vol retour : ${f.numeroVolRetour}`,
      ``,
      `Personnes : ${f.nbPersonnes}`,
      f.nbBagages && `Bagages : ${f.nbBagages}`,
      f.notes && `Notes : ${f.notes}`,
    ].filter(Boolean).join('\n')

    await sauvegarderTransfert({ ...f, sens })
    setEnvoi(false)
    setEnvoye(true)
    window.open(`https://wa.me/+221788938254?text=${encodeURIComponent(lignes)}`, '_blank')
  }

  if (envoye) return (
    <div style={{ maxWidth:'480px', margin:'0 auto', background:'#F0FDF4', borderRadius:'20px', padding:'3rem 2rem', textAlign:'center', border:'2px solid #1A6B3C' }}>
      <div style={{ width:'60px', height:'60px', borderRadius:'50%', background:'#1A6B3C', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem', fontSize:'1.7rem', boxShadow:'0 4px 20px rgba(26,107,60,0.3)' }}>✓</div>
      <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.3rem', color:'#1A6B3C', margin:'0 0 0.6rem' }}>Demande envoyée !</h3>
      <p style={{ fontSize:'0.88rem', color:'#2D5A3D', lineHeight:1.65, margin:0 }}>Notre équipe vous confirmera le transfert sous <strong>24h</strong> sur WhatsApp.</p>
    </div>
  )

  return (
    <div style={{ maxWidth:'640px', margin:'0 auto' }}>
      <div style={{ textAlign:'center', marginBottom:'2rem' }}>
        <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.75rem', color:C.noir, margin:'0 0 0.5rem' }}>Transfert aéroport & hôtel</h2>
        <p style={{ color:C.muted, fontSize:'0.9rem', margin:0, lineHeight:1.65 }}>
          Nous venons vous chercher à votre arrivée ou vous ramenons à l'aéroport. Réponse et confirmation sous 24h.
        </p>
      </div>

      {/* Choix du sens */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))', gap:'0.75rem', marginBottom:'1.5rem' }}>
        {SENS.map(s => (
          <button key={s.id} onClick={() => setSens(s.id)}
            style={{ padding:'1rem', borderRadius:'14px', cursor:'pointer', fontFamily:'inherit', border:`2px solid ${sens===s.id?C.vert:C.border}`, background:sens===s.id?'#F0FDF4':C.card, textAlign:'left', transition:'all 0.2s' }}>
            <div style={{ fontSize:'1.4rem', marginBottom:'0.4rem' }}>{s.emoji}</div>
            <p style={{ fontWeight:700, fontSize:'0.84rem', color:sens===s.id?C.vert:C.noir, margin:0 }}>{s.label}</p>
            <p style={{ fontSize:'0.72rem', color:C.faint, margin:'2px 0 0' }}>{s.desc}</p>
          </button>
        ))}
      </div>

      {/* Coordonnées */}
      <div style={{ background:C.card, borderRadius:'18px', padding:'1.5rem', border:`1px solid ${C.border}`, marginBottom:'1rem' }}>
        <p style={{ fontSize:'0.68rem', fontWeight:800, color:C.or, textTransform:'uppercase', letterSpacing:'0.1em', margin:'0 0 1rem' }}>Vos coordonnées</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:'0.85rem' }}>
          {[['prenom','Prénom *','Jean'],['nom','Nom *','Dupont'],['telephone','Téléphone *','+33 6 ...'],['email','Email','jean@email.com']].map(([k,l,ph]) => (
            <div key={k}>
              <label style={lbl}>{l}</label>
              <input style={inp} value={f[k]} onChange={e=>set(k,e.target.value)} placeholder={ph}
                onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
            </div>
          ))}
        </div>
      </div>

      {/* Aller */}
      <div style={{ background:C.card, borderRadius:'18px', padding:'1.5rem', border:`1px solid ${C.border}`, marginBottom:'1rem' }}>
        <p style={{ fontSize:'0.68rem', fontWeight:800, color:C.vert, textTransform:'uppercase', letterSpacing:'0.1em', margin:'0 0 1rem' }}>
          {sens==='depart' ? 'Votre départ' : 'Votre arrivée'}
        </p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'0.85rem' }}>
          <div>
            <label style={lbl}>Lieu de prise en charge *</label>
            <input style={inp} value={f.lieuPriseEnCharge} onChange={e=>set('lieuPriseEnCharge',e.target.value)}
              placeholder={sens==='depart'?'Nom de votre hôtel':'Aéroport Blaise Diagne'}
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
          </div>
          <div>
            <label style={lbl}>Destination *</label>
            <input style={inp} value={f.lieuDepose} onChange={e=>set('lieuDepose',e.target.value)}
              placeholder={sens==='depart'?'Aéroport Blaise Diagne':'Nom de votre hôtel'}
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
          </div>
          <div>
            <label style={lbl}>Date et heure *</label>
            <input style={inp} type="datetime-local" value={f.dateHeure} onChange={e=>set('dateHeure',e.target.value)}
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
          </div>
          <div>
            <label style={lbl}>Numéro de vol</label>
            <input style={inp} value={f.numeroVol} onChange={e=>set('numeroVol',e.target.value)} placeholder="Ex: AF 718"
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
          </div>
        </div>
      </div>

      {/* Retour si aller-retour */}
      {sens === 'allerretour' && (
        <div style={{ background:C.card, borderRadius:'18px', padding:'1.5rem', border:`1.5px solid ${C.or}44`, marginBottom:'1rem' }}>
          <p style={{ fontSize:'0.68rem', fontWeight:800, color:C.or, textTransform:'uppercase', letterSpacing:'0.1em', margin:'0 0 1rem' }}>Votre retour (aéroport)</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'0.85rem' }}>
            <div>
              <label style={lbl}>Date et heure du départ</label>
              <input style={inp} type="datetime-local" value={f.dateHeureRetour} onChange={e=>set('dateHeureRetour',e.target.value)}
                onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
            </div>
            <div>
              <label style={lbl}>Numéro de vol retour</label>
              <input style={inp} value={f.numeroVolRetour} onChange={e=>set('numeroVolRetour',e.target.value)} placeholder="Ex: AF 719"
                onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
            </div>
          </div>
        </div>
      )}

      {/* Groupe + Notes */}
      <div style={{ background:C.card, borderRadius:'18px', padding:'1.5rem', border:`1px solid ${C.border}`, marginBottom:'1.5rem' }}>
        <p style={{ fontSize:'0.68rem', fontWeight:800, color:C.muted, textTransform:'uppercase', letterSpacing:'0.1em', margin:'0 0 1rem' }}>Informations complémentaires</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'0.85rem', marginBottom:'0.85rem' }}>
          <div>
            <label style={lbl}>Nombre de personnes</label>
            <input style={inp} type="number" min="1" value={f.nbPersonnes} onChange={e=>set('nbPersonnes',e.target.value)}
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
          </div>
          <div>
            <label style={lbl}>Bagages</label>
            <input style={inp} value={f.nbBagages} onChange={e=>set('nbBagages',e.target.value)} placeholder="Ex: 2 valises"
              onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
          </div>
        </div>
        <div>
          <label style={lbl}>Remarques</label>
          <textarea style={{...inp, resize:'vertical'}} rows={3} value={f.notes} onChange={e=>set('notes',e.target.value)}
            placeholder="Toute information utile..."
            onFocus={e=>e.target.style.borderColor=C.or} onBlur={e=>e.target.style.borderColor=C.border} />
        </div>
      </div>

      <button onClick={soumettre} disabled={!valide||envoi}
        style={{ width:'100%', padding:'14px', borderRadius:'9999px', border:'none', background:!valide?'#e0d8cc':envoi?C.faint:'#22c55e', color:'white', fontWeight:700, fontSize:'0.95rem', cursor:(!valide||envoi)?'not-allowed':'pointer', fontFamily:'inherit', transition:'all 0.3s' }}
        onMouseEnter={e=>{ if(valide&&!envoi) e.currentTarget.style.background='#16a34a' }}
        onMouseLeave={e=>{ if(valide&&!envoi) e.currentTarget.style.background='#22c55e' }}>
        {envoi ? 'Envoi...' : !valide ? 'Remplissez les champs obligatoires (*)' : 'Demander mon transfert sur WhatsApp'}
      </button>
    </div>
  )
}

export default function TarifsPage() {
  const [onglet, setOnglet] = useState('excursions')

  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <div style={{ position: 'relative', background: C.noir, padding: 'clamp(7rem,13vw,9rem) 1.5rem 5rem', textAlign: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />
        {/* Déco cercles */}
        <div style={{ position: 'absolute', top: '20%', right: '8%', width: '280px', height: '280px', borderRadius: '50%', border: `1px solid ${C.or}12` }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: '160px', height: '160px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)' }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.35)', fontSize: '1.1rem', margin: '0 0 0.5rem' }}>
            Transparence totale
          </p>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(3rem, 7vw, 5rem)', color: 'white', margin: '0 0 1rem', lineHeight: 1, letterSpacing: '-0.01em' }}>
            Nos <span style={{ color: C.orC }}>Tarifs</span>
          </h1>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', maxWidth: '440px', margin: '0 auto 3rem', lineHeight: 1.65 }}>
            Prix affichés en euros, sans surprise ni frais cachés — guide inclus dans chaque excursion
          </p>

          {/* Onglets */}
          <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '5px', gap: '4px', border: '1px solid rgba(255,255,255,0.07)' }}>
            {[
              { id: 'excursions', label: 'Excursions', sub: '1 jour · par personne' },
              { id: 'circuits', label: 'Circuits', sub: 'plusieurs jours' },
              { id: 'transport', label: 'Transfert', sub: 'aéroport · hôtel' },
              { id: 'conditions', label: 'Conditions', sub: 'paiement & annulation' },
            ].map(t => (
              <button key={t.id} onClick={() => setOnglet(t.id)}
                style={{
                  padding: '10px 24px', borderRadius: '11px', border: 'none',
                  background: onglet === t.id ? 'white' : 'transparent',
                  color: onglet === t.id ? C.noir : 'rgba(255,255,255,0.45)',
                  fontWeight: onglet === t.id ? 700 : 400,
                  fontSize: '0.84rem', cursor: 'pointer', fontFamily: 'inherit',
                  transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
                  boxShadow: onglet === t.id ? '0 2px 12px rgba(0,0,0,0.15)' : 'none',
                }}>
                <div>{t.label}</div>
                <div style={{ fontSize: '0.6rem', opacity: 0.55, marginTop: '1px', fontWeight: 400 }}>{t.sub}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1060px', margin: '0 auto', padding: '4rem 1.5rem 5rem' }}>

        {/* ══════════════════════════════════════
            EXCURSIONS
        ══════════════════════════════════════ */}
        {onglet === 'excursions' && (
          <>
            {/* Banner guide */}
            <div style={{ background: 'linear-gradient(135deg, #1A6B3C, #145530)', borderRadius: '18px', padding: '1.25rem 1.75rem', marginBottom: '3.5rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 4px 24px rgba(26,107,60,0.2)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Check size={18} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <p style={{ fontWeight: 700, color: 'white', fontSize: '0.9rem', margin: '0 0 2px' }}>Un seul guide pour tout votre groupe — Français, Anglais ou Espagnol</p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', margin: 0 }}>Son tarif est déjà inclus dans chaque prix ci-dessous — pas de supplément, quelle que soit la taille du groupe.</p>
              </div>
            </div>

            {/* Groupes par lieu */}
            {LIEUX_EXCURSIONS.map(lieu => {
              const excs = EXCURSIONS.filter(e => e.lieu === lieu)
              if (!excs.length) return null
              return (
                <div key={lieu} style={{ marginBottom: '3.5rem' }}>

                  {/* Titre lieu */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', color: C.noir, margin: 0, whiteSpace: 'nowrap' }}>
                      {lieu}
                    </h2>
                    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, ${C.border}, transparent)` }} />
                    <span style={{ fontSize: '0.72rem', color: C.faint, fontWeight: 600, whiteSpace: 'nowrap' }}>{excs.length} excursion{excs.length > 1 ? 's' : ''}</span>
                  </div>

                  {/* Cartes excursions */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '1rem' }}>
                    {excs.map(ex => (
                      <div key={ex.nom}
                        style={{ background: C.card, borderRadius: '18px', overflow: 'hidden', border: `1px solid ${C.border}`, boxShadow: '0 2px 16px rgba(28,18,8,0.07)', transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(28,18,8,0.13)'; e.currentTarget.style.borderColor = ex.couleur + '55' }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(28,18,8,0.07)'; e.currentTarget.style.borderColor = C.border }}>

                        {/* Bande couleur */}
                        <div style={{ height: '4px', background: ex.couleur }} />

                        <div style={{ padding: '1.25rem' }}>
                          {/* Nom + Prix */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.05rem', fontWeight: 700, color: C.noir, margin: 0, lineHeight: 1.2, flex: 1 }}>
                              {ex.nom}
                            </h3>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem', fontWeight: 700, color: ex.couleur, margin: 0, lineHeight: 1 }}>
                                {fmt(ex.prix)}
                              </p>
                              <p style={{ fontSize: '0.6rem', color: C.faint, margin: '2px 0 0', textAlign: 'right' }}>/ pers.</p>
                            </div>
                          </div>

                          {/* Description */}
                          <p style={{ fontSize: '0.82rem', color: C.muted, margin: '0 0 0.9rem', lineHeight: 1.55, fontStyle: 'italic' }}>
                            {ex.desc}
                          </p>

                          {/* Séparateur */}
                          <div style={{ height: '1px', background: C.border, margin: '0 0 0.85rem' }} />

                          {/* Inclus en tags */}
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {ex.detail.split(' · ').map(tag => (
                              <span key={tag} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: ex.couleur + '0d', border: `1px solid ${ex.couleur}20`, color: ex.couleur === C.or ? '#7A5800' : ex.couleur, borderRadius: '9999px', padding: '3px 10px', fontSize: '0.68rem', fontWeight: 600 }}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* Renvoi vers Circuits */}
            <div onClick={() => setOnglet('circuits')}
              style={{ background: `${C.or}0d`, border: `1.5px dashed ${C.or}55`, borderRadius: '16px', padding: '1.1rem 1.5rem', marginBottom: '2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1rem', transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = `${C.or}18`}
              onMouseLeave={e => e.currentTarget.style.background = `${C.or}0d`}>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, color: C.noir, fontSize: '0.9rem', margin: '0 0 2px' }}>Envie de Saint-Louis, Casamance ou Sénégal Oriental ?</p>
                <p style={{ fontSize: '0.8rem', color: C.muted, margin: 0 }}>Ces destinations nécessitent au moins une nuitée — retrouvez-les dans nos Circuits.</p>
              </div>
              <ArrowRight size={16} color={C.or} />
            </div>

            <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
              <Link to="/mon-circuit"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', background: C.noir, color: C.orC, fontWeight: 700, padding: '14px 32px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.95rem', transition: 'all 0.3s', boxShadow: '0 4px 20px rgba(28,18,8,0.15)' }}
                onMouseEnter={e => { e.currentTarget.style.background = C.or; e.currentTarget.style.color = C.noir; e.currentTarget.style.transform = 'scale(1.03)' }}
                onMouseLeave={e => { e.currentTarget.style.background = C.noir; e.currentTarget.style.color = C.orC; e.currentTarget.style.transform = 'none' }}>
                Composer mon circuit <ArrowRight size={15} />
              </Link>
            </div>
          </>
        )}

        {/* ══════════════════════════════════════
            CIRCUITS — Saint-Louis, Oriental, Casamance (plusieurs jours)
        ══════════════════════════════════════ */}
        {onglet === 'circuits' && (
          <>
            {/* Banner nuitée */}
            <div style={{ background: 'linear-gradient(135deg, #B45309, #92400E)', borderRadius: '18px', padding: '1.25rem 1.75rem', marginBottom: '3.5rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 4px 24px rgba(180,83,9,0.2)' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Check size={18} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <p style={{ fontWeight: 700, color: 'white', fontSize: '0.9rem', margin: '0 0 2px' }}>Destinations à savourer sur plusieurs jours</p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)', margin: 0 }}>Distance, richesse des sites et expérience optimale nécessitent au moins une nuitée. Hébergement non inclus dans les prix ci-dessous.</p>
              </div>
            </div>

            {/* Groupes par lieu */}
            {LIEUX_CIRCUITS.map(lieu => {
              const excs = EXCURSIONS.filter(e => e.lieu === lieu)
              if (!excs.length) return null
              return (
                <div key={lieu} style={{ marginBottom: '3.5rem' }}>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', color: C.noir, margin: 0, whiteSpace: 'nowrap' }}>
                      {lieu}
                    </h2>
                    <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, ${C.border}, transparent)` }} />
                    <span style={{ fontSize: '0.72rem', color: C.faint, fontWeight: 600, whiteSpace: 'nowrap' }}>{excs.length} site{excs.length > 1 ? 's' : ''}</span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '1rem' }}>
                    {excs.map(ex => (
                      <div key={ex.nom}
                        style={{ background: C.card, borderRadius: '18px', overflow: 'hidden', border: `1px solid ${C.border}`, boxShadow: '0 2px 16px rgba(28,18,8,0.07)', transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(28,18,8,0.13)'; e.currentTarget.style.borderColor = ex.couleur + '55' }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 16px rgba(28,18,8,0.07)'; e.currentTarget.style.borderColor = C.border }}>

                        <div style={{ height: '4px', background: ex.couleur }} />

                        <div style={{ padding: '1.25rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.05rem', fontWeight: 700, color: C.noir, margin: 0, lineHeight: 1.2, flex: 1 }}>
                              {ex.nom}
                            </h3>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.35rem', fontWeight: 700, color: ex.couleur, margin: 0, lineHeight: 1 }}>
                                {fmt(ex.prix)}
                              </p>
                              <p style={{ fontSize: '0.6rem', color: C.faint, margin: '2px 0 0', textAlign: 'right' }}>/ pers.</p>
                            </div>
                          </div>

                          <p style={{ fontSize: '0.82rem', color: C.muted, margin: '0 0 0.9rem', lineHeight: 1.55, fontStyle: 'italic' }}>
                            {ex.desc}
                          </p>

                          <div style={{ height: '1px', background: C.border, margin: '0 0 0.85rem' }} />

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                            {ex.detail.split(' · ').map(d => (
                              <span key={d} style={{ fontSize: '0.7rem', color: ex.couleur, background: `${ex.couleur}10`, padding: '3px 9px', borderRadius: '9999px', fontWeight: 600 }}>{d}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}

            <div style={{ background: `${C.or}0d`, border: `1.5px dashed ${C.or}55`, borderRadius: '16px', padding: '1.1rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div>
                <p style={{ fontWeight: 700, color: C.noir, fontSize: '0.9rem', margin: '0 0 2px' }}>Hébergement, transport et repas non inclus</p>
                <p style={{ fontSize: '0.8rem', color: C.muted, margin: 0 }}>Composez votre circuit et indiquez vos besoins — nous vous envoyons un devis complet sous 24h.</p>
              </div>
            </div>

            <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
              <Link to="/mon-circuit"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', background: C.noir, color: C.orC, fontWeight: 700, padding: '14px 32px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.95rem', transition: 'all 0.3s', boxShadow: '0 4px 20px rgba(28,18,8,0.15)' }}
                onMouseEnter={e => { e.currentTarget.style.background = C.or; e.currentTarget.style.color = C.noir; e.currentTarget.style.transform = 'scale(1.03)' }}
                onMouseLeave={e => { e.currentTarget.style.background = C.noir; e.currentTarget.style.color = C.orC; e.currentTarget.style.transform = 'none' }}>
                Composer mon circuit <ArrowRight size={15} />
              </Link>
            </div>
          </>
        )}

        {/* ══════════════════════════════════════
            TRANSFERT
        ══ */}
        {onglet === 'transport' && (
          <TransfertFormulaire />
        )}

        {/* ══════════════════════════════════════
            CONDITIONS
        ══ */}
        {/* {onglet === 'conditions' && ( */}
        {onglet === 'conditions' && (
          <>
            <div style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.75rem', color: C.noir, margin: '0 0 0.5rem' }}>Conditions générales</h2>
              <p style={{ color: C.muted, fontSize: '0.9rem', margin: 0 }}>Tout ce que vous devez savoir avant de réserver</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
              {CONDITIONS.map((c, i) => (
                <div key={c.titre}
                  style={{ background: C.card, borderRadius: '16px', padding: '1.5rem 1.75rem', border: `1px solid ${C.border}`, display: 'grid', gridTemplateColumns: '180px 1fr', gap: '1.5rem', alignItems: 'start', boxShadow: '0 2px 12px rgba(28,18,8,0.06)', transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = C.or; e.currentTarget.style.transform = 'translateX(4px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'none' }}>
                  <div>
                    <div style={{ width: '24px', height: '3px', background: C.or, borderRadius: '2px', marginBottom: '0.5rem' }} />
                    <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '0.98rem', fontWeight: 700, color: C.noir, margin: 0, lineHeight: 1.3 }}>
                      {c.titre}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: C.muted, margin: 0, lineHeight: 1.78 }}>{c.texte}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ background: C.noir, borderRadius: '24px', padding: '3rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)' }} />
              <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.3)', fontSize: '1rem', margin: '0 0 0.4rem' }}>Besoin d'un devis ?</p>
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.8rem', color: 'white', margin: '0 0 0.5rem' }}>
                Notre équipe répond sous 24h
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.38)', fontSize: '0.86rem', margin: '0 0 1.75rem' }}>
                Devis personnalisé gratuit — adapté à vos dates, votre groupe et vos envies
              </p>
              <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#25D366', color: 'white', fontWeight: 700, padding: '13px 28px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.93rem', transition: 'all 0.3s', boxShadow: '0 4px 20px rgba(37,211,102,0.3)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(37,211,102,0.4)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.3)' }}>
                Nous contacter sur WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}