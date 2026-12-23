/**
 * The Florence location page (/en/locations/florence/, /it/localita/firenze/):
 * its shared, language-neutral facts and its copy in both languages.
 *
 * Page id `loc-florence` (docs/seo-site-expansion-playbook.md §2.3). Copy from
 * the owner's brief (florence-page-content-en.md / -it.md, 2 Dec 2026), used
 * word for word. Every placeholder ID starts with the page id (or is a shared
 * one: fleet, response-time, pricing-inclusions, child-seat-policy) and is
 * listed in docs/PLACEHOLDERS.md.
 *
 * The page's idea: "Walk the city, let us drive you to and from it, and out
 * into Tuscany." So it has a section no other page has: the ZTL and drop-off
 * guide.
 *
 * Keywords (§5.1). EN primary: "private driver Florence"; secondary: Florence
 * taxi, Florence airport transfer, taxi from Florence airport, Pisa airport to
 * Florence, Tuscany private driver, Florence day trips by car, chauffeur
 * Florence. IT primary: "autista privato Firenze"; secondary: transfer privato
 * Firenze, taxi aeroporto Firenze, transfer aeroporto Pisa Firenze, auto con
 * autista Firenze, alternativa al taxi Firenze, gite in giornata da Firenze,
 * autista privato Toscana.
 *
 * Distances and drive times are approximate road figures, marked for a final
 * check ([[VERIFY:loc-florence-facts]], [[VERIFY:loc-florence-routes]]). Prices
 * are placeholders until the owner sets them; none is invented.
 *
 * Italian register: "voi", like the rest of the Italian site (owner, 2 Dec 2026).
 *
 * `it` is typed as `typeof en`, so a key missing from either language fails
 * the build instead of falling back to the other one.
 */
import type { Lang } from './i18n';
import type { IconName } from './icons';

type L = Record<Lang, string>;

export const FLORENCE_ID = 'loc-florence';

/** The hero photo: src/assets/locations/, alt text in content/image-alt-text.md. */
export const FLORENCE_HERO_PHOTO = 'florence-private-driver-duomo';

// ---------------------------------------------------------------------------
// Airports, station and cruise port. Fares:
// PLACEHOLDER(PRICE:loc-florence-{id}-sedan). Airport pages: TODO-LINKS.md.

export interface FlorenceGateway {
  id: string;
  /** The departure-board badge. */
  code: string;
  icon: IconName;
  name: L;
  body: L;
  /** "6 km · ~20 min"; null for the station (it is in the city). */
  facts: L | null;
  /** May contain [[TYPE:ID]] markers. */
  chips: Record<Lang, string[]>;
  /** What the "Book" button puts in the pickup field. */
  pickup: L;
  /** Brief for the price placeholder (English, for the tooltip). */
  priceNote: string;
}

export const florenceGateways: FlorenceGateway[] = [
  {
    id: 'flr',
    code: 'FLR',
    icon: 'plane',
    name: { en: 'Florence Airport Amerigo Vespucci (FLR)', it: 'Aeroporto di Firenze Amerigo Vespucci (FLR)' },
    body: {
      en: 'The small city airport at Peretola, about 6 km from the Duomo. Your driver waits in arrivals with a name sign, and you’re at your hotel in around 20 minutes.',
      it: 'Il piccolo aeroporto cittadino di Peretola, a circa 6 km dal Duomo. L’autista vi aspetta agli arrivi con il cartello nominativo e in una ventina di minuti siete in hotel.',
    },
    facts: { en: '6 km · ~20 min', it: '6 km · ~20 min' },
    chips: { en: ['Meet & greet', 'Flight tracking'], it: ['Accoglienza agli arrivi', 'Monitoraggio volo'] },
    pickup: { en: 'Florence Airport (FLR)', it: 'Aeroporto di Firenze (FLR)' },
    priceNote: 'FLR to centre, E-Class',
  },
  {
    id: 'psa',
    code: 'PSA',
    icon: 'plane-landing',
    name: { en: 'Pisa International Airport Galileo Galilei (PSA)', it: 'Aeroporto Internazionale di Pisa Galileo Galilei (PSA)' },
    body: {
      en: 'Tuscany’s busiest airport and the one most long-haul and low-cost flights use. The drive to Florence runs along the FI-PI-LI road and takes about 1 h 10 outside rush hour.',
      it: 'È l’aeroporto più trafficato della Toscana, usato dalla maggior parte dei voli intercontinentali e low cost. Si arriva a Firenze lungo la FI-PI-LI in circa 1 h 10, fuori dalle ore di punta.',
    },
    facts: { en: '85 km · ~1 h 10', it: '85 km · ~1 h 10' },
    chips: { en: ['Meet & greet', 'Child seats on request'], it: ['Accoglienza agli arrivi', 'Seggiolini su richiesta'] },
    pickup: { en: 'Pisa Airport (PSA)', it: 'Aeroporto di Pisa (PSA)' },
    priceNote: 'PSA to Florence, E-Class',
  },
  {
    id: 'blq',
    code: 'BLQ',
    icon: 'plane',
    name: { en: 'Bologna Guglielmo Marconi Airport (BLQ)', it: 'Aeroporto di Bologna Guglielmo Marconi (BLQ)' },
    body: {
      en: 'A useful option when flights into Tuscany are full. The motorway crosses the Apennines and reaches Florence in about 1 h 20.',
      it: 'Una buona alternativa quando i voli per la Toscana sono pieni. L’autostrada attraversa l’Appennino e raggiunge Firenze in circa 1 h 20.',
    },
    facts: { en: '105 km · ~1 h 20', it: '105 km · ~1 h 20' },
    chips: { en: ['Meet & greet'], it: ['Accoglienza agli arrivi'] },
    pickup: { en: 'Bologna Airport (BLQ)', it: 'Aeroporto di Bologna (BLQ)' },
    priceNote: 'BLQ to Florence, E-Class',
  },
  {
    id: 'smn',
    code: 'SMN',
    icon: 'train',
    name: { en: 'Firenze Santa Maria Novella station (SMN)', it: 'Stazione di Firenze Santa Maria Novella (SMN)' },
    body: {
      en: 'High-speed trains from Rome, Milan and Venice arrive here. We meet you at the head of the platform and walk you to the car, which saves you the taxi rank queue.',
      it: 'Qui arrivano i Frecciarossa e gli Italo da Roma, Milano e Venezia. Vi aspettiamo in testa al binario e vi accompagniamo all’auto, senza la coda al posteggio taxi.',
    },
    facts: null,
    chips: { en: ['Platform meeting', 'Luggage help'], it: ['Accoglienza al binario', 'Aiuto con i bagagli'] },
    pickup: { en: 'Santa Maria Novella station (SMN)', it: 'Stazione Santa Maria Novella (SMN)' },
    priceNote: 'SMN to hotel',
  },
  {
    id: 'livorno',
    code: 'LIV',
    icon: 'ship',
    name: { en: 'Livorno cruise port', it: 'Porto crociere di Livorno' },
    body: {
      en: 'Ships calling at Livorno often bill Florence as the excursion. We drive you from the quay to Florence and back in time for all-aboard, with a buffer built in.',
      it: 'Molte navi che fanno scalo a Livorno propongono Firenze come escursione. Vi portiamo dalla banchina a Firenze e ritorno, con un margine di tempo per l’imbarco.',
    },
    facts: { en: '100 km · ~1 h 15', it: '100 km · ~1 h 15' },
    chips: {
      en: ['Ship-time guarantee [[VERIFY:loc-florence-livorno-policy]]'],
      it: ['Rientro in tempo per l’imbarco [[VERIFY:loc-florence-livorno-policy]]'],
    },
    pickup: { en: 'Livorno cruise port', it: 'Porto crociere di Livorno' },
    priceNote: 'Livorno to Florence, E-Class',
  },
];

