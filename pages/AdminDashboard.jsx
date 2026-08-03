import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDemandes, updateStatut, supprimerDemande, logoutAdmin, isAdminConnecte } from '@/lib/pocketbase'
import DocumentationAdmin from '@/components/admin/DocumentationAdmin'
import VlogAdmin from '@/components/admin/vlogadmin'

const STATUTS = {
  en_attente:   { label: 'En attente',   color: '#92400E', bg: '#FEF3C7', bar: '#F59E0B' },
  contacte:     { label: 'Contacté',     color: '#1E40AF', bg: '#EFF6FF', bar: '#3B82F6' },
  devis_envoye: { label: 'Devis envoyé', color: '#5B21B6', bg: '#F5F3FF', bar: '#8B5CF6' },
  confirme:     { label: 'Confirmé',     color: '#065F46', bg: '#ECFDF5', bar: '#10B981' },
  termine:      { label: 'Terminé',      color: '#374151', bg: '#F9FAFB', bar: '#6B7280' },
  annule:       { label: 'Annulé',       color: '#991B1B', bg: '#FEF2F2', bar: '#EF4444' },
}

// ── Canvas bar chart ──────────────────────────────────────
function BarChart({ data, color = '#1C1208', height = 120 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !data.length) return
    const W = canvas.offsetWidth || 400
    const dpr = window.devicePixelRatio || 1
    canvas.width = W * dpr; canvas.height = height * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    const max = Math.max(...data.map(d => d.val), 1)
    const pL = 8, pR = 8, pB = 22, pT = 20
    const bw = (W - pL - pR) / data.length - 5
    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, W, height)
      t = Math.min(t + 0.05, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      data.forEach((d, i) => {
        const bh = Math.max((d.val / max) * (height - pB - pT) * ease, d.val > 0 ? 2 : 0)
        const x = pL + i * (bw + 5)
        const y = height - pB - bh
        ctx.fillStyle = '#F3F4F6'
        if (ctx.roundRect) ctx.roundRect(x, pT, bw, height - pB - pT, [3,3,0,0])
        else ctx.rect(x, pT, bw, height - pB - pT)
        ctx.fill()
        if (d.val > 0) {
          ctx.fillStyle = color
          ctx.beginPath()
          if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, [3,3,0,0])
          else ctx.rect(x, y, bw, bh)
          ctx.fill()
        }
        if (d.val > 0 && t > 0.7) {
          ctx.fillStyle = '#374151'
          ctx.font = `600 10px -apple-system,sans-serif`
          ctx.textAlign = 'center'
          ctx.fillText(d.val, x + bw / 2, y - 5)
        }
        ctx.fillStyle = '#9CA3AF'
        ctx.font = `400 9px -apple-system,sans-serif`
        ctx.textAlign = 'center'
        ctx.fillText(d.label, x + bw / 2, height - 6)
      })
      if (t < 1) requestAnimationFrame(draw)
    }
    requestAnimationFrame(draw)
  }, [JSON.stringify(data), height])
  return <canvas ref={ref} style={{ width:'100%', height:`${height}px`, display:'block' }} />
}

// ── Donut ─────────────────────────────────────────────────
function Donut({ segments, size = 96 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr; canvas.height = size * dpr
    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)
    const total = segments.reduce((a, s) => a + s.val, 0)
    const cx = size / 2, cy = size / 2, R = size * 0.41, r = size * 0.27
    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, size, size)
      t = Math.min(t + 0.04, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.strokeStyle = '#F3F4F6'; ctx.lineWidth = R - r + 2; ctx.stroke()
      if (total > 0) {
        let a = -Math.PI / 2
        segments.forEach(s => {
          const sw = (s.val / total) * Math.PI * 2 * ease
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a, a + sw); ctx.closePath()
          ctx.fillStyle = s.color; ctx.fill(); a += sw
        })
      }
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fillStyle = '#fff'; ctx.fill()
      ctx.fillStyle = '#111827'
      ctx.font = `700 ${Math.round(size * 0.2)}px "Playfair Display",serif`
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText(total || '0', cx, cy)
      if (t < 1) requestAnimationFrame(draw)
    }
    requestAnimationFrame(draw)
  }, [JSON.stringify(segments), size])
  return <canvas ref={ref} style={{ width:`${size}px`, height:`${size}px`, display:'block', flexShrink:0 }} />
}

// ── Barre animée ──────────────────────────────────────────
function PBar({ label, val, max, color = '#1C1208', bold }) {
  const [w, setW] = useState(0)
  const pct = max > 0 ? Math.round(val / max * 100) : 0
  useEffect(() => { const id = setTimeout(() => setW(pct), 180); return () => clearTimeout(id) }, [pct])
  return (
    <div style={{ marginBottom:'10px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'4px' }}>
        <span style={{ fontSize:'12px', color:'#374151', fontWeight: bold ? 600 : 400 }}>{label}</span>
        <span style={{ fontSize:'11px', color:'#9CA3AF' }}>{val} <span style={{ fontSize:'10px' }}>({pct}%)</span></span>
      </div>
      <div style={{ height:'5px', background:'#F3F4F6', borderRadius:'3px', overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${w}%`, background:color, borderRadius:'3px', transition:'width 1.4s cubic-bezier(0.16,1,0.3,1)' }} />
      </div>
    </div>
  )
}

// ── KPI Card ──────────────────────────────────────────────
function KpiCard({ label, value, note, accent, delay = 0 }) {
  const [vis, setVis] = useState(false)
  useEffect(() => { const id = setTimeout(() => setVis(true), delay); return () => clearTimeout(id) }, [])
  return (
    <div style={{ background:'#fff', borderRadius:'16px', border:'1px solid rgba(0,0,0,0.06)', padding:'20px 22px', position:'relative', overflow:'hidden', opacity:vis?1:0, transform:vis?'translateY(0)':'translateY(20px)', transition:'opacity 0.5s ease,transform 0.5s ease,box-shadow 0.2s', cursor:'default' }}
      onMouseEnter={e=>{e.currentTarget.style.boxShadow=`0 8px 32px rgba(0,0,0,0.09)`;e.currentTarget.style.transform='translateY(-2px)'}}
      onMouseLeave={e=>{e.currentTarget.style.boxShadow='none';e.currentTarget.style.transform='translateY(0)'}}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:accent }} />
      <div style={{ position:'absolute', bottom:'-28px', right:'-22px', width:'100px', height:'100px', borderRadius:'50%', background:accent, opacity:0.05 }} />
      <p style={{ fontSize:'10px', fontWeight:700, color:'#9CA3AF', textTransform:'uppercase', letterSpacing:'0.09em', margin:'4px 0 12px' }}>{label}</p>
      <p style={{ fontFamily:'"Playfair Display",serif', fontSize:'40px', fontWeight:700, color:'#111827', lineHeight:1, margin:'0 0 7px' }}>{value}</p>
      <p style={{ fontSize:'11px', color:'#9CA3AF', margin:0 }}>{note}</p>
    </div>
  )
}

// ── Card ─────────────────────────────────────────────────
function Card({ title, note, style: s = {}, children }) {
  return (
    <div style={{ background:'#fff', borderRadius:'16px', border:'1px solid rgba(0,0,0,0.06)', padding:'22px', ...s }}>
      {title && (
        <div style={{ marginBottom:'18px', paddingBottom:'12px', borderBottom:'1px solid #F9FAFB' }}>
          <p style={{ fontSize:'13px', fontWeight:600, color:'#111827', margin:'0 0 2px' }}>{title}</p>
          {note && <p style={{ fontSize:'11px', color:'#9CA3AF', margin:0 }}>{note}</p>}
        </div>
      )}
      {children}
    </div>
  )
}

// ── ANALYTICS ─────────────────────────────────────────────
function Analytics({ demandes }) {
  const n = demandes.length
  if (n === 0) return (
    <div style={{ background:'#fff', borderRadius:'16px', border:'1px solid rgba(0,0,0,0.06)', padding:'80px 32px', textAlign:'center' }}>
      <p style={{ fontFamily:'"Playfair Display",serif', fontSize:'64px', color:'#F3F4F6', margin:'0 0 14px', lineHeight:1 }}>—</p>
      <p style={{ fontSize:'16px', fontWeight:600, color:'#374151', margin:'0 0 6px' }}>Aucune donnée disponible</p>
      <p style={{ fontSize:'13px', color:'#9CA3AF', margin:0 }}>Les statistiques apparaîtront dès la première demande.</p>
    </div>
  )

  const confirmes = demandes.filter(d=>['confirme','termine'].includes(d.statut)).length
  const attente   = demandes.filter(d=>d.statut==='en_attente').length
  const totalV    = demandes.reduce((a,d)=>(a+(parseInt(d.adultes)||1)),0)
  const moyV      = (totalV/n).toFixed(1)
  const dur       = demandes.filter(d=>d.nb_jours&&!isNaN(+d.nb_jours)).map(d=>+d.nb_jours)
  const moyJ      = dur.length ? (dur.reduce((a,b)=>a+b,0)/dur.length).toFixed(1) : '—'
  const tauxConf  = Math.round(confirmes/n*100)

  // Services demandés séparément
  const avecHeberg  = demandes.filter(d=>d.serviceHeberg==='pegasen'||d.type_chambre||(parseInt(d.nb_chambres)>0)).length
  const avecTransp  = demandes.filter(d=>d.transport==='vehicule_pegasen').length
  const avecRepas   = demandes.filter(d=>d.serviceRepas==='pegasen'||d.regime_repas).length
  const avecEnfants = demandes.filter(d=>d.avec_enfants==='oui'||parseInt(d.enfants)>0).length

  const natMap = {}
  demandes.forEach(d=>{ const k=d.nationalite||d.pays||'Non précisée'; natMap[k]=(natMap[k]||0)+1 })
  const topNats = Object.entries(natMap).sort((a,b)=>b[1]-a[1]).slice(0,5)

  const destMap = {}
  const ZONES=['Petite Côte','Dakar','Saloum','Saint-Louis','Casamance','Kédougou','Lac Rose','Gorée','Bandia','Joal','Lompoul','Dindefelo']
  demandes.forEach(d=>{ const t=(d.destinations||'')+(d.activites||''); ZONES.forEach(z=>{ if(t.toLowerCase().includes(z.toLowerCase())) destMap[z]=(destMap[z]||0)+1 })})
  const topDests = Object.entries(destMap).sort((a,b)=>b[1]-a[1]).slice(0,5)

  const grp = {'Solo (1)':0,'Duo (2)':0,'3–5 pers.':0,'6+ pers.':0}
  demandes.forEach(d=>{ const v=parseInt(d.adultes)||1; if(v===1)grp['Solo (1)']++; else if(v===2)grp['Duo (2)']++; else if(v<=5)grp['3–5 pers.']++; else grp['6+ pers.']++ })

  const chamMap = {}
  demandes.forEach(d=>{ if(d.type_chambre) chamMap[d.type_chambre]=(chamMap[d.type_chambre]||0)+1 })
  const repMap = {}
  demandes.forEach(d=>{ if(d.regime_repas) repMap[d.regime_repas]=(repMap[d.regime_repas]||0)+1 })

  const moisMap = {}
  demandes.forEach(d=>{ const dt=new Date(d.created); const k=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`; moisMap[k]=(moisMap[k]||0)+1 })
  const parMois = Object.entries(moisMap).sort().slice(-8).map(([k,v])=>({ label:['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc'][+k.split('-')[1]-1], val:v }))

  const recentes = [...demandes].sort((a,b)=>new Date(b.created)-new Date(a.created)).slice(0,5)
  const G = (cols, gap='12px') => ({ display:'grid', gridTemplateColumns:cols, gap })

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>

      {/* Bandeau résumé */}
      <div style={{ background:'#1C1208', borderRadius:'16px', padding:'20px 26px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
        <div>
          <p style={{ fontFamily:'"Playfair Display",serif', fontSize:'22px', fontWeight:700, color:'#fff', margin:0 }}>
            {n} demande{n>1?'s':''} reçue{n>1?'s':''}
          </p>
          <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.45)', margin:'4px 0 0' }}>
            {new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}
          </p>
        </div>
        <div style={{ display:'flex', gap:'24px', flexWrap:'wrap' }}>
          {[
            {l:'Voyageurs',v:totalV},{l:'Confirmés',v:`${tauxConf}%`},
            {l:'En attente',v:attente},{l:'Familles',v:avecEnfants},
          ].map(({l,v})=>(
            <div key={l} style={{ textAlign:'center' }}>
              <p style={{ fontFamily:'"Playfair Display",serif', fontSize:'24px', fontWeight:700, color:'#D4A017', margin:0, lineHeight:1 }}>{v}</p>
              <p style={{ fontSize:'10px', color:'rgba(255,255,255,0.4)', margin:'3px 0 0', textTransform:'uppercase', letterSpacing:'0.06em' }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div style={G('repeat(auto-fill,minmax(160px,1fr))')}>
        <KpiCard label="Demandes totales" value={n} note={`Durée moy. ${moyJ} jours`} accent="#1C1208" delay={0}/>
        <KpiCard label="Voyageurs" value={totalV} note={`Moy. ${moyV}/demande`} accent="#10B981" delay={60}/>
        <KpiCard label="Taux confirmation" value={`${tauxConf}%`} note={`${confirmes} confirmé(s)`} accent="#10B981" delay={120}/>
        <KpiCard label="En attente" value={attente} note="À traiter" accent="#F59E0B" delay={180}/>
        <KpiCard label="Hébergement" value={avecHeberg} note="Devis séparé requis" accent="#8B5CF6" delay={240}/>
        <KpiCard label="Transport" value={avecTransp} note="Véhicule PEGASEN" accent="#0EA5E9" delay={300}/>
      </div>

      {/* Services demandés séparément */}
      <div style={{ background:'#F5F3FF', borderRadius:'16px', border:'1px solid #DDD6FE', padding:'18px 22px' }}>
        <p style={{ fontSize:'12px', fontWeight:700, color:'#5B21B6', textTransform:'uppercase', letterSpacing:'0.08em', margin:'0 0 14px' }}>
          Services à devis séparé — calculs distincts des activités
        </p>
        <div style={G('repeat(auto-fit,minmax(200px,1fr))', '10px')}>
          {[
            {l:'Hébergement demandé',v:avecHeberg,c:'#8B5CF6',bg:'#EDE9FE',note:'Devis chambre à envoyer'},
            {l:'Transport PEGASEN',v:avecTransp,c:'#0EA5E9',bg:'#E0F2FE',note:'Kia Carnival — tarif à calculer'},
            {l:'Restauration incluse',v:avecRepas,c:'#F59E0B',bg:'#FEF3C7',note:'Régime choisi — devis repas'},
          ].map(({l,v,c,bg,note})=>(
            <div key={l} style={{ background:bg, borderRadius:'12px', padding:'12px 14px', border:`1px solid ${c}22` }}>
              <p style={{ fontFamily:'"Playfair Display",serif', fontSize:'28px', fontWeight:700, color:c, margin:0, lineHeight:1 }}>{v}</p>
              <p style={{ fontSize:'12px', fontWeight:600, color:'#111827', margin:'4px 0 2px' }}>{l}</p>
              <p style={{ fontSize:'11px', color:'#6B7280', margin:0 }}>{note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Activité mensuelle + Pipeline */}
      <div style={G('1.8fr 1fr')}>
        <Card title="Activité mensuelle" note="Demandes reçues par mois">
          <BarChart data={parMois.length?parMois:[{label:'—',val:0}]} color="#1C1208" height={120}/>
        </Card>
        <Card title="Pipeline" note="Répartition par statut">
          <div style={{ marginBottom:'16px' }}>
            {Object.entries(STATUTS).map(([k,s])=>(
              <PBar key={k} label={s.label} val={demandes.filter(d=>d.statut===k).length} max={n} color={s.bar}/>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6px' }}>
            {[
              {l:'Actifs',v:demandes.filter(d=>['en_attente','contacte','devis_envoye'].includes(d.statut)).length,c:'#F59E0B'},
              {l:'Clôturés',v:demandes.filter(d=>['confirme','termine','annule'].includes(d.statut)).length,c:'#10B981'},
            ].map(({l,v,c})=>(
              <div key={l} style={{ background:'#F9FAFB', borderRadius:'8px', padding:'8px 10px', textAlign:'center' }}>
                <p style={{ fontFamily:'"Playfair Display",serif', fontSize:'20px', fontWeight:700, color:c, margin:0, lineHeight:1 }}>{v}</p>
                <p style={{ fontSize:'10px', color:'#9CA3AF', margin:'3px 0 0' }}>{l}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Destinations + Nationalités + Groupes */}
      <div style={G('1fr 1fr 1fr')}>
        <Card title="Top destinations" note="Zones les plus demandées">
          {topDests.length>0?topDests.map(([dest,nb],i)=>(
            <div key={dest} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'9px 0', borderBottom:i<topDests.length-1?'1px solid #F9FAFB':'none' }}>
              <div style={{ width:'22px', height:'22px', borderRadius:'6px', background:i===0?'#1C1208':i===1?'#374151':'#F3F4F6', color:i<2?'#D4A017':'#9CA3AF', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'10px', fontWeight:800, flexShrink:0 }}>{i+1}</div>
              <span style={{ flex:1, fontSize:'13px', color:'#111827', fontWeight:i===0?600:400 }}>{dest}</span>
              <span style={{ fontSize:'13px', fontWeight:700, color:'#111827' }}>{nb}</span>
            </div>
          )):<p style={{ fontSize:'12px', color:'#9CA3AF', margin:0 }}>Aucune donnée</p>}
        </Card>
        <Card title="Nationalités" note="Origine des touristes">
          {topNats.length>0?topNats.map(([nat,nb],i)=>(
            <PBar key={nat} label={nat} val={nb} max={topNats[0][1]} color={i===0?'#1C1208':'#9CA3AF'} bold={i===0}/>
          )):<p style={{ fontSize:'12px', color:'#9CA3AF', margin:0 }}>Aucune nationalité</p>}
        </Card>
        <Card title="Taille des groupes" note="Composition des voyages">
          {Object.entries(grp).map(([label,val])=>(
            <PBar key={label} label={label} val={val} max={n} color="#3B82F6"/>
          ))}
        </Card>
      </div>

      {/* Hébergement + Repas */}
      <div style={G('1fr 1fr')}>
        <Card title="Types de chambres" note="Préférences hébergement clients">
          {Object.keys(chamMap).length>0
            ?Object.entries(chamMap).sort((a,b)=>b[1]-a[1]).map(([ch,nb])=>(
              <PBar key={ch} label={ch} val={nb} max={n} color="#8B5CF6"/>
            ))
            :<p style={{ fontSize:'12px', color:'#9CA3AF', margin:'0 0 10px' }}>Aucune chambre renseignée</p>}
          <div style={{ marginTop:'10px', padding:'9px 11px', background:'#F5F3FF', borderRadius:'8px' }}>
            <p style={{ fontSize:'11px', color:'#5B21B6', fontWeight:600, margin:0 }}>
              {avecHeberg} demande{avecHeberg>1?'s':''} nécessite{avecHeberg>1?'nt':''} un devis hébergement séparé
            </p>
          </div>
        </Card>
        <Card title="Régimes repas" note="Options alimentaires choisies">
          {Object.keys(repMap).length>0
            ?Object.entries(repMap).sort((a,b)=>b[1]-a[1]).map(([rep,nb])=>(
              <PBar key={rep} label={rep} val={nb} max={n} color="#F59E0B"/>
            ))
            :<p style={{ fontSize:'12px', color:'#9CA3AF', margin:0 }}>Aucun régime renseigné</p>}
          <div style={{ marginTop:'10px', padding:'9px 11px', background:'#FEF3C7', borderRadius:'8px' }}>
            <p style={{ fontSize:'11px', color:'#92400E', fontWeight:600, margin:0 }}>
              {avecRepas} demande{avecRepas>1?'s':''} avec restauration — devis repas séparé
            </p>
          </div>
        </Card>
      </div>

      {/* Demandes récentes */}
      <Card title="Demandes récentes" note="Les 5 dernières reçues">
        <div style={{ display:'flex', flexDirection:'column', gap:'2px' }}>
          {recentes.map((d,i)=>{
            const st=STATUTS[d.statut]||STATUTS.en_attente
            const tv=parseInt(d.adultes)||1
            const init=((d.prenom?.[0]||'?')+(d.nom?.[0]||'')).toUpperCase()
            const hasH=d.type_chambre||d.regime_repas||parseInt(d.nb_chambres)>0
            const hasT=d.transport==='vehicule_pegasen'
            return (
              <div key={d.id} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'10px 12px', borderRadius:'10px', background:i%2===0?'#F9FAFB':'#fff', transition:'background 0.15s' }}
                onMouseEnter={e=>e.currentTarget.style.background='#F3F4F6'}
                onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'#F9FAFB':'#fff'}>
                <div style={{ width:'36px', height:'36px', borderRadius:'9px', background:'#ECFDF5', color:'#065F46', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', fontWeight:700, flexShrink:0 }}>{init}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'6px', marginBottom:'2px', flexWrap:'wrap' }}>
                    <span style={{ fontSize:'13px', fontWeight:500, color:'#111827' }}>{d.prenom||'—'} {d.nom||''}</span>
                    {hasH && <span style={{ fontSize:'9px', fontWeight:700, color:'#5B21B6', background:'#F5F3FF', padding:'1px 6px', borderRadius:'3px' }}>HÉBERG.</span>}
                    {hasT && <span style={{ fontSize:'9px', fontWeight:700, color:'#0369A1', background:'#E0F2FE', padding:'1px 6px', borderRadius:'3px' }}>TRANSP.</span>}
                  </div>
                  <p style={{ fontSize:'11px', color:'#9CA3AF', margin:0 }}>
                    {d.nationalite||'—'} · {tv} pers.{d.nb_jours?` · ${d.nb_jours} nuits`:''}
                  </p>
                </div>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'3px', flexShrink:0 }}>
                  {d.total_cfa&&<span style={{ fontSize:'12px', fontWeight:600, color:'#065F46' }}>{(() => { const n = parseFloat(String(d.total_cfa).replace(',','.').replace(/[^\d.]/g,'')); return n > 0 ? n.toFixed(2).replace('.',',') + ' €' : d.total_cfa })()}</span>}
                  <span style={{ fontSize:'10px', fontWeight:600, color:st.color, background:st.bg, padding:'2px 7px', borderRadius:'4px' }}>{st.label}</span>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

// ── CARTE DEMANDE ─────────────────────────────────────────
function CardeDemande({ d, onRefresh }) {
  const [open, setOpen] = useState(false)
  const [upd, setUpd] = useState(false)
  const [prixNuit, setPrixNuit] = useState('')
  const [prixTransport, setPrixTransport] = useState('')
  const [prixRepas, setPrixRepas] = useState('')

  const st = STATUTS[d.statut]||STATUTS.en_attente
  const tv = parseInt(d.adultes)||1
  const date = new Date(d.created).toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})
  const init = ((d.prenom?.[0]||'?')+(d.nom?.[0]||'')).toUpperCase()

  // Détection services
  const hasHeberg  = d.serviceHeberg==='pegasen' || d.type_chambre || parseInt(d.nb_chambres)>0
  const hasTransp  = d.transport==='vehicule_pegasen'
  const hasRepas   = d.serviceRepas==='pegasen' || (d.regime_repas && d.regime_repas!=='Sans repas')
  const hasTransfert = d.transfert_aeroport==='oui'

  // Calculs séparés
  const nbChambres = parseInt(d.nb_chambres)||1
  const nbJours    = parseInt(d.nb_jours)||1
  // total_cfa stocké en euros (ex: "240.97 €" ou nombre brut)
  const totalActNum = d.total_cfa ? parseFloat(String(d.total_cfa).replace(',','.').replace(/[^\d.]/g,''))||0 : 0
  const prixNuitNum = parseFloat(prixNuit)||0
  const prixTranspNum = parseFloat(prixTransport)||0
  const prixRepasNum  = parseFloat(prixRepas)||0
  const totalHeberg = prixNuitNum * nbChambres * nbJours
  const totalRepas  = prixRepasNum * tv * nbJours
  const totalGeneral = totalActNum + totalHeberg + prixTranspNum + totalRepas

  const fmt = n => n.toFixed(2).replace('.', ',') + ' €'
  const fmtN = n => parseFloat(n).toFixed(2).replace('.', ',')

  async function chg(k) { setUpd(true); await updateStatut(d.id,k); onRefresh(); setUpd(false) }

  function genererDevis() {
    const lignes = []
    lignes.push(`Bonjour ${d.prenom||''} !`)
    lignes.push(`\nVoici votre devis complet PEGASEN221 Excursions.\n`)
    lignes.push(`👥 GROUPE & SÉJOUR`)
    lignes.push(`Voyageurs : ${tv} personne(s)`)
    if(d.date_arrivee) lignes.push(`Arrivée : ${d.date_arrivee}`)
    if(d.date_depart) lignes.push(`Départ : ${d.date_depart}`)
    if(d.nb_jours) lignes.push(`Durée : ${d.nb_jours} nuit(s)`)

    if(d.activites) {
      lignes.push(`\n✅ ACTIVITÉS CHOISIES`)
      lignes.push(d.activites)
      lignes.push(`Sous-total activités : ${fmt(totalActNum)}`)
    }

    if(hasHeberg && prixNuit) {
      lignes.push(`\n🏨 HÉBERGEMENT`)
      if(d.nb_chambres) lignes.push(`${nbChambres} chambre(s)${d.type_chambre?' ('+d.type_chambre+')':''}`)
      if(d.type_logement) lignes.push(`Logement : ${d.type_logement}`)
      if(d.regime_repas) lignes.push(`Régime : ${d.regime_repas}`)
      lignes.push(`Prix/nuit/chambre : ${fmt(prixNuitNum)}`)
      lignes.push(`${fmt(prixNuitNum)} × ${nbChambres} ch. × ${nbJours} nuits = ${fmt(totalHeberg)}`)
    }

    if(hasRepas && prixRepas) {
      lignes.push(`\n🍽️ RESTAURATION`)
      if(d.regime_repas) lignes.push(`Régime : ${d.regime_repas}`)
      lignes.push(`Prix/pers./jour : ${fmt(prixRepasNum)}`)
      lignes.push(`${fmt(prixRepasNum)} × ${tv} pers. × ${nbJours} jours = ${fmt(totalRepas)}`)
    }

    if(hasTransp && prixTransport) {
      lignes.push(`\n🚐 TRANSPORT`)
      lignes.push(`Véhicule PEGASEN221 (Kia Carnival climatisé)`)
      lignes.push(`Forfait transport : ${fmt(prixTranspNum)}`)
    }

    lignes.push(`\n━━━━━━━━━━━━━━━━━━━━`)
    lignes.push(`💰 BUDGET TOTAL DU SÉJOUR`)
    if(totalActNum>0) lignes.push(`Activités : ${fmt(totalActNum)}`)
    if(hasHeberg && prixNuit) lignes.push(`Hébergement : ${fmt(totalHeberg)}`)
    if(hasRepas && prixRepas) lignes.push(`Repas : ${fmt(totalRepas)}`)
    if(hasTransp && prixTransport) lignes.push(`Transport : ${fmt(prixTranspNum)}`)
    lignes.push(`TOTAL GÉNÉRAL : ${fmt(totalGeneral)}`)
    lignes.push(`━━━━━━━━━━━━━━━━━━━━`)
    lignes.push(`\nL'équipe PEGASEN221`)
    lignes.push(`📞 +221 78 893 82 54`)
    return lignes.join('\n')
  }

  function envoyerWhatsApp() {
    const msg = genererDevis()
    if (d.telephone) {
      window.open(`https://wa.me/${d.telephone.replace(/[\s+]/g,'')}?text=${encodeURIComponent(msg)}`, '_blank')
    } else {
      alert('Numéro de téléphone manquant pour ce client.')
    }
  }

  function envoyerEmail() {
    const msg = genererDevis()
    if (d.email) {
      const sujet = `Votre devis PEGASEN221 — ${d.prenom||''} ${d.nom||''}`
      window.open(`mailto:${d.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(msg)}`, '_blank')
    } else {
      alert('Adresse email manquante pour ce client.')
    }
  }

  const canSend = (hasHeberg ? !!prixNuit : true) && (hasRepas ? !!prixRepas : true) && (hasTransp ? !!prixTransport : true)

  return (
    <div style={{ background:'#fff', borderRadius:'12px', border:'1px solid rgba(0,0,0,0.07)', marginBottom:'8px', overflow:'hidden', transition:'box-shadow 0.2s' }}
      onMouseEnter={e=>e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.08)'}
      onMouseLeave={e=>e.currentTarget.style.boxShadow='none'}>

      <div style={{ height:'3px', background:`linear-gradient(to right,${st.bar},${st.bar}88)` }} />

      {/* Header */}
      <div onClick={()=>setOpen(!open)} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'14px 18px', cursor:'pointer', flexWrap:'wrap' }}>
        <div style={{ width:'40px', height:'40px', borderRadius:'10px', background:'#ECFDF5', color:'#065F46', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'13px', fontWeight:700, flexShrink:0 }}>{init}</div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:'6px', flexWrap:'wrap', marginBottom:'3px' }}>
            <span style={{ fontSize:'14px', fontWeight:600, color:'#111827' }}>{d.prenom||'—'} {d.nom||''}</span>
            {hasHeberg && <span style={{ fontSize:'10px', fontWeight:600, color:'#5B21B6', background:'#F5F3FF', padding:'2px 8px', borderRadius:'4px' }}>Hébergement</span>}
            {hasTransp  && <span style={{ fontSize:'10px', fontWeight:600, color:'#0369A1', background:'#E0F2FE', padding:'2px 8px', borderRadius:'4px' }}>Transport</span>}
            {hasRepas   && <span style={{ fontSize:'10px', fontWeight:600, color:'#92400E', background:'#FEF3C7', padding:'2px 8px', borderRadius:'4px' }}>Repas</span>}
            {hasTransfert && <span style={{ fontSize:'10px', fontWeight:600, color:'#0F766E', background:'#F0FDFA', padding:'2px 8px', borderRadius:'4px' }}>Transfert aéroport</span>}
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:'12px' }}>
            {d.telephone&&<span style={{ fontSize:'12px', color:'#6B7280' }}>{d.telephone}</span>}
            {d.nationalite&&<span style={{ fontSize:'12px', color:'#6B7280' }}>{d.nationalite}</span>}
            <span style={{ fontSize:'12px', color:'#6B7280' }}>{tv} voyageur{tv>1?'s':''}</span>
            {d.nb_jours&&<span style={{ fontSize:'12px', color:'#6B7280' }}>{d.nb_jours} jours</span>}
            <span style={{ fontSize:'12px', color:'#D1D5DB' }}>{date}</span>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'10px', flexShrink:0 }}>
          {d.total_cfa&&<span style={{ fontSize:'13px', fontWeight:600, color:'#065F46' }}>{totalActNum > 0 ? fmt(totalActNum) : d.total_cfa}</span>}
          <span style={{ fontSize:'10px', fontWeight:600, color:st.color, background:st.bg, padding:'3px 10px', borderRadius:'5px', whiteSpace:'nowrap' }}>{st.label}</span>
          <span style={{ fontSize:'11px', color:'#D1D5DB', display:'inline-block', transition:'transform 0.2s', transform:open?'rotate(180deg)':'rotate(0)' }}>▼</span>
        </div>
      </div>

      {open && (
        <div style={{ borderTop:'1px solid #F9FAFB', padding:'18px', display:'flex', flexDirection:'column', gap:'12px' }}>

          {/* Infos client */}
          <div>
            <p style={{ fontSize:'11px', fontWeight:600, color:'#9CA3AF', textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 10px' }}>Informations client</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:'7px' }}>
              {[
                {l:'Email',v:d.email,href:d.email&&`mailto:${d.email}`},
                {l:'Nationalité',v:d.nationalite},{l:'Pays',v:d.pays},
                {l:'Arrivée',v:d.date_arrivee},{l:'Départ',v:d.date_depart},
                {l:'Durée',v:d.nb_jours&&`${d.nb_jours} jours`},
                {l:'Adultes',v:d.adultes},{l:'Enfants',v:d.enfants},
              ].filter(i=>i.v&&String(i.v).trim()).map(({l,v,href})=>(
                <div key={l} style={{ background:'#F9FAFB', borderRadius:'7px', padding:'8px 11px' }}>
                  <p style={{ fontSize:'10px', color:'#9CA3AF', margin:'0 0 2px', textTransform:'uppercase', letterSpacing:'0.05em' }}>{l}</p>
                  {href
                    ?<a href={href} style={{ fontSize:'13px', fontWeight:500, color:'#2563EB', textDecoration:'none' }}>{v}</a>
                    :<p style={{ fontSize:'13px', fontWeight:500, color:'#111827', margin:0 }}>{v}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Transfert aéroport */}
          {hasTransfert && (
            <div style={{ background:'#F0FDFA', border:'1px solid #99F6E4', borderRadius:'10px', padding:'14px' }}>
              <p style={{ fontSize:'11px', fontWeight:700, color:'#0F766E', textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 10px' }}>
                Transfert aéroport demandé
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:'7px' }}>
                {[
                  { l:'Date et heure', v: d.transfert_date_heure ? new Date(d.transfert_date_heure).toLocaleString('fr-FR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}) : '—' },
                  { l:'Numéro de vol', v: d.transfert_numero_vol || '—' },
                ].map(({l,v})=>(
                  <div key={l} style={{ background:'#fff', borderRadius:'7px', padding:'8px 11px', border:'1px solid #99F6E4' }}>
                    <p style={{ fontSize:'10px', color:'#0D9488', margin:'0 0 2px', textTransform:'uppercase', letterSpacing:'0.05em' }}>{l}</p>
                    <p style={{ fontSize:'13px', fontWeight:600, color:'#111827', margin:0 }}>{v}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activités */}
          {d.activites && (
            <div style={{ background:'#ECFDF5', border:'1px solid #A7F3D0', borderRadius:'10px', padding:'14px' }}>
              <p style={{ fontSize:'11px', fontWeight:700, color:'#065F46', textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 8px' }}>
                Activités choisies — {tv} voyageur{tv>1?'s':''} — Prix calculés automatiquement
              </p>
              <pre style={{ fontSize:'12px', color:'#111827', margin:'0 0 8px', whiteSpace:'pre-wrap', lineHeight:1.7, fontFamily:'inherit' }}>{d.activites}</pre>
              {d.total_cfa && (
                <div style={{ display:'flex', alignItems:'center', gap:'8px', padding:'8px 12px', background:'#D1FAE5', borderRadius:'6px' }}>
                  <span style={{ fontSize:'12px', color:'#065F46', fontWeight:600 }}>Total activités :</span>
                  <span style={{ fontFamily:'"Playfair Display",serif', fontSize:'16px', fontWeight:700, color:'#065F46' }}>{totalActNum > 0 ? fmt(totalActNum) : d.total_cfa}</span>
                </div>
              )}
            </div>
          )}

          {/* ══ SERVICES SÉPARÉS ══ */}
          {(hasHeberg || hasTransp || hasRepas) && (
            <div style={{ background:'#F5F3FF', border:'1px solid #DDD6FE', borderRadius:'12px', padding:'16px' }}>
              <p style={{ fontSize:'11px', fontWeight:700, color:'#5B21B6', textTransform:'uppercase', letterSpacing:'0.08em', margin:'0 0 14px' }}>
                Services à devis séparé — saisir les prix pour calculer le total
              </p>

              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:'12px', marginBottom:'14px' }}>

                {/* Hébergement */}
                {hasHeberg && (
                  <div style={{ background:'#EDE9FE', borderRadius:'10px', padding:'12px' }}>
                    <p style={{ fontSize:'10px', fontWeight:700, color:'#7C3AED', textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 8px' }}>Hébergement</p>
                    <div style={{ display:'flex', flexDirection:'column', gap:'5px', marginBottom:'10px' }}>
                      {d.nb_chambres && <p style={{ fontSize:'12px', color:'#4C1D95', margin:0, fontWeight:600 }}>{d.nb_chambres} chambre(s) {d.type_chambre&&`· ${d.type_chambre}`}</p>}
                      {d.type_logement && <p style={{ fontSize:'12px', color:'#6D28D9', margin:0 }}>Logement : {d.type_logement}</p>}
                    </div>
                    <label style={{ fontSize:'11px', color:'#7C3AED', fontWeight:600, display:'block', marginBottom:'4px' }}>Prix par nuit / chambre (€)</label>
                    <input type="number" placeholder="Ex: 45.00" value={prixNuit} onChange={e=>setPrixNuit(e.target.value)}
                      style={{ width:'100%', padding:'8px 10px', border:'1px solid #C4B5FD', borderRadius:'7px', fontSize:'13px', fontWeight:600, outline:'none', fontFamily:'inherit', boxSizing:'border-box', background:'white' }}
                      onFocus={e=>e.target.style.borderColor='#8B5CF6'} onBlur={e=>e.target.style.borderColor='#C4B5FD'}/>
                    {prixNuit && (
                      <p style={{ fontSize:'11px', color:'#5B21B6', margin:'5px 0 0', fontWeight:600 }}>
                        {fmt(prixNuitNum)} × {nbChambres} ch. × {nbJours} nuits = <strong>{fmt(totalHeberg)}</strong>
                      </p>
                    )}
                  </div>
                )}

                {/* Repas */}
                {hasRepas && (
                  <div style={{ background:'#FEF3C7', borderRadius:'10px', padding:'12px' }}>
                    <p style={{ fontSize:'10px', fontWeight:700, color:'#92400E', textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 8px' }}>Restauration</p>
                    {d.regime_repas && <p style={{ fontSize:'12px', color:'#78350F', margin:'0 0 10px', fontWeight:600 }}>Régime : {d.regime_repas}</p>}
                    <label style={{ fontSize:'11px', color:'#92400E', fontWeight:600, display:'block', marginBottom:'4px' }}>Prix par personne / jour (€)</label>
                    <input type="number" placeholder="Ex: 15.00" value={prixRepas} onChange={e=>setPrixRepas(e.target.value)}
                      style={{ width:'100%', padding:'8px 10px', border:'1px solid #FCD34D', borderRadius:'7px', fontSize:'13px', fontWeight:600, outline:'none', fontFamily:'inherit', boxSizing:'border-box', background:'white' }}
                      onFocus={e=>e.target.style.borderColor='#F59E0B'} onBlur={e=>e.target.style.borderColor='#FCD34D'}/>
                    {prixRepas && (
                      <p style={{ fontSize:'11px', color:'#92400E', margin:'5px 0 0', fontWeight:600 }}>
                        {fmt(prixRepasNum)} × {tv} pers. × {nbJours} jours = <strong>{fmt(totalRepas)}</strong>
                      </p>
                    )}
                  </div>
                )}

                {/* Transport */}
                {hasTransp && (
                  <div style={{ background:'#E0F2FE', borderRadius:'10px', padding:'12px' }}>
                    <p style={{ fontSize:'10px', fontWeight:700, color:'#0369A1', textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 8px' }}>Transport</p>
                    <p style={{ fontSize:'12px', color:'#0C4A6E', margin:'0 0 10px', fontWeight:600 }}>Kia Carnival · Climatisé · Chauffeur</p>
                    <label style={{ fontSize:'11px', color:'#0369A1', fontWeight:600, display:'block', marginBottom:'4px' }}>Forfait transport total (€)</label>
                    <input type="number" placeholder="Ex: 120.00" value={prixTransport} onChange={e=>setPrixTransport(e.target.value)}
                      style={{ width:'100%', padding:'8px 10px', border:'1px solid #7DD3FC', borderRadius:'7px', fontSize:'13px', fontWeight:600, outline:'none', fontFamily:'inherit', boxSizing:'border-box', background:'white' }}
                      onFocus={e=>e.target.style.borderColor='#0EA5E9'} onBlur={e=>e.target.style.borderColor='#7DD3FC'}/>
                    {prixTransport && (
                      <p style={{ fontSize:'11px', color:'#0369A1', margin:'5px 0 0', fontWeight:600 }}>
                        Forfait transport : <strong>{fmt(prixTranspNum)}</strong>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Récap total général */}
              <div style={{ background:'#1C1208', borderRadius:'10px', padding:'14px 16px' }}>
                <p style={{ fontSize:'10px', fontWeight:700, color:'rgba(255,255,255,0.45)', textTransform:'uppercase', letterSpacing:'0.08em', margin:'0 0 10px' }}>Récapitulatif du devis complet</p>
                <div style={{ display:'flex', flexDirection:'column', gap:'5px', marginBottom:'12px' }}>
                  {totalActNum>0 && (
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:'12px', color:'rgba(255,255,255,0.6)' }}>Activités</span>
                      <span style={{ fontSize:'12px', fontWeight:600, color:'#4ADE80' }}>{fmt(totalActNum)}</span>
                    </div>
                  )}
                  {hasHeberg && prixNuit && (
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:'12px', color:'rgba(255,255,255,0.6)' }}>Hébergement</span>
                      <span style={{ fontSize:'12px', fontWeight:600, color:'#C4B5FD' }}>{fmt(totalHeberg)}</span>
                    </div>
                  )}
                  {hasRepas && prixRepas && (
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:'12px', color:'rgba(255,255,255,0.6)' }}>Restauration</span>
                      <span style={{ fontSize:'12px', fontWeight:600, color:'#FCD34D' }}>{fmt(totalRepas)}</span>
                    </div>
                  )}
                  {hasTransp && prixTransport && (
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:'12px', color:'rgba(255,255,255,0.6)' }}>Transport</span>
                      <span style={{ fontSize:'12px', fontWeight:600, color:'#7DD3FC' }}>{fmt(prixTranspNum)}</span>
                    </div>
                  )}
                </div>
                <div style={{ borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:'10px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:'13px', color:'rgba(255,255,255,0.7)', fontWeight:600 }}>TOTAL GÉNÉRAL</span>
                  <span style={{ fontFamily:'"Playfair Display",serif', fontSize:'20px', fontWeight:700, color:'#D4A017' }}>{fmt(totalGeneral)}</span>
                </div>
              </div>

              {!canSend && (
                <p style={{ fontSize:'11px', color:'#8B5CF6', margin:'8px 0 0', textAlign:'center', fontStyle:'italic' }}>
                  Remplissez les prix ci-dessus pour activer l'envoi
                </p>
              )}
              <div style={{ marginTop:'10px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px' }}>
                <button onClick={envoyerWhatsApp} disabled={!canSend}
                  style={{ padding:'11px', background:canSend?'#059669':'#D1D5DB', color:'#fff', border:'none', borderRadius:'9px', fontWeight:700, fontSize:'12px', cursor:canSend?'pointer':'not-allowed', fontFamily:'inherit', transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}
                  onMouseEnter={e=>{ if(canSend) e.currentTarget.style.opacity='0.85' }}
                  onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                  <span>💬</span> WhatsApp
                </button>
                <button onClick={envoyerEmail} disabled={!canSend || !d.email}
                  style={{ padding:'11px', background:canSend&&d.email?'#2563EB':'#D1D5DB', color:'#fff', border:'none', borderRadius:'9px', fontWeight:700, fontSize:'12px', cursor:(canSend&&d.email)?'pointer':'not-allowed', fontFamily:'inherit', transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}
                  onMouseEnter={e=>{ if(canSend&&d.email) e.currentTarget.style.opacity='0.85' }}
                  onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                  <span>✉️</span> {d.email ? 'Email' : 'Pas d\'email'}
                </button>
              </div>
            </div>
          )}

          {/* Actions statut */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', paddingTop:'12px', borderTop:'1px solid #F9FAFB', alignItems:'center' }}>
            <span style={{ fontSize:'11px', color:'#9CA3AF', marginRight:'4px' }}>Statut :</span>
            {Object.entries(STATUTS).map(([k,s])=>(
              <button key={k} onClick={()=>chg(k)} disabled={upd||d.statut===k}
                style={{ padding:'4px 12px', borderRadius:'6px', border:`0.5px solid ${d.statut===k?s.bar:'rgba(0,0,0,0.08)'}`, background:d.statut===k?s.bg:'#fff', color:d.statut===k?s.color:'#6B7280', fontWeight:d.statut===k?600:400, fontSize:'12px', cursor:d.statut===k?'default':'pointer', fontFamily:'inherit', transition:'all 0.15s' }}
                onMouseEnter={e=>{ if(d.statut!==k){e.currentTarget.style.borderColor=s.bar;e.currentTarget.style.color=s.color}}}
                onMouseLeave={e=>{ if(d.statut!==k){e.currentTarget.style.borderColor='rgba(0,0,0,0.08)';e.currentTarget.style.color='#6B7280'}}}>
                {s.label}
              </button>
            ))}
            {d.telephone && (
              <a href={`https://wa.me/${d.telephone.replace(/[\s+]/g,'')}`} target="_blank" rel="noopener noreferrer"
                style={{ marginLeft:'8px', padding:'4px 14px', borderRadius:'6px', background:'#059669', color:'#fff', fontWeight:600, fontSize:'12px', textDecoration:'none', transition:'opacity 0.15s' }}
                onMouseEnter={e=>e.currentTarget.style.opacity='0.85'}
                onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                WhatsApp direct
              </a>
            )}
            <button onClick={()=>{ if(window.confirm('Supprimer cette demande ?')){supprimerDemande(d.id);onRefresh()}}}
              style={{ marginLeft:'auto', padding:'4px 12px', borderRadius:'6px', border:'0.5px solid #FECACA', color:'#991B1B', background:'#fff', cursor:'pointer', fontSize:'12px', fontFamily:'inherit', transition:'background 0.15s' }}
              onMouseEnter={e=>e.currentTarget.style.background='#FEF2F2'}
              onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
              Supprimer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── PAGE ADMIN ────────────────────────────────────────────
export default function AdminDashboard() {
  const [demandes, setDemandes] = useState([])
  const [loading, setLoading] = useState(true)
  const [onglet, setOnglet] = useState('analytics')
  const [filtreStatut, setFiltreStatut] = useState('tous')
  const [filtreType, setFiltreType] = useState('tous')
  const navigate = useNavigate()

  useEffect(() => {
    if(!isAdminConnecte()){navigate('/admin');return}
    let ignore=false
    ;(async()=>{
      const data=await getDemandes()
      if(!ignore){
        setDemandes(data)
        setLoading(false)
      }
    })()
    return ()=>{ignore=true}
  },[])

  const charger = async () => {
    setLoading(true)
    const data=await getDemandes()
    setDemandes(data);setLoading(false)
  }

  const filtrees = demandes.filter(d => {
    if(filtreStatut!=='tous'&&d.statut!==filtreStatut) return false
    if(filtreType==='surmesure'&&d.type!=='remets_a_vous') return false
    if(filtreType==='circuit'&&d.type!=='connais_senegal') return false
    // Excursions 1 jour : Dakar, Petite Côte, Saloum
    const ZONES_1J = ['dakar','petite-cote','saloum','Dakar','Petite Côte','Delta du Saloum','petite-cote']
    if(filtreType==='excursion1j') {
      if(d.type!=='connais_senegal') return false
      const dest = (d.destinations||'').toLowerCase()
      const estExcursion = ['dakar','petite','saloum','joal','bandia','somone','mbour','gorée','lac rose','nianing'].some(z=>dest.includes(z))
      if(!estExcursion) return false
    }
    return true
  })

  const attente = demandes.filter(d=>d.statut==='en_attente').length
  const aDevis  = demandes.filter(d=>(d.serviceHeberg==='pegasen'||d.type_chambre||d.transport==='vehicule_pegasen')&&!['devis_envoye','termine'].includes(d.statut)).length

  return (
    <div style={{ background:'#F7F8FA', minHeight:'100vh', fontFamily:'"DM Sans",-apple-system,sans-serif', color:'#111827' }}>

      <header style={{ background:'#fff', borderBottom:'1px solid rgba(0,0,0,0.07)', position:'sticky', top:0, zIndex:50 }}>
        <div style={{ maxWidth:'1400px', margin:'0 auto', padding:'0 28px', height:'54px', display:'flex', alignItems:'center', gap:'16px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
            <div style={{ width:'30px', height:'30px', background:'#1C1208', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <img src="/images/logo/pegasen-logo.png" alt="" style={{ width:'19px', height:'19px', objectFit:'contain', filter:'brightness(10)' }}/>
            </div>
            <span style={{ fontSize:'14px', fontWeight:700, color:'#111827', letterSpacing:'-0.01em' }}>PEGASEN221</span>
            <span style={{ fontSize:'11px', color:'#9CA3AF', background:'#F3F4F6', padding:'2px 8px', borderRadius:'4px' }}>Administration</span>
          </div>

          <div style={{ display:'flex', gap:'2px', background:'#F3F4F6', borderRadius:'8px', padding:'3px', marginLeft:'8px' }}>
            {[
              {id:'analytics',label:'Tableau de bord'},
              {id:'demandes',label:`Demandes${attente>0?` (${attente})`:''}`,badge:aDevis},
              {id:'documentation',label:'Documentation'},
              {id:'vlog',label:'Vlog'},
            ].map(({id,label,badge})=>(
              <button key={id} onClick={()=>setOnglet(id)}
                style={{ padding:'5px 16px', borderRadius:'6px', border:'none', background:onglet===id?'#fff':'transparent', color:onglet===id?'#111827':'#9CA3AF', fontWeight:onglet===id?600:400, fontSize:'12px', cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s', boxShadow:onglet===id?'0 1px 4px rgba(0,0,0,0.08)':'none', position:'relative', display:'flex', alignItems:'center', gap:'6px' }}>
                {label}
                {badge>0&&<span style={{ background:'#8B5CF6', color:'#fff', borderRadius:'9999px', padding:'1px 5px', fontSize:'9px', fontWeight:700 }}>{badge}</span>}
                {onglet!==id&&attente>0&&id==='demandes'&&<span style={{ position:'absolute', top:'4px', right:'5px', width:'5px', height:'5px', borderRadius:'50%', background:'#EF4444' }}/>}
              </button>
            ))}
          </div>

          <div style={{ marginLeft:'auto', display:'flex', gap:'8px', alignItems:'center' }}>
            <span style={{ fontSize:'12px', color:'#9CA3AF' }}>{new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</span>
            <button onClick={charger}
              style={{ padding:'6px 14px', borderRadius:'7px', border:'1px solid rgba(0,0,0,0.08)', background:'#fff', color:'#6B7280', fontSize:'12px', cursor:'pointer', fontFamily:'inherit' }}
              onMouseEnter={e=>{e.currentTarget.style.background='#F9FAFB';e.currentTarget.style.color='#374151'}}
              onMouseLeave={e=>{e.currentTarget.style.background='#fff';e.currentTarget.style.color='#6B7280'}}>
              Actualiser
            </button>
            <button onClick={()=>{logoutAdmin();navigate('/admin')}}
              style={{ padding:'6px 14px', borderRadius:'7px', border:'1px solid #FECACA', background:'#fff', color:'#991B1B', fontSize:'12px', cursor:'pointer', fontFamily:'inherit' }}
              onMouseEnter={e=>e.currentTarget.style.background='#FEF2F2'}
              onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth:'1400px', margin:'0 auto', padding:'28px' }}>
        <div style={{ marginBottom:'24px' }}>
          <h1 style={{ fontFamily:'"Playfair Display",serif', fontSize:'24px', fontWeight:700, color:'#111827', margin:'0 0 4px' }}>
            {onglet==='analytics'?'Tableau de bord analytique':onglet==='demandes'?'Gestion des demandes':onglet==='documentation'?'Documentation des sites':'Vlog — Publications & Témoignages'}
          </h1>
          <p style={{ fontSize:'13px', color:'#9CA3AF', margin:0 }}>
            {onglet==='analytics'
              ?`${demandes.length} demande${demandes.length>1?'s':''} au total · ${new Date().toLocaleDateString('fr-FR')}`
              :onglet==='demandes'
              ?`${filtrees.length} demande${filtrees.length>1?'s':''} affichée${filtrees.length>1?'s':''}`
              :'Conseils de voyage publiés sur la page Documentation du site'}
          </p>
        </div>

        {/* Alerte devis */}
        {aDevis>0&&onglet==='analytics'&&(
          <div style={{ background:'#F5F3FF', border:'1px solid #DDD6FE', borderRadius:'10px', padding:'12px 16px', marginBottom:'16px', display:'flex', alignItems:'center', gap:'12px' }}>
            <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#8B5CF6', flexShrink:0 }}/>
            <p style={{ fontSize:'13px', color:'#5B21B6', margin:0, fontWeight:500 }}>
              <strong>{aDevis} demande{aDevis>1?'s':''}</strong> nécessite{aDevis>1?'nt':''} un devis hébergement/transport/repas. Allez dans Demandes et remplissez les prix dans les cadres colorés pour envoyer le devis complet.
            </p>
            <button onClick={()=>setOnglet('demandes')}
              style={{ marginLeft:'auto', padding:'5px 14px', background:'#7C3AED', color:'#fff', border:'none', borderRadius:'6px', fontSize:'12px', fontWeight:600, cursor:'pointer', fontFamily:'inherit', whiteSpace:'nowrap' }}>
              Voir les demandes
            </button>
          </div>
        )}

        {loading ? (
          <div style={{ background:'#fff', borderRadius:'14px', border:'1px solid rgba(0,0,0,0.07)', padding:'80px', textAlign:'center' }}>
            <p style={{ fontSize:'14px', color:'#9CA3AF' }}>Chargement...</p>
          </div>
        ) : (
          <>
            {onglet==='analytics'&&<Analytics demandes={demandes}/>}
            {onglet==='demandes'&&(
              <div>
                <div style={{ background:'#fff', border:'1px solid rgba(0,0,0,0.07)', borderRadius:'10px', padding:'12px 16px', marginBottom:'12px', display:'flex', flexWrap:'wrap', gap:'6px', alignItems:'center' }}>
                  <span style={{ fontSize:'11px', fontWeight:600, color:'#9CA3AF', textTransform:'uppercase', letterSpacing:'0.07em', marginRight:'4px' }}>Statut</span>
                  {[{k:'tous',l:'Tous'},...Object.entries(STATUTS).map(([k,v])=>({k,l:v.label}))].map(({k,l})=>(
                    <button key={k} onClick={()=>setFiltreStatut(k)}
                      style={{ padding:'4px 12px', borderRadius:'6px', border:`0.5px solid ${filtreStatut===k?'#1C1208':'rgba(0,0,0,0.08)'}`, background:filtreStatut===k?'#1C1208':'#fff', color:filtreStatut===k?'#fff':'#6B7280', fontWeight:filtreStatut===k?600:400, fontSize:'12px', cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}>
                      {l}
                    </button>
                  ))}
                  <div style={{ width:'1px', height:'16px', background:'#F3F4F6', margin:'0 4px' }}/>
                  <span style={{ fontSize:'11px', fontWeight:600, color:'#9CA3AF', textTransform:'uppercase', letterSpacing:'0.07em', marginRight:'4px' }}>Type</span>
                  {[{k:'tous',l:'Tous'},{k:'excursion1j',l:'Excursions (1 jour)'},{k:'circuit',l:'Circuits (plusieurs jours)'},{k:'surmesure',l:'Sur mesure'}].map(({k,l})=>(
                    <button key={k} onClick={()=>setFiltreType(k)}
                      style={{ padding:'4px 12px', borderRadius:'6px', border:`0.5px solid ${filtreType===k?'#059669':'rgba(0,0,0,0.08)'}`, background:filtreType===k?'#ECFDF5':'#fff', color:filtreType===k?'#065F46':'#6B7280', fontWeight:filtreType===k?600:400, fontSize:'12px', cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}>
                      {l}
                    </button>
                  ))}
                  <span style={{ marginLeft:'auto', fontSize:'12px', color:'#9CA3AF' }}>{filtrees.length} résultat{filtrees.length>1?'s':''}</span>
                </div>
                {filtrees.length===0
                  ?<div style={{ background:'#fff', borderRadius:'10px', border:'1px solid rgba(0,0,0,0.07)', padding:'56px', textAlign:'center' }}><p style={{ fontSize:'14px', color:'#9CA3AF' }}>Aucune demande pour ce filtre.</p></div>
                  :filtrees.map(d=><CardeDemande key={d.id} d={d} onRefresh={charger}/>)}
              </div>
            )}
            {onglet==='documentation'&&<DocumentationAdmin/>}
            {onglet==='vlog'&&<VlogAdmin/>}
          </>
        )}
      </main>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
    </div>
  )
}