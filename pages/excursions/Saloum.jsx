import ExcursionLayout, { ActiviteCard } from './ExcursionLayout'
import { ZONES_PANIER } from '@/lib/activites'
const COULEUR = '#27AE60'
const SECTIONS = [
  { id:'intro', label:'🌿 Le Delta', titre:'Le labyrinthe aquatique classé UNESCO', texte:`Le Delta du Saloum est l'un des plus grands deltas d'Afrique de l'Ouest. Classé Réserve de Biosphère par l'UNESCO en 1981, ce labyrinthe de bolongs (bras de mer), d'îles et de mangroves est un paradis naturel exceptionnel. C'est aussi la terre natale de Léopold Sédar Senghor, premier président du Sénégal et poète de la Négritude, né à Joal en 1906.`, img:'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=90', imgCaption:'Les bolongs du Delta du Saloum au coucher du soleil', faits:['Classé UNESCO 1981','Labyrinthe de bolongs','Faune exceptionnelle','Terre natale de Senghor'] },
  { id:'joal', label:'🐚 Joal-Fadiouth', titre:'Joal-Fadiouth — L\'île construite sur des coquillages', texte:`Joal-Fadiouth est une merveille architecturale unique au monde. L'île de Fadiouth est entièrement construite sur des millions de coquilles d'huîtres. Un pont de bois de 632 mètres enjambe la lagune. Son cimetière mixte — chrétiens et musulmans côte à côte — est un symbole vivant de la coexistence religieuse sénégalaise. Joal est également la ville natale de Léopold Sédar Senghor.`, img:'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=90', imgCaption:'L\'île de Fadiouth construite sur des coquillages d\'huîtres', activiteId:'sl-joal', prix:'40,99 €/pers.', duree:'Demi-journée (3h)', acces:'115 km de Dakar', faits:['Île sur coquillages d\'huîtres','Pont de bois 632m','Cimetière mixte unique','Ville natale de Senghor'], conseil:'Prenez un guide local pour découvrir les histoires et légendes de l\'île. La visite le matin est plus agréable.' },
  { id:'baobab', label:'🌳 Baobabs', titre:'Baobabs Sacrés — Arbres millénaires Sérères', texte:`Pour les Sérères, le baobab est un arbre sacré habité par les esprits des ancêtres. Certains baobabs du Saloum ont plus de 1 000 ans et mesurent jusqu'à 10 mètres de circonférence. Des offrandes et rites ancestraux sont encore pratiqués à leur pied lors des moments importants de la vie communautaire. Une plongée fascinante dans la spiritualité africaine millénaire.`, img:'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=90', imgCaption:'Baobabs millénaires sacrés du Delta du Saloum', activiteId:'sl-baobab', prix:'40,99 €/pers.', duree:'2 à 3 heures', acces:'Zone rurale du Saloum', faits:['Baobabs de 1 000+ ans','10m de circonférence','Rites animistes Sérères','Vertus médicinales'], conseil:'Adoptez une tenue respectueuse pour les sites sacrés. Photos avec accord du guide.' },
  { id:'ndangane', label:'⛵ Ndangane', titre:'Ndangane & Mar Lodj — Pirogue dans le delta', texte:`Depuis le village de Ndangane, embarquez sur une pirogue pour naviguer dans le labyrinthe des bolongs du Delta du Saloum classé UNESCO. Les mangroves vertes forment des tunnels végétaux au-dessus de l'eau calme. Des dauphins accompagnent souvent les pirogues. À l'île de Mar Lodj, un déjeuner de poissons grillés pieds dans le sable vous attend. Le coucher de soleil sur les bolongs est à couper le souffle.`, img:'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1200&q=90', imgCaption:'Navigation en pirogue dans les bolongs du Delta du Saloum', activiteId:'sl-marloj', prix:'70,99 €/pers. (déjeuner inclus)', duree:'Journée complète (8h)', acces:'Village de Ndangane — 150 km', faits:['Delta du Saloum UNESCO','Dauphins fréquents','Déjeuner inclus à Mar Lodj','Coucher de soleil sur les bolongs'], conseil:'Emportez maillot de bain, crème solaire et chapeau. Le reflet sur l\'eau est intense.' },
]
export default function SaloumPage() {
  const zone = ZONES_PANIER.find(z => z.id === 'saloum')
  const activites = zone?.activites?.filter(a => !a.optionnel) || []
  const guides = zone?.activites?.filter(a => a.optionnel) || []
  return (
    <ExcursionLayout poleId="saloum" nom="Delta du Saloum" emoji="🌿" couleur={COULEUR}
      heroImg="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600&q=90"
      tagline="Le delta mystérieux classé UNESCO" sousTitre="Joal-Fadiouth · Baobabs · Ndangane · Mar Lodj"
      stats={[{l:'Distance',v:'2h de Dakar'},{l:'Saison',v:'Nov — Avril'},{l:'Durée',v:'2 à 3 jours'},{l:'Excursions',v:'3 sites'}]}
      sections={SECTIONS}>
      {activites.length > 0 && (
        <div style={{ background: 'transparent', padding: '4rem 2rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, #E8DDD0, transparent)' }} />
              <div style={{ textAlign: 'center' }}><h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', color: '#1C1208', margin: '0 0 5px' }}>Activités & Tarifs</h2><p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C9960F', fontSize: '1rem', margin: 0 }}>Composez votre programme</p></div>
              <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, #E8DDD0, transparent)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
              {activites.map((act, i) => <ActiviteCard key={act.id} act={act} couleur={COULEUR} index={i} />)}
            </div>
          </div>
        </div>
      )}
    </ExcursionLayout>
  )
}