// ---------------------------------------------------------------------------
// Fleet: the shared premium fleet (src/data/fleet.ts). Florence adds its own
// feature chips and "best for" line per car. Capacities stay the shared
// [[VEHICLE:{id}-pax]] / [[VEHICLE:{id}-bags]] until confirmed. Prices:
// PLACEHOLDER(PRICE:loc-florence-{id}-from).

export const florenceFleetExtras: Record<string, { chips: Record<Lang, string[]>; bestFor: L }> = {
  'e-class': {
    chips: {
      en: ['Leather seats', 'Climate control', 'Wi-Fi [[VERIFY:loc-florence-fleet-wifi]]', 'Water on board'],
      it: ['Interni in pelle', 'Climatizzatore', 'Wi-Fi [[VERIFY:loc-florence-fleet-wifi]]', 'Acqua a bordo'],
    },
    bestFor: { en: 'Airport runs and city transfers', it: 'Transfer aeroporto e spostamenti in città' },
  },
  's-class': {
    chips: {
      en: ['Rear executive seats', 'Extra legroom', 'Quiet cabin'],
      it: ['Sedili posteriori executive', 'Più spazio per le gambe', 'Abitacolo silenzioso'],
    },
    bestFor: { en: 'Business travel, weddings, VIP arrivals', it: 'Viaggi d’affari, matrimoni, arrivi VIP' },
  },
  'v-class': {
    chips: {
      en: ['Face-to-face seating', 'Sliding doors'],
      it: ['Sedili uno di fronte all’altro', 'Porte scorrevoli'],
    },
    bestFor: { en: 'Families and small groups, wine tours', it: 'Famiglie, piccoli gruppi, tour del vino' },
  },
  '5-series': {
    chips: {
      en: ['Climate control', 'Smooth long-distance ride'],
      it: ['Climatizzatore', 'Comfort sui lunghi tragitti'],
    },
    bestFor: { en: 'Pisa and Bologna airport transfers', it: 'Transfer dagli aeroporti di Pisa e Bologna' },
  },
  '7-series': {
    chips: {
      en: ['Lounge rear seats', 'Ambient lighting'],
      it: ['Sedili posteriori lounge', 'Luci d’ambiente'],
    },
    bestFor: { en: 'Special occasions and long days in Tuscany', it: 'Occasioni speciali e lunghe giornate in Toscana' },
  },
};

/** The brief's card order: Mercedes first, then BMW. */
export const FLORENCE_FLEET_ORDER = ['e-class', 's-class', 'v-class', '5-series', '7-series'];

// ---------------------------------------------------------------------------
// Top destinations. No pages yet, so href="#": see TODO-LINKS.md.
// Photos: PLACEHOLDER(IMG:loc-florence-dest-{id}); `altKey` is the file name
// the photo should have and its row in content/image-alt-text.md.

export interface FlorenceDestination {
  id: string;
  name: L;
  line: L;
  chips: Record<Lang, [string, string]>;
  altKey: string;
  /** File in src/assets (no extension); without one the card shows a placeholder. */
  photo?: string;
}

