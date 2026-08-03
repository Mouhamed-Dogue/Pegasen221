import ExcursionLayout, { ActiviteCard } from './ExcursionLayout'
import { ZONES_PANIER } from '@/lib/activites'
const COULEUR = '#D4A017'
const SECTIONS = [
  { id:'intro', label:'🎠 Saint-Louis', titre:'La plus ancienne ville française d\'Afrique', texte:`Fondée en 1659, Saint-Louis est la plus ancienne ville française d'Afrique subsaharienne. Ancienne capitale de l'AOF jusqu'en 1902, classée Patrimoine Mondial de l'UNESCO en 2000. Construite sur une île entre le fleuve Sénégal et l'Atlantique, sa vieille ville conserve son architecture coloniale intacte avec ses balcons de fer forgé, ses ruelles ombragées et son célèbre pont métallique.`, img:'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=1200&q=90', imgCaption:'La vieille ville coloniale de Saint-Louis — classée UNESCO 2000', faits:['Fondée en 1659','Classée UNESCO 2000','Ancienne capitale de l\'AOF','Île entre fleuve et Atlantique'] },
  { id:'pont', label:'🌉 Pont Faidherbe', titre:'Pont Faidherbe — Chef-d\'œuvre de 1897', texte:`Le Pont Faidherbe est la carte postale de Saint-Louis. Inauguré en 1897, long de 507 mètres, il fut conçu par les mêmes ateliers que la Tour Eiffel. Depuis son tablier, la vue sur le fleuve Sénégal dorée par le couchant, les toits de la ville coloniale et les pirogues des pêcheurs Guet-Ndariens est d'une beauté rare. Monument Historique classé du Sénégal.`, img:'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=1200&q=90', imgCaption:'Le Pont Faidherbe au coucher du soleil sur le fleuve Sénégal', activiteId:'sl2-pont-faidherbe', prix:'7,99 €/pers.', duree:'1 à 2 heures', acces:'Île de Saint-Louis', faits:['507m de longueur','Ateliers Eiffel 1897','Vue panoramique fleuve','Monument Historique classé'], conseil:'Le coucher de soleil depuis le pont est l\'un des plus beaux du Sénégal. Venez entre 18h et 19h.' },
  { id:'lompoul', label:'🏜️ Désert de Lompoul', titre:'Désert de Lompoul — Le Sahara du Sénégal', texte:`Le désert de Lompoul est une anomalie géographique fascinante : 500 hectares de dunes sahariennes ocre de 30 mètres surgissant à quelques kilomètres de l'Atlantique. En dromadaire, montez au sommet des dunes pour un coucher de soleil incandescent. La nuit, sous un ciel sans pollution lumineuse, le spectacle des étoiles est inoubliable. Le thé nomade préparé au camp est un rituel sacré.`, img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=90', imgCaption:'Les dunes ocre du désert de Lompoul au coucher du soleil', activiteId:'sl2-lompoul', prix:'155,99 €/pers.', duree:'Journée ou nuit', acces:'2h de Saint-Louis / 3h de Dakar', faits:['Dunes de 30m de hauteur','Balade en dromadaire','Nuit en camp nomade possible','Étoiles spectaculaires'], conseil:'La nuit sur place est l\'expérience ultime. Réservez à l\'avance car les places sont limitées.' },
  { id:'touba', label:'🕌 Touba', titre:'Touba — Cœur spirituel des Mourides', texte:`Touba est la ville sainte des Mourides, fondée par Cheikh Ahmadou Bamba qui résista pacifiquement à la colonisation française par la prière. Sa Grande Mosquée aux 5 minarets (87m) est l'une des plus grandes d'Afrique. Chaque année, le Grand Magal rassemble 5 millions de fidèles. L'alcool et le tabac y sont totalement interdits — une cité entièrement régie par les lois de la confrérie.`, img:'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=1200&q=90', imgCaption:'La Grande Mosquée de Touba — 5 minarets, 87m de hauteur', activiteId:'sl2-touba', prix:'7,99 €/pers.', duree:'Demi-journée', acces:'3h de Dakar', faits:['Grande Mosquée — 87m','5 millions de pèlerins/an','Confrérie Mouride 1886','Ville sans alcool ni tabac'], conseil:'Tenue respectueuse obligatoire (épaules et genoux couverts). Interdit de fumer dans la ville.' },
  { id:'caleche', label:'🐎 Calèche', titre:'Calèche — Flâner dans la ville coloniale', texte:`La calèche est le transport emblématique de Saint-Louis depuis le XIXe siècle. Dans cette ville construite sur une île, les carrioles tirées par des chevaux permettaient aux notables coloniaux de se déplacer. Montez à bord et partez à la découverte des ruelles historiques, des maisons à balcons de fer forgé et des façades ocre. Votre cocher vous racontera l'histoire des Signares et des gouverneurs français.`, img:'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=1200&q=90', imgCaption:'Calèche dans les ruelles historiques de Saint-Louis', activiteId:'sl2-caleche', prix:'15,99 €/pers.', duree:'1 à 2 heures', acces:'Île de Saint-Louis', faits:['Transport XIXe siècle','Ville coloniale UNESCO','Histoire des Signares','Balcons de fer forgé'], conseil:'L\'après-midi est plus photogénique avec la lumière chaude. Négociez une visite commentée.' },
]
export default function SaintLouisPage() {
  const zone = ZONES_PANIER.find(z => z.id === 'saint-louis')
  const activites = zone?.activites?.filter(a => !a.optionnel) || []
  return (
    <ExcursionLayout poleId="saint-louis" nom="Saint-Louis" emoji="🎠" couleur={COULEUR}
      heroImg="https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=1600&q=90"
      tagline="La capitale coloniale classée UNESCO" sousTitre="Pont Faidherbe · Lompoul · Touba · Calèche · Niocolocoba"
      stats={[{l:'Distance',v:'4h de Dakar'},{l:'Saison',v:'Nov — Mars'},{l:'Durée',v:'2 à 4 jours'},{l:'Excursions',v:'6 sites'}]}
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