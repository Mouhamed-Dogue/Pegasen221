import ExcursionLayout, { ActiviteCard } from './ExcursionLayout'
import { ZONES_PANIER } from '@/lib/activites'
const COULEUR = '#8E44AD'
const SECTIONS = [
  { id:'intro', label:'⛰️ La Région', titre:'Le Sénégal profond — Pays Bassari UNESCO', texte:`Le Sénégal Oriental est la région la plus méconnue et la plus authentique du pays. Peuplée par les Bassari et les Bédik, cette région montagneuse à la frontière de la Guinée a résisté pendant des siècles aux influences extérieures, conservant des traditions animistes et une culture matérielle d'une richesse exceptionnelle. Le Pays Bassari est classé Patrimoine Immatériel de l'Humanité par l'UNESCO depuis 2012.`, img:'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200&q=90', imgCaption:'La forêt primaire du Sénégal Oriental — Pays Bassari', faits:['Pays Bassari — UNESCO 2012','Région la plus méconnue','Traditions animistes intactes','Forêts primaires préservées'] },
  { id:'dindefelo', label:'💧 Cascade', titre:'Cascade de Dindefelo — 100 mètres de chute libre', texte:`La Cascade de Dindefelo est le secret le mieux gardé du Sénégal. Haute de près de 100 mètres, elle se déverse dans un bassin naturel entouré d'une forêt primaire dense et mystérieuse. La randonnée traverse des villages Bassari aux cases rondes en terre et en chaume. Après 1h30 de trek dans un décor de rêve, la cascade apparaît soudainement dans la végétation — un choc visuel inoubliable. Baignade dans un bassin d'eau pure garantie.`, img:'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200&q=90', imgCaption:'La Cascade de Dindefelo — 100m de chute libre en forêt primaire', activiteId:'or-dindefelo', prix:'110,99 €/pers.', duree:'Journée complète', acces:'7h de Dakar', faits:['Cascade de 100m de hauteur','Trek 1h30 en forêt primaire','Baignade dans le bassin naturel','Villages Bassari UNESCO'], conseil:'Bonnes chaussures de marche indispensables. Niveau modéré. Emportez eau et maillot de bain.' },
]
export default function OrientalPage() {
  const zone = ZONES_PANIER.find(z => z.id === 'oriental')
  const activites = zone?.activites?.filter(a => !a.optionnel) || []
  return (
    <ExcursionLayout poleId="oriental" nom="Sénégal Oriental" emoji="⛰️" couleur={COULEUR}
      heroImg="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1600&q=90"
      tagline="Les trésors sauvages du Sénégal profond" sousTitre="Cascade de Dindefelo · Pays Bassari UNESCO"
      stats={[{l:'Distance',v:'7h de Dakar'},{l:'Saison',v:'Oct — Fév'},{l:'Durée',v:'2 à 3 jours'},{l:'Excursions',v:'1 site exceptionnel'}]}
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