export const florenceDestinations: FlorenceDestination[] = [
  {
    id: 'duomo',
    name: { en: 'Duomo, Brunelleschi’s Dome and Giotto’s Bell Tower', it: 'Duomo, Cupola del Brunelleschi e Campanile di Giotto' },
    line: {
      en: 'The red-tiled dome is the symbol of Florence. Climb 463 steps to the top for a view across the rooftops, or take Giotto’s Bell Tower next door.',
      it: 'La cupola di cotto rosso è il simbolo di Firenze. 463 gradini fino in cima per un panorama sui tetti, oppure il Campanile di Giotto lì accanto.',
    },
    chips: { en: ['Cathedral entry free', 'Climbs need a timed pass'], it: ['Ingresso in cattedrale gratuito', 'Salite con pass a orario'] },
    altKey: 'florence-duomo-brunelleschi-dome',
  },
  {
    id: 'uffizi',
    name: { en: 'Uffizi Galleries', it: 'Galleria degli Uffizi' },
    line: {
      en: 'Botticelli’s Birth of Venus and Primavera, plus Leonardo, Michelangelo and Caravaggio, in the Medici family’s former offices on the Arno.',
      it: 'La Nascita di Venere e la Primavera di Botticelli, insieme a Leonardo, Michelangelo e Caravaggio, negli antichi uffici dei Medici sull’Arno.',
    },
    chips: { en: ['Allow 2–3 hours', 'Book a time slot'], it: ['2–3 ore', 'Prenotate la fascia oraria'] },
    altKey: 'florence-uffizi-gallery-arno',
    photo: 'florence-uffizi-gallery-arno',
  },
  {
    id: 'accademia',
    name: { en: 'Galleria dell’Accademia', it: 'Galleria dell’Accademia' },
    line: {
      en: 'Home of Michelangelo’s original David, and his unfinished Prisoners that seem to fight their way out of the marble.',
      it: 'Qui c’è il David originale di Michelangelo e i suoi Prigioni incompiuti, che sembrano lottare per uscire dal marmo.',
    },
    chips: { en: ['Allow 1 hour', 'Arrive early'], it: ['1 ora', 'Arrivate presto'] },
    altKey: 'florence-accademia-david',
  },
  {
    id: 'ponte-vecchio',
    name: { en: 'Ponte Vecchio', it: 'Ponte Vecchio' },
    line: {
      en: 'Florence’s oldest bridge, lined with goldsmiths’ shops since the 1500s. Best at sunset from the Ponte Santa Trinita next door.',
      it: 'Il ponte più antico di Firenze, con le botteghe degli orafi dal Cinquecento. Al tramonto è perfetto visto dal Ponte Santa Trinita.',
    },
    chips: { en: ['Free', 'Sunset view'], it: ['Gratis', 'Vista al tramonto'] },
    altKey: 'florence-ponte-vecchio-sunset',
  },
  {
    id: 'signoria',
    name: { en: 'Piazza della Signoria and Palazzo Vecchio', it: 'Piazza della Signoria e Palazzo Vecchio' },
    line: {
      en: 'The civic heart of the city, with the town hall tower, the Neptune Fountain and an open-air sculpture gallery under the Loggia dei Lanzi.',
      it: 'Il cuore civico della città, con la torre del Comune, la Fontana del Nettuno e le statue all’aperto della Loggia dei Lanzi.',
    },
    chips: { en: ['Square free', 'Tower climb ticketed'], it: ['Piazza gratuita', 'Salita alla torre a pagamento'] },
    altKey: 'florence-piazza-della-signoria-palazzo-vecchio',
  },
  {
    id: 'piazzale',
    name: { en: 'Piazzale Michelangelo and San Miniato al Monte', it: 'Piazzale Michelangelo e San Miniato al Monte' },
    line: {
      en: 'The classic panorama of Florence, with San Miniato’s Romanesque church a short climb above. Your driver can wait while you take photos.',
      it: 'Il panorama più famoso di Firenze, con la chiesa romanica di San Miniato poco più in alto. L’autista vi aspetta mentre scattate le foto.',
    },
    chips: { en: ['Free', 'Ask us for a sunset stop'], it: ['Gratis', 'Chiedeteci una sosta al tramonto'] },
    altKey: 'florence-piazzale-michelangelo-view',
  },
  {
    id: 'pitti',
    name: { en: 'Pitti Palace and Boboli Gardens', it: 'Palazzo Pitti e Giardino di Boboli' },
    line: {
      en: 'The Medici’s grand palace across the river, with royal apartments, art galleries and terraced Renaissance gardens behind.',
      it: 'La grande reggia dei Medici oltre l’Arno, con appartamenti reali, gallerie d’arte e giardini rinascimentali a terrazze.',
    },
    chips: { en: ['Oltrarno', 'Half a day'], it: ['Oltrarno', 'Mezza giornata'] },
    altKey: 'florence-pitti-palace-boboli-gardens',
  },
  {
    id: 'mercato',
    name: { en: 'Mercato Centrale and Sant’Ambrogio', it: 'Mercato Centrale e Sant’Ambrogio' },
    line: {
      en: 'Florence’s food markets: lampredotto sandwiches, Tuscan cheeses and the city’s best fresh produce at local prices.',
      it: 'I mercati di Firenze: panino al lampredotto, formaggi toscani e i migliori prodotti freschi a prezzi da fiorentini.',
    },
    chips: { en: ['Lunch stop', 'Mornings best'], it: ['Sosta pranzo', 'Meglio la mattina'] },
    altKey: 'florence-mercato-centrale-food-market',
  },
  {
    id: 'santa-croce',
    name: { en: 'Basilica di Santa Croce', it: 'Basilica di Santa Croce' },
    line: {
      en: 'The resting place of Michelangelo, Galileo and Machiavelli, with Giotto frescoes and a famous leather school in the cloisters.',
      it: 'Qui riposano Michelangelo, Galileo e Machiavelli, tra affreschi di Giotto e una storica scuola del cuoio nei chiostri.',
    },
    chips: { en: ['Santa Croce', 'Allow 1 hour'], it: ['Santa Croce', '1 ora'] },
    altKey: 'florence-basilica-santa-croce',
  },
  {
    id: 'medici-chapels',
    name: { en: 'Medici Chapels and San Lorenzo', it: 'Cappelle Medicee e San Lorenzo' },
    line: {
      en: 'The Medici family church and its chapels, including Michelangelo’s New Sacristy with his sculpted tombs.',
      it: 'La chiesa di famiglia dei Medici e le sue cappelle, con la Sagrestia Nuova e le tombe scolpite da Michelangelo.',
    },
    chips: { en: ['San Lorenzo', 'Allow 1 hour'], it: ['San Lorenzo', '1 ora'] },
    altKey: 'florence-medici-chapels-san-lorenzo',
  },
];

// ---------------------------------------------------------------------------
// Day trips (driver waits) and one-way transfers. Prices:
// PLACEHOLDER(PRICE:loc-florence-trip-{id}). Route pages: TODO-LINKS.md.

export interface FlorenceDayTrip {
  id: string;
  name: L;
  distance: L;
  time: L;
  line: L;
  /** What "Book" puts in the drop-off field. */
  dropoff: L;
}

export const florenceDayTrips: FlorenceDayTrip[] = [
  {
    id: 'siena-sg',
    name: { en: 'Siena and San Gimignano', it: 'Siena e San Gimignano' },
    distance: { en: '75 km + 40 km', it: '75 km + 40 km' },
    time: { en: '~1 h 10 to Siena', it: '~1 h 10 per Siena' },
    line: {
      en: 'Gothic Siena in the morning, the towers of San Gimignano for sunset',
      it: 'Siena gotica al mattino, le torri di San Gimignano al tramonto',
    },
    dropoff: { en: 'Day trip: Siena and San Gimignano', it: 'Gita: Siena e San Gimignano' },
  },
  {
    id: 'chianti',
    name: { en: 'Chianti wine day', it: 'Una giornata nel Chianti' },
    distance: { en: '~30 km to Greve', it: '~30 km per Greve' },
    time: { en: '~40 min', it: '~40 min' },
    line: {
      en: 'Winery visits along the Chiantigiana road, lunch in Greve or Panzano',
      it: 'Cantine lungo la Chiantigiana, pranzo a Greve o Panzano',
    },
    dropoff: { en: 'Day trip: Chianti wine day', it: 'Gita: una giornata nel Chianti' },
  },
  {
    id: 'pisa-lucca',
    name: { en: 'Pisa and Lucca', it: 'Pisa e Lucca' },
    distance: { en: '85 km + 20 km', it: '85 km + 20 km' },
    time: { en: '~1 h 10 to Pisa', it: '~1 h 10 per Pisa' },
    line: {
      en: 'The Leaning Tower, then a walk or bike ride on Lucca’s walls',
      it: 'La Torre Pendente, poi una passeggiata o un giro in bici sulle mura di Lucca',
    },
    dropoff: { en: 'Day trip: Pisa and Lucca', it: 'Gita: Pisa e Lucca' },
  },
  {
    id: 'orcia',
    name: { en: 'Val d’Orcia and Montepulciano', it: 'Val d’Orcia e Montepulciano' },
    distance: { en: '~120 km', it: '~120 km' },
    time: { en: '~1 h 40', it: '~1 h 40' },
    line: {
      en: 'Cypress roads, Pienza’s pecorino and Vino Nobile cellars',
      it: 'Strade di cipressi, il pecorino di Pienza e le cantine del Vino Nobile',
    },
    dropoff: { en: 'Day trip: Val d’Orcia and Montepulciano', it: 'Gita: Val d’Orcia e Montepulciano' },
  },
  {
    id: 'cinque-terre',
    name: { en: 'Cinque Terre via La Spezia', it: 'Cinque Terre via La Spezia' },
    distance: { en: '~150 km', it: '~150 km' },
    time: { en: '~2 h', it: '~2 h' },
    line: {
      en: 'We drive to La Spezia, you take the coastal train between the villages',
      it: 'Vi portiamo a La Spezia, poi prendete il treno costiero tra i borghi',
    },
    dropoff: { en: 'Day trip: Cinque Terre via La Spezia', it: 'Gita: Cinque Terre via La Spezia' },
  },
  {
    id: 'outlets',
    name: { en: 'Designer outlets', it: 'Outlet di lusso' },
    distance: { en: '30–40 km', it: '30–40 km' },
    time: { en: '~35 min', it: '~35 min' },
    line: {
      en: 'A shopping day at the outlets south-east or north of the city',
      it: 'Una giornata di shopping negli outlet a sud-est o a nord della città',
    },
    dropoff: { en: 'Day trip: designer outlets', it: 'Gita: outlet di lusso' },
  },
];

