import ExcursionLayout, { ActiviteCard } from './ExcursionLayout'
import { ZONES_PANIER } from '@/lib/activites'
const COULEUR = '#E67E22'
const SECTIONS = [
  { id:'intro', label:'🌺 La Casamance', titre:'Le jardin secret du Sénégal', texte:`La Casamance est surnommée le "jardin secret du Sénégal". Séparée du reste du pays par la Gambie, cette région du sud est un paradis de rizières, forêts de fromagers et plages vierges. La culture Diola y est omniprésente — rites sacrés, rois traditionnels, villages authentiques. Sa séparation géographique a permis à la Casamance de conserver une identité culturelle forte et une nature exceptionnellement préservée.`, img:'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1200&q=90', imgCaption:'La Casamance — forêts, rizières et plages vierges', faits:['Séparée du Sénégal par la Gambie','Culture Diola préservée','Forêts de fromagers centenaires','Plages vierges préservées'] },
  { id:'cap-skirring', label:'🌊 Cap Skirring', titre:'Cap Skirring — La plus belle plage du Sénégal', texte:`Cap Skirring possède la plus belle plage du Sénégal — plusieurs kilomètres de sable blanc immaculé battus par les vagues de l'Atlantique, bordés de forêts de fromagers et de cocotiers. Préservé du tourisme de masse grâce à son éloignement, ce paradis balnéaire offre surf, pêche en pirogue avec les pêcheurs locaux, et des couchers de soleil d'une beauté absolue.`, img:'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1200&q=90', imgCaption:'La plage immaculée de Cap Skirring — plus belle plage du Sénégal', activiteId:'cs-cap-skirring', prix:'12,99 €/pers.', duree:'Journée ou séjour', acces:'Depuis Ziguinchor (45 min)', faits:['Plus belle plage du Sénégal','Vagues idéales pour le surf','Pêche en pirogue traditionnelle','Forêts de fromagers et cocotiers'], conseil:'La plage est plus déserte et plus belle entre novembre et mars. Évitez juillet-août (mousson).' },
  { id:'roi-usuy', label:'👑 Roi d\'Usuy', titre:'Roi d\'Usuy — Cérémonie royale Diola exclusive', texte:`La visite chez le Roi d'Usuy est une expérience culturelle rarissime. Ce prêtre-roi Diola combine pouvoirs spirituels et politiques dans une tradition ancestrale. Dans sa cour royale, vous assistez à une cérémonie authentique — percussions sacrées, danses rituelles, récits des mythes fondateurs. Une rencontre humaine d'une profondeur rare, loin de tout folklore touristique.`, img:'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=90', imgCaption:'Cérémonie traditionnelle Diola en Casamance', activiteId:'cs-usuy', prix:'18,99 €/pers.', duree:'2 à 3 heures', acces:'Depuis Ziguinchor', faits:['Audience privée avec le Roi Diola','Cérémonie avec percussions sacrées','Danses et chants rituels','Expérience rarissime'], conseil:'Tenue respectueuse obligatoire. Demandez permission avant de photographier. Guide-interprète indispensable.' },
  { id:'crocodiles', label:'🐊 Crocodiles', titre:'Parc des Crocodiles — Pacte ancestral Diola', texte:`Depuis des siècles, les habitants de Diembéreng entretiennent un pacte sacré avec les crocodiles du Nil qui peuplent leur marigot. Les Diolas ne les chassent pas et en retour les crocodiles n'attaquent jamais les villageois. Un gardien local peut les appeler au bord de l'eau selon les rites ancestraux. Ces reptiles peuvent atteindre 4 à 5 mètres de longueur. Une expérience aussi fascinante que frissonnante.`, img:'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=1200&q=90', imgCaption:'Crocodiles sacrés du Parc de Diembéreng — pacte ancestral Diola', activiteId:'cs-crocodiles', prix:'12,99 €/pers.', duree:'2 à 3 heures', acces:'Diembéreng — 1h de Ziguinchor', faits:['Pacte ancestral hommes-crocodiles','Crocodiles atteignant 4 à 5m','Appel par le gardien traditionnel','Unique en Afrique de l\'Ouest'], conseil:'Restez impérativement sur les sentiers balisés. Ne jamais s\'approcher sans le guide.' },
  { id:'ile-caravane', label:'⛵ Île Caravane', titre:'Île Caravane — Nature vierge en pirogue', texte:`L'Île Caravane est un joyau naturel accessible uniquement en pirogue depuis Ziguinchor. La navigation sur le fleuve Casamance dans le silence des mangroves est une expérience en elle-même. Sur l'île, des plages vierges de sable blanc, des eaux cristallines et un pique-nique de poissons grillés les pieds dans l'eau vous attendent. Un paradis naturel intact, loin de toute civilisation.`, img:'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=90', imgCaption:'Navigation en pirogue vers l\'Île Caravane sur le fleuve Casamance', activiteId:'cs-ile-caravane', prix:'22,99 €/pers. (déj. inclus)', duree:'Journée complète', acces:'45 min en pirogue de Ziguinchor', faits:['Accessible uniquement en pirogue','Plages vierges cristallines','Déjeuner pique-nique inclus','Mangroves préservées'], conseil:'Emportez crème solaire, chapeau et maillot. Vérifiez les conditions météo avant de partir.' },
]
export default function CasamancePage() {
  const zone = ZONES_PANIER.find(z => z.id === 'casamance')
  const activites = zone?.activites?.filter(a => !a.optionnel) || []
  return (
    <ExcursionLayout poleId="casamance" nom="Casamance" emoji="🌺" couleur={COULEUR}
      heroImg="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1600&q=90"
      tagline="Le jardin secret du Sénégal" sousTitre="Cap Skirring · Roi d'Usuy · Île Caravane · Parc Crocodiles"
      stats={[{l:'Distance',v:'8h ou 1h avion'},{l:'Saison',v:'Nov — Avril'},{l:'Durée',v:'3 à 5 jours'},{l:'Excursions',v:'9 sites'}]}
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