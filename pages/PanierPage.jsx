import { useState } from 'react'
import { ShoppingCart, X, Phone, ChevronDown, MapPin, ArrowRight, Check, Plus, Trash2 } from 'lucide-react'
import { usePanier } from '@/context/PanierContext'
import { ZONES_PANIER } from '@/lib/activites'
import { sauvegarderCircuit } from '@/lib/pocketbase'
import { useNavigate } from 'react-router-dom'

const C = {
  noir: '#1C1208', or: '#D4A017', orClair: '#F0C040',
  vert: '#1A6B3C', rouge: '#C0392B', sable: '#FDF3E3',
  bg: '#F5EFE5', muted: '#7A6C5A', faint: '#B5A898',
  border: '#E8DDD0', card: '#FFFFFF',
}

// ─── Composants UI de base ────────────────────────────────
function InputField({ label, value, onChange, placeholder, type='text', required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:C.muted, marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.07em' }}>
        {label} {required && <span style={{ color:C.or }}>*</span>}
      </label>
      <input type={type} value={value||''} placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width:'100%', padding:'11px 14px', border:`1.5px solid ${focused?C.or:value?C.vert+'55':C.border}`, borderRadius:'10px', background:focused?'#fff':'#faf8f4', fontSize:'0.9rem', fontFamily:'inherit', color:C.noir, outline:'none', transition:'all 0.2s', boxSizing:'border-box', boxShadow:focused?`0 0 0 3px ${C.or}18`:'none' }} />
    </div>
  )
}

function SelectField({ label, value, onChange, options, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:C.muted, marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.07em' }}>
        {label} {required && <span style={{ color:C.or }}>*</span>}
      </label>
      <select value={value||''} onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width:'100%', padding:'11px 14px', border:`1.5px solid ${focused?C.or:value?C.vert+'55':C.border}`, borderRadius:'10px', background:'#faf8f4', fontSize:'0.9rem', fontFamily:'inherit', color:value?C.noir:C.faint, outline:'none', transition:'all 0.2s', boxSizing:'border-box', cursor:'pointer', boxShadow:focused?`0 0 0 3px ${C.or}18`:'none' }}>
        <option value="">Choisir...</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