export interface FlorenceTransfer {
  id: string;
  to: L;
  distance: string;
  time: string;
  /** Live location page on the other end, when there is one. */
  cityLink?: 'rome' | 'venice';
}

export const florenceTransfers: FlorenceTransfer[] = [
  { id: 'rome', to: { en: 'Rome', it: 'Roma' }, distance: '~275 km', time: '~3 h', cityLink: 'rome' },
  { id: 'venice', to: { en: 'Venice', it: 'Venezia' }, distance: '~260 km', time: '~3 h', cityLink: 'venice' },
  { id: 'milan', to: { en: 'Milan', it: 'Milano' }, distance: '~300 km', time: '~3 h 15' },
  { id: 'pisa', to: { en: 'Pisa', it: 'Pisa' }, distance: '~85 km', time: '~1 h 10' },
  { id: 'siena', to: { en: 'Siena', it: 'Siena' }, distance: '~75 km', time: '~1 h 10' },
  { id: 'bologna', to: { en: 'Bologna', it: 'Bologna' }, distance: '~105 km', time: '~1 h 20' },
  { id: 'forte-dei-marmi', to: { en: 'Forte dei Marmi', it: 'Forte dei Marmi' }, distance: '~105 km', time: '~1 h 20' },
];

// ---------------------------------------------------------------------------
// Hotels we drive to every week. Listed for convenience only: no partnership
// is implied, and no hotel logo or photo is used without permission. All six
// are 5-star (confirmed by the owner, 2 Dec 2026). Photos:
// PLACEHOLDER(IMG:loc-florence-hotel-{id}).

export interface FlorenceHotel {
  id: string;
  name: string;
  area: L;
  note: L;
  stars: number;
  altKey: string;
}

export const florenceHotels: FlorenceHotel[] = [
  {
    id: 'four-seasons',
    name: 'Four Seasons Hotel Firenze',
    area: { en: 'Borgo Pinti, near Santa Croce', it: 'Borgo Pinti, vicino a Santa Croce' },
    note: { en: 'Set in a private park, with car access through the gates', it: 'Immerso in un parco privato, accesso in auto dal cancello' },
    stars: 5,
    altKey: 'florence-hotel-four-seasons',
  },
  {
    id: 'st-regis',
    name: 'The St. Regis Florence',
    area: { en: 'Piazza Ognissanti, on the Arno', it: 'Piazza Ognissanti, sull’Arno' },
    note: { en: 'Riverside entrance, easy drop-off on the Lungarno', it: 'Ingresso sul lungarno, arrivo comodo in auto' },
    stars: 5,
    altKey: 'florence-hotel-st-regis',
  },
  {
    id: 'savoy',
    name: 'Hotel Savoy',
    area: { en: 'Piazza della Repubblica', it: 'Piazza della Repubblica' },
    note: {
      en: 'In the pedestrian core. We stop at the nearest permitted point and help with bags',
      it: 'In area pedonale: ci fermiamo nel punto consentito più vicino e vi aiutiamo con i bagagli',
    },
    stars: 5,
    altKey: 'florence-hotel-savoy',
  },
  {
    id: 'portrait',
    name: 'Portrait Firenze',
    area: { en: 'Lungarno, by the Ponte Vecchio', it: 'Lungarno, accanto a Ponte Vecchio' },
    note: { en: 'Riverside suites a few steps from the bridge', it: 'Suite sul fiume a pochi passi dal ponte' },
    stars: 5,
    altKey: 'florence-hotel-portrait',
  },
  {
    id: 'helvetia-bristol',
    name: 'Helvetia & Bristol',
    area: { en: 'Near Palazzo Strozzi', it: 'Vicino a Palazzo Strozzi' },
    note: {
      en: 'Historic hotel on a quiet street close to Via Tornabuoni',
      it: 'Hotel storico in una via tranquilla vicino a Via Tornabuoni',
    },
    stars: 5,
    altKey: 'florence-hotel-helvetia-bristol',
  },
  {
    id: 'villa-san-michele',
    name: 'Belmond Villa San Michele',
    area: { en: 'Fiesole hills', it: 'Colline di Fiesole' },
    note: {
      en: 'A former monastery above the city, outside the ZTL, 20 minutes from the centre',
      it: 'Un ex monastero sopra la città, fuori dalla ZTL, a 20 minuti dal centro',
    },
    stars: 5,
    altKey: 'florence-hotel-villa-san-michele',
  },
];

// ---------------------------------------------------------------------------
// Nearby cities. No pages yet, so href="#": see TODO-LINKS.md.

export const florenceNearby: { id: string; name: L }[] = [
  { id: 'pisa', name: { en: 'Pisa', it: 'Pisa' } },
  { id: 'siena', name: { en: 'Siena', it: 'Siena' } },
  { id: 'lucca', name: { en: 'Lucca', it: 'Lucca' } },
  { id: 'bologna', name: { en: 'Bologna', it: 'Bologna' } },
  { id: 'arezzo', name: { en: 'Arezzo', it: 'Arezzo' } },
  { id: 'san-gimignano', name: { en: 'San Gimignano', it: 'San Gimignano' } },
];

// ---------------------------------------------------------------------------
// Copy

