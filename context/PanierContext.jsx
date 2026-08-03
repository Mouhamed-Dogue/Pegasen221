import { createContext, useContext, useState, useEffect } from 'react'

const PanierContext = createContext(null)

const DEFAULT_CLIENT = {
  prenom: '', nom: '', telephone: '', email: '',
  nationalite: '', pays: '',
  dateArrivee: '', dateDepart: '', nbJours: '',
  adultes: '1', enfantsMoins12: '0', enfants12a17: '0',
  nbChambres: '1', typeChambres: '', regimeRepas: '', typeLogement: '', transport: '', serviceHeberg: '', serviceRepas: '',
}

function loadFromSession() {
  try {
    const saved = sessionStorage.getItem('pegasen_client')
    return saved ? { ...DEFAULT_CLIENT, ...JSON.parse(saved) } : DEFAULT_CLIENT
  } catch { return DEFAULT_CLIENT }
}

function loadItemsFromSession() {
  try {
    const saved = sessionStorage.getItem('pegasen_items')
    return saved ? JSON.parse(saved) : []
  } catch { return [] }
}

function loadVisitesFromSession() {
  try {
    const saved = sessionStorage.getItem('pegasen_visites')
    return saved ? JSON.parse(saved) : {}
  } catch { return {} }
}

export function PanierProvider({ children }) {
  const [items, setItems] = useState(loadItemsFromSession)
  const [nbVisites, setNbVisites] = useState(loadVisitesFromSession)
  const [clientInfo, setClientInfoState] = useState(loadFromSession)

  // Sauvegarder dans sessionStorage à chaque changement
  function setClientInfo(val) {
    const newVal = typeof val === 'function' ? val(clientInfo) : val
    setClientInfoState(newVal)
    try { sessionStorage.setItem('pegasen_client', JSON.stringify(newVal)) } catch {}
  }

  useEffect(() => {
    try { sessionStorage.setItem('pegasen_items', JSON.stringify(items)) } catch {}
  }, [items])

  useEffect(() => {
    try { sessionStorage.setItem('pegasen_visites', JSON.stringify(nbVisites)) } catch {}
  }, [nbVisites])

  function ajouterItem(item) {
    setItems(prev => {
      if (prev.find(i => i.id === item.id)) return prev
      // Guide optionnel : UN SEUL autorisé — remplace l'éventuel guide précédent
      if (item.optionnel) {
        const sansGuides = prev.filter(i => !i.optionnel)
        return [...sansGuides, { ...item }]
      }
      return [...prev, { ...item }]
    })
    setNbVisites(prev => ({ ...prev, [item.id]: prev[item.id] || 1 }))
  }

  function supprimerItem(id) {
    setItems(prev => prev.filter(i => i.id !== id))
    setNbVisites(prev => { const n = { ...prev }; delete n[id]; return n })
  }

  function setVisites(id, val) {
    setNbVisites(prev => ({ ...prev, [id]: Math.max(1, val) }))
  }

  function viderPanier() {
    setItems([])
    setNbVisites({})
    try { sessionStorage.removeItem('pegasen_items'); sessionStorage.removeItem('pegasen_visites') } catch {}
  }

  function getTotalVoyageurs(info = clientInfo) {
    return (parseInt(info.adultes) || 1)
      + (parseInt(info.enfantsMoins12) || 0)
      + (parseInt(info.enfants12a17) || 0)
  }

  const totalVoyageurs = getTotalVoyageurs()
  const nbJours = parseInt(clientInfo.nbJours) || 1

  // Prix en euros avec remise -20% pour enfants -12ans
  const adultes = parseInt(clientInfo.adultes) || 1
  const enfantsMoins12 = parseInt(clientInfo.enfantsMoins12) || 0
  const enfants12a17 = parseInt(clientInfo.enfants12a17) || 0

  const totalActivites = items.reduce((sum, item) => {
    if (item.surDevis) return sum
    const v = nbVisites[item.id] || 1
    // Guide local : prix fixe divisé par le nombre total de voyageurs (pas multiplié)
    if (item.prixFixeDivise) {
      const tv = Math.max(adultes + enfantsMoins12 + enfants12a17, 1)
      return sum + (item.prixFixeDivise / tv) * v
    }
    if (!item.prix) return sum
    const prixAdultes = item.prix * adultes * v
    const prixEnfantsMoins12 = item.prix * 0.80 * enfantsMoins12 * v  // -20%
    const prixEnfants12a17 = item.prix * enfants12a17 * v              // plein tarif
    return sum + prixAdultes + prixEnfantsMoins12 + prixEnfants12a17
  }, 0)

  const nombreItems = items.length

  function genererMessageWhatsApp() {
    if (items.length === 0) return ''
    const c = clientInfo
    const tv = getTotalVoyageurs(c)
    const jours = parseInt(c.nbJours) || 1

    const fmt = n => n.toFixed(2).replace('.', ',') + ' €'
    const lignes = items.map(item => {
      const vis = nbVisites[item.id] || 1
      const adultesC = parseInt(c.adultes) || 1
      const enf12C = parseInt(c.enfantsMoins12) || 0
      const enf17C = parseInt(c.enfants12a17) || 0
      if (item.prixFixeDivise) {
        const tv = Math.max(adultesC + enf12C + enf17C, 1)
        const prixParPersonne = item.prixFixeDivise / tv
        const total = prixParPersonne * vis
        return `• ${item.nom}\n  ${fmt(total)} (${fmt(item.prixFixeDivise)} ÷ ${tv} pers.)`
      }
      if (item.surDevis || !item.prix) return `• ${item.nom}\n  Sur devis`
      const total = (item.prix * adultesC + item.prix * 0.80 * enf12C + item.prix * enf17C) * vis
      let detail = `${fmt(item.prix)} × ${adultesC} adulte${adultesC>1?'s':''}`
      if (enf12C > 0) detail += ` + ${enf12C} enfant${enf12C>1?'s':''} (-12ans, -20%)`
      if (enf17C > 0) detail += ` + ${enf17C} ado${enf17C>1?'s':''}`
      return `• ${item.nom}\n  ${fmt(total)} (${detail})`
    }).join('\n')

    const adC = parseInt(c.adultes)||1
    const e12C = parseInt(c.enfantsMoins12)||0
    const e17C = parseInt(c.enfants12a17)||0
    const totalCalc = items.reduce((sum, item) => {
      const v = nbVisites[item.id] || 1
      if (item.prixFixeDivise) {
        const tv = Math.max(adC + e12C + e17C, 1)
        return sum + (item.prixFixeDivise / tv) * v
      }
      if (item.surDevis || !item.prix) return sum
      return sum + (item.prix*adC + item.prix*0.80*e12C + item.prix*e17C) * v
    }, 0)
    const totalStr = totalCalc > 0 ? `${totalCalc.toFixed(2).replace('.', ',')} €` : 'Sur devis'


    return `Bonjour PEGASEN221 Excursions !

Je souhaite composer mon circuit au Sénégal.

INFORMATIONS PERSONNELLES
Nom : ${c.prenom} ${c.nom}
Téléphone : ${c.telephone || '—'}
Email : ${c.email || '—'}
Nationalité : ${c.nationalite || '—'}
Pays : ${c.pays || '—'}

DATES ET VOYAGEURS
Arrivée : ${c.dateArrivee || '—'}
Départ : ${c.dateDepart || '—'}
Durée : ${jours} nuit(s)
Adultes (18+) : ${c.adultes}
Enfants (-12 ans) : ${c.enfantsMoins12}
Enfants (12-17 ans) : ${c.enfants12a17}
Total voyageurs : ${tv}

HÉBERGEMENT SOUHAITÉ (sur devis)
Nombre de chambres : ${c.nbChambres}
Type de chambre : ${c.typeChambres || '—'}
Type de logement : ${c.typeLogement || '—'}
Régime repas : ${c.regimeRepas || '—'}
Durée : ${jours} nuit(s) × ${c.nbChambres} chambre(s)

ACTIVITÉS CHOISIES
${lignes}

TOTAL ACTIVITÉS : ${totalStr}
HÉBERGEMENT + REPAS : En attente du devis PEGASEN221

Merci de me recontacter avec le budget complet !`
  }

  return (
    <PanierContext.Provider value={{
      items, ajouterItem, supprimerItem, viderPanier,
      nbVisites, setVisites,
      totalActivites, totalVoyageurs, nbJours,
      nombreItems, clientInfo, setClientInfo,
      genererMessageWhatsApp,
    }}>
      {children}
    </PanierContext.Provider>
  )
}

export function usePanier() {
  const ctx = useContext(PanierContext)
  if (!ctx) throw new Error('usePanier doit être dans PanierProvider')
  return ctx
}