import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, MapPin, Clock, Check, Plus, ArrowRight, Calendar, Star, Bookmark, ChevronDown, ChevronUp, Users } from 'lucide-react'
import { ZONES_PANIER } from '@/lib/activites'
import { POLES_DATA } from '@/lib/polesData'
import { usePanier } from '@/context/PanierContext'

// ─────────────────────────────────────────────────────────
// DONNÉES RICHES PAR PÔLE — images, textes, galeries
// ─────────────────────────────────────────────────────────
const POLES_PAGE = {

  'dakar': {
    heroImg: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=1600&q=90',
    accroche: 'Entre Atlantique et histoire, Dakar vibre au rythme de l\'Afrique moderne.',
    galerie: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=85',
      'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=85',
      'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=85',
    ],
    sites: [
      {
        id: 'goree',
        nom: 'Île de Gorée',
        emoji: '🏛️',
        sousTitre: 'Patrimoine Mondial UNESCO',
        img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=90',
        description: `L'île de Gorée, à 3,5 km de Dakar, est l'un des symboles mondiaux de la mémoire de l'esclavage. Pendant trois siècles, des millions d'Africains y transitèrent avant d'être déportés vers les Amériques. Aujourd'hui classée UNESCO depuis 1978, l'île sans voitures dévoile des ruelles fleuries de bougainvillées, la Maison des Esclaves et sa célèbre "Porte du Voyage sans Retour" — visitée par Barack Obama, le Pape Jean-Paul II et Nelson Mandela.`,
        faits: ['Classée UNESCO depuis 1978', 'Island sans voiture', 'Ferry 25 min depuis Dakar', 'Maison des Esclaves XVIIIe siècle'],
        prix: '80,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'lac-rose',
        nom: 'Lac Rose — Lac Retba',
        emoji: '🌸',
        sousTitre: 'Eaux roses uniques au monde',
        img: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=900&q=90',
        description: `Le Lac Rose doit sa couleur spectaculaire à la microalgue Dunaliella Salina qui prospère dans ses eaux 10 fois plus salées que la mer. Des extracteurs de sel, enduits de beurre de karité, récoltent quotidiennement leur précieuse cargaison à bord de pirogues. Entouré de dunes dorées, le lac propose également des balades en dromadaire, des sessions de quad et des couchers de soleil inoubliables. Ancien point d'arrivée du Rallye Paris-Dakar.`,
        faits: ['10x plus salé que la mer', 'Micro-algue Dunaliella Salina', 'Extraction de sel artisanale', 'Dunes · Dromadaires · Quad'],
        prix: '80,99 €/pers.',
        duree: 'Journée complète',
      },
      {
        id: 'tour-ville',
        nom: 'Tour de Ville de Dakar',
        emoji: '🚌',
        sousTitre: 'Monument, Plateau & Almadies',
        img: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=900&q=90',
        description: `Dakar concentre en quelques kilomètres des siècles d'histoire et de modernité. Le colossal Monument de la Renaissance Africaine (52m — la plus haute statue d'Afrique), la Grande Mosquée de la Divinité, le marché Sandaga aux mille couleurs, le quartier colonial du Plateau avec son architecture Art Déco, et la Pointe des Almadies — point le plus occidental du continent africain. Une journée pour saisir l'âme de la capitale.`,
        faits: ['Monument Renaissance 52m', 'Marché Sandaga historique', 'Quartier du Plateau colonial', 'Pointe des Almadies — bout du monde'],
        prix: '80,99 €/pers.',
        duree: 'Journée complète',
      },
    ],
  },

  'petite-cote': {
    heroImg: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1600&q=90',
    accroche: '150 km de plages immaculées, safaris et villages de pêcheurs authentiques.',
    galerie: [
      'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=800&q=85',
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&q=85',
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=85',
    ],
    sites: [
      {
        id: 'bandia',
        nom: 'Réserve de Bandia',
        emoji: '🦁',
        sousTitre: 'Safari africain à 1h de Dakar',
        img: 'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=900&q=90',
        description: `La Réserve de Bandia est le safari le plus accessible d'Afrique de l'Ouest. Sur 1 500 hectares de brousse sénégalaise, rhinocéros blancs (venus d'Afrique du Sud), girafes, buffles, zèbres, hippopotames et autruches évoluent en totale liberté. En 4x4 ouvert guidé, vous traversez la savane à la rencontre de ces géants. Une expérience safari authentique à seulement 65 km de Dakar — idéale pour les familles et les amoureux de la nature.`,
        faits: ['1 500 hectares de brousse', 'Rhinocéros blancs uniques en AOF', 'Safari 4x4 guidé (3 à 4h)', 'Mausolée du roi Sérère'],
        prix: '110,99 €/pers.',
        duree: 'Journée complète',
      },
      {
        id: 'somone',
        nom: 'Lagune de Somone',
        emoji: '🦜',
        sousTitre: 'Réserve ornithologique protégée',
        img: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=90',
        description: `La Lagune de Somone est un sanctuaire naturel géré par la communauté locale depuis 1999. En pirogue traditionnelle, vous pénétrez dans les mangroves centenaires où plus de 200 espèces d'oiseaux migrateurs — hérons cendrés, aigrettes, pélicans, martins-pêcheurs, flamants roses — ont élu domicile. Un silence absolu, brisé seulement par les chants des oiseaux. L'une des excursions les plus apaisantes du Sénégal.`,
        faits: ['200+ espèces d\'oiseaux', 'Pirogue dans les mangroves', 'Réserve communautaire 1999', 'Idéal tôt le matin'],
        prix: '50,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'pecheurs',
        nom: 'Port de pêche de Mbour',
        emoji: '🐟',
        sousTitre: 'Le plus grand port artisanal du Sénégal',
        img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=90',
        description: `Chaque aube, des centaines de pirogues colorées rentrent au port de Mbour chargées des prises de la nuit. Plus de 10 000 pêcheurs Lébous perpétuent ici des traditions vieilles de plusieurs siècles. Le marché qui s'anime alors — odeur iodée, négociations en wolof, femmes transformatrices en tête — est d'une intensité rare. Une immersion totale dans la vie authentique du Sénégal côtier.`,
        faits: ['10 000+ pêcheurs Lébous', 'Pirogues colorées à l\'aube', 'Marché aux poissons vivant', 'Arriver avant 7h du matin'],
        prix: '30,99 €/pers.',
        duree: '2 à 3 heures',
      },
      {
        id: 'nianing',
        nom: 'Nianing',
        emoji: '🌴',
        sousTitre: 'Village balnéaire préservé du tourisme de masse',
        img: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=90',
        description: `Nianing est le havre de paix de la Petite Côte — une plage sauvage quasi-déserte bordée de filaos centenaires, loin des complexes hôteliers. Le village de pêcheurs sérères conserve ses traditions intactes. Ici, le temps s'arrête : vous marchez des kilomètres sans croiser personne, les pirogues colorées se mirent dans les vagues, et les habitants vous accueillent avec la légendaire teranga sénégalaise.`,
        faits: ['Plage sauvage déserte', 'Forêt de filaos centenaires', 'Village sérère authentique', 'Teranga et accueil chaleureux'],
        prix: '30,99 €/pers.',
        duree: 'Journée ou demi-journée',
      },
    ],
  },

  'saloum': {
    heroImg: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600&q=90',
    accroche: 'Le labyrinthe aquatique de l\'UNESCO — bolongs, pirogues et îles mystérieuses.',
    galerie: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=85',
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&q=85',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=85',
    ],
    sites: [
      {
        id: 'joal',
        nom: 'Joal-Fadiouth',
        emoji: '🐚',
        sousTitre: 'L\'île construite sur des coquillages',
        img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=90',
        description: `Joal-Fadiouth est une merveille architecturale unique au monde. L'île de Fadiouth est entièrement construite sur des millions de coquilles d'huîtres accumulées par les Sérères depuis des siècles. Un pont de bois de 632 mètres enjambe la lagune pour rejoindre l'île. Son cimetière mixte — chrétiens et musulmans côte à côte — est un symbole vivant de la coexistence religieuse sénégalaise. Joal est également la ville natale de Léopold Sédar Senghor.`,
        faits: ['Île sur coquillages d\'huîtres', 'Pont de bois 632m', 'Cimetière mixte unique au monde', 'Ville natale de Senghor'],
        prix: '40,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'baobab',
        nom: 'Baobabs Sacrés',
        emoji: '🌳',
        sousTitre: 'Arbres millénaires et spiritualité Sérère',
        img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=90',
        description: `Pour les Sérères, le baobab — appelé "Goui" — est un arbre sacré habité par les esprits des ancêtres. Certains baobabs du Saloum ont plus de 1 000 ans et mesurent jusqu'à 10 mètres de circonférence. Des offrandes et rites ancestraux sont encore pratiqués à leur pied lors des moments importants de la vie communautaire. Une plongée fascinante dans la spiritualité africaine authentique et millénaire.`,
        faits: ['Baobabs de plus de 1 000 ans', 'Jusqu\'à 10m de circonférence', 'Rites animistes Sérères', 'Vertus médicinales du fruit'],
        prix: '40,99 €/pers.',
        duree: '2 à 3 heures',
      },
      {
        id: 'ndangane',
        nom: 'Ndangane & Mar Lodj',
        emoji: '⛵',
        sousTitre: 'Pirogue dans le delta UNESCO',
        img: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=90',
        description: `Depuis Ndangane, embarquez sur une pirogue pour naviguer dans le labyrinthe des bolongs du Delta du Saloum classé UNESCO. Les mangroves vertes forment des tunnels végétaux au-dessus de l'eau. Des dauphins accompagnent souvent les pirogues. À Mar Lodj, un déjeuner de poissons grillés pieds dans le sable vous attend. Le coucher de soleil sur les bolongs est un spectacle à couper le souffle.`,
        faits: ['Delta du Saloum UNESCO', 'Dauphins fréquents', 'Déjeuner inclus à Mar Lodj', 'Coucher de soleil sur les bolongs'],
        prix: '70,99 €/pers.',
        duree: 'Journée complète',
      },
    ],
  },

  'saint-louis': {
    heroImg: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=1600&q=90',
    accroche: 'La plus ancienne ville française d\'Afrique subsaharienne — UNESCO depuis 2000.',
    galerie: [
      'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=800&q=85',
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=85',
      'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=800&q=85',
    ],
    sites: [
      {
        id: 'pont-faidherbe',
        nom: 'Pont Faidherbe',
        emoji: '🌉',
        sousTitre: 'Chef-d\'œuvre des ateliers Eiffel — 1897',
        img: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=900&q=90',
        description: `Le Pont Faidherbe est la carte postale de Saint-Louis. Inauguré en 1897, ce pont métallique de 507 mètres fut conçu par les mêmes ateliers que la Tour Eiffel. Il relie l'île historique de Saint-Louis à la rive continentale. Depuis son tablier, la vue sur le fleuve Sénégal dorée par le couchant, les toits de la ville coloniale et les pirogues des pêcheurs Guet-Ndariens est d'une beauté rare. Monument Historique du Sénégal.`,
        faits: ['507m de longueur', 'Ateliers Eiffel 1897', 'Vue panoramique sur le fleuve', 'Monument Historique classé'],
        prix: '7,99 €/pers.',
        duree: '1 à 2 heures',
      },
      {
        id: 'lompoul',
        nom: 'Désert de Lompoul',
        emoji: '🏜️',
        sousTitre: 'Le Sahara miniature du Sénégal',
        img: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=90',
        description: `Le désert de Lompoul est une anomalie géographique fascinante : 500 hectares de dunes sahariennes ocre de 30 mètres surgissant à quelques kilomètres de l'Atlantique. En dromadaire, montez au sommet des dunes pour un coucher de soleil incandescent. La nuit, sous un ciel sans pollution lumineuse, le spectacle des étoiles est inoubliable. Le thé nomade préparé au camp est un rituel sacré à ne pas manquer.`,
        faits: ['Dunes de 30m de hauteur', 'Balade en dromadaire', 'Nuit en camp nomade possible', 'Étoiles spectaculaires'],
        prix: '155,99 €/pers.',
        duree: 'Journée ou nuit',
      },
      {
        id: 'touba',
        nom: 'Touba — Ville Sainte',
        emoji: '🕌',
        sousTitre: 'Cœur spirituel de la confrérie Mouride',
        img: 'https://images.unsplash.com/photo-1548438294-1ad5d5f4f063?w=900&q=90',
        description: `Touba est la ville sainte des Mourides, fondée par Cheikh Ahmadou Bamba qui résista pacifiquement à la colonisation française par la prière. Sa Grande Mosquée aux 5 minarets (87m de hauteur) est l'une des plus grandes d'Afrique. Chaque année, le Grand Magal rassemble plus de 5 millions de fidèles. L'alcool et le tabac sont totalement interdits dans la ville — une cité régie entièrement par les lois de la confrérie.`,
        faits: ['Grande Mosquée — 87m de haut', '5 millions de pèlerins/an', 'Confrérie Mouride fondée 1886', 'Ville sans alcool ni tabac'],
        prix: '7,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'caleche',
        nom: 'Calèche dans la vieille ville',
        emoji: '🐎',
        sousTitre: 'Flâner dans la ville coloniale à cheval',
        img: 'https://images.unsplash.com/photo-1504871628621-b9c0f7348c2e?w=900&q=90',
        description: `La calèche est le transport emblématique de Saint-Louis depuis le XIXe siècle. Montez à bord de ces carrioles tirées par des chevaux et partez à la découverte des ruelles de la vieille ville coloniale — maisons à balcons de fer forgé, façades ocre et jaunes, places animées. Votre cocher vous racontera l'histoire des Signares (femmes métisses influentes du commerce colonial) et des gouverneurs français.`,
        faits: ['Transport emblématique XIXe s.', 'Ville coloniale UNESCO', 'Histoire des Signares', 'Balcons de fer forgé'],
        prix: '15,99 €/pers.',
        duree: '1 à 2 heures',
      },
      {
        id: 'niocolocoba',
        nom: 'Niocolocoba',
        emoji: '🌲',
        sousTitre: 'Parc national UNESCO — Lions & Éléphants',
        img: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=900&q=90',
        description: `Le Parc National du Niokolo-Koba (913 000 ha, UNESCO 1981) est le plus grand parc naturel du Sénégal. Il abrite l'une des dernières populations de lions d'Afrique de l'Ouest, des éléphants de savane, des hippopotames, des buffles et plus de 500 espèces d'oiseaux. Les safaris en 4x4 permettent d'observer la faune dans des paysages de savane soudanienne spectaculaires.`,
        faits: ['913 000 ha — classé UNESCO', 'Lions d\'Afrique de l\'Ouest', 'Éléphants et hippopotames', '500+ espèces d\'oiseaux'],
        prix: '53,99 €/pers.',
        duree: 'Journée ou 2 jours',
      },
      {
        id: 'diouthie',
        nom: 'Diouthie — Pélicans',
        emoji: '🦢',
        sousTitre: 'Réserve ornithologique sur la Langue de Barbarie',
        img: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=90',
        description: `La Langue de Barbarie est un mince cordon sableux où se concentre l'une des plus grandes réserves ornithologiques d'Afrique de l'Ouest. En pirogue sur le fleuve Sénégal, approchez à quelques mètres des colonies de pélicans blancs, flamants roses, cormorans et hérons géants. Des centaines de milliers d'oiseaux migrateurs venus d'Europe y hivernent chaque année.`,
        faits: ['Pélicans blancs en colonie', 'Flamants roses et hérons géants', 'Oiseaux migrateurs d\'Europe', 'Pirogue sur le fleuve Sénégal'],
        prix: '9,99 €/pers.',
        duree: 'Demi-journée',
      },
    ],
  },

  'oriental': {
    heroImg: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1600&q=90',
    accroche: 'La cascade la plus spectaculaire d\'Afrique de l\'Ouest — pays Bassari, UNESCO.',
    galerie: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=85',
      'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=800&q=85',
      'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&q=85',
    ],
    sites: [
      {
        id: 'dindefelo',
        nom: 'Cascade de Dindefelo',
        emoji: '💧',
        sousTitre: '100 mètres de chute libre en pleine forêt primaire',
        img: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=90',
        description: `La Cascade de Dindefelo est le secret le mieux gardé du Sénégal. Haute de près de 100 mètres, elle se déverse en un voile d'eau tonitruant dans un bassin naturel entouré de forêt primaire dense. La randonnée pour y accéder traverse des villages Bassari dont la culture est classée au Patrimoine Immatériel de l'UNESCO. Après 1h30 de trek dans un décor de rêve, la cascade apparaît soudainement dans la végétation — un choc visuel inoubliable. Baignade dans un bassin d'eau pure garantie.`,
        faits: ['Cascade de près de 100m', 'Trek 1h30 en forêt primaire', 'Baignade dans le bassin naturel', 'Pays Bassari — UNESCO'],
        prix: '110,99 €/pers.',
        duree: 'Journée complète',
      },
    ],
  },

  'casamance': {
    heroImg: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=1600&q=90',
    accroche: 'Le jardin secret du Sénégal — culture Diola, forêts sacrées et plages vierges.',
    galerie: [
      'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=800&q=85',
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&q=85',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=85',
    ],
    sites: [
      {
        id: 'cap-skirring',
        nom: 'Cap Skirring',
        emoji: '🌊',
        sousTitre: 'La plus belle plage du Sénégal',
        img: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=90',
        description: `Cap Skirring possède la plus belle plage du Sénégal — plusieurs kilomètres de sable blanc immaculé battus par les vagues franches de l'Atlantique, bordés de forêts de fromagers et de cocotiers. Préservé du tourisme de masse grâce à son éloignement, ce paradis balnéaire offre surf, pêche en pirogue avec les pêcheurs locaux, et des couchers de soleil d'une beauté à couper le souffle sur l'Atlantique.`,
        faits: ['Plus belle plage du Sénégal', 'Vagues idéales surf & kitesurf', 'Pêche en pirogue traditionnelle', 'Forêts de fromagers et cocotiers'],
        prix: '12,99 €/pers.',
        duree: 'Journée ou plusieurs jours',
      },
      {
        id: 'roi-usuy',
        nom: 'Roi d\'Usuy',
        emoji: '👑',
        sousTitre: 'Cérémonie royale Diola — expérience exclusive',
        img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=90',
        description: `La visite chez le Roi d'Usuy est une expérience culturelle rarissime. Ce prêtre-roi Diola combine pouvoirs spirituels et politiques dans une tradition ancestrale. Reçu dans sa cour royale, vous assistez à une cérémonie authentique — percussions sacrées, danses rituelles, récits des mythes fondateurs Diola. Une rencontre humaine d'une profondeur rare, loin de tout folklore touristique. Un moment de grâce que peu de voyageurs ont eu la chance de vivre.`,
        faits: ['Audience privée avec le Roi Diola', 'Cérémonie avec percussions', 'Danses et chants rituels', 'Expérience rarissime'],
        prix: '18,99 €/pers.',
        duree: '2 à 3 heures',
      },
      {
        id: 'ile-caravane',
        nom: 'Île Caravane',
        emoji: '⛵',
        sousTitre: 'Île vierge accessible uniquement en pirogue',
        img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=90',
        description: `L'Île Caravane est un joyau naturel préservé, accessible uniquement en pirogue depuis Ziguinchor. Ses plages vierges de sable blanc, ses mangroves et sa faune sauvage en font un paradis naturel intact. La navigation sur le fleuve Casamance dans le silence total des mangroves est en elle-même une expérience. Sur l'île, un pique-nique de poissons grillés les pieds dans l'eau et une baignade dans des eaux cristallines vous attendent.`,
        faits: ['Accessible uniquement en pirogue', 'Plages vierges cristallines', 'Déjeuner pique-nique inclus', 'Mangroves préservées'],
        prix: '22,99 €/pers.',
        duree: 'Journée',
      },
      {
        id: 'memorial',
        nom: 'Mémorial du Joola',
        emoji: '🕊️',
        sousTitre: 'En mémoire de 1 863 victimes — 2002',
        img: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900&q=90',
        description: `Le 26 septembre 2002, le ferry "Le Joola" faisait naufrage au large des côtes gambiennes, causant 1 863 morts — l'une des plus grandes catastrophes maritimes de l'histoire, surpassant le Titanic. Le Mémorial sobre et émouvant au bord de l'eau à Ziguinchor porte les noms des victimes gravés dans la pierre. Un lieu de recueillement indispensable pour comprendre la Casamance d'aujourd'hui.`,
        faits: ['1 863 victimes — 26 sept. 2002', 'Plus de morts que le Titanic', 'Stèles avec noms des victimes', 'Lieu de recueillement'],
        prix: '7,99 €/pers.',
        duree: '1 à 2 heures',
      },
      {
        id: 'mulompe',
        nom: 'Mulompe — Forêt Sacrée',
        emoji: '🛕',
        sousTitre: 'Rites ancestraux Diola en forêt sacrée',
        img: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=90',
        description: `Mulompe est un site sacré de la Basse-Casamance où les forêts sacrées Diola ("Ukin") abritent des rites d'initiation et de guérison transmis depuis des millénaires. Guidé par un initié local, vous pénétrez dans une forêt dense et silencieuse où des autels d'offrandes témoignent de pratiques spirituelles vivantes. Une rencontre avec la dimension mystique profonde de la culture Diola — hors de tout circuit touristique classique.`,
        faits: ['Forêt sacrée Diola "Ukin"', 'Rites d\'initiation ancestraux', 'Guide initié obligatoire', 'Expérience spirituelle rare'],
        prix: '12,99 €/pers.',
        duree: '2 à 3 heures',
      },
      {
        id: 'pointe-st-georges',
        nom: 'Pointe de St Georges',
        emoji: '🏝️',
        sousTitre: 'Là où la forêt rencontre l\'océan',
        img: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?w=900&q=90',
        description: `La Pointe de Saint-Georges est un lieu unique au Sénégal où la forêt tropicale dense de fromagers et de palétuviers rencontre directement les vagues de l'Atlantique. Un sentier forestier longe la côte sauvage, traversant des mangroves où vivent lamantins et dauphins. Les oiseaux de mer tournoient au-dessus des vagues. Un lieu mystérieux, préservé et totalement hors des circuits touristiques.`,
        faits: ['Forêt tropicale + océan', 'Lamantins dans les mangroves', 'Sentier forestier côtier', 'Site totalement préservé'],
        prix: '12,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'eloubali',
        nom: 'Eloubali — Rizières',
        emoji: '🌾',
        sousTitre: 'Village Diola et rizières traditionnelles',
        img: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=90',
        description: `Eloubali est un village Diola traditionnel niché dans les rizières de Basse-Casamance. Les Diolas cultivent le riz depuis des millénaires — c'est leur aliment sacré, leur monnaie sociale et leur lien aux ancêtres. Les femmes repiquant le riz dans des rizières inondées, les greniers sur pilotis, les cases rondes en terre et chaume — tout ici respire l'authenticité d'une Afrique préservée que le tourisme n'a pas encore atteinte.`,
        faits: ['Riziculture Diola millénaire', 'Cases rondes traditionnelles', 'Femmes cultivatrices', 'Vin de palme traditionnel'],
        prix: '9,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'ediungu',
        nom: 'Ediungu',
        emoji: '🌿',
        sousTitre: 'Village aux maîtres de la pluie Diola',
        img: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=900&q=90',
        description: `Ediungu est réputé dans toute la Casamance pour ses "Oeyi" — les maîtres de la pluie, prêtres-devins dont l'intercession auprès des esprits de la nature est encore sollicitée pour assurer de bonnes récoltes. Le village, en lisière d'une forêt sacrée, a résisté à l'influence de l'islam et du christianisme pour préserver ses traditions animistes. Une visite d'une authenticité absolue.`,
        faits: ['Maîtres de la pluie "Oeyi"', 'Traditions animistes préservées', 'Forêt sacrée en lisière', 'Village résistant à la modernité'],
        prix: '9,99 €/pers.',
        duree: 'Demi-journée',
      },
      {
        id: 'parc-crocodiles',
        nom: 'Parc des Crocodiles',
        emoji: '🐊',
        sousTitre: 'Crocodiles sacrés — pacte ancestral Diola',
        img: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=900&q=90',
        description: `Depuis des siècles, les habitants de Diembéreng entretiennent un pacte sacré et mystérieux avec les crocodiles du Nil qui peuplent leur marigot. Les Diolas ne les chassent pas et les crocodiles n'attaquent jamais les villageois. Un gardien local peut les appeler au bord de l'eau selon les rites ancestraux. Ces reptiles peuvent atteindre 4 à 5 mètres de longueur. Une expérience aussi fascinante que frissonnante — totalement unique en Afrique de l'Ouest.`,
        faits: ['Pacte ancestral hommes-crocodiles', 'Crocodiles atteignant 4 à 5m', 'Appel par le gardien traditionnel', 'Unique en Afrique de l\'Ouest'],
        prix: '12,99 €/pers.',
        duree: '2 à 3 heures',
      },
    ],
  },
}