const en = {
  meta: {
    title: 'Florence Private Driver & Airport Transfers | Ciao Italian Taxi Service',
    description:
      'Private driver in Florence for FLR and Pisa airport runs, station pickups and Tuscany day trips. Fixed quotes, Mercedes and BMW cars, booking 24/7.',
    ogTitle: 'Florence Private Driver, Airport Transfers & Tuscany Day Trips',
    ogDescription:
      'Door-to-door rides from Florence, Pisa and Bologna airports, plus day trips to Siena, Chianti and San Gimignano in a Mercedes or BMW.',
  },
  hero: {
    eyebrow: 'Florence · Tuscany · FLR · PSA · BLQ',
    h1: 'Your Private Driver in Florence, from the Airport to the Tuscan Hills',
    lead:
      'Florence is a city you explore on foot, but getting in and out of it is another matter. The historic centre is a limited traffic zone, the nearest big airport is in Pisa, and the best of Tuscany sits up winding country roads. Our private driver service in Florence handles all of it: airport and station pickups, hotel drop-offs as close to your door as the rules allow, and full-day trips to Siena, Chianti and San Gimignano. You get one fixed quote, a Mercedes or BMW, and a driver who knows the city’s back streets.',
    trust: [
      'Fixed price quoted before you book',
      'Flight tracking and free waiting time [[VERIFY:loc-florence-wait]]',
      'Meet & greet with name sign',
    ],
  },
  form: {
    heading: 'Get your Florence quote',
    note: 'Tell us where and when. We reply with a fixed price, usually within [[DATA:response-time]].',
    pickup: 'Pickup',
    pickupPh: 'e.g. Florence Airport FLR or Hotel in Oltrarno',
    dropoff: 'Drop-off',
    dropoffPh: 'e.g. Siena, Pisa Airport, Santa Maria Novella station',
    date: 'Date',
    time: 'Time',
    vehicle: 'Vehicle',
    vehicleNone: 'Suggest the right one',
    phone: 'Phone',
    notes: 'Notes',
    notesPh: 'Flight or train number, child seats, extra stops',
    returnTrip: 'Return trip',
    returnHint: 'add the return date and time in the notes',
    submit: 'Get my fixed price',
    submitNote: 'No payment needed to request a quote.',
  },
  facts: {
    heading: 'Florence transfers at a glance',
    lead: 'Four numbers that shape every ride in and out of Florence.',
    items: [
      { icon: 'plane' as IconName, figure: '6 km', label: 'Florence Airport (FLR) to the centre, about 20 minutes' },
      { icon: 'plane-landing' as IconName, figure: '85 km', label: 'Pisa Airport (PSA), the main international gateway, about 1 h 10' },
      { icon: 'train' as IconName, figure: '1 station', label: 'Santa Maria Novella (SMN), where most high-speed trains stop' },
      { icon: 'shield-alert' as IconName, figure: 'ZTL', label: 'Limited traffic zone in the historic centre. We plan every drop-off around it' },
    ],
    note: 'Road distances and typical drive times [[VERIFY:loc-florence-facts]]',
  },
  airports: {
    eyebrow: 'Arrivals',
    heading: 'Florence airport transfers and station pickups',
    lead: 'Most visitors reach Florence through one of three airports or the main train station. We meet you at all of them.',
    from: 'From',
    book: 'Book a pickup',
    more: 'See all [Florence airport transfer options](todo:florence-airport-page)',
  },
  ztl: {
    eyebrow: 'Only in Florence',
    heading: 'Driving into Florence: the ZTL and where we drop you',
    lead: 'Florence’s historic centre is a limited traffic zone (Zona a Traffico Limitato). Cameras fine any car without a permit, so here is how we get you close to your door.',
    rulesHeading: 'How we handle the ZTL',
    rules: [
      {
        icon: 'hotel' as IconName,
        title: 'Hotel inside the zone?',
        body: 'Many hotels can register an arriving car’s plate with the city. We arrange this with your hotel before the day. [[VERIFY:loc-florence-ztl-hotels]]',
      },
      {
        icon: 'footprints' as IconName,
        title: 'Pedestrian streets?',
        body: 'Some streets around the Duomo and Piazza della Signoria are closed to all cars. We stop at the nearest permitted point and the driver walks your bags to the door when needed.',
      },
      {
        icon: 'signpost' as IconName,
        title: 'Not sure?',
        body: 'Give us your address in the form and we’ll tell you the exact drop-off point with your quote.',
      },
    ],
    areasHeading: 'Neighbourhoods we serve every day',
    areas: [
      { name: 'Santa Maria Novella', note: 'next to the station and the basilica. Easy access for check-in.' },
      { name: 'Duomo and San Lorenzo', note: 'the heart of the old town, close to the Medici Chapels and Mercato Centrale.' },
      { name: 'Santa Croce', note: 'quieter squares, leather workshops and the great Franciscan basilica.' },
      { name: 'Oltrarno and Santo Spirito', note: 'across the river, artisan studios, Pitti Palace and Boboli Gardens.' },
      { name: 'Lungarni', note: 'riverside hotels with easier car access along the Arno.' },
      { name: 'Fiesole and the hill villas', note: 'country hotels above the city, 20 minutes from the centre and outside the ZTL.' },
    ],
  },
  fleet: {
    eyebrow: 'Fleet',
    heading: 'Our Florence fleet: Mercedes and BMW, nothing less',
    lead: 'Narrow lanes in the centre, motorways to the airports and country roads in Chianti. Each car is chosen for the trip.',
    passengers: 'passengers',
    bags: 'suitcases',
    bestFor: 'Best for',
    from: 'From',
    book: 'Book this car',
  },
  destinations: {
    eyebrow: 'Sights',
    heading: 'Top ==Destinations== in Florence',
    lead: 'The places our guests ask to be dropped at most, with a tip for each. Book museum tickets ahead in spring, summer and on weekends.',
  },
  trips: {
    eyebrow: 'Beyond the city',
    heading: 'Day trips and transfers from Florence',
    lead: 'Florence sits in the middle of Tuscany, so hill towns, wine country and the coast are all within two hours. Pick a route, or build your own with stops.',
    tabsLabel: 'Trips from Florence',
    tabTrips: 'Day trips',
    tabTransfers: 'One-way transfers',
    tripsNote: 'Driver waits while you explore',
    from: 'From',
    bookTrip: 'Book this trip',
    bookRoute: 'Book this route',
    routePage: 'Route guide',
    fromFlorence: 'Florence to {to}',
    distance: 'Distance',
    time: 'Drive time',
    note: 'All km and times are approximate [[VERIFY:loc-florence-routes]]',
  },
  famous: {
    eyebrow: 'Why visit',
    heading: 'What is Florence famous for?',
    lead:
      'Florence is where the Renaissance began. In one compact city you’ll find Michelangelo’s David, Botticelli’s Venus, Brunelleschi’s dome and the palaces of the Medici family who paid for it all. It’s also famous for Tuscan food and wine, fine leather, gold jewellery on the Ponte Vecchio, and handmade paper and perfume. Most of it fits inside a 30-minute walk, which is why so many visitors pair a few days in the city with trips into the countryside.',
    chips: [
      { icon: 'palette' as IconName, label: 'Renaissance art' },
      { icon: 'landmark' as IconName, label: 'Architecture' },
      { icon: 'utensils' as IconName, label: 'Tuscan food' },
      { icon: 'wine' as IconName, label: 'Chianti wine' },
      { icon: 'gem' as IconName, label: 'Leather and gold' },
      { icon: 'scissors' as IconName, label: 'Artisan workshops' },
    ],
  },
  why: {
    eyebrow: 'Why us',
    heading: 'Why travellers book their Florence driver with us',
    reasons: [
      {
        icon: 'tag' as IconName,
        title: 'Fixed quote, no meter.',
        body: 'The price you’re quoted is the price you pay, including tolls and waiting on the day. [[VERIFY:pricing-inclusions]]',
      },
      {
        icon: 'map-pin' as IconName,
        title: 'Drivers who know Tuscany.',
        body: 'Back routes around the ZTL, the best winery lunches and where to stop for the view.',
      },
      {
        icon: 'timer' as IconName,
        title: 'On time for trains, flights and ships.',
        body: 'We track flights and plan buffers for train times and all-aboard.',
      },
      {
        icon: 'clock' as IconName,
        title: 'Booking 24/7.',
        body: 'Request a quote at any hour by form or email.',
      },
    ],
    videoNote: '16:9 pickup, ride and drop-off video, no sound',
    caption: 'From arrivals to your hotel door.',
  },
  hotels: {
    eyebrow: 'Hotels',
    heading: 'Top ==Hotels== in Florence for a Smooth Arrival',
    lead: 'We drive guests to and from these hotels every week. Tell us where you’re staying and we’ll plan the drop-off with the front desk.',
    driverNote: 'Driver note',
    starsLabel: '{n}-star hotel',
    book: 'Book a transfer to this hotel',
    listNote: 'Listed for convenience only, with no partnership implied.',
  },
  nearby: {
    eyebrow: 'Nearby',
    heading: 'Explore more of Tuscany and beyond',
    lead: 'Our drivers cover the whole region. These city pages are coming soon.',
    soon: 'Coming soon',
    hub: 'See all the cities we cover',
  },
  blog: {
    eyebrow: 'Travel blog',
    heading: 'Plan your Florence trip',
    lead: 'Short, practical guides written by people who drive these roads every day.',
    read: 'Read the guide',
    all: 'All Florence guides',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Florence private driver FAQ',
    items: [
      {
        q: 'How far is Florence Airport from the city centre?',
        a: 'Florence Airport (FLR) at Peretola is about 6 km from the Duomo. By car it usually takes 15 to 20 minutes, a little longer at rush hour.',
      },
      {
        q: 'How do I get from Pisa Airport to Florence?',
        a: 'The quickest door-to-door option is a private transfer: about 85 km and around 1 hour 10 minutes by car. There’s also a shuttle train to Pisa Centrale and a regional train to Florence, which takes longer and means carrying your luggage through two stations.',
      },
      {
        q: 'Can a car drive into Florence’s ZTL?',
        a: 'Private cars without a permit can’t enter the ZTL during its active hours, and cameras record every plate. We plan your drop-off with your hotel before arrival, and where cars can’t go we stop at the nearest permitted point and help with your bags.',
      },
      {
        q: 'Is a private driver more expensive than a taxi in Florence?',
        a: 'For short city hops a metered taxi is often cheaper. For airport runs, luggage-heavy arrivals, groups and day trips, a pre-booked driver at a fixed price is usually better value, especially from Pisa or Bologna airports where the meter would run for over an hour.',
      },
      {
        q: 'What are the best day trips from Florence by car?',
        a: 'Siena and San Gimignano, a Chianti winery day, Pisa and Lucca, and the Val d’Orcia with Montepulciano and Pienza are the most popular. A car lets you add places trains don’t reach, like hilltop villages and family-run wineries.',
      },
      {
        q: 'Can you meet us at Santa Maria Novella station?',
        a: 'Yes. Send us your train number and your driver will meet you at the platform and walk you to the car.',
      },
      {
        q: 'Do you provide child seats?',
        a: 'Yes, on request and free of charge [[VERIFY:child-seat-policy]]. Tell us the children’s ages when you ask for a quote.',
      },
      {
        q: 'Can you take us from the Livorno cruise port to Florence and back?',
        a: 'Yes. We meet you at the ship, drive you to Florence and plan the return with a time buffer so you’re back well before all-aboard.',
      },
    ],
  },
  routeMap: {
    eyebrow: 'Florence and the heart of Tuscany',
    heading: 'Where your Florence driver can take you',
    summary:
      'Florence sits right in the middle of Tuscany, so the hill towns, the wine country, the coast and three airports are all within easy reach. The dotted lines show the rides our guests book most, with the usual distance and drive time. Choose one, combine a few, or name your own stop.',
    footnote: 'Illustrative map, not to scale. Distances and times are approximate and depend on traffic.',
    cta: 'Get a fixed price for your ride',
  },
  cta: {
    heading: 'Ready when you land in Florence',
    body: 'Send your flight, train or address and get a fixed price for your Florence transfer, airport pickup or Tuscany day trip.',
    book: 'Get my fixed price',
    email: 'Email us',
  },
  /** Sticky phone bar on this page. */
  bookNow: 'Book now',
};

