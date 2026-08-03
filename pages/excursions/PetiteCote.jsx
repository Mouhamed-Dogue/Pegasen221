import ExcursionLayout, { ActiviteCard } from './ExcursionLayout'
import { ZONES_PANIER } from '@/lib/activites'

const COULEUR = '#1A6B3C'
const SECTIONS = [
  {
    id: 'intro', label: '🏖️ La Côte',
    titre: '150 km de plages entre mer et savane',
    texte: `La Petite Côte s'étire sur 150 km entre Dakar et Joal. Peuplée depuis des millénaires par les pêcheurs Lébous et Sérères, cette côte est la destination touristique la plus prisée du Sénégal. Ses plages de sable blanc aux eaux turquoise, ses villages de pêcheurs authentiques et la Réserve de Bandia en font un condensé de tout ce que le Sénégal a de plus beau, à seulement 1h30 de Dakar.`,
    img: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1200&q=90',
    imgCaption: 'Les plages immaculées de la Petite Côte sénégalaise',
    faits: ['150 km de plages de sable blanc', 'À 1h30 de Dakar', 'Villages Lébous et Sérères', 'Nature préservée'],
  },
  {
    id: 'bandia', label: '🦁 Bandia',
    titre: 'Réserve de Bandia — Safari à 1h de Dakar',
    texte: `La Réserve de Bandia est le safari le plus accessible d'Afrique de l'Ouest. Sur 1 500 hectares de brousse sénégalaise, des rhinocéros blancs amenés d'Afrique du Sud, des girafes, buffles, zèbres, hippopotames et autruches évoluent en liberté. En 4x4 ouvert guidé, vous traversez la savane pour observer ces géants dans leur habitat naturel. Une expérience safari authentique à seulement 65 km de Dakar.`,
    img: 'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=1200&q=90',
    imgCaption: 'La faune sauvage dans la Réserve de Bandia — rhinocéros et girafes',
    activiteId: 'pc-bandia',
    prix: '110,99 €/pers.',
    duree: 'Journée complète (9h–17h)',
    acces: '65 km de Dakar',
    faits: ['1 500 ha de brousse', 'Rhinocéros blancs uniques en AOF', 'Girafes · Buffles · Zèbres · Hippos', 'Mausolée du roi Sérère'],
    conseil: 'Partez tôt — les animaux sont plus actifs en matinée. Prévoir jumelles et crème solaire.',
  },
  {
    id: 'somone', label: '🦜 Somone',
    titre: 'Lagune de Somone — 200 espèces d\'oiseaux',
    texte: `La Lagune de Somone est un sanctuaire naturel géré par la communauté locale depuis 1999. En pirogue traditionnelle, vous pénétrez dans les mangroves centenaires où plus de 200 espèces d'oiseaux migrateurs — hérons cendrés, aigrettes, pélicans, martins-pêcheurs et flamants roses — ont élu domicile. Un silence absolu, brisé seulement par les chants des oiseaux. Une excursion apaisante et contemplative.`,
    img: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1200&q=90',
    imgCaption: 'Pirogue dans les mangroves de la Lagune de Somone',
    activiteId: 'pc-somone',
    prix: '50,99 €/pers.',
    duree: 'Demi-journée (3 à 4h)',
    acces: 'Village de Somone — 90 km',
    faits: ['200+ espèces d\'oiseaux', 'Pirogue dans les mangroves', 'Réserve communautaire 1999', 'Flamants roses et pélicans'],
    conseil: 'Idéal tôt le matin (6h-9h) pour voir les oiseaux les plus actifs. Emportez des jumelles.',
  },
  {
    id: 'pecheurs', label: '🐟 Port de Mbour',
    titre: 'Port de Mbour — L\'aube des pirogues',
    texte: `Chaque matin, des centaines de pirogues colorées rentrent au port de Mbour. Plus de 10 000 pêcheurs Lébous perpétuent ici des traditions vieilles de plusieurs siècles. Le marché aux poissons qui s'anime alors est d'une intensité rare : odeur iodée, négociations en wolof, femmes transformatrices, enfants aidant à tirer les filets. L'Afrique réelle, loin des circuits touristiques classiques.`,
    img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=90',
    imgCaption: 'Les pirogues colorées au port de pêche de Mbour à l\'aube',
    activiteId: 'pc-pecheurs',
    prix: '30,99 €/pers.',
    duree: '2 à 3 heures (avant 7h)',
    acces: 'Port de Mbour — 80 km',
    faits: ['10 000+ pêcheurs Lébous', 'Pirogues colorées à l\'aube', 'Marché aux poissons animé', 'Traditions centenaires'],
    conseil: 'Arrivez impérativement avant 7h du matin pour voir l\'arrivée des pirogues et l\'animation maximale.',
  },
  {
    id: 'nianing', label: '🌴 Nianing',
    titre: 'Nianing — Village balnéaire préservé',
    texte: `Nianing est le havre de paix de la Petite Côte. Ce village sérère préservé du tourisme de masse, entouré de filaos centenaires, offre des kilomètres de plage quasi-déserte. Ici le temps s'arrête : vous marchez des heures sans croiser personne, les pirogues colorées se mirent dans les vagues, et les habitants vous accueillent avec la légendaire "Teranga" — l'hospitalité sénégalaise dans toute sa splendeur.`,
    img: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1200&q=90',
    imgCaption: 'Plage sauvage de Nianing bordée de filaos centenaires',
    activiteId: 'pc-nianing',
    prix: '30,99 €/pers.',
    duree: 'Journée ou demi-journée',
    acces: '100 km de Dakar',
    faits: ['Plage sauvage quasi-déserte', 'Forêt de filaos centenaires', 'Village sérère authentique', 'Teranga — hospitalité sénégalaise'],
    conseil: 'Parfait pour clôturer un séjour sur la Petite Côte dans le calme et l\'authenticité.',
  },
]

export default function PetiteCotePage() {
  const zone = ZONES_PANIER.find(z => z.id === 'petite-cote')
  const activites = zone?.activites?.filter(a => !a.optionnel) || []
  const guides = zone?.activites?.filter(a => a.optionnel) || []
  return (
    <ExcursionLayout poleId="petite-cote" nom="Petite Côte" emoji="🏖️" couleur={COULEUR}
      heroImg="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1600&q=90"
      tagline="Le paradis balnéaire du Sénégal" sousTitre="Bandia · Somone · Mbour · Nianing"
      stats={[{l:'Distance',v:'1h30 de Dakar'},{l:'Saison',v:'Nov — Mai'},{l:'Durée',v:'2 à 5 jours'},{l:'Excursions',v:'4 sites'}]}
      sections={SECTIONS}>
      {activites.length > 0 && (
        <div style={{ background: 'transparent', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, #E8DDD0, transparent)' }} />
              <div style={{ textAlign: 'center' }}>
                <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#1C1208', margin: '0 0 5px' }}>Activités & Tarifs</h2>
                <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C9960F', fontSize: '1rem', margin: 0 }}>Composez votre programme</p>
              </div>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, #E8DDD0, transparent)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {activites.map((act, i) => <ActiviteCard key={act.id} act={act} couleur={COULEUR} index={i} />)}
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