// ─────────────────────────────────────────────────────────
// CARTE SITE — style Dribbble enrichi
// ─────────────────────────────────────────────────────────
function SiteCard({ site, pole, zoneActivites, index }) {
  const { items, ajouterItem, supprimerItem, totalVoyageurs } = usePanier()
  const [hov, setHov] = useState(false)
  const [saved, setSaved] = useState(false)
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  const act = zoneActivites?.find(a =>
    a.id.includes(site.id) ||
    site.nom.toLowerCase().split(/[\s\-\/]/).filter(w => w.length > 3)
      .some(w => a.nom.toLowerCase().includes(w))
  )
  const dans = act ? !!items.find(i => i.id === act.id) : false

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.06 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: '24px',
        overflow: 'hidden',
        background: '#1C1A18',
        border: `1px solid ${dans ? '#1A6B3C88' : 'rgba(255,255,255,0.06)'}`,
        boxShadow: dans
          ? `0 0 0 2.5px #1A6B3C, 0 20px 56px rgba(26,107,60,0.22)`
          : hov ? '0 28px 72px rgba(0,0,0,0.36)' : '0 6px 28px rgba(0,0,0,0.18)',
        opacity: visible ? 1 : 0,
        transform: visible ? (hov ? 'translateY(-8px) scale(1.01)' : 'translateY(0)') : 'translateY(48px)',
        transition: 'all 0.45s cubic-bezier(0.16,1,0.3,1)',
        transitionDelay: visible ? '0ms' : `${index * 75}ms`,
        display: 'flex',
        flexDirection: 'column',
      }}>

      {/* IMAGE */}
      <div style={{ position: 'relative', height: '240px', overflow: 'hidden', flexShrink: 0 }}>
        <img
          src={site.img} alt={site.nom}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 7s ease', transform: hov ? 'scale(1.08)' : 'scale(1.01)' }}
          onError={e => { e.target.src = pole.image }}
          loading="lazy"
        />
        {/* Dégradé */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #1C1A18 0%, rgba(28,26,24,0.45) 42%, transparent 75%)' }} />
        {/* Bande couleur */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(to right, ${pole.couleur}, ${pole.couleur}55, transparent)` }} />

        {/* Bookmark */}
        <button
          onClick={e => { e.stopPropagation(); setSaved(!saved) }}
          style={{ position: 'absolute', top: '12px', right: '12px', width: '34px', height: '34px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
        >
          <Bookmark size={14} color={saved ? '#E8B020' : 'white'} fill={saved ? '#E8B020' : 'none'} />
        </button>

        {/* Prix */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(20,16,10,0.7)', backdropFilter: 'blur(10px)', color: 'white', borderRadius: '10px', padding: '5px 12px', fontSize: '0.8rem', fontWeight: 800, border: '1px solid rgba(255,255,255,0.1)' }}>
          {site.prix}
        </div>

        {/* Badge ajouté */}
        {dans && (
          <div style={{ position: 'absolute', bottom: '12px', left: '12px', background: '#1A6B3C', color: 'white', borderRadius: '9999px', padding: '4px 12px', fontSize: '0.68rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Check size={11} strokeWidth={3} /> Dans mon circuit
          </div>
        )}
      </div>

      {/* CORPS */}
      <div style={{ padding: '1.2rem 1.3rem', display: 'flex', flexDirection: 'column', flex: 1 }}>

        {/* Catégorie italique */}
        <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: pole.couleur, fontSize: '0.82rem', margin: '0 0 4px', fontWeight: 600 }}>
          {site.sousTitre}
        </p>

        {/* Titre */}
        <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.25rem', fontWeight: 700, color: 'white', margin: '0 0 0.75rem', lineHeight: 1.15 }}>
          {site.emoji} {site.nom}
        </h3>

        {/* Description */}
        <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: '0 0 0.9rem' }}>
          {site.description}
        </p>

        {/* Séparateur */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '0 0 0.9rem' }} />

        {/* Faits clés */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '0.9rem' }}>
          {site.faits.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: pole.couleur, flexShrink: 0, marginTop: '6px' }} />
              <span style={{ fontSize: '0.77rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4 }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '9999px', padding: '4px 10px', fontSize: '0.71rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>
            <Clock size={10} /> {site.duree}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: `${pole.couleur}20`, border: `1px solid ${pole.couleur}44`, borderRadius: '9999px', padding: '4px 10px', fontSize: '0.71rem', fontWeight: 700, color: pole.couleur }}>
            ✦ Incontournable
          </span>
        </div>

        {/* Bouton Ajouter */}
        <div style={{ marginTop: 'auto' }}>
          {act ? (
            <button
              onClick={() => dans ? supprimerItem(act.id) : ajouterItem({ ...act })}
              style={{
                width: '100%', padding: '13px', borderRadius: '14px', border: 'none',
                background: dans ? 'rgba(26,107,60,0.2)' : 'white',
                color: dans ? '#4ADE80' : '#1C1A18',
                fontWeight: 700, fontSize: '0.92rem', cursor: 'pointer',
                fontFamily: 'inherit', letterSpacing: '0.01em',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'all 0.25s',
              }}
              onMouseEnter={e => { if (!dans) { e.currentTarget.style.background = '#F0EAE0'; e.currentTarget.style.transform = 'scale(1.02)' } }}
              onMouseLeave={e => { e.currentTarget.style.background = dans ? 'rgba(26,107,60,0.2)' : 'white'; e.currentTarget.style.transform = 'scale(1)' }}
            >
              {dans ? <><Check size={15} strokeWidth={3} /> Ajouté au circuit ✓</> : <><Plus size={15} strokeWidth={2.5} /> Ajouter au circuit</>}
            </button>
          ) : (
            <Link to="/mon-circuit"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '13px', borderRadius: '14px', background: 'white', color: '#1C1A18', fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none' }}>
              <Plus size={15} /> Composer mon circuit
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────
// PAGE PRINCIPALE
// ─────────────────────────────────────────────────────────
export default function PolePage() {
  const { poleId } = useParams()
  const navigate = useNavigate()
  const { items, totalActivites } = usePanier()
  const [scrollY, setScrollY] = useState(0)
  const [heroLoaded, setHeroLoaded] = useState(false)

  const pole = POLES_DATA[poleId]
  const pageData = POLES_PAGE[poleId]
  const zone = ZONES_PANIER.find(z => z.id === poleId)
  const nbAjoutes = zone ? items.filter(i => zone.activites?.some(a => a.id === i.id)).length : 0

  useEffect(() => {
    window.scrollTo(0, 0)
    const fn = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [poleId])

  if (!pole || !pageData) return (
    <div style={{ background: '#F5EFE5', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <span style={{ fontSize: '4rem' }}>🗺️</span>
      <Link to="/destinations" style={{ color: '#C8920C', fontWeight: 700 }}>← Retour</Link>
    </div>
  )

  return (
    <div style={{ background: '#F5EFE5', minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <div style={{ position: 'relative', height: 'clamp(560px, 72vh, 780px)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '100%', height: '130%', top: '-15%', backgroundImage: `url(${pageData.heroImg})`, backgroundSize: 'cover', backgroundPosition: 'center', transform: `translateY(${scrollY * 0.3}px)`, opacity: heroLoaded ? 1 : 0, transition: 'opacity 1.2s ease' }} />
        <img src={pageData.heroImg} alt="" style={{ display: 'none' }} onLoad={() => setHeroLoaded(true)} />
        <div style={{ position: 'absolute', inset: 0, background: `${pole.couleur}44` }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(4,1,0,0.97) 0%, rgba(0,0,0,0.52) 40%, rgba(0,0,0,0.08) 78%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(to right, #1A6B3C, #D4A017, #C0392B)', zIndex: 5 }} />

        <button onClick={() => navigate(-1)}
          style={{ position: 'absolute', top: '90px', left: '2rem', zIndex: 10, display: 'flex', alignItems: 'center', gap: '7px', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.12)', color: 'white', padding: '9px 18px', borderRadius: '9999px', cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', fontFamily: 'inherit', transition: 'all 0.25s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.65)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.4)'}>
          <ArrowLeft size={14} /> Retour
        </button>

        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '1100px', padding: '0 2rem 3.5rem', textAlign: 'center', boxSizing: 'border-box' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: `${pole.couleur}cc`, backdropFilter: 'blur(10px)', borderRadius: '9999px', padding: '5px 18px', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.14)' }}>
            <span>{pole.emoji}</span>
            <span style={{ color: 'white', fontSize: '0.67rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Pôle touristique · Sénégal</span>
          </div>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(3.5rem, 10vw, 7rem)', color: 'white', margin: '0 0 0.75rem', lineHeight: 0.95, textShadow: '0 4px 40px rgba(0,0,0,0.5)', letterSpacing: '-0.02em' }}>
            {pole.nom}
          </h1>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', margin: '0 0 0.5rem', lineHeight: 1.4 }}>
            {pageData.accroche}
          </p>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)', fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', margin: '0 0 2rem' }}>
            {pole.tagline}
          </p>
          <div style={{ display: 'inline-flex', background: 'rgba(0,0,0,0.46)', backdropFilter: 'blur(20px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
            {[
              { Icon: MapPin, l: 'Distance', v: pole.infos.distance },
              { Icon: Calendar, l: 'Saison', v: pole.infos.meilleureSaison },
              { Icon: Clock, l: 'Durée', v: pole.infos.duree },
              { Icon: Users, l: 'Sites', v: `${pageData.sites.length} à visiter` },
            ].map(({ Icon, l, v }, i) => (
              <div key={l} style={{ padding: '12px 20px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none', textAlign: 'center', minWidth: '108px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', color: '#E8B020', marginBottom: '3px' }}>
                  <Icon size={10} />
                  <span style={{ fontSize: '0.54rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700 }}>{l}</span>
                </div>
                <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'white', margin: 0 }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── BARRE STICKY ── */}
      <div style={{ position: 'sticky', top: '68px', zIndex: 40, background: nbAjoutes > 0 ? '#1A6B3C' : 'rgba(245,239,229,0.97)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${nbAjoutes > 0 ? 'transparent' : '#E8DDD0'}`, padding: '10px 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', transition: 'all 0.4s', boxShadow: '0 2px 20px rgba(0,0,0,0.08)' }}>
        {nbAjoutes > 0 ? (
          <>
            <p style={{ color: 'white', fontWeight: 600, fontSize: '0.88rem', margin: 0 }}>
              ✓ {nbAjoutes} activité{nbAjoutes > 1 ? 's' : ''} dans votre circuit
              <span style={{ color: '#A7F3D0', marginLeft: '8px' }}>· {totalActivites.toFixed(2).replace('.', ',')} €</span>
            </p>
            <Link to="/mon-circuit" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#E8B020', color: '#0D0800', fontWeight: 700, padding: '7px 18px', borderRadius: '9999px', textDecoration: 'none', fontSize: '0.82rem' }}>
              Voir mon circuit <ArrowRight size={12} />
            </Link>
          </>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', width: '100%', justifyContent: 'center' }}>
            {Object.entries(POLES_DATA).map(([id, p]) => (
              <Link key={id} to={`/pole/${id}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 13px', borderRadius: '9999px', fontSize: '0.74rem', fontWeight: 600, textDecoration: 'none', background: id === poleId ? '#0D0800' : 'transparent', color: id === poleId ? '#E8B020' : '#A8957E', border: `1px solid ${id === poleId ? '#0D0800' : '#E8DDD0'}`, transition: 'all 0.2s' }}
                onMouseEnter={e => { if (id !== poleId) { e.currentTarget.style.borderColor = p.couleur; e.currentTarget.style.color = p.couleur } }}
                onMouseLeave={e => { if (id !== poleId) { e.currentTarget.style.borderColor = '#E8DDD0'; e.currentTarget.style.color = '#A8957E' } }}>
                {p.emoji} {p.nom}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4.5rem 1.5rem 2rem' }}>

        {/* ── INTRO : description + galerie ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start', marginBottom: '5rem' }}>

          {/* Texte gauche */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
              <div style={{ width: '4px', height: '44px', background: `linear-gradient(to bottom, ${pole.couleur}, #E8B020)`, borderRadius: '3px', flexShrink: 0 }} />
              <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.6rem, 3vw, 2rem)', color: '#0D0800', margin: 0, lineHeight: 1.1 }}>
                Découvrir {pole.nom}
              </h2>
            </div>
            <p style={{ fontSize: '1rem', color: '#6B5B48', lineHeight: 1.9, margin: '0 0 1.5rem' }}>{pole.histoire}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
              {pole.highlights.map(h => (
                <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'white', border: '1px solid #E8DDD0', borderRadius: '9999px', padding: '5px 13px', fontSize: '0.79rem', fontWeight: 600, color: '#0D0800', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                  <Star size={10} color={pole.couleur} fill={pole.couleur} /> {h}
                </span>
              ))}
            </div>
          </div>

          {/* Galerie 3 images */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'auto auto', gap: '10px' }}>
            <img src={pageData.galerie[0]} alt="" style={{ gridColumn: '1 / 3', width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px' }} loading="lazy" />
            <img src={pageData.galerie[1]} alt="" style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '12px' }} loading="lazy" />
            <img src={pageData.galerie[2]} alt="" style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '12px' }} loading="lazy" />
          </div>
        </div>

        {/* ── TITRE SITES ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, #E8DDD0, transparent)' }} />
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: '#0D0800', margin: '0 0 5px', lineHeight: 1 }}>
              Sites & Découvertes
            </h2>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C8920C', fontSize: '1.05rem', margin: 0 }}>
              {pageData.sites.length} destination{pageData.sites.length > 1 ? 's' : ''} incontournables à {pole.nom}
            </p>
          </div>
          <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, #E8DDD0, transparent)' }} />
        </div>

        {/* ── GRILLE CARTES ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', alignItems: 'start', marginBottom: '3.5rem' }}>
          {pageData.sites.map((site, i) => (
            <SiteCard key={site.id} site={site} pole={pole} zoneActivites={zone?.activites} index={i} />
          ))}
        </div>

        {/* ── AUTRES PÔLES ── */}
        <div style={{ background: 'white', borderRadius: '24px', padding: '2.5rem', border: '1px solid #E8DDD0', boxShadow: '0 8px 40px rgba(0,0,0,0.07)' }}>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem', color: '#0D0800', margin: '0 0 0.4rem', textAlign: 'center' }}>Autres pôles touristiques</h3>
          <p style={{ color: '#A8957E', fontSize: '0.83rem', textAlign: 'center', margin: '0 0 1.75rem' }}>Explorez tout le Sénégal</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '10px' }}>
            {Object.entries(POLES_DATA).filter(([id]) => id !== poleId).map(([id, p]) => (
              <Link key={id} to={`/pole/${id}`}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '14px', border: '1.5px solid #E8DDD0', background: 'white', textDecoration: 'none', color: '#0D0800', fontWeight: 600, fontSize: '0.84rem', transition: 'all 0.28s cubic-bezier(0.16,1,0.3,1)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = p.couleur; e.currentTarget.style.background = `${p.couleur}0d`; e.currentTarget.style.color = p.couleur; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 10px 28px ${p.couleur}28` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8DDD0'; e.currentTarget.style.background = 'white'; e.currentTarget.style.color = '#0D0800'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}>
                <span style={{ fontSize: '1.4rem' }}>{p.emoji}</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: '0.83rem', lineHeight: 1.2 }}>{p.nom}</p>
                  <p style={{ margin: 0, fontSize: '0.64rem', color: '#A8957E', fontStyle: 'italic' }}>{POLES_PAGE[id]?.sites.length || 0} sites</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ background: '#0D0800', padding: '5rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden', marginTop: '3rem' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(to right, ${pole.couleur}, #E8B020, #C0392B)` }} />
        <div style={{ position: 'absolute', bottom: '-80px', right: '-60px', fontSize: '22rem', opacity: 0.022, lineHeight: 1, userSelect: 'none' }}>{pole.emoji}</div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.1rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.28)', margin: '0 0 0.4rem' }}>Votre aventure commence ici</p>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 5vw, 3.4rem)', color: 'white', margin: '0 0 0.5rem', lineHeight: 1.05 }}>
            Prêt pour <span style={{ color: '#E8B020' }}>{pole.nom}</span> ?
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.32)', fontSize: '0.9rem', margin: '0 0 2.5rem' }}>
            {nbAjoutes > 0
              ? `${nbAjoutes} activité${nbAjoutes > 1 ? 's' : ''} sélectionnée${nbAjoutes > 1 ? 's' : ''} · ${totalActivites.toFixed(2).replace('.', ',')} €`
              : `${pageData.sites.length} sites exceptionnels vous attendent à ${pole.nom}`}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/mon-circuit"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#E8B020', color: '#0D0800', fontWeight: 700, padding: '14px 34px', borderRadius: '12px', textDecoration: 'none', fontSize: '0.96rem', transition: 'all 0.3s', boxShadow: '0 8px 28px rgba(232,176,32,0.38)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#FFD54F'; e.currentTarget.style.transform = 'scale(1.04) translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#E8B020'; e.currentTarget.style.transform = 'none' }}>
              Composer mon circuit →
            </Link>
            <a href="https://wa.me/+221788938254" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: 'rgba(255,255,255,0.5)', fontWeight: 600, padding: '14px 34px', borderRadius: '12px', textDecoration: 'none', fontSize: '0.96rem', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8B020'; e.currentTarget.style.color = '#E8B020' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}>
              Nous contacter
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}