export type FlorenceCopy = typeof en;

const it: FlorenceCopy = {
  meta: {
    title: 'Autista Privato a Firenze e Transfer Aeroporto | Ciao Italian Taxi Service',
    description:
      'Autista privato a Firenze per transfer da Peretola e Pisa, stazione SMN e gite in Toscana. Prezzo fisso, Mercedes e BMW, prenotazioni 24 ore su 24.',
    ogTitle: 'Autista privato a Firenze: transfer aeroporto e gite in Toscana',
    ogDescription:
      'Transfer porta a porta dagli aeroporti di Firenze, Pisa e Bologna e gite a Siena, nel Chianti e a San Gimignano in Mercedes o BMW.',
  },
  hero: {
    eyebrow: 'Firenze · Toscana · FLR · PSA · BLQ',
    h1: 'Autista privato a Firenze, dall’aeroporto alle colline toscane',
    lead:
      'Firenze si scopre a piedi, ma arrivarci e ripartire è un’altra storia. Il centro storico è zona a traffico limitato, il grande aeroporto internazionale più vicino è a Pisa e il meglio della Toscana si raggiunge su strade di campagna piene di curve. Con il nostro servizio di autista privato a Firenze pensiamo a tutto noi: transfer da aeroporti e stazione, arrivo in hotel il più vicino possibile alla porta e gite di un giorno a Siena, nel Chianti e a San Gimignano. Un solo prezzo fisso, una Mercedes o una BMW e un autista che conosce ogni scorciatoia della città.',
    trust: [
      'Prezzo fisso comunicato prima della prenotazione',
      'Monitoraggio del volo e attesa gratuita [[VERIFY:loc-florence-wait]]',
      'Accoglienza con cartello nominativo',
    ],
  },
  form: {
    heading: 'Ricevete il preventivo per Firenze',
    note: 'Diteci dove e quando. Vi rispondiamo con un prezzo fisso, di solito entro [[DATA:response-time]].',
    pickup: 'Partenza',
    pickupPh: 'es. Aeroporto di Firenze FLR o hotel in Oltrarno',
    dropoff: 'Destinazione',
    dropoffPh: 'es. Siena, Aeroporto di Pisa, stazione Santa Maria Novella',
    date: 'Data',
    time: 'Ora',
    vehicle: 'Veicolo',
    vehicleNone: 'Consigliatecelo voi',
    phone: 'Telefono',
    notes: 'Note',
    notesPh: 'Numero di volo o di treno, seggiolini, soste',
    returnTrip: 'Viaggio di ritorno',
    returnHint: 'indicate data e ora del ritorno nelle note',
    submit: 'Ricevete il prezzo fisso',
    submitNote: 'Per il preventivo non serve alcun pagamento.',
  },
  facts: {
    heading: 'Transfer a Firenze in breve',
    lead: 'Quattro dati che contano per ogni viaggio da e per Firenze.',
    items: [
      { icon: 'plane' as IconName, figure: '6 km', label: 'Dall’aeroporto di Firenze (FLR) al centro, circa 20 minuti' },
      { icon: 'plane-landing' as IconName, figure: '85 km', label: 'Aeroporto di Pisa (PSA), il principale scalo internazionale, circa 1 h 10' },
      { icon: 'train' as IconName, figure: '1 stazione', label: 'Santa Maria Novella (SMN), dove fermano quasi tutti i treni alta velocità' },
      { icon: 'shield-alert' as IconName, figure: 'ZTL', label: 'Zona a traffico limitato nel centro storico. Organizziamo ogni arrivo tenendone conto' },
    ],
    note: 'Distanze stradali e tempi di guida indicativi [[VERIFY:loc-florence-facts]]',
  },
  airports: {
    eyebrow: 'Arrivi',
    heading: 'Transfer aeroporto a Firenze e accoglienza in stazione',
    lead: 'Quasi tutti arrivano a Firenze da uno dei tre aeroporti o dalla stazione centrale. Vi aspettiamo in ognuno di questi punti.',
    from: 'Da',
    book: 'Prenotate il ritiro',
    more: 'Scoprite tutti i [transfer dall’aeroporto di Firenze](todo:florence-airport-page)',
  },
  ztl: {
    eyebrow: 'Solo a Firenze',
    heading: 'In auto nel centro di Firenze: la ZTL e dove vi lasciamo',
    lead: 'Il centro storico di Firenze è una Zona a Traffico Limitato. Le telecamere multano ogni auto senza permesso, quindi ecco come vi portiamo vicino alla porta.',
    rulesHeading: 'Come gestiamo la ZTL',
    rules: [
      {
        icon: 'hotel' as IconName,
        title: 'Hotel dentro la ZTL?',
        body: 'Molti hotel possono comunicare al Comune la targa dell’auto in arrivo. Ce ne occupiamo noi con l’hotel prima del vostro viaggio. [[VERIFY:loc-florence-ztl-hotels]]',
      },
      {
        icon: 'footprints' as IconName,
        title: 'Strade pedonali?',
        body: 'Alcune vie intorno al Duomo e a Piazza della Signoria sono chiuse a tutte le auto. Ci fermiamo nel punto consentito più vicino e, se serve, l’autista vi porta i bagagli fino alla porta.',
      },
      {
        icon: 'signpost' as IconName,
        title: 'Non siete sicuri?',
        body: 'Scrivete l’indirizzo nel modulo e con il preventivo vi indichiamo il punto esatto di arrivo.',
      },
    ],
    areasHeading: 'I quartieri che serviamo ogni giorno',
    areas: [
      { name: 'Santa Maria Novella', note: 'vicino alla stazione e alla basilica, comodo per il check-in.' },
      { name: 'Duomo e San Lorenzo', note: 'il cuore del centro storico, a due passi dalle Cappelle Medicee e dal Mercato Centrale.' },
      { name: 'Santa Croce', note: 'piazze più tranquille, botteghe del cuoio e la grande basilica francescana.' },
      { name: 'Oltrarno e Santo Spirito', note: 'oltre il fiume, tra botteghe artigiane, Palazzo Pitti e il Giardino di Boboli.' },
      { name: 'Lungarni', note: 'hotel sul fiume, con accesso più semplice in auto lungo l’Arno.' },
      { name: 'Fiesole e le ville in collina', note: 'hotel immersi nel verde sopra la città, a 20 minuti dal centro e fuori dalla ZTL.' },
    ],
  },
  fleet: {
    eyebrow: 'Flotta',
    heading: 'La nostra flotta a Firenze: solo Mercedes e BMW',
    lead: 'Vicoli stretti in centro, autostrade per gli aeroporti e strade di campagna nel Chianti. Scegliamo l’auto giusta per ogni viaggio.',
    passengers: 'passeggeri',
    bags: 'valigie',
    bestFor: 'Ideale per',
    from: 'Da',
    book: 'Prenotate quest’auto',
  },
  destinations: {
    eyebrow: 'Da vedere',
    heading: 'Le ==mete imperdibili== di Firenze',
    lead: 'I luoghi dove i nostri clienti ci chiedono più spesso di accompagnarli, con un consiglio per ciascuno. In primavera, in estate e nei weekend prenotate i biglietti dei musei in anticipo.',
  },
  trips: {
    eyebrow: 'Fuori città',
    heading: 'Gite in giornata e transfer da Firenze',
    lead: 'Firenze è al centro della Toscana: borghi in collina, colline del vino e mare sono tutti entro due ore. Scegliete un itinerario o create il vostro con le soste che volete.',
    tabsLabel: 'Viaggi da Firenze',
    tabTrips: 'Gite in giornata',
    tabTransfers: 'Transfer di sola andata',
    tripsNote: 'L’autista vi aspetta',
    from: 'Da',
    bookTrip: 'Prenotate questa gita',
    bookRoute: 'Prenotate questa tratta',
    routePage: 'Guida alla tratta',
    fromFlorence: 'Firenze – {to}',
    distance: 'Distanza',
    time: 'Tempo di guida',
    note: 'Distanze e tempi indicativi [[VERIFY:loc-florence-routes]]',
  },
  famous: {
    eyebrow: 'Perché visitarla',
    heading: 'Per cosa è famosa Firenze?',
    lead:
      'Firenze è la culla del Rinascimento. In una città raccolta trovate il David di Michelangelo, la Venere di Botticelli, la cupola del Brunelleschi e i palazzi dei Medici, che tutto questo l’hanno finanziato. È famosa anche per la cucina e il vino toscani, la pelletteria, i gioielli d’oro sul Ponte Vecchio, la carta marmorizzata e le antiche profumerie. Quasi tutto è a mezz’ora a piedi, ed è per questo che tanti abbinano qualche giorno in città a gite nella campagna toscana.',
    chips: [
      { icon: 'palette' as IconName, label: 'Arte rinascimentale' },
      { icon: 'landmark' as IconName, label: 'Architettura' },
      { icon: 'utensils' as IconName, label: 'Cucina toscana' },
      { icon: 'wine' as IconName, label: 'Vino del Chianti' },
      { icon: 'gem' as IconName, label: 'Pelle e oro' },
      { icon: 'scissors' as IconName, label: 'Botteghe artigiane' },
    ],
  },
  why: {
    eyebrow: 'Perché noi',
    heading: 'Perché i viaggiatori scelgono noi come autista a Firenze',
    reasons: [
      {
        icon: 'tag' as IconName,
        title: 'Prezzo fisso, niente tassametro.',
        body: 'Il prezzo del preventivo è quello che pagate, pedaggi e attesa del giorno inclusi. [[VERIFY:pricing-inclusions]]',
      },
      {
        icon: 'map-pin' as IconName,
        title: 'Autisti che conoscono la Toscana.',
        body: 'Percorsi alternativi intorno alla ZTL, i pranzi migliori in cantina e i punti panoramici dove fermarsi.',
      },
      {
        icon: 'timer' as IconName,
        title: 'Puntuali per treni, voli e navi.',
        body: 'Monitoriamo i voli e calcoliamo margini per treni e imbarchi.',
      },
      {
        icon: 'clock' as IconName,
        title: 'Prenotazioni 24 ore su 24.',
        body: 'Chiedete un preventivo a qualsiasi ora con il modulo o via email.',
      },
    ],
    videoNote: 'Video 16:9: ritiro, viaggio e arrivo, senza audio',
    caption: 'Dagli arrivi alla porta del vostro hotel.',
  },
  hotels: {
    eyebrow: 'Hotel',
    heading: 'I ==migliori hotel== di Firenze per un arrivo senza pensieri',
    lead: 'Accompagniamo ospiti da e per questi hotel ogni settimana. Diteci dove alloggiate e organizziamo l’arrivo con la reception.',
    driverNote: 'Nota dell’autista',
    starsLabel: 'Hotel {n} stelle',
    book: 'Prenotate il transfer per questo hotel',
    listNote: 'Elenco a puro titolo di comodità, senza alcuna partnership.',
  },
  nearby: {
    eyebrow: 'Nei dintorni',
    heading: 'Scoprite il resto della Toscana e oltre',
    lead: 'I nostri autisti coprono tutta la regione. Le pagine di queste città arriveranno presto.',
    soon: 'In arrivo',
    hub: 'Scoprite tutte le città che serviamo',
  },
  blog: {
    eyebrow: 'Blog di viaggio',
    heading: 'Organizzate il vostro viaggio a Firenze',
    lead: 'Guide brevi e pratiche, scritte da chi percorre queste strade ogni giorno.',
    read: 'Leggete la guida',
    all: 'Tutte le guide su Firenze',
  },
  faq: {
    eyebrow: 'Domande',
    heading: 'Domande frequenti sull’autista privato a Firenze',
    items: [
      {
        q: 'Quanto dista l’aeroporto di Firenze dal centro?',
        a: 'L’aeroporto di Firenze (FLR) a Peretola è a circa 6 km dal Duomo. In auto servono di solito 15-20 minuti, qualcosa in più nelle ore di punta.',
      },
      {
        q: 'Come si arriva dall’aeroporto di Pisa a Firenze?',
        a: 'La soluzione più rapida porta a porta è un transfer privato: circa 85 km e 1 ora e 10 minuti in auto. In alternativa c’è il treno navetta per Pisa Centrale e poi il regionale per Firenze, che richiede più tempo e due cambi con i bagagli.',
      },
      {
        q: 'Un’auto può entrare nella ZTL di Firenze?',
        a: 'Le auto private senza permesso non possono entrare nella ZTL negli orari di attivazione e le telecamere registrano ogni targa. Organizziamo l’arrivo con il vostro hotel prima del viaggio e, dove le auto non possono passare, ci fermiamo nel punto consentito più vicino e vi aiutiamo con i bagagli.',
      },
      {
        q: 'Un autista privato costa più di un taxi a Firenze?',
        a: 'Per brevi tragitti in città il taxi con tassametro spesso costa meno. Per aeroporti, arrivi con molti bagagli, gruppi e gite in giornata, un autista prenotato a prezzo fisso conviene di più, soprattutto da Pisa o Bologna, dove il tassametro correrebbe per oltre un’ora.',
      },
      {
        q: 'Quali sono le gite in giornata più belle da Firenze in auto?',
        a: 'Siena e San Gimignano, una giornata in cantina nel Chianti, Pisa e Lucca e la Val d’Orcia con Montepulciano e Pienza sono le più richieste. In auto potete aggiungere luoghi che il treno non raggiunge, come borghi in collina e piccole cantine di famiglia.',
      },
      {
        q: 'Potete venirci a prendere alla stazione di Santa Maria Novella?',
        a: 'Sì. Mandateci il numero del treno e l’autista vi aspetterà al binario per accompagnarvi all’auto.',
      },
      {
        q: 'Avete seggiolini per bambini?',
        a: 'Sì, su richiesta e senza costi aggiuntivi [[VERIFY:child-seat-policy]]. Indicate l’età dei bambini quando chiedete il preventivo.',
      },
      {
        q: 'Potete portarci dal porto crociere di Livorno a Firenze e ritorno?',
        a: 'Sì. Vi aspettiamo alla nave, vi portiamo a Firenze e pianifichiamo il rientro con un margine di tempo, così siete a bordo ben prima della partenza.',
      },
    ],
  },
  routeMap: {
    eyebrow: 'Firenze e il cuore della Toscana',
    heading: 'Dove può portarvi il vostro autista a Firenze',
    summary:
      'Firenze è proprio al centro della Toscana: borghi in collina, terre del vino, mare e tre aeroporti sono tutti a portata di mano. Le linee tratteggiate mostrano i percorsi più prenotati dai nostri clienti, con distanza e tempo di guida abituali. Sceglietene uno, combinatene più di uno o indicateci la vostra tappa.',
    footnote: 'Mappa illustrativa, non in scala. Distanze e tempi indicativi, variano con il traffico.',
    cta: 'Ricevete il prezzo fisso per il vostro viaggio',
  },
  cta: {
    heading: 'Pronti al vostro arrivo a Firenze',
    body: 'Mandateci volo, treno o indirizzo e ricevete un prezzo fisso per il vostro transfer a Firenze, il ritiro in aeroporto o la gita in Toscana.',
    book: 'Ricevete il prezzo fisso',
    email: 'Scriveteci',
  },
  bookNow: 'Prenotate ora',
};

export const florenceCopy: Record<Lang, FlorenceCopy> = { en, it };
