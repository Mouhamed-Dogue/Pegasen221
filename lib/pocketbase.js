import PocketBase from 'pocketbase'

export const pb = new PocketBase('http://localhost:8090') // Remplacez par l'URL de votre instance PocketBase

// ── Sauvegarder une demande "Je m'en remets à vous" ──────
export async function sauvegarderDemande(formData) {
  try {
    const record = await pb.collection('demandes').create({
      type: 'remets_a_vous',
      prenom: formData.prenom || '',
      nom: formData.nom || '',
      email: formData.email || '',
      telephone: formData.telephone || '',
      pays: formData.pays || '',
      nationalite: formData.nationalite || '',
      date_arrivee: formData.dateArrivee || '',
      date_depart: formData.dateDepart || '',
      nb_jours: formData.nbJours || '',
      adultes: formData.adultes || '',
      enfants: `${formData.enfantsMoins12 || 0} (- 12 ans) + ${formData.enfants12a17 || 0} (12-17 ans)`,
      avec_enfants: (parseInt(formData.enfantsMoins12) > 0 || parseInt(formData.enfants12a17) > 0) ? 'oui' : 'non',
      type_voyage: formData.typeVoyage || '',
      ambiances: formData.ambiances?.join(', ') || '',
      budget: formData.budget || '',
      contact_prefere: formData.contactPrefere || 'WhatsApp',
      destinations: formData.destinations || '',
      besoins: formData.besoinsSpeciaux || '',
      statut: 'en_attente',
      activites: '',
      total_cfa: '',
      nb_chambres: formData.nbChambres || '1',
      type_chambre: formData.typeChambres || '',
      type_logement: formData.typeLogement || '',
      regime_repas: formData.regimeRepas || '',
      // Nouveaux champs services séparés
      serviceHeberg: formData.serviceHeberg || '',
      serviceRepas: formData.serviceRepas || '',
      transport: formData.transport || '',
      services: [
        formData.serviceHeberg === 'pegasen' ? 'Hébergement via PEGASEN221' : formData.serviceHeberg === 'autonome' ? 'Hébergement autonome' : '',
        formData.serviceRepas  === 'pegasen' ? 'Repas via PEGASEN221'      : formData.serviceRepas  === 'autonome' ? 'Repas autonome'      : '',
        formData.transport === 'vehicule_pegasen' ? 'Véhicule PEGASEN221' : formData.transport === 'propre_vehicule' ? 'Propre véhicule' : '',
      ].filter(Boolean).join(' · ') || '',
    })
    return { success: true, id: record.id }
  } catch (err) {
    console.error('Erreur PocketBase:', err)
    return { success: false, error: err.message }
  }
}

// ── Sauvegarder un circuit "Je connais le Sénégal" ───────
export async function sauvegarderCircuit(items, total, totalVoyageurs, clientInfo = {}) {
  try {
    const tv = Math.max(
      (parseInt(clientInfo.adultes) || 1) +
      (parseInt(clientInfo.enfantsMoins12) || 0) +
      (parseInt(clientInfo.enfants12a17) || 0),
      totalVoyageurs || 1
    )

    const activitesTexte = items.map(item => {
      if (item.prixFixeDivise) {
        const prixParPersonne = item.prixFixeDivise / tv
        return `${item.nom} (${item.zone || ''}) — 25 € ÷ ${tv} pers. = ${prixParPersonne.toFixed(2).replace('.', ',')} €/pers.`
      }
      if (item.surDevis || !item.prix) return `${item.nom} (${item.zone || ''}) — Sur devis`
      const prixTotal = item.prix * tv
      return `${item.nom} (${item.zone || ''}) — ${tv} pers. = ${prixTotal.toFixed(2).replace('.', ',')} €`
    }).join('\n')

    const totalCorrige = items.reduce((sum, item) => {
      if (item.prixFixeDivise) return sum + item.prixFixeDivise
      if (item.surDevis || !item.prix) return sum
      return sum + item.prix * tv
    }, 0)

    const nbChambres  = parseInt(clientInfo.nbChambres) || 1
    const enfantsMoins12 = parseInt(clientInfo.enfantsMoins12) || 0
    const enfants12a17   = parseInt(clientInfo.enfants12a17)   || 0

    const record = await pb.collection('demandes').create({
      type: 'connais_senegal',
      prenom: clientInfo.prenom || '',
      nom: clientInfo.nom || '',
      email: clientInfo.email || '',
      telephone: clientInfo.telephone || '',
      pays: clientInfo.pays || '',
      nationalite: clientInfo.nationalite || '',
      date_arrivee: clientInfo.dateArrivee || '',
      date_depart: clientInfo.dateDepart || '',
      nb_jours: clientInfo.nbJours || '',
      adultes: String(parseInt(clientInfo.adultes) || 1),
      enfants: `${enfantsMoins12} (- 12 ans) + ${enfants12a17} (12-17 ans)`,
      avec_enfants: (enfantsMoins12 > 0 || enfants12a17 > 0) ? 'oui' : 'non',
      type_voyage: 'Circuit personnalisé',
      contact_prefere: clientInfo.contactPrefere || 'WhatsApp',
      destinations: items.map(i => i.zone).filter((v, i, a) => v && a.indexOf(v) === i).join(', '),
      statut: 'en_attente',
      activites: activitesTexte,
      total_cfa: totalCorrige > 0 ? `${totalCorrige.toFixed(2).replace('.', ',')} €` : 'Sur devis',

      // ── Hébergement ───────────────────────────────────────
      nb_chambres:   String(nbChambres),
      type_chambre:  clientInfo.typeChambres  || '',
      type_logement: clientInfo.typeLogement  || '',
      regime_repas:  clientInfo.regimeRepas   || '',

      // ── Services séparés (nouveaux champs) ────────────────
      serviceHeberg: clientInfo.serviceHeberg || '',
      serviceRepas:  clientInfo.serviceRepas  || '',
      transport:     clientInfo.transport === 'propre_vehicule'  ? 'Propre véhicule'
                   : clientInfo.transport === 'vehicule_pegasen' ? 'Véhicule PEGASEN221'
                   : 'Non précisé',
      services: [
        clientInfo.serviceHeberg === 'pegasen'        ? 'Hébergement via PEGASEN221' : clientInfo.serviceHeberg === 'autonome' ? 'Hébergement autonome' : '',
        clientInfo.serviceRepas  === 'pegasen'        ? 'Repas via PEGASEN221'       : clientInfo.serviceRepas  === 'autonome' ? 'Repas autonome'       : '',
        clientInfo.transport     === 'propre_vehicule'  ? 'Propre véhicule'          : clientInfo.transport     === 'vehicule_pegasen' ? 'Véhicule PEGASEN221' : '',
        clientInfo.transfertAeroport ? 'Transfert aéroport demandé' : '',
      ].filter(Boolean).join(' · ') || 'Non précisé',
    })
    return { success: true, id: record.id }
  } catch (err) {
    console.error('Erreur PocketBase:', err)
    return { success: false, error: err.message }
  }
}

// ── Récupérer toutes les demandes (admin) ─────────────────
export async function getDemandes(statut = null) {
  try {
    const filter = statut ? `statut = "${statut}"` : ''
    const records = await pb.collection('demandes').getFullList({
      sort: '-created',
      filter,
      requestKey: null,
    })
    return records
  } catch (err) {
    console.error('Erreur:', err)
    return []
  }
}

// ── Mettre à jour le statut ───────────────────────────────
export async function updateStatut(id, statut, notes = '') {
  try {
    await pb.collection('demandes').update(id, { statut, notes })
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

// ── Supprimer ─────────────────────────────────────────────
export async function supprimerDemande(id) {
  try {
    await pb.collection('demandes').delete(id)
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

// ── Connexion admin ───────────────────────────────────────
export async function loginAdmin(email, password) {
  try {
    await pb.collection('_superusers').authWithPassword(email, password)
    return { success: true }
  } catch {
    try {
      await pb.admins.authWithPassword(email, password)
      return { success: true }
    } catch (err) {
      return { success: false, error: 'Email ou mot de passe incorrect' }
    }
  }
}

export function logoutAdmin()      { pb.authStore.clear() }
export function isAdminConnecte()  { return pb.authStore.isValid && pb.authStore.token !== '' }

// ── DOCUMENTATION — fiches conseils par site (gérées par l'admin) ──────
// Collection "documentation" — un enregistrement par site_id (ex: 'cs-crocodiles')

export async function getDocumentations() {
  try {
    const records = await pb.collection('documentation').getFullList({
      sort: 'site_id',
      requestKey: null,
    })
    return records
  } catch (err) {
    console.error('Erreur getDocumentations:', err)
    return []
  }
}

export async function getDocumentationParSite(siteId) {
  try {
    const record = await pb.collection('documentation').getFirstListItem(`site_id = "${siteId}"`, { requestKey: null })
    return record
  } catch {
    return null
  }
}

// Crée la fiche si elle n'existe pas, sinon la met à jour
export async function sauvegarderDocumentation(siteId, data) {
  try {
    let existant = null
    try {
      existant = await pb.collection('documentation').getFirstListItem(`site_id = "${siteId}"`, { requestKey: null })
    } catch { /* n'existe pas encore */ }

    const payload = {
      site_id: siteId,
      nom_site: data.nomSite || '',
      pole: data.pole || '',
      periode_idoine: data.periodeIdoine || '',
      tenue: data.tenue || '',
      a_emporter: data.aEmporter || '',
      difficulte: data.difficulte || '',
      securite: data.securite || '',
      notes_libres: data.notesLibres || '',
      publie: data.publie !== undefined ? data.publie : true,
    }

    if (existant) {
      const record = await pb.collection('documentation').update(existant.id, payload)
      return { success: true, id: record.id }
    } else {
      const record = await pb.collection('documentation').create(payload)
      return { success: true, id: record.id }
    }
  } catch (err) {
    console.error('Erreur sauvegarderDocumentation:', err)
    return { success: false, error: err.message }
  }
}

export async function supprimerDocumentation(id) {
  try {
    await pb.collection('documentation').delete(id)
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

// ── TRANSFERTS — demandes de trajet aéroport/hôtel ─────────
export async function sauvegarderTransfert(data) {
  try {
    const record = await pb.collection('transferts').create({
      prenom: data.prenom || '',
      nom: data.nom || '',
      telephone: data.telephone || '',
      email: data.email || '',
      sens: data.sens || '',
      date_heure: data.dateHeure || '',
      numero_vol: data.numeroVol || '',
      lieu_prise_en_charge: data.lieuPriseEnCharge || '',
      lieu_depose: data.lieuDepose || '',
      nb_personnes: data.nbPersonnes || '1',
      nb_bagages: data.nbBagages || '',
      date_heure_retour: data.dateHeureRetour || '',
      numero_vol_retour: data.numeroVolRetour || '',
      notes: data.notes || '',
      statut: 'en_attente',
    })
    return { success: true, id: record.id }
  } catch (err) {
    console.error('Erreur sauvegarderTransfert:', err)
    return { success: false, error: err.message }
  }
}

export async function getTransferts() {
  try {
    const records = await pb.collection('transferts').getFullList({ sort: '-created', requestKey: null })
    return records
  } catch (err) {
    console.error('Erreur getTransferts:', err)
    return []
  }
}

export async function updateStatutTransfert(id, statut) {
  try {
    await pb.collection('transferts').update(id, { statut })
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

export async function supprimerTransfert(id) {
  try {
    await pb.collection('transferts').delete(id)
    return { success: true }
  } catch (err) {
    return { success: false, error: err.message }
  }
}

// ── VLOG — publications admin (événements, coulisses, actualités) ──────────

export async function getVlogPosts(categorie = null) {
  try {
    const filter = categorie ? `categorie = "${categorie}" && publie = true` : 'publie = true'
    const records = await pb.collection('vlog_posts').getFullList({
      sort: '-created', filter, requestKey: null,
      expand: '',
    })
    return records
  } catch (err) {
    console.error('Erreur getVlogPosts:', err)
    return []
  }
}

export async function getAllVlogPosts() {
  try {
    const records = await pb.collection('vlog_posts').getFullList({ sort: '-created', requestKey: null })
    return records
  } catch (err) { return [] }
}

export async function creerVlogPost(data, fichier = null) {
  try {
    const formData = new FormData()
    formData.append('titre', data.titre || '')
    formData.append('categorie', data.categorie || '')
    formData.append('extrait', data.extrait || '')
    formData.append('texte_complet', data.texteComplet || '')
    formData.append('tags', data.tags || '')
    formData.append('emoji', data.emoji || '')
    formData.append('publie', data.publie ? 'true' : 'false')
    if (fichier) formData.append('media', fichier)
    const record = await pb.collection('vlog_posts').create(formData)
    return { success: true, id: record.id }
  } catch (err) {
    console.error('Erreur creerVlogPost:', err)
    return { success: false, error: err.message }
  }
}

export async function modifierVlogPost(id, data, fichier = null) {
  try {
    const formData = new FormData()
    formData.append('titre', data.titre || '')
    formData.append('categorie', data.categorie || '')
    formData.append('extrait', data.extrait || '')
    formData.append('texte_complet', data.texteComplet || '')
    formData.append('tags', data.tags || '')
    formData.append('emoji', data.emoji || '')
    formData.append('publie', data.publie ? 'true' : 'false')
    if (fichier) formData.append('media', fichier)
    const record = await pb.collection('vlog_posts').update(id, formData)
    return { success: true, id: record.id }
  } catch (err) {
    // Afficher le détail complet pour debug
    console.error('Erreur modifierVlogPost:', err)
    console.error('Détail erreur:', JSON.stringify(err?.data || err?.response?.data || err, null, 2))
    const detail = err?.data?.data ? JSON.stringify(err.data.data) : (err?.message || 'Erreur inconnue')
    return { success: false, error: detail }
  }
}

export async function supprimerVlogPost(id) {
  try {
    await pb.collection('vlog_posts').delete(id)
    return { success: true }
  } catch (err) { return { success: false, error: err.message } }
}

// ── TÉMOIGNAGES — soumis par clients, validés par admin ─────────────────────

export async function getTemoignages(seulementValides = true) {
  try {
    const filter = seulementValides ? 'valide = true' : ''
    const records = await pb.collection('temoignages').getFullList({
      sort: '-created', filter, requestKey: null,
    })
    return records
  } catch (err) {
    console.error('Erreur getTemoignages:', err)
    return []
  }
}

export async function soumettreTemoingage(data) {
  try {
    const record = await pb.collection('temoignages').create({
      prenom: data.prenom || '',
      nom: data.nom || '',
      pays: data.pays || '',
      etoiles: data.etoiles || 5,
      texte: data.texte || '',
      excursion: data.excursion || '',
      valide: false,
    })
    return { success: true, id: record.id }
  } catch (err) {
    console.error('Erreur soumettreTemoingage:', err)
    return { success: false, error: err.message }
  }
}

export async function validerTemoignage(id, valide) {
  try {
    await pb.collection('temoignages').update(id, { valide })
    return { success: true }
  } catch (err) { return { success: false, error: err.message } }
}

export async function supprimerTemoignage(id) {
  try {
    await pb.collection('temoignages').delete(id)
    return { success: true }
  } catch (err) { return { success: false, error: err.message } }
}

// Helper : URL media PocketBase
export function getMediaUrl(record, fieldName = 'media') {
  if (!record || !record[fieldName]) return null
  try {
    // PocketBase JS SDK v0.x
    if (typeof pb.getFileUrl === 'function') {
      return pb.getFileUrl(record, record[fieldName])
    }
    // PocketBase JS SDK v0.21+ 
    if (typeof pb.files?.getURL === 'function') {
      return pb.files.getURL(record, record[fieldName])
    }
    // Fallback manuel : construire l'URL directement
    const baseUrl = pb.baseUrl || pb.baseURL || 'http://85.217.171.58'
    return `${baseUrl}/api/files/${record.collectionId}/${record.id}/${record[fieldName]}`
  } catch {
    const baseUrl = 'http://85.217.171.58'
    return `${baseUrl}/api/files/${record.collectionId}/${record.id}/${record[fieldName]}`
  }
}