function NumBtn({ value, onChange, min=0 }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
      <button type="button" onClick={() => onChange(Math.max(min, parseInt(value||0)-1))}
        style={{ width:'34px', height:'34px', borderRadius:'9px', border:`1.5px solid ${C.border}`, background:'#fff', cursor:'pointer', fontWeight:700, fontSize:'1.1rem', color:C.rouge, transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center' }}
        onMouseEnter={e => { e.currentTarget.style.borderColor=C.rouge; e.currentTarget.style.background='#fef2f2' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background='#fff' }}>−</button>
      <span style={{ fontWeight:800, fontSize:'1.1rem', color:C.noir, minWidth:'28px', textAlign:'center' }}>{value||0}</span>
      <button type="button" onClick={() => onChange(parseInt(value||0)+1)}
        style={{ width:'34px', height:'34px', borderRadius:'9px', border:`1.5px solid ${C.border}`, background:'#fff', cursor:'pointer', fontWeight:700, fontSize:'1.1rem', color:C.vert, transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center' }}
        onMouseEnter={e => { e.currentTarget.style.borderColor=C.vert; e.currentTarget.style.background='#f0faf4' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background='#fff' }}>+</button>
    </div>
  )
}

function Bloc({ num, title, color=C.or, badge, children }) {
  return (
    <div style={{ background:C.card, borderRadius:'16px', padding:'1.5rem', border:`1px solid ${C.border}`, boxShadow:'0 2px 12px rgba(28,18,8,0.05)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.25rem', paddingBottom:'0.85rem', borderBottom:`1px solid ${C.border}` }}>
        <div style={{ width:'28px', height:'28px', background:color+'18', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:800, color, flexShrink:0 }}>{num}</div>
        <span style={{ fontSize:'0.88rem', fontWeight:700, color:C.noir, flex:1 }}>{title}</span>
        {badge && <span style={{ fontSize:'0.68rem', fontWeight:600, color:color, background:color+'12', padding:'2px 9px', borderRadius:'9999px' }}>{badge}</span>}
      </div>
      {children}
    </div>
  )
}

// ─── Choix binaire (PEGASEN / Autonome) ──────────────────
function ServiceChoice({ val, icon, label, desc, isSelected, onSelect, accentColor }) {
  return (
    <div
      onClick={onSelect}
      style={{ display:'flex', gap:'14px', alignItems:'flex-start', padding:'13px 15px', background:isSelected?accentColor+'0d':'white', borderRadius:'12px', border:`2px solid ${isSelected?accentColor:C.border}`, cursor:'pointer', transition:'all 0.2s' }}
      onMouseEnter={e=>{ if(!isSelected){e.currentTarget.style.borderColor=accentColor+'88'; e.currentTarget.style.background=accentColor+'06'} }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor=isSelected?accentColor:C.border; e.currentTarget.style.background=isSelected?accentColor+'0d':'white' }}>
      <div style={{ width:'42px', height:'42px', borderRadius:'10px', background:isSelected?accentColor+'18':'#f5f0e8', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.3rem', flexShrink:0 }}>{icon}</div>
      <div style={{ flex:1 }}>
        <p style={{ fontWeight:700, fontSize:'0.88rem', color:C.noir, margin:'0 0 3px' }}>{label}</p>
        <p style={{ fontSize:'0.77rem', color:C.muted, margin:0, lineHeight:1.5 }}>{desc}</p>
      </div>
      <div style={{ width:'22px', height:'22px', borderRadius:'50%', border:`2px solid ${isSelected?accentColor:C.border}`, background:isSelected?accentColor:'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all 0.2s', marginTop:'2px' }}>
        {isSelected && <Check size={12} color="white" strokeWidth={3} />}
      </div>
    </div>
  )
}

// ─── ÉTAPE 1 — Formulaire ────────────────────────────────
function EtapeClient({ onNext }) {
  const { clientInfo, setClientInfo } = usePanier()
  const set = (k,v) => setClientInfo(p=>({...p,[k]:v}))

  function calcJours(field, val) {
    const u = {...clientInfo,[field]:val}
    if(u.dateArrivee && u.dateDepart){
      const d = Math.round((new Date(u.dateDepart)-new Date(u.dateArrivee))/86400000)
      u.nbJours = d>0 ? String(d) : ''
    }
    setClientInfo(u)
  }

  const tv = (parseInt(clientInfo.adultes)||1)+(parseInt(clientInfo.enfantsMoins12)||0)+(parseInt(clientInfo.enfants12a17)||0)
  const valid = clientInfo.prenom?.trim() && clientInfo.nom?.trim() && clientInfo.telephone?.trim()

  // États des choix
  const veuxHeberg = clientInfo.serviceHeberg === 'pegasen'
  const veuxRepas  = clientInfo.serviceRepas  === 'pegasen'
  const veuxVoiture = clientInfo.transport === 'vehicule_pegasen'

  return (
    <div style={{ maxWidth:'720px', margin:'0 auto' }}>
      <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:`${C.or}14`, borderRadius:'9999px', padding:'5px 14px', marginBottom:'0.75rem' }}>
          <span style={{ fontSize:'0.68rem', fontWeight:700, color:C.or, textTransform:'uppercase', letterSpacing:'0.1em' }}>Étape 1 sur 2</span>
        </div>
        <h2 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.6rem,4vw,2.2rem)', color:C.noir, margin:'0 0 0.5rem' }}>Vos informations</h2>
        <p style={{ color:C.muted, fontSize:'0.9rem', margin:0, lineHeight:1.6 }}>Remplissez vos informations pour composer votre circuit personnalisé</p>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>

        {/* ── 1. INFOS PERSONNELLES ── */}
        <Bloc num="1" title="Informations personnelles" color={C.or}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'0.85rem' }}>
            <InputField label="Prénom" value={clientInfo.prenom} onChange={v=>set('prenom',v)} placeholder="Jean" required />
            <InputField label="Nom" value={clientInfo.nom} onChange={v=>set('nom',v)} placeholder="Dupont" required />
            <InputField label="Téléphone" value={clientInfo.telephone} onChange={v=>set('telephone',v)} placeholder="+33 6 12 34 56 78" required />
            <InputField label="Email" value={clientInfo.email} onChange={v=>set('email',v)} placeholder="jean@email.com" type="email" />
            <InputField label="Nationalité" value={clientInfo.nationalite} onChange={v=>set('nationalite',v)} placeholder="Française..." />
            <InputField label="Pays de résidence" value={clientInfo.pays} onChange={v=>set('pays',v)} placeholder="France..." />
          </div>
        </Bloc>

        {/* ── 2. DATES ── */}
        <Bloc num="2" title="Dates du séjour" color="#3B82F6" badge="Optionnel">
          <div style={{ background:'#EFF6FF', borderRadius:'10px', padding:'10px 14px', marginBottom:'1rem', border:'1px solid #BFDBFE' }}>
            <p style={{ fontSize:'0.82rem', color:'#1D4ED8', margin:0, lineHeight:1.5 }}>
              Les dates permettent à l'équipe de planifier votre circuit. Vous pouvez les indiquer plus tard si vous ne les connaissez pas encore.
            </p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:'0.85rem' }}>
            <InputField label="Date d'arrivée" value={clientInfo.dateArrivee} onChange={v=>calcJours('dateArrivee',v)} type="date" />
            <InputField label="Date de départ" value={clientInfo.dateDepart} onChange={v=>calcJours('dateDepart',v)} type="date" />
            <div>
              <label style={{ display:'block', fontSize:'0.72rem', fontWeight:700, color:C.muted, marginBottom:'5px', textTransform:'uppercase', letterSpacing:'0.07em' }}>Durée calculée</label>
              <div style={{ padding:'11px 14px', border:`1.5px solid ${clientInfo.nbJours?C.vert+'55':C.border}`, borderRadius:'10px', background:'#f0ede8', fontSize:'0.9rem', color:clientInfo.nbJours?C.vert:C.faint, fontWeight:clientInfo.nbJours?700:400 }}>
                {clientInfo.nbJours ? `${clientInfo.nbJours} nuit${parseInt(clientInfo.nbJours)>1?'s':''}` : 'Calculée automatiquement'}
              </div>
            </div>
          </div>
        </Bloc>

        {/* ── 3. GROUPE ── */}
        <Bloc num="3" title="Composition du groupe" color={C.vert}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'1rem' }}>
            {[
              {k:'adultes',l:'Adultes (18 ans et +)',min:1,note:'Minimum 1 adulte'},
              {k:'enfantsMoins12',l:'Enfants (moins de 12 ans)',min:0,note:'Tarif réduit possible'},
              {k:'enfants12a17',l:'Enfants (12 à 17 ans)',min:0,note:'Demi-tarif adulte'},
            ].map(({k,l,min,note}) => (
              <div key={k} style={{ background:'#f9f7f3', borderRadius:'12px', padding:'1rem' }}>
                <p style={{ fontSize:'0.78rem', fontWeight:700, color:C.noir, margin:'0 0 10px' }}>{l}</p>
                <NumBtn value={clientInfo[k]} onChange={v=>set(k,String(v))} min={min} />
                <p style={{ color:C.faint, fontSize:'0.68rem', margin:'6px 0 0' }}>{note}</p>
              </div>
            ))}
          </div>
          {tv > 0 && (
            <div style={{ display:'flex', alignItems:'center', gap:'10px', background:`${C.vert}0d`, border:`1px solid ${C.vert}25`, borderRadius:'10px', padding:'10px 14px', marginTop:'1rem' }}>
              <Check size={14} color={C.vert} />
              <span style={{ color:C.vert, fontWeight:700, fontSize:'0.88rem' }}>{tv} voyageur{tv>1?'s':''} au total</span>
              <span style={{ color:C.muted, fontSize:'0.8rem' }}>— les prix des activités seront calculés pour ce groupe</span>
            </div>
          )}
        </Bloc>

        {/* ══════════════════════════════════════════════════
            4. HÉBERGEMENT — bloc indépendant
        ══════════════════════════════════════════════════ */}
        <Bloc num="4" title="Hébergement" color="#8B5CF6" badge="Optionnel">
          <p style={{ fontSize:'0.82rem', color:C.muted, margin:'0 0 1rem', lineHeight:1.55 }}>
            Voulez-vous que PEGASEN221 réserve votre hébergement, ou préférez-vous le gérer vous-même ?
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom: veuxHeberg ? '1.25rem' : 0 }}>
            <ServiceChoice
              val="pegasen" icon="🏨"
              label="PEGASEN221 réserve mon hébergement"
              desc="Nous trouvons et réservons pour vous selon vos préférences. Un devis hébergement vous sera envoyé séparément."
              isSelected={veuxHeberg}
              onSelect={() => set('serviceHeberg', veuxHeberg ? '' : 'pegasen')}
              accentColor="#8B5CF6"
            />
            <ServiceChoice
              val="autonome" icon="🏠"
              label="Je gère mon hébergement moi-même"
              desc="Vous réservez votre logement directement. Aucun frais supplémentaire de notre côté."
              isSelected={clientInfo.serviceHeberg === 'autonome'}
              onSelect={() => set('serviceHeberg', 'autonome')}
              accentColor="#6B7280"
            />
          </div>

          {/* Préférences hébergement — visible seulement si PEGASEN choisit */}
          {veuxHeberg && (
            <div style={{ background:'#F5F3FF', borderRadius:'14px', padding:'1.25rem', border:'1.5px solid #DDD6FE', marginTop:'0.25rem' }}>
              <p style={{ fontSize:'0.72rem', fontWeight:700, color:'#7C3AED', textTransform:'uppercase', letterSpacing:'0.09em', margin:'0 0 1rem', display:'flex', alignItems:'center', gap:'7px' }}>
                <span style={{ display:'inline-block', width:'16px', height:'2px', background:'#7C3AED', borderRadius:'2px' }}/>
                Précisez vos préférences — le devis sera calculé à part
              </p>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:'0.85rem', marginBottom:'0.85rem' }}>
                <div style={{ background:'white', borderRadius:'12px', padding:'1rem' }}>
                  <p style={{ fontSize:'0.78rem', fontWeight:700, color:C.noir, margin:'0 0 10px' }}>Nombre de chambres</p>
                  <NumBtn value={parseInt(clientInfo.nbChambres)||1} onChange={v=>set('nbChambres',String(Math.max(1,v)))} min={1} />
                  {clientInfo.nbJours && (
                    <p style={{ color:C.faint, fontSize:'0.68rem', margin:'6px 0 0' }}>
                      {parseInt(clientInfo.nbChambres)||1} ch. × {clientInfo.nbJours} nuit{parseInt(clientInfo.nbJours)>1?'s':''}
                    </p>
                  )}
                </div>
                <SelectField label="Type de chambre" value={clientInfo.typeChambres} onChange={v=>set('typeChambres',v)} options={['Économique','Standard','Supérieure','Luxe','Suite','Écolodge','Camping']} />
                <SelectField label="Type de logement" value={clientInfo.typeLogement} onChange={v=>set('typeLogement',v)} options={['Hôtel','Villa privée','Écolodge','Camp safari','Case traditionnelle',"Maison d'hôtes"]} />
              </div>
              {/* Note séparation calculs */}
              <div style={{ background:'rgba(139,92,246,0.08)', borderRadius:'10px', padding:'8px 12px', border:'1px solid rgba(139,92,246,0.15)' }}>
                <p style={{ fontSize:'0.76rem', color:'#6D28D9', margin:0, lineHeight:1.55 }}>
                  Le coût de l'hébergement sera calculé séparément par notre équipe et vous sera envoyé avec votre devis complet.
                </p>
              </div>
            </div>
          )}
        </Bloc>

        {/* ══════════════════════════════════════════════════
            5. RESTAURATION — bloc indépendant
        ══════════════════════════════════════════════════ */}
        <Bloc num="5" title="Restauration" color="#F59E0B" badge="Optionnel">
          <p style={{ fontSize:'0.82rem', color:C.muted, margin:'0 0 1rem', lineHeight:1.55 }}>
            Souhaitez-vous que nous organisions vos repas, ou préférez-vous choisir vous-même où manger ?
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom: veuxRepas ? '1.25rem' : 0 }}>
            <ServiceChoice
              val="pegasen" icon="🍽️"
              label="PEGASEN221 organise mes repas"
              desc="Nous planifions vos repas selon le régime choisi. Le coût sera calculé séparément dans le devis."
              isSelected={veuxRepas}
              onSelect={() => set('serviceRepas', veuxRepas ? '' : 'pegasen')}
              accentColor="#F59E0B"
            />
            <ServiceChoice
              val="autonome" icon="🥘"
              label="Je gère ma restauration moi-même"
              desc="Vous choisissez librement où et quoi manger. Aucun frais de restauration de notre côté."
              isSelected={clientInfo.serviceRepas === 'autonome'}
              onSelect={() => set('serviceRepas', 'autonome')}
              accentColor="#6B7280"
            />
          </div>

          {/* Préférences repas */}
          {veuxRepas && (
            <div style={{ background:'#FFFBEB', borderRadius:'14px', padding:'1.25rem', border:'1.5px solid #FDE68A', marginTop:'0.25rem' }}>
              <p style={{ fontSize:'0.72rem', fontWeight:700, color:'#B45309', textTransform:'uppercase', letterSpacing:'0.09em', margin:'0 0 1rem', display:'flex', alignItems:'center', gap:'7px' }}>
                <span style={{ display:'inline-block', width:'16px', height:'2px', background:'#B45309', borderRadius:'2px' }}/>
                Votre régime souhaité — devis repas calculé à part
              </p>
              <SelectField label="Régime alimentaire" value={clientInfo.regimeRepas} onChange={v=>set('regimeRepas',v)} options={['Petit-déjeuner uniquement','Demi-pension (déj. + dîner)','Pension complète','Tout inclus','Repas traditionnels sénégalais']} />
              <div style={{ background:'rgba(245,158,11,0.08)', borderRadius:'10px', padding:'8px 12px', border:'1px solid rgba(245,158,11,0.2)', marginTop:'0.85rem' }}>
                <p style={{ fontSize:'0.76rem', color:'#92400E', margin:0, lineHeight:1.55 }}>
                  Le coût des repas sera calculé séparément et inclus dans votre devis complet envoyé sous 24h.
                </p>
              </div>
            </div>
          )}
        </Bloc>

        {/* ══════════════════════════════════════════════════
            6. TRANSPORT — bloc indépendant
        ══════════════════════════════════════════════════ */}
        <Bloc num="6" title="Transport entre les sites" color="#0EA5E9" badge="Optionnel">
          <p style={{ fontSize:'0.82rem', color:C.muted, margin:'0 0 1rem', lineHeight:1.55 }}>
            Avez-vous votre propre véhicule, ou souhaitez-vous que PEGASEN221 vous fournisse un transport avec chauffeur ?
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom: veuxVoiture ? '1.25rem' : 0 }}>
            <ServiceChoice
              val="propre" icon="🚗"
              label="J'ai mon propre véhicule"
              desc="Vous vous déplacez vous-même entre les sites. Nous vous fournissons les itinéraires et conseils pratiques."
              isSelected={clientInfo.transport === 'propre_vehicule'}
              onSelect={() => set('transport', 'propre_vehicule')}
              accentColor="#6B7280"
            />
            <ServiceChoice
              val="pegasen" icon="🚐"
              label="Je souhaite un véhicule PEGASEN221"
              desc="Kia Carnival 11 places climatisé avec chauffeur professionnel. Confort garanti entre chaque site."
              isSelected={veuxVoiture}
              onSelect={() => set('transport', veuxVoiture ? '' : 'vehicule_pegasen')}
              accentColor="#0EA5E9"
            />
          </div>

          {/* Détails transport PEGASEN */}
          {veuxVoiture && (
            <div style={{ background:'#F0F9FF', borderRadius:'14px', padding:'1.25rem', border:'1.5px solid #BAE6FD', marginTop:'0.25rem' }}>
              <p style={{ fontSize:'0.72rem', fontWeight:700, color:'#0369A1', textTransform:'uppercase', letterSpacing:'0.09em', margin:'0 0 0.75rem', display:'flex', alignItems:'center', gap:'7px' }}>
                <span style={{ display:'inline-block', width:'16px', height:'2px', background:'#0369A1', borderRadius:'2px' }}/>
                Votre transport — devis calculé à part
              </p>
              {/* Infos véhicule */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'8px', marginBottom:'0.85rem' }}>
                {[
                  { titre:'Véhicule', val:'Kia Carnival' },
                  { titre:'Capacité', val:'Jusqu\'à 11 pers.' },
                  { titre:'Climatisé', val:'Oui — eau à bord' },
                  { titre:'Chauffeur', val:'Professionnel' },
                ].map(({titre, val}) => (
                  <div key={titre} style={{ background:'white', borderRadius:'10px', padding:'9px 12px', border:'1px solid #BAE6FD' }}>
                    <p style={{ fontSize:'0.62rem', color:'#0EA5E9', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', margin:'0 0 2px' }}>{titre}</p>
                    <p style={{ fontSize:'0.84rem', fontWeight:700, color:C.noir, margin:0 }}>{val}</p>
                  </div>
                ))}
              </div>
              <div style={{ background:'rgba(14,165,233,0.08)', borderRadius:'10px', padding:'8px 12px', border:'1px solid rgba(14,165,233,0.18)' }}>
                <p style={{ fontSize:'0.76rem', color:'#0369A1', margin:0, lineHeight:1.55 }}>
                  Le tarif du transport est calculé selon les destinations de votre circuit. Il sera inclus séparément dans votre devis complet.
                </p>
              </div>
            </div>
          )}
        </Bloc>

        {/* ══════════════════════════════════════════════════
            7. TRANSFERT AÉROPORT — case simple, pas de doublon d'infos
        ══════════════════════════════════════════════════ */}


        {/* Résumé avant validation */}
        {valid && (
          <div style={{ background:`linear-gradient(135deg,${C.or}0d,${C.vert}08)`, border:`1px solid ${C.or}30`, borderRadius:'14px', padding:'1.1rem 1.4rem', display:'flex', alignItems:'center', gap:'14px', flexWrap:'wrap' }}>
            <div style={{ width:'40px', height:'40px', background:`${C.or}18`, borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', fontWeight:800, color:C.or, flexShrink:0 }}>
              {clientInfo.prenom?.[0]?.toUpperCase()}
            </div>
            <div style={{ flex:1 }}>
              <p style={{ fontWeight:700, color:C.noir, margin:'0 0 2px', fontSize:'0.92rem' }}>{clientInfo.prenom} {clientInfo.nom}</p>
              <p style={{ color:C.muted, fontSize:'0.8rem', margin:0 }}>
                {tv} voyageur{tv>1?'s':''}
                {clientInfo.nbJours && ` · ${clientInfo.nbJours} nuit${parseInt(clientInfo.nbJours)>1?'s':''}`}
                {veuxHeberg && ` · Hébergement demandé`}
                {veuxVoiture && ` · Transport demandé`}
              </p>
            </div>
            <Check size={16} color={C.vert} />
          </div>
        )}

        <button onClick={onNext} disabled={!valid}
          style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', background:valid?C.noir:'#e0d8cc', color:valid?C.orClair:'#aaa', fontWeight:700, padding:'15px', borderRadius:'9999px', border:'none', cursor:valid?'pointer':'not-allowed', fontSize:'0.95rem', transition:'all 0.3s', letterSpacing:'0.02em' }}
          onMouseEnter={e=>{ if(valid){e.currentTarget.style.background=C.or;e.currentTarget.style.color=C.noir} }}
          onMouseLeave={e=>{ if(valid){e.currentTarget.style.background=C.noir;e.currentTarget.style.color=C.orClair} }}>
          {valid ? <>Choisir mes activités <ArrowRight size={16} /></> : 'Remplissez au minimum : Prénom, Nom, Téléphone'}
        </button>
      </div>
    </div>
  )
}

// ─── Carte destination ────────────────────────────────────
function DestCard({ act, zone, totalVoyageurs, items, ajouterItem, supprimerItem }) {
  const dans = items.find(i => i.id === act.id)
  const prixTotal = act.prix && totalVoyageurs > 1 ? act.prix * totalVoyageurs : null
  const [hov, setHov] = useState(false)

  return (
    <div
      onClick={() => dans ? supprimerItem(act.id) : ajouterItem({...act})}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ borderRadius:'14px', overflow:'hidden', cursor:'pointer', border:`1.5px solid ${dans?C.vert:hov?C.or:C.border}`, background:'#fff', transform:hov&&!dans?'translateY(-3px)':'none', boxShadow:dans?`0 0 0 2px ${C.vert}33,0 4px 16px rgba(26,107,60,0.1)`:hov?`0 8px 24px rgba(28,18,8,0.12)`:'0 2px 8px rgba(28,18,8,0.05)', transition:'all 0.25s cubic-bezier(0.16,1,0.3,1)', position:'relative' }}>
      <div style={{ height:'105px', position:'relative', overflow:'hidden', background:zone.couleur+'22' }}>
        <img src={zone.image} alt={act.nom} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s', transform:hov?'scale(1.08)':'scale(1)' }} loading="lazy" onError={e=>{e.target.style.display='none'}} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(5,2,0,0.72) 0%,rgba(0,0,0,0.1) 60%,transparent 100%)' }} />
        {act.prix && (
          <div style={{ position:'absolute', bottom:'7px', left:'8px', background:dans?C.vert:`rgba(212,160,23,0.92)`, color:dans?'white':C.noir, borderRadius:'7px', padding:'2px 8px', fontSize:'0.6rem', fontWeight:800, transition:'background 0.2s' }}>
            {act.prix.toFixed(2).replace('.', ',')} €/p.
          </div>
        )}
        <div style={{ position:'absolute', top:'7px', right:'7px', width:'24px', height:'24px', borderRadius:'50%', background:dans?C.vert:'rgba(255,255,255,0.15)', backdropFilter:'blur(4px)', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', border:dans?'none':'1px solid rgba(255,255,255,0.3)' }}>
          {dans ? <Check size={13} color="white" strokeWidth={3}/> : <Plus size={12} color="rgba(255,255,255,0.7)" strokeWidth={2}/>}
        </div>
        <div style={{ position:'absolute', bottom:'7px', right:'8px', fontSize:'1rem', lineHeight:1 }}>{act.emoji||'📍'}</div>
      </div>
      <div style={{ padding:'9px 11px 10px' }}>
        <p style={{ fontWeight:700, fontSize:'0.82rem', color:C.noir, margin:'0 0 2px', lineHeight:1.25, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{act.nom}</p>
        <p style={{ fontSize:'0.68rem', fontWeight:600, margin:0, color:dans?C.vert:C.faint }}>
          {!act.prix?'Sur devis':dans&&prixTotal?`→ ${prixTotal.toFixed(2).replace('.', ',')} € total`:act.prix?`${act.prix.toFixed(2).replace('.', ',')} €/pers.`:''}
        </p>
      </div>
    </div>
  )
}

// ─── Carte zone/pôle ─────────────────────────────────────
function ZoneCard({ zone }) {
  const { items, ajouterItem, supprimerItem, totalVoyageurs } = usePanier()
  const [ouvert, setOuvert] = useState(false)
  const destinations = zone.activites?.filter(a=>!a.optionnel)||[]
  const options = zone.activites?.filter(a=>a.optionnel)||[]
  const nbDest = items.filter(i=>destinations.some(a=>a.id===i.id)).length
  const nbOpt = items.filter(i=>options.some(a=>a.id===i.id)).length
  const nb = nbDest+nbOpt

  return (
    <div style={{ borderRadius:'20px', overflow:'hidden', background:C.card, border:`1.5px solid ${ouvert?C.or:nb>0?C.vert+'44':C.border}`, boxShadow:ouvert?`0 12px 40px rgba(212,160,23,0.12)`:nb>0?`0 4px 20px rgba(26,107,60,0.08)`:'0 2px 10px rgba(28,18,8,0.05)', transition:'all 0.35s cubic-bezier(0.16,1,0.3,1)', marginBottom:'12px' }}>
      <button onClick={()=>setOuvert(!ouvert)}
        style={{ width:'100%', display:'flex', alignItems:'center', gap:'14px', padding:'16px 18px', background:ouvert?`${C.or}06`:'transparent', border:'none', cursor:'pointer', textAlign:'left' }}>
        <div style={{ position:'relative', width:'56px', height:'56px', borderRadius:'12px', overflow:'hidden', flexShrink:0 }}>
          <img src={zone.image} alt={zone.nom} style={{ width:'100%', height:'100%', objectFit:'cover' }} loading="lazy" onError={e=>{e.target.style.display='none';e.target.parentElement.style.background=zone.couleur+'33'}} />
          {nb>0 && <div style={{ position:'absolute', inset:0, background:'rgba(26,107,60,0.7)', display:'flex', alignItems:'center', justifyContent:'center' }}><Check size={22} color="white" strokeWidth={3}/></div>}
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'3px' }}>
            <span style={{ fontSize:'1.1rem', lineHeight:1 }}>{zone.emoji}</span>
            <span style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.05rem', fontWeight:700, color:C.noir }}>{zone.nom}</span>
            {nb>0 && <span style={{ background:C.vert, color:'white', borderRadius:'9999px', padding:'2px 8px', fontSize:'0.6rem', fontWeight:800 }}>✓ {nb}</span>}
          </div>
          <p style={{ color:C.muted, fontSize:'0.73rem', margin:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
            {destinations.length} destination{destinations.length>1?'s':''} · {zone.description}
          </p>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'8px', flexShrink:0 }}>
          {nb>0 && <div style={{ height:'3px', width:'40px', background:C.border, borderRadius:'9999px', overflow:'hidden' }}><div style={{ height:'100%', width:`${Math.min(100,Math.round(nbDest/Math.max(destinations.length,1)*100))}%`, background:`linear-gradient(to right,${C.vert},${C.or})`, transition:'width 0.5s ease' }} /></div>}
          <div style={{ width:'28px', height:'28px', borderRadius:'50%', background:ouvert?C.or+'22':`${C.or}10`, display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.3s' }}>
            <ChevronDown size={15} color={C.or} style={{ transition:'transform 0.3s', transform:ouvert?'rotate(180deg)':'none' }} />
          </div>
        </div>
      </button>

      <div style={{ maxHeight:ouvert?'3000px':0, overflow:'hidden', transition:'max-height 0.5s ease' }}>
        <div style={{ borderTop:`1px solid ${C.border}`, background:'#FDFAF5' }}>
          <div style={{ height:'2px', background:`linear-gradient(to right,${zone.couleur},${zone.couleur}33,transparent)` }} />
          <div style={{ padding:'14px 18px 18px' }}>
            <p style={{ fontSize:'0.67rem', fontWeight:700, color:zone.couleur, textTransform:'uppercase', letterSpacing:'0.1em', margin:'0 0 10px', display:'flex', alignItems:'center', gap:'5px' }}>
              <MapPin size={10} color={zone.couleur}/> Destinations à visiter
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(170px,1fr))', gap:'10px' }}>
              {destinations.map(act => (
                <DestCard key={act.id} act={act} zone={zone} totalVoyageurs={totalVoyageurs} items={items} ajouterItem={ajouterItem} supprimerItem={supprimerItem} />
              ))}
            </div>
            {options.length>0 && (
              <div style={{ marginTop:'12px', paddingTop:'12px', borderTop:`1px dashed ${zone.couleur}30` }}>
                <p style={{ fontSize:'0.67rem', fontWeight:700, color:'#7C3AED', textTransform:'uppercase', letterSpacing:'0.1em', margin:'0 0 8px' }}>Guide local — optionnel (1 seul suffit, choisissez la langue)</p>
                {options.map(act => {
                  const dans = items.find(i=>i.id===act.id)
                  const tv = Math.max(totalVoyageurs, 1)
                  const prixParPersonne = act.prixFixeDivise ? act.prixFixeDivise / tv : act.prix
                  const langue = act.nom.includes('Français') ? 'Français' : act.nom.includes('Anglais') ? 'Anglais' : act.nom.includes('Espagnol') ? 'Espagnol' : 'Guide'
                  return (
                    <div key={act.id}
                      onClick={() => dans ? supprimerItem(act.id) : ajouterItem({...act})}
                      style={{ display:'flex', alignItems:'center', gap:'10px', padding:'10px 12px', background:dans?'#F5F3FF':'white', borderRadius:'12px', border:`1.5px dashed ${dans?'#C4B5FD':'#DDD3C4'}`, cursor:'pointer', transition:'all 0.18s', userSelect:'none' }}
                      onMouseEnter={e=>{ if(!dans)e.currentTarget.style.background='#FAF5FF' }}
                      onMouseLeave={e=>{ e.currentTarget.style.background=dans?'#F5F3FF':'white' }}>
                      <span style={{ fontSize:'1rem', flexShrink:0 }}>{act.emoji}</span>
                      <div style={{ flex:1 }}>
                        <p style={{ fontWeight:700, fontSize:'0.84rem', color:'#5B21B6', margin:0 }}>Guide {langue}</p>
                        <p style={{ fontSize:'0.69rem', color:'#8B5CF6', fontWeight:600, margin:'1px 0 0' }}>
                          {prixParPersonne?.toFixed(2).replace('.', ',')} €/pers. {act.prixFixeDivise && `(25 € ÷ ${tv} pers.)`}
                        </p>
                      </div>
                      <div style={{ width:'26px', height:'26px', borderRadius:'50%', background:dans?'#EDE9FE':'#7C3AED', color:dans?'#7C3AED':'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all 0.2s' }}>
                        {dans ? <Check size={12} strokeWidth={3}/> : <Plus size={12} strokeWidth={2.5}/>}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Sidebar panier ───────────────────────────────────────
function PanierSidebar({ onBack }) {
  const { items, supprimerItem, totalActivites, totalVoyageurs, viderPanier, genererMessageWhatsApp, clientInfo } = usePanier()
  const [envoi, setEnvoi] = useState(false)
  const [envoye, setEnvoye] = useState(false)

  const veuxHeberg  = clientInfo.serviceHeberg === 'pegasen'
  const veuxRepas   = clientInfo.serviceRepas  === 'pegasen'
  const veuxVoiture = clientInfo.transport === 'vehicule_pegasen'
  const veuxTransfert = false
  const hasServices = veuxHeberg || veuxRepas || veuxVoiture

  async function soumettre() {
    if(items.length===0 || envoye) return
    setEnvoi(true)
    await sauvegarderCircuit(items, totalActivites, totalVoyageurs, clientInfo)
    const msg = genererMessageWhatsApp()
    viderPanier()
    try {
      sessionStorage.removeItem('pegasen_client')
      sessionStorage.removeItem('pegasen_items')
      sessionStorage.removeItem('pegasen_visites')
    } catch(e) {}
    setEnvoi(false)
    setEnvoye(true)
    window.open(`https://wa.me/+221788938254?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div style={{ background:C.card, borderRadius:'20px', boxShadow:'0 8px 40px rgba(28,18,8,0.1)', border:`1px solid ${C.border}`, position:'sticky', top:'82px', overflow:'hidden' }}>

      {/* En-tête sombre */}
      <div style={{ background:C.noir, padding:'1.25rem' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1rem' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
            <ShoppingCart size={15} color={C.or} />
            <span style={{ fontFamily:'"Playfair Display",serif', color:'white', fontSize:'1rem', fontWeight:700 }}>Mon Circuit</span>
          </div>
          {items.length>0 && <span style={{ background:C.or, color:C.noir, borderRadius:'9999px', padding:'2px 10px', fontSize:'0.7rem', fontWeight:800 }}>{items.length}</span>}
        </div>
        <div style={{ background:'rgba(255,255,255,0.07)', borderRadius:'10px', padding:'10px 12px', border:'1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'4px' }}>
            <span style={{ color:'white', fontWeight:700, fontSize:'0.88rem' }}>{clientInfo.prenom} {clientInfo.nom}</span>
            <button onClick={onBack} style={{ background:'none', border:'none', color:C.orClair, cursor:'pointer', fontSize:'0.72rem', fontWeight:600, fontFamily:'inherit' }}>Modifier</button>
          </div>
          <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.74rem', margin:0 }}>
            {totalVoyageurs} voyageur{totalVoyageurs>1?'s':''}
            {clientInfo.nbJours && ` · ${clientInfo.nbJours} nuits`}
          </p>
        </div>
      </div>

      {/* ── ACTIVITÉS ── */}
      <div style={{ padding:'10px', maxHeight:'260px', overflowY:'auto' }}>
        {items.length===0 ? (
          <div style={{ textAlign:'center', padding:'2rem 1rem' }}>
            <p style={{ color:C.muted, fontSize:'0.85rem', margin:'0 0 4px', fontWeight:600 }}>Aucune activité</p>
            <p style={{ color:C.faint, fontSize:'0.78rem', margin:0 }}>Ouvrez un pôle et choisissez vos destinations</p>
          </div>
        ) : items.map(item => (
          <div key={item.id} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'9px 10px', background:'#FAFAF7', borderRadius:'10px', border:`1px solid ${C.border}`, marginBottom:'5px' }}>
            <span style={{ fontSize:'0.9rem', flexShrink:0 }}>{item.emoji||'📍'}</span>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontWeight:600, fontSize:'0.78rem', color:C.noir, margin:'0 0 1px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.nom}</p>
              <p style={{ fontSize:'0.68rem', color:item.optionnel?'#8B5CF6':C.vert, fontWeight:600, margin:0 }}>
                {item.prixFixeDivise
                  ? `${(item.prixFixeDivise/Math.max(totalVoyageurs,1)).toFixed(2).replace('.', ',')} €/pers.`
                  : item.optionnel?'Guide':item.prix?`${(item.prix*totalVoyageurs).toFixed(2).replace('.', ',')} €`:'Devis'}
              </p>
            </div>
            <button onClick={()=>supprimerItem(item.id)} style={{ background:'none', border:'none', color:C.faint, cursor:'pointer', padding:'2px' }}
              onMouseEnter={e=>e.currentTarget.style.color=C.rouge}
              onMouseLeave={e=>e.currentTarget.style.color=C.faint}>
              <X size={12}/>
            </button>
          </div>
        ))}
      </div>

      <div style={{ padding:'10px 12px', display:'flex', flexDirection:'column', gap:'8px', borderTop:`1px solid ${C.border}` }}>

        {/* Total activités */}
        <div style={{ background:'#F0FDF4', borderRadius:'12px', padding:'11px 14px', border:'1px solid #D1FAE5' }}>
          <p style={{ color:'#065F46', fontSize:'0.67rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em', margin:'0 0 3px' }}>Total activités</p>
          <p style={{ fontFamily:'"Playfair Display",serif', fontWeight:800, color:'#065F46', fontSize:'1.2rem', margin:'0 0 1px' }}>
            {totalActivites>0 ? `${totalActivites.toFixed(2).replace('.', ',')} €` : 'Sur devis'}
          </p>
          <p style={{ color:'#6B7280', fontSize:'0.66rem', margin:0 }}>
            {totalVoyageurs} voyageur{totalVoyageurs>1?'s':''} · {items.filter(i=>!i.optionnel).length} destination{items.filter(i=>!i.optionnel).length>1?'s':''}
          </p>
        </div>

        {/* Services séparés */}
        {hasServices && (
          <div style={{ background:'#F8F4FF', borderRadius:'12px', padding:'11px 14px', border:'1px solid #E9D5FF' }}>
            <p style={{ color:'#6D28D9', fontSize:'0.67rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em', margin:'0 0 6px' }}>Devis séparé</p>
            {veuxHeberg && (
              <p style={{ fontSize:'0.79rem', color:'#7C3AED', margin:'0 0 3px', display:'flex', alignItems:'center', gap:'5px' }}>
                <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#8B5CF6', flexShrink:0, display:'inline-block' }} />
                Hébergement {clientInfo.nbChambres && `· ${clientInfo.nbChambres} ch.`} {clientInfo.typeChambres && `${clientInfo.typeChambres}`}
              </p>
            )}
            {veuxRepas && (
              <p style={{ fontSize:'0.79rem', color:'#7C3AED', margin:'0 0 3px', display:'flex', alignItems:'center', gap:'5px' }}>
                <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#F59E0B', flexShrink:0, display:'inline-block' }} />
                Restauration {clientInfo.regimeRepas && `· ${clientInfo.regimeRepas}`}
              </p>
            )}
            {veuxVoiture && (
              <p style={{ fontSize:'0.79rem', color:'#7C3AED', margin:0, display:'flex', alignItems:'center', gap:'5px' }}>
                <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#0EA5E9', flexShrink:0, display:'inline-block' }} />
                Transport · Kia Carnival avec chauffeur
              </p>
            )}
            <p style={{ fontSize:'0.7rem', color:'#A78BFA', margin:'6px 0 0', fontStyle:'italic' }}>
              Calculé séparément et inclus dans votre devis complet
            </p>
          </div>
        )}

        {/* Bouton envoi / Confirmation */}
        {envoye ? (
          <div style={{ background:'linear-gradient(160deg,#F0FDF4,#E8FAF0)', borderRadius:'14px', padding:'1.5rem', textAlign:'center', border:'2px solid #1A6B3C' }}>
            <div style={{ width:'52px', height:'52px', borderRadius:'50%', background:'#1A6B3C', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 0.85rem', fontSize:'1.4rem', boxShadow:'0 4px 20px rgba(26,107,60,0.3)' }}>✓</div>
            <h3 style={{ fontFamily:'"Playfair Display",serif', fontSize:'1.05rem', color:'#1A6B3C', margin:'0 0 0.4rem' }}>Demande envoyée !</h3>
            <p style={{ fontSize:'0.8rem', color:'#2D5A3D', lineHeight:1.6, margin:'0 0 0.5rem' }}>
              Notre équipe vous contactera sous <strong>24h</strong> pour confirmer et vous envoyer le devis complet.
            </p>
            <p style={{ fontSize:'0.72rem', color:'#1A6B3C', fontWeight:600, margin:0 }}>
              Vérifiez WhatsApp — la conversation s'est ouverte
            </p>
          </div>
        ) : (
          <button onClick={soumettre} disabled={envoi || items.length===0}
            style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', background:items.length===0?'#e0d8cc':envoi?C.faint:'#22c55e', color:'white', fontWeight:700, padding:'13px', borderRadius:'12px', border:'none', cursor:items.length===0||envoi?'not-allowed':'pointer', fontSize:'0.88rem', transition:'all 0.3s' }}
            onMouseEnter={e=>{ if(items.length>0&&!envoi)e.currentTarget.style.background='#16a34a' }}
            onMouseLeave={e=>e.currentTarget.style.background=items.length===0?'#e0d8cc':envoi?C.faint:'#22c55e'}>
            <Phone size={14}/> {envoi?'Envoi en cours...':items.length===0?'Ajoutez des activités':'Envoyer ma demande'}
          </button>
        )}

        <button onClick={viderPanier}
          style={{ width:'100%', background:'none', border:`1px solid ${C.border}`, color:C.faint, padding:'7px', borderRadius:'10px', cursor:'pointer', fontSize:'0.75rem', transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', gap:'5px', fontFamily:'inherit' }}
          onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.rouge;e.currentTarget.style.color=C.rouge }}
          onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border;e.currentTarget.style.color=C.faint }}>
          <Trash2 size={12}/> Effacer tout
        </button>
      </div>
    </div>
  )
}

// ─── PAGE PRINCIPALE ──────────────────────────────────────
export default function PanierPage() {
  const [etape, setEtape] = useState(1)
  const { clientInfo, totalVoyageurs } = usePanier()

  return (
    <div style={{ background:C.bg, minHeight:'100vh' }}>
      <div style={{ position:'relative', background:`linear-gradient(160deg,${C.noir} 0%,#1a3a1a 100%)`, padding:'clamp(5.5rem,13vw,8.5rem) 1.5rem 3rem', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'3px', background:`linear-gradient(to right,${C.vert},${C.or},${C.rouge})` }} />
        <div style={{ maxWidth:'700px', margin:'0 auto', textAlign:'center', position:'relative', zIndex:1 }}>
          <h1 style={{ fontFamily:'"Playfair Display",serif', fontSize:'clamp(1.8rem,5vw,2.8rem)', color:'white', margin:'0 0 0.5rem', lineHeight:1.1 }}>
            Composez votre <span style={{ color:C.or }}>circuit</span>
          </h1>
          <p style={{ fontFamily:'"Cormorant Garamond",serif', fontSize:'1.05rem', fontStyle:'italic', color:'rgba(255,255,255,0.6)', margin:'0 0 1.75rem' }}>
            Je connais le Sénégal · Je compose mon programme
          </p>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}>
            {[{n:1,l:'Mes informations'},{n:2,l:'Mes activités'},{n:3,l:'Envoi WhatsApp'}].map(({n,l},i,arr)=>(
              <div key={n} style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                  <div style={{ width:'26px', height:'26px', borderRadius:'50%', background:etape>n?C.vert:etape===n?C.or:'rgba(255,255,255,0.12)', color:etape>n?'white':etape===n?C.noir:'rgba(255,255,255,0.4)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:'0.72rem', transition:'all 0.3s', flexShrink:0 }}>
                    {etape>n?<Check size={12} strokeWidth={3}/>:n}
                  </div>
                  <span style={{ color:etape>=n?'white':'rgba(255,255,255,0.35)', fontSize:'0.78rem', fontWeight:etape===n?700:400 }}>{l}</span>
                </div>
                {i<arr.length-1&&<span style={{ color:'rgba(255,255,255,0.2)', fontSize:'0.8rem' }}>›</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:'1300px', margin:'0 auto', padding:'2.5rem 1.25rem 4rem' }}>
        {etape===1 && <EtapeClient onNext={()=>setEtape(2)} />}
        {etape===2 && (
          <div>
            <div style={{ background:C.card, borderRadius:'14px', padding:'1rem 1.25rem', marginBottom:'1.5rem', boxShadow:'0 4px 16px rgba(28,18,8,0.06)', border:`1px solid ${C.or}25`, display:'flex', alignItems:'center', gap:'1rem', flexWrap:'wrap' }}>
              <div style={{ width:'42px', height:'42px', background:`${C.or}14`, borderRadius:'11px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', fontWeight:800, color:C.or, flexShrink:0 }}>
                {clientInfo.prenom?.[0]?.toUpperCase()||'?'}
              </div>
              <div style={{ flex:1 }}>
                <p style={{ fontWeight:700, color:C.noir, margin:'0 0 3px', fontSize:'0.92rem' }}>
                  {clientInfo.prenom} {clientInfo.nom}
                  {clientInfo.nationalite && <span style={{ color:C.muted, fontWeight:400 }}> · {clientInfo.nationalite}</span>}
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'4px' }}>
                  {[totalVoyageurs>0&&`${totalVoyageurs} voyageur${totalVoyageurs>1?'s':''}`, clientInfo.nbJours&&`${clientInfo.nbJours} nuits`, clientInfo.serviceHeberg==='pegasen'&&'Hébergement demandé', clientInfo.transport==='vehicule_pegasen'&&'Transport demandé'].filter(Boolean).map(t=>(
                    <span key={t} style={{ background:C.bg, color:C.muted, borderRadius:'9999px', padding:'2px 9px', fontSize:'0.72rem' }}>{t}</span>
                  ))}
                </div>
              </div>
              <button onClick={()=>setEtape(1)}
                style={{ display:'flex', alignItems:'center', gap:'5px', background:'transparent', border:`1.5px solid ${C.or}40`, color:C.or, padding:'7px 14px', borderRadius:'9999px', cursor:'pointer', fontSize:'0.78rem', fontWeight:600, transition:'all 0.2s', fontFamily:'inherit', flexShrink:0 }}
                onMouseEnter={e=>e.currentTarget.style.background=`${C.or}12`}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                Modifier
              </button>
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,360px),1fr))', gap:'2rem', alignItems:'start' }}>
              <div>
                <p style={{ color:C.muted, fontSize:'0.82rem', marginBottom:'1rem', display:'flex', alignItems:'center', gap:'6px' }}>
                  <MapPin size={12} color={C.or}/> Cliquez sur un pôle pour voir et choisir ses destinations
                </p>
                {ZONES_PANIER.map(zone=><ZoneCard key={zone.id} zone={zone}/>)}
              </div>
              <PanierSidebar onBack={()=>setEtape(1)} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}