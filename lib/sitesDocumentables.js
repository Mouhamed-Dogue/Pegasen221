// ============================================================
// LISTE CENTRALISÉE DES SITES POUVANT AVOIR UNE FICHE DOCUMENTATION
// Utilisée par : AdminDashboard (onglet Documentation) et DocumentationPage
// Générée à partir de ZONES_PANIER — exclut les guides optionnels
// ============================================================
import { ZONES_PANIER } from './activites'

// Images réelles par site (reprises des pages excursions quand disponibles)
const IMG_PAR_SITE = {
  'dk-goree': 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=85',
  'dk-lac-rose': 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=900&q=85',
  'dk-tour-ville': 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=900&q=85',
  'pc-bandia': 'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=900&q=85',
  'pc-somone': 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=85',
  'pc-pecheurs': 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=85',
  'pc-nianing': 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=85',
  'sl-joal': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=85',
  'sl-baobab': 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=85',
  'sl-ndangane': 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=85',
  'sl-marloj': 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=85',
  'sl2-caleche': 'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=900&q=85',
  'sl2-pont': 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=900&q=85',
  'sl2-lompoul': 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=85',
  'sl2-touba': 'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=900&q=85',
  'sl2-niocolocoba': 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=900&q=85',
  'sl2-diouthie': 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=85',
  'or-dindefelo': 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=85',
  'cs-usuy': 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=85',
  'cs-mulompe': 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=85',
  'cs-memorial': 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=85',
  'cs-st-georges': 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=85',
  'cs-caravane': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=85',
  'cs-eloubali': 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=85',
  'cs-ediungu': 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=85',
  'cs-cap-skirring': 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=85',
  'cs-diembereng': 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=900&q=85',
  'cs-crocodiles': 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=900&q=85',
}

// Image de secours par pôle si le site n'a pas d'image dédiée
const IMG_PAR_POLE = {
  'petite-cote': 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=85',
  'dakar': 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=900&q=85',
  'saloum': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=85',
  'saint-louis': 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=900&q=85',
  'oriental': 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=85',
  'casamance': 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=85',
}

export const SITES_DOCUMENTABLES = ZONES_PANIER.flatMap(zone =>
  (zone.activites || [])
    .filter(act => !act.optionnel)
    .map(act => ({
      site_id: act.id,
      nom_site: act.nom,
      pole: zone.nom,
      pole_id: zone.id,
      emoji: act.emoji || '📍',
      couleur: zone.couleur,
      image: IMG_PAR_SITE[act.id] || IMG_PAR_POLE[zone.id] || zone.image,
    }))
)

// Regroupement par pôle — pratique pour l'affichage public
export function regrouperParPole(sites) {
  const groupes = {}
  sites.forEach(s => {
    if (!groupes[s.pole]) groupes[s.pole] = []
    groupes[s.pole].push(s)
  })
  return groupes
}