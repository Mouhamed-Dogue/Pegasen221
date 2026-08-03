import ExcursionLayout, { ActiviteCard } from './ExcursionLayout'
import { ZONES_PANIER } from '@/lib/activites'

const COULEUR = '#C0392B'

const SECTIONS = [
  {
    id: 'histoire',
    label: '🏙️ Dakar',
    titre: 'Une capitale née de l\'Atlantique',
    texte: `Fondée en 1857 par les Français sur la presqu'île du Cap-Vert, Dakar est devenue la capitale de l'Afrique Occidentale Française (AOF) en 1902. Aujourd'hui métropole de 4 millions d'habitants, elle est le cœur économique et culturel du Sénégal. Ville de contrastes fascinants, elle mêle gratte-ciels modernes et marchés centenaires, traditions séculaires et avant-garde africaine. Point de passage obligé entre l'Europe et l'Afrique, Dakar incarne l'âme bouillonnante du continent.`,
    img: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=90',
    imgCaption: 'Dakar vu depuis la presqu\'île du Cap-Vert',
    faits: ['4 millions d\'habitants', 'Fondée en 1857', 'Ancienne capitale de l\'AOF', 'Point le plus occidental d\'Afrique'],
  },
  {
    id: 'goree',
    label: '🏛️ Île de Gorée',
    titre: 'Île de Gorée — Mémoire de l\'humanité',
    texte: `À seulement 3,5 km de Dakar, l'île de Gorée est l'un des sites les plus chargés d'histoire du monde. Pendant trois siècles, elle fut l'un des plus grands centres de la traite négrière — des millions d'Africains y transitèrent avant d'être déportés vers les Amériques. Aujourd'hui classée UNESCO depuis 1978, cette île sans voitures aux ruelles fleuries de bougainvillées abrite la Maison des Esclaves et sa célèbre "Porte du Voyage sans Retour". Visitée par Obama, le Pape Jean-Paul II et Nelson Mandela.`,
    img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=90',
    imgCaption: 'La Maison des Esclaves de Gorée — classée UNESCO 1978',
    activiteId: 'dk-goree',
    prix: '80,99 €/pers.',
    duree: 'Demi-journée (4h)',
    acces: 'Ferry 25 min depuis Dakar',
    faits: ['Classée UNESCO depuis 1978', 'Île sans voitures', 'Maison des Esclaves — 1776', 'Porte du Voyage sans Retour'],
    conseil: 'Partez tôt le matin pour éviter la chaleur et les groupes. Réservez un guide pour vivre l\'émotion de l\'histoire pleinement.',
  },
  {
    id: 'lac-rose',
    label: '🌸 Lac Rose',
    titre: 'Lac Rose — Eaux roses uniques au monde',
    texte: `Le Lac Retba doit sa couleur spectaculaire à la microalgue Dunaliella Salina dans ses eaux jusqu'à 40% de sel — soit 10 fois la mer. Des extracteurs de sel, enduits de beurre de karité pour protéger leur peau, récoltent quotidiennement leur précieuse cargaison depuis des pirogues colorées. Entouré de dunes dorées, le lac propose balades en dromadaire, sessions de quad et couchers de soleil inoubliables. Ancien point d'arrivée du mythique Rallye Paris-Dakar.`,
    img: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1200&q=90',
    imgCaption: 'Le Lac Rose et ses teintes uniques — 40% de sel',
    activiteId: 'dk-lac-rose',
    prix: '80,99 €/pers.',
    duree: 'Journée complète',
    acces: '45 min de Dakar',
    faits: ['Eaux 10x plus salées que la mer', 'Micro-algue Dunaliella Salina', 'Extraction de sel artisanale', 'Dunes · Dromadaires · Quad'],
    conseil: 'La couleur rose est plus intense en saison sèche (décembre-juin), en milieu de journée sous fort ensoleillement.',
  },
  {
    id: 'monument',
    label: '🚌 Tour de Ville',
    titre: 'Tour de Ville — Monument, Plateau & Almadies',
    texte: `Dakar concentre en quelques kilomètres des siècles d'histoire et de modernité. Le Monument de la Renaissance Africaine (52m — la plus haute statue d'Afrique) offre une vue panoramique sur l'Atlantique. La Grande Mosquée de la Divinité domine la skyline. Le marché Sandaga (1935) est le poumon commercial de la capitale. Le quartier du Plateau conserve son architecture Art Déco. Et la Pointe des Almadies — le point le plus occidental du continent africain.`,
    img: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1200&q=90',
    imgCaption: 'Le Monument de la Renaissance Africaine — 52m de hauteur',
    activiteId: 'dk-tour-ville',
    prix: '80,99 €/pers.',
    duree: 'Journée complète (8h)',
    acces: 'Depuis votre hôtel',
    faits: ['Monument Renaissance 52m', 'Marché Sandaga historique 1935', 'Quartier du Plateau Art Déco', 'Pointe des Almadies — bout du continent'],
    conseil: 'Évitez les heures de pointe (8h-9h et 17h-19h). Le marché est plus animé en matinée.',
  },
]

export default function DakarPage() {
  const zone = ZONES_PANIER.find(z => z.id === 'dakar')
  const activites = zone?.activites?.filter(a => !a.optionnel) || []
  const guides = zone?.activites?.filter(a => a.optionnel) || []

  return (
    <ExcursionLayout
      poleId="dakar"
      nom="Dakar"
      emoji="🏙️"
      couleur={COULEUR}
      heroImg="https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1600&q=90"
      tagline="La capitale vibrante de l'Afrique de l'Ouest"
      sousTitre="Gorée · Lac Rose · Monument Renaissance · Almadies"
      stats={[
        { l: 'Distance', v: 'Capitale du Sénégal' },
        { l: 'Meilleure saison', v: 'Novembre — Juin' },
        { l: 'Durée conseillée', v: '2 à 3 jours' },
        { l: 'Excursions', v: '3 sites incontournables' },
      ]}
      sections={SECTIONS}
    >
      {/* Section activités */}
      {activites.length > 0 && (
        <div style={{ background: 'transparent', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, #E8DDD0, transparent)' }} />
              <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: 'white', margin: '0 0 5px', lineHeight: 1 }}>
                  Activités & Tarifs
                </h2>
                <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#E8B020', fontSize: '1rem', margin: 0 }}>
                  Composez votre programme sur mesure
                </p>
              </div>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, #E8DDD0, transparent)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {activites.map((act, i) => (
                <ActiviteCard key={act.id} act={act} couleur={COULEUR} index={i} />
              ))}
            </div>
            {guides.length > 0 && (
              <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(139,92,246,0.08)', borderRadius: '20px', border: '1px solid rgba(139,92,246,0.15)' }}>
                <p style={{ fontSize: '0.68rem', fontWeight: 800, color: '#8B5CF6', textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 1rem' }}>🧭 Guides optionnels</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                  {guides.map((act, i) => <ActiviteCard key={act.id} act={act} couleur="#8B5CF6" index={i} />)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </ExcursionLayout>
  )
}