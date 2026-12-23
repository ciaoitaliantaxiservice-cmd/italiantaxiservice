/**
 * The Venice location page (/en/locations/venice/, /it/localita/venezia/):
 * its shared, language-neutral facts and its copy in both languages.
 *
 * Page id `loc-venice` (docs/seo-site-expansion-playbook.md §2.3). Built from
 * the owner's Venice plan (15 Dec 2026). The full copy files the plan
 * mentions were not supplied, so this copy was written from its outline,
 * keywords, facts tables and section brief. Every placeholder ID starts with
 * the page id (or is a shared one: fleet, response-time, pricing-inclusions,
 * child-seat-policy) and is listed in docs/PLACEHOLDERS.md.
 *
 * The page's idea: "Where the road ends, the lagoon begins." No car can drive
 * into Venice, so the page is built around where the ride ends (Piazzale
 * Roma, Tronchetto or the cruise terminal) and how guests go on from there,
 * plus the Veneto and Dolomites trips only a car can do.
 *
 * Owner decisions (15 Dec 2026):
 * - No partnership with any water taxi or porter service, and none is to be
 *   implied: we drive to the drop-off point and explain the options; guests
 *   (or their hotel) book any boat themselves.
 * - The Piazzale Roma map is in (Leaflet + OpenStreetMap, as on the contact
 *   page, rather than a Google iframe: no key, no cookies, lazy).
 * - Ljubljana is listed as a cross-border one-way ride.
 *
 * Rules applied over the plan: no "NCC" anywhere (IT primary keyword is
 * "autista privato Venezia", not "NCC Venezia"), and no competitor or
 * ride-hailing brand is named (the FAQ asks about "ride-hailing apps").
 *
 * Keywords (§5.1). EN primary: "Venice chauffeur service"; secondary: Venice
 * private driver, Venice airport transfer, Marco Polo airport transfer,
 * taxi from Venice airport to Piazzale Roma, Venice to Dolomites private
 * transfer, Venice cruise port transfer. IT primary: "autista privato
 * Venezia"; secondary: transfer aeroporto Marco Polo, taxi aeroporto Venezia
 * Piazzale Roma, transfer Venezia Cortina, auto con autista Venezia, transfer
 * porto crociere Venezia.
 *
 * Distances and drive times are approximate road figures from Piazzale Roma,
 * marked for a final check ([[VERIFY:loc-venice-distances]]). Prices are
 * placeholders until the owner sets them; none is invented.
 *
 * Italian register: "voi", like the rest of the Italian site.
 *
 * `it` is typed as `typeof en`, so a key missing from either language fails
 * the build instead of falling back to the other one.
 */
import type { Lang } from './i18n';
import type { IconName } from './icons';

type L = Record<Lang, string>;

export const VENICE_ID = 'loc-venice';

/** The hero photo: src/assets/locations/, alt text in content/image-alt-text.md. */
export const VENICE_HERO_PHOTO = 'venezia-transfer-piazzale-roma';

// ---------------------------------------------------------------------------
// Airports, stations and cruise terminals: the ticket-stub cards. Fares:
// PLACEHOLDER(PRICE:loc-venice-{id}-sedan). Airport pages: TODO-LINKS.md.

export interface VeniceGateway {
  id: string;
  /** Printed big on the stub. Three letters for airports, a word otherwise. */
  code: string;
  icon: IconName;
  name: L;
  body: L;
  /** "13 km · ~20 min" from Piazzale Roma. */
  facts: L;
  /** May contain [[TYPE:ID]] markers. */
  chips: Record<Lang, string[]>;
  /** What the "Book" button puts in the pickup field. */
  pickup: L;
  /** Brief for the price placeholder (English, for the tooltip). */
  priceNote: string;
}

export const veniceGateways: VeniceGateway[] = [
  {
    id: 'vce',
    code: 'VCE',
    icon: 'plane',
    name: { en: 'Venice Marco Polo Airport (VCE)', it: 'Aeroporto di Venezia Marco Polo (VCE)' },
    body: {
      en: 'Most flights land here, on the mainland edge of the lagoon. Your driver waits in arrivals with a name sign and drives you over the causeway to Piazzale Roma.',
      it: 'Qui atterra la maggior parte dei voli, sulla terraferma al bordo della laguna. L’autista vi aspetta agli arrivi con il cartello nominativo e vi porta sul ponte translagunare fino a Piazzale Roma.',
    },
    facts: { en: '13 km · ~20 min', it: '13 km · ~20 min' },
    chips: { en: ['Meet & greet', 'Flight tracking'], it: ['Accoglienza agli arrivi', 'Monitoraggio volo'] },
    pickup: { en: 'Venice Marco Polo Airport (VCE)', it: 'Aeroporto Marco Polo (VCE)' },
    priceNote: 'VCE to Piazzale Roma, E-Class',
  },
  {
    id: 'tsf',
    code: 'TSF',
    icon: 'plane-landing',
    name: { en: 'Treviso Airport Antonio Canova (TSF)', it: 'Aeroporto di Treviso Antonio Canova (TSF)' },
    body: {
      en: 'The airport many low-cost flights use, billed as “Venice Treviso”. It is 40 km inland, so a car saves you the coach and the wait.',
      it: 'L’aeroporto di molti voli low cost, spesso indicato come “Venezia Treviso”. È a 40 km nell’entroterra: in auto evitate il bus e l’attesa.',
    },
    facts: { en: '40 km · ~35 min', it: '40 km · ~35 min' },
    chips: { en: ['Meet & greet', 'Child seats on request'], it: ['Accoglienza agli arrivi', 'Seggiolini su richiesta'] },
    pickup: { en: 'Treviso Airport (TSF)', it: 'Aeroporto di Treviso (TSF)' },
    priceNote: 'TSF to Piazzale Roma, E-Class',
  },
  {
    id: 'vrn',
    code: 'VRN',
    icon: 'plane',
    name: { en: 'Verona Villafranca Airport (VRN)', it: 'Aeroporto di Verona Villafranca (VRN)' },
    body: {
      en: 'Useful when Venice flights are full, or when Verona and Lake Garda are part of your trip. The A4 motorway runs straight to the lagoon.',
      it: 'Utile quando i voli su Venezia sono pieni o quando Verona e il Lago di Garda fanno parte del viaggio. L’autostrada A4 porta dritti alla laguna.',
    },
    facts: { en: '120 km · ~1 h 20', it: '120 km · ~1 h 20' },
    chips: { en: ['Meet & greet'], it: ['Accoglienza agli arrivi'] },
    pickup: { en: 'Verona Airport (VRN)', it: 'Aeroporto di Verona (VRN)' },
    priceNote: 'VRN to Piazzale Roma, E-Class',
  },
  {
    id: 'santa-lucia',
    code: 'S. Lucia',
    icon: 'train',
    name: { en: 'Venezia Santa Lucia station', it: 'Stazione di Venezia Santa Lucia' },
    body: {
      en: 'The station sits on the Grand Canal, across the Constitution Bridge from Piazzale Roma. Cars can’t reach the station itself, so your driver meets you at the exit and walks you over to the car. [[VERIFY:loc-venice-station-meet]]',
      it: 'La stazione si affaccia sul Canal Grande, oltre il Ponte della Costituzione rispetto a Piazzale Roma. Le auto non arrivano alla stazione: l’autista vi aspetta all’uscita e vi accompagna a piedi fino all’auto. [[VERIFY:loc-venice-station-meet]]',
    },
    facts: { en: '5 min on foot', it: '5 min a piedi' },
    chips: { en: ['Meeting at the exit', 'Luggage help'], it: ['Accoglienza all’uscita', 'Aiuto con i bagagli'] },
    pickup: { en: 'Venezia Santa Lucia station', it: 'Stazione Venezia Santa Lucia' },
    priceNote: 'Santa Lucia (via Piazzale Roma) to destination',
  },
  {
    id: 'mestre',
    code: 'Mestre',
    icon: 'train',
    name: { en: 'Venezia Mestre station', it: 'Stazione di Venezia Mestre' },
    body: {
      en: 'The mainland station, where many high-speed trains stop before crossing to the island. Easy car access right outside, and close to the motorway.',
      it: 'La stazione di terraferma, dove fermano molti treni alta velocità prima di attraversare la laguna. Si arriva in auto fin davanti all’ingresso, a due passi dall’autostrada.',
    },
    facts: { en: '9 km · ~15 min', it: '9 km · ~15 min' },
    chips: { en: ['Kerbside pickup', 'Luggage help'], it: ['Ritiro davanti alla stazione', 'Aiuto con i bagagli'] },
    pickup: { en: 'Venezia Mestre station', it: 'Stazione Venezia Mestre' },
    priceNote: 'Mestre station to destination',
  },
  {
    id: 'cruise',
    code: 'Porto',
    icon: 'ship',
    name: { en: 'Venice cruise terminals', it: 'Terminal crociere di Venezia' },
    body: {
      en: 'Ships now berth at the Marittima, Fusina or Marghera, depending on the line and the ship. Send us your ship and date and we’ll meet you at the right quay. [[VERIFY:loc-venice-cruise-terminal | which terminal each line uses in 2027]]',
      it: 'Oggi le navi attraccano alla Marittima, a Fusina o a Marghera, a seconda della compagnia e della nave. Mandateci nave e data e vi aspettiamo alla banchina giusta. [[VERIFY:loc-venice-cruise-terminal | which terminal each line uses in 2027]]',
    },
    facts: { en: '1–15 km · 5–25 min', it: '1–15 km · 5–25 min' },
    chips: { en: ['Quayside meeting', 'Airport connections'], it: ['Accoglienza in banchina', 'Coincidenze con l’aeroporto'] },
    pickup: { en: 'Venice cruise terminal', it: 'Terminal crociere di Venezia' },
    priceNote: 'Cruise terminal to VCE, E-Class',
  },
];

// ---------------------------------------------------------------------------
// Fleet: the shared premium fleet (src/data/fleet.ts), shown as a tabbed
// viewer. Venice adds its own chips and "best for" line per car. Capacities
// stay the shared [[VEHICLE:{id}-pax]] / [[VEHICLE:{id}-bags]] until confirmed.
// Prices: PLACEHOLDER(PRICE:loc-venice-{id}-from).

export const veniceFleetExtras: Record<string, { chips: Record<Lang, string[]>; bestFor: L }> = {
  'e-class': {
    chips: {
      en: ['Leather seats', 'Climate control', 'Water on board'],
      it: ['Interni in pelle', 'Climatizzatore', 'Acqua a bordo'],
    },
    bestFor: { en: 'Marco Polo and Treviso airport runs', it: 'Transfer dagli aeroporti Marco Polo e Treviso' },
  },
  's-class': {
    chips: {
      en: ['Rear executive seats', 'Extra legroom', 'Quiet cabin'],
      it: ['Sedili posteriori executive', 'Più spazio per le gambe', 'Abitacolo silenzioso'],
    },
    bestFor: { en: 'VIP arrivals, weddings and business travel', it: 'Arrivi VIP, matrimoni e viaggi d’affari' },
  },
  'v-class': {
    chips: {
      en: ['Room for big suitcases', 'Face-to-face seating', 'Sliding doors'],
      it: ['Spazio per valigie grandi', 'Sedili uno di fronte all’altro', 'Porte scorrevoli'],
    },
    bestFor: { en: 'Families, cruise luggage and small groups', it: 'Famiglie, bagagli da crociera e piccoli gruppi' },
  },
  '5-series': {
    chips: {
      en: ['Climate control', 'Smooth motorway ride'],
      it: ['Climatizzatore', 'Comfort in autostrada'],
    },
    bestFor: { en: 'Verona, Padua and Trieste transfers', it: 'Transfer per Verona, Padova e Trieste' },
  },
  '7-series': {
    chips: {
      en: ['Lounge rear seats', 'Ambient lighting'],
      it: ['Sedili posteriori lounge', 'Luci d’ambiente'],
    },
    bestFor: { en: 'A long day to Cortina and the Dolomites', it: 'Una lunga giornata a Cortina e nelle Dolomiti' },
  },
};

/** Tab order: Mercedes first, then BMW. */
export const VENICE_FLEET_ORDER = ['e-class', 's-class', 'v-class', '5-series', '7-series'];

// ---------------------------------------------------------------------------
// Top destinations, filterable by sestiere (district). No pages yet, so
// href="#": see TODO-LINKS.md. Photos: PLACEHOLDER(IMG:loc-venice-dest-{id});
// `altKey` is the file name the photo should have and its row in
// content/image-alt-text.md. Walking times are from Piazzale Roma
// ([[VERIFY:loc-venice-walk-times]]).

export type Sestiere = 'san-marco' | 'dorsoduro' | 'san-polo' | 'castello' | 'cannaregio';

/** Filter chips, in the order shown. Only districts with a card are drawn. */
export const veniceAreas: { id: Sestiere; name: L }[] = [
  { id: 'san-marco', name: { en: 'San Marco', it: 'San Marco' } },
  { id: 'dorsoduro', name: { en: 'Dorsoduro', it: 'Dorsoduro' } },
  { id: 'san-polo', name: { en: 'San Polo', it: 'San Polo' } },
  { id: 'castello', name: { en: 'Castello', it: 'Castello' } },
  { id: 'cannaregio', name: { en: 'Cannaregio', it: 'Cannaregio' } },
];

export interface VeniceDestination {
  id: string;
  name: L;
  /** First area is the one printed on the card; all of them filter. */
  areas: Sestiere[];
  line: L;
  ticket: 'free' | 'ticketed';
  /** Minutes on foot from Piazzale Roma; 0 = starts there. */
  walk: number;
  altKey: string;
  /** File in src/assets (no extension); without one the card shows a placeholder. */
  photo?: string;
}

export const veniceDestinations: VeniceDestination[] = [
  {
    id: 'san-marco',
    name: { en: 'Piazza San Marco', it: 'Piazza San Marco' },
    areas: ['san-marco'],
    line: {
      en: 'The city’s great square, framed by arcades, cafés with live music and the lagoon beyond the Piazzetta.',
      it: 'La grande piazza della città, tra portici, caffè con l’orchestra e la laguna oltre la Piazzetta.',
    },
    ticket: 'free',
    walk: 40,
    altKey: 'venice-st-marks-square',
    photo: 'venice-st-marks-square',
  },
  {
    id: 'basilica',
    name: { en: 'St Mark’s Basilica and Campanile', it: 'Basilica di San Marco e Campanile' },
    areas: ['san-marco'],
    line: {
      en: 'Golden mosaics inside, the bell tower’s lift to a view over the domes and the whole lagoon outside.',
      it: 'Mosaici d’oro all’interno e, fuori, l’ascensore del campanile con la vista sulle cupole e sulla laguna.',
    },
    ticket: 'ticketed',
    walk: 40,
    altKey: 'venice-st-marks-basilica-campanile',
  },
  {
    id: 'doges-palace',
    name: { en: 'Doge’s Palace and Bridge of Sighs', it: 'Palazzo Ducale e Ponte dei Sospiri' },
    areas: ['san-marco'],
    line: {
      en: 'The seat of the Republic, with its council halls, Tintoretto’s Paradise and the walk across to the prisons.',
      it: 'La sede della Repubblica, con le sale del Consiglio, il Paradiso del Tintoretto e il passaggio verso le prigioni.',
    },
    ticket: 'ticketed',
    walk: 40,
    altKey: 'venice-doges-palace-bridge-of-sighs',
  },
  {
    id: 'rialto',
    name: { en: 'Rialto Bridge and Market', it: 'Ponte e Mercato di Rialto' },
    areas: ['san-polo'],
    line: {
      en: 'The stone bridge over the Grand Canal, and the fish and produce market beside it every morning except Sunday.',
      it: 'Il ponte di pietra sul Canal Grande e, accanto, il mercato del pesce e della frutta, ogni mattina tranne la domenica.',
    },
    ticket: 'free',
    walk: 25,
    altKey: 'venice-rialto-bridge-market',
  },
  {
    id: 'grand-canal',
    name: { en: 'The Grand Canal', it: 'Il Canal Grande' },
    areas: ['cannaregio', 'san-polo', 'san-marco', 'dorsoduro'],
    line: {
      en: 'Four kilometres of palazzi from Piazzale Roma to San Marco. Line 1 of the water bus shows you all of it.',
      it: 'Quattro chilometri di palazzi da Piazzale Roma a San Marco. La linea 1 del vaporetto ve li mostra tutti.',
    },
    ticket: 'free',
    walk: 0,
    altKey: 'venice-service-area-grand-canal',
    photo: 'venice-service-area-grand-canal',
  },
  {
    id: 'accademia',
    name: { en: 'Gallerie dell’Accademia and Ponte dell’Accademia', it: 'Gallerie dell’Accademia e Ponte dell’Accademia' },
    areas: ['dorsoduro'],
    line: {
      en: 'Bellini, Titian and Giorgione’s Tempest, then the wooden bridge with the classic view down to the Salute.',
      it: 'Bellini, Tiziano e la Tempesta di Giorgione, poi il ponte di legno con la vista più classica verso la Salute.',
    },
    ticket: 'ticketed',
    walk: 25,
    altKey: 'venice-accademia-gallery-bridge',
  },
  {
    id: 'guggenheim',
    name: { en: 'Peggy Guggenheim Collection', it: 'Collezione Peggy Guggenheim' },
    areas: ['dorsoduro'],
    line: {
      en: 'Picasso, Pollock and Magritte in a low white palazzo on the Grand Canal, with a sculpture garden.',
      it: 'Picasso, Pollock e Magritte in un palazzo bianco e basso sul Canal Grande, con il giardino delle sculture.',
    },
    ticket: 'ticketed',
    walk: 30,
    altKey: 'venice-peggy-guggenheim-collection',
  },
  {
    id: 'salute',
    name: { en: 'Santa Maria della Salute', it: 'Santa Maria della Salute' },
    areas: ['dorsoduro'],
    line: {
      en: 'The white domed church at the mouth of the Grand Canal, built as thanks for the end of the 1630 plague.',
      it: 'La chiesa bianca con la cupola all’imbocco del Canal Grande, costruita come voto per la fine della peste del 1630.',
    },
    ticket: 'free',
    walk: 35,
    altKey: 'venice-santa-maria-della-salute',
  },
  {
    id: 'bovolo',
    name: { en: 'Scala Contarini del Bovolo', it: 'Scala Contarini del Bovolo' },
    areas: ['san-marco'],
    line: {
      en: 'A spiral staircase of white arches hidden in a courtyard, with a small rooftop view at the top.',
      it: 'Una scala a chiocciola di archi bianchi nascosta in una corte, con una piccola terrazza panoramica in cima.',
    },
    ticket: 'ticketed',
    walk: 30,
    altKey: 'venice-scala-contarini-del-bovolo',
  },
  {
    id: 'acqua-alta',
    name: { en: 'Libreria Acqua Alta', it: 'Libreria Acqua Alta' },
    areas: ['castello'],
    line: {
      en: 'A bookshop that keeps its books in bathtubs and a gondola, with a staircase made of old volumes.',
      it: 'Una libreria che tiene i libri nelle vasche da bagno e in una gondola, con una scala fatta di vecchi volumi.',
    },
    ticket: 'free',
    walk: 40,
    altKey: 'venice-libreria-acqua-alta',
  },
  {
    id: 'fenice',
    name: { en: 'Teatro La Fenice', it: 'Teatro La Fenice' },
    areas: ['san-marco'],
    line: {
      en: 'Venice’s opera house, twice rebuilt after fire. See a performance, or take the daytime tour of the gilded hall.',
      it: 'Il teatro dell’opera di Venezia, ricostruito due volte dopo gli incendi. Uno spettacolo o la visita di giorno alla sala dorata.',
    },
    ticket: 'ticketed',
    walk: 35,
    altKey: 'venice-teatro-la-fenice',
  },
  {
    id: 'frari',
    name: { en: 'Frari and Scuola Grande di San Rocco', it: 'Frari e Scuola Grande di San Rocco' },
    areas: ['san-polo'],
    line: {
      en: 'Titian’s Assumption above the Frari altar, and Tintoretto’s ceilings next door. The closest big sights to the car.',
      it: 'L’Assunta di Tiziano sull’altare dei Frari e i soffitti del Tintoretto accanto. I grandi capolavori più vicini all’auto.',
    },
    ticket: 'ticketed',
    walk: 12,
    altKey: 'venice-frari-scuola-san-rocco',
  },
];

// ---------------------------------------------------------------------------
// The lagoon and experiences: zigzag rows. We don't drive these; boat times
// are from the nearest stop ([[VERIFY:loc-venice-boat-times]]). Photos:
// PLACEHOLDER(IMG:loc-venice-exp-{id}).

export interface VeniceExperience {
  id: string;
  icon: IconName;
  name: L;
  body: L;
  /** The chip: how long it takes to get there, or how long it lasts. */
  time: L;
  altKey: string;
}

export const veniceExperiences: VeniceExperience[] = [
  {
    id: 'murano',
    icon: 'flame',
    name: { en: 'Murano', it: 'Murano' },
    body: {
      en: 'The glassmakers’ island. Watch a master shape molten glass in a furnace, then walk the canal lined with showrooms.',
      it: 'L’isola dei vetrai. Guardate un maestro modellare il vetro fuso davanti alla fornace, poi passeggiate lungo il canale delle vetrerie.',
    },
    time: { en: '~10 min by boat from Fondamente Nove', it: '~10 min in battello dalle Fondamente Nove' },
    altKey: 'venice-murano-glassblowing',
  },
  {
    id: 'burano',
    icon: 'palette',
    name: { en: 'Burano and Torcello', it: 'Burano e Torcello' },
    body: {
      en: 'Burano’s brightly painted houses and lace shops, then quiet Torcello, where the lagoon’s oldest church keeps its Byzantine mosaics.',
      it: 'Le case colorate e i merletti di Burano, poi la quiete di Torcello, dove la chiesa più antica della laguna conserva i mosaici bizantini.',
    },
    time: { en: '~40–45 min by boat', it: '~40–45 min in battello' },
    altKey: 'venice-burano-torcello',
  },
  {
    id: 'lido',
    icon: 'umbrella',
    name: { en: 'The Lido', it: 'Il Lido' },
    body: {
      en: 'A long sandy island between the lagoon and the Adriatic, with beach clubs, Liberty villas and, each September, the Film Festival.',
      it: 'Una lunga isola di sabbia tra laguna e Adriatico, con stabilimenti balneari, ville Liberty e, ogni settembre, la Mostra del Cinema.',
    },
    time: { en: '~15 min by boat from San Marco', it: '~15 min in battello da San Marco' },
    altKey: 'venice-lido-beach',
  },
  {
    id: 'gondola',
    icon: 'sailboat',
    name: { en: 'Gondola and the Grand Canal', it: 'Gondola e Canal Grande' },
    body: {
      en: 'A gondola through the quiet side canals, or the water bus down the whole Grand Canal for the price of a ticket.',
      it: 'La gondola nei rii silenziosi oppure il vaporetto lungo tutto il Canal Grande, al prezzo di un biglietto.',
    },
    time: { en: 'About 30 min by gondola', it: 'Circa 30 min in gondola' },
    altKey: 'venice-gondola-grand-canal',
  },
  {
    id: 'cicchetti',
    icon: 'wine',
    name: { en: 'Cicchetti and the Rialto Market', it: 'Cicchetti e Mercato di Rialto' },
    body: {
      en: 'Small bites and a glass of wine standing at the counter of a bàcaro, after a morning among the market stalls.',
      it: 'Piccoli assaggi e un’ombra di vino in piedi al banco di un bàcaro, dopo una mattina tra i banchi del mercato.',
    },
    time: { en: 'On foot from Rialto', it: 'A piedi da Rialto' },
    altKey: 'venice-cicchetti-rialto-market',
  },
];

// ---------------------------------------------------------------------------
// Weather and when to go: average high / low in °C and the month's flags
// ([[VERIFY:loc-venice-climate]], access-fee dates
// [[VERIFY:loc-venice-access-fee]]).

export type MonthFlag = 'sun' | 'fog' | 'tide' | 'carnival' | 'fee';

export interface VeniceMonth {
  high: number;
  low: number;
  icon: IconName;
  flags: MonthFlag[];
}

/** January first. */
export const veniceClimate: VeniceMonth[] = [
  { high: 7, low: 0, icon: 'cloud-fog', flags: ['fog', 'tide'] },
  { high: 9, low: 1, icon: 'cloud', flags: ['carnival'] },
  { high: 13, low: 4, icon: 'cloud-sun', flags: [] },
  { high: 17, low: 8, icon: 'cloud-sun', flags: ['fee'] },
  { high: 22, low: 13, icon: 'sun', flags: ['fee'] },
  { high: 26, low: 16, icon: 'sun', flags: ['sun', 'fee'] },
  { high: 28, low: 19, icon: 'sun', flags: ['sun', 'fee'] },
  { high: 28, low: 18, icon: 'sun', flags: ['sun'] },
  { high: 24, low: 15, icon: 'sun', flags: [] },
  { high: 18, low: 10, icon: 'cloud-rain', flags: ['tide'] },
  { high: 12, low: 5, icon: 'cloud-fog', flags: ['fog', 'tide'] },
  { high: 8, low: 1, icon: 'cloud-fog', flags: ['fog', 'tide'] },
];

export const monthFlagIcon: Record<MonthFlag, IconName> = {
  sun: 'sun',
  fog: 'cloud-fog',
  tide: 'waves',
  carnival: 'drama',
  fee: 'ticket',
};

/** The Venice access fee's official site (external, opens in a new tab). */
export const VENICE_ACCESS_FEE_URL = 'https://cda.ve.it/';

// ---------------------------------------------------------------------------
// Day trips (driver waits) and one-way rides: the route ribbon. Prices:
// PLACEHOLDER(PRICE:loc-venice-trip-{id}). Route pages: TODO-LINKS.md.

export interface VeniceRide {
  id: string;
  name: L;
  km: number;
  time: L;
  line: L;
  /** What "Book" puts in the drop-off field. */
  dropoff: L;
  /** Live location page on the other end, when there is one. */
  cityLink?: 'florence' | 'milan';
  /** Crosses a border (cross-border pages come later). */
  crossBorder?: boolean;
}

export const veniceDayTrips: VeniceRide[] = [
  {
    id: 'treviso',
    name: { en: 'Treviso', it: 'Treviso' },
    km: 30,
    time: { en: '~35 min', it: '~35 min' },
    line: {
      en: 'Canals, frescoed houses and the home of tiramisù, without the crowds',
      it: 'Canali, case affrescate e la patria del tiramisù, senza la folla',
    },
    dropoff: { en: 'Day trip: Treviso', it: 'Gita: Treviso' },
  },
  {
    id: 'padua',
    name: { en: 'Padua', it: 'Padova' },
    km: 40,
    time: { en: '~40 min', it: '~40 min' },
    line: {
      en: 'Giotto’s Scrovegni Chapel, the Basilica of St Anthony and Europe’s oldest botanical garden',
      it: 'La Cappella degli Scrovegni di Giotto, la Basilica del Santo e l’orto botanico più antico d’Europa',
    },
    dropoff: { en: 'Day trip: Padua', it: 'Gita: Padova' },
  },
  {
    id: 'jesolo',
    name: { en: 'Jesolo beach', it: 'Spiaggia di Jesolo' },
    km: 45,
    time: { en: '~50 min', it: '~50 min' },
    line: {
      en: 'Fifteen kilometres of sand on the Adriatic, for a summer day off the stones',
      it: 'Quindici chilometri di sabbia sull’Adriatico, per una giornata d’estate lontano dal selciato',
    },
    dropoff: { en: 'Day trip: Jesolo beach', it: 'Gita: spiaggia di Jesolo' },
  },
  {
    id: 'vicenza',
    name: { en: 'Vicenza and the Palladian villas', it: 'Vicenza e le ville del Palladio' },
    km: 75,
    time: { en: '~1 h', it: '~1 h' },
    line: {
      en: 'Palladio’s city, the Teatro Olimpico and La Rotonda on the hill outside town',
      it: 'La città del Palladio, il Teatro Olimpico e La Rotonda sulla collina fuori città',
    },
    dropoff: { en: 'Day trip: Vicenza and Palladian villas', it: 'Gita: Vicenza e le ville palladiane' },
  },
  {
    id: 'bassano',
    name: { en: 'Bassano del Grappa', it: 'Bassano del Grappa' },
    km: 75,
    time: { en: '~1 h 10', it: '~1 h 10' },
    line: {
      en: 'The covered wooden bridge, grappa distilleries and Asolo on the way back',
      it: 'Il Ponte Vecchio di legno, le distillerie di grappa e Asolo sulla via del ritorno',
    },
    dropoff: { en: 'Day trip: Bassano del Grappa', it: 'Gita: Bassano del Grappa' },
  },
  {
    id: 'prosecco',
    name: { en: 'Prosecco hills', it: 'Colline del Prosecco' },
    km: 85,
    time: { en: '~1 h 15', it: '~1 h 15' },
    line: {
      en: 'Steep vineyards between Conegliano and Valdobbiadene, with tastings at family cellars',
      it: 'Vigneti ripidi tra Conegliano e Valdobbiadene, con degustazioni nelle cantine di famiglia',
    },
    dropoff: { en: 'Day trip: Prosecco hills', it: 'Gita: colline del Prosecco' },
  },
  {
    id: 'verona',
    name: { en: 'Verona', it: 'Verona' },
    km: 120,
    time: { en: '~1 h 30', it: '~1 h 30' },
    line: {
      en: 'The Arena, Juliet’s balcony and Piazza delle Erbe, with an opera night in summer',
      it: 'L’Arena, il balcone di Giulietta e Piazza delle Erbe, con una serata all’opera d’estate',
    },
    dropoff: { en: 'Day trip: Verona', it: 'Gita: Verona' },
  },
  {
    id: 'garda',
    name: { en: 'Lake Garda (Sirmione)', it: 'Lago di Garda (Sirmione)' },
    km: 150,
    time: { en: '~1 h 45', it: '~1 h 45' },
    line: {
      en: 'The castle and thermal springs of Sirmione, on a peninsula in Italy’s largest lake',
      it: 'Il castello e le terme di Sirmione, su una penisola nel lago più grande d’Italia',
    },
    dropoff: { en: 'Day trip: Lake Garda (Sirmione)', it: 'Gita: Lago di Garda (Sirmione)' },
  },
  {
    id: 'cortina',
    name: { en: 'Cortina d’Ampezzo and the Dolomites', it: 'Cortina d’Ampezzo e le Dolomiti' },
    km: 160,
    time: { en: '~2 h 15', it: '~2 h 15' },
    line: {
      en: 'Mountain passes, Lake Misurina and the Tre Cime, a world away from the lagoon',
      it: 'Passi di montagna, il Lago di Misurina e le Tre Cime, a un mondo di distanza dalla laguna',
    },
    dropoff: { en: 'Day trip: Cortina and the Dolomites', it: 'Gita: Cortina e le Dolomiti' },
  },
];

export const veniceTransfers: VeniceRide[] = [
  {
    id: 'trieste',
    name: { en: 'Trieste', it: 'Trieste' },
    km: 155,
    time: { en: '~1 h 45', it: '~1 h 45' },
    line: {
      en: 'Habsburg cafés and the Miramare castle on the gulf',
      it: 'Caffè asburgici e il castello di Miramare sul golfo',
    },
    dropoff: { en: 'Trieste', it: 'Trieste' },
  },
  {
    id: 'bologna',
    name: { en: 'Bologna', it: 'Bologna' },
    km: 155,
    time: { en: '~1 h 50', it: '~1 h 50' },
    line: {
      en: 'Towers, porticoes and the best food city in Italy',
      it: 'Torri, portici e la miglior tavola d’Italia',
    },
    dropoff: { en: 'Bologna', it: 'Bologna' },
  },
  {
    id: 'ljubljana',
    name: { en: 'Ljubljana, Slovenia', it: 'Lubiana, Slovenia' },
    km: 240,
    time: { en: '~2 h 45', it: '~2 h 45' },
    line: {
      en: 'Across the border to Slovenia’s capital, with Lake Bled an easy add-on',
      it: 'Oltre confine fino alla capitale slovena, con il Lago di Bled facile da aggiungere',
    },
    dropoff: { en: 'Ljubljana, Slovenia', it: 'Lubiana, Slovenia' },
    crossBorder: true,
  },
  {
    id: 'florence',
    name: { en: 'Florence', it: 'Firenze' },
    km: 260,
    time: { en: '~2 h 50', it: '~2 h 50' },
    line: {
      en: 'Over the Apennines to Tuscany, door to door',
      it: 'Oltre l’Appennino fino in Toscana, porta a porta',
    },
    dropoff: { en: 'Florence', it: 'Firenze' },
    cityLink: 'florence',
  },
  {
    id: 'milan',
    name: { en: 'Milan', it: 'Milano' },
    km: 270,
    time: { en: '~3 h', it: '~3 h' },
    line: {
      en: 'The A4 west, past Verona and Lake Garda, to your Milan address',
      it: 'L’A4 verso ovest, oltre Verona e il Garda, fino al vostro indirizzo a Milano',
    },
    dropoff: { en: 'Milan', it: 'Milano' },
    cityLink: 'milan',
  },
  {
    id: 'como',
    name: { en: 'Lake Como', it: 'Lago di Como' },
    km: 320,
    time: { en: '~3 h 30', it: '~3 h 30' },
    line: {
      en: 'Straight to your lakeside hotel in Como, Cernobbio or Bellagio',
      it: 'Diretti al vostro hotel sul lago, a Como, Cernobbio o Bellagio',
    },
    dropoff: { en: 'Lake Como', it: 'Lago di Como' },
  },
];

// ---------------------------------------------------------------------------
// Hotels. Listed for convenience only: no partnership is implied, no hotel
// logo or photo is used without permission, and no boat is booked by us.
// Star ratings and each hotel's access wait for a check
// (PLACEHOLDER(VERIFY:loc-venice-hotel-stars), PLACEHOLDER(VERIFY:loc-venice-hotel-access)).
// Photos: PLACEHOLDER(IMG:loc-venice-hotel-{id}).

export interface VeniceHotel {
  id: string;
  name: string;
  area: L;
  /** How guests reach it from the car: by boat to a jetty, or on foot. */
  arrival: 'boat' | 'walk';
  note: L;
  altKey: string;
}

export const veniceHotels: VeniceHotel[] = [
  {
    id: 'gritti',
    name: 'The Gritti Palace',
    area: { en: 'San Marco, on the Grand Canal', it: 'San Marco, sul Canal Grande' },
    arrival: 'boat',
    note: {
      en: 'A palazzo with its own landing stage on the Grand Canal',
      it: 'Un palazzo con il proprio pontile sul Canal Grande',
    },
    altKey: 'venice-hotel-gritti-palace',
  },
  {
    id: 'danieli',
    name: 'Hotel Danieli',
    area: { en: 'Castello, Riva degli Schiavoni', it: 'Castello, Riva degli Schiavoni' },
    arrival: 'boat',
    note: {
      en: 'On the waterfront a few steps from St Mark’s, with boats landing at the door',
      it: 'Sulla riva a pochi passi da San Marco, con l’approdo davanti alla porta',
    },
    altKey: 'venice-hotel-danieli',
  },
  {
    id: 'aman',
    name: 'Aman Venice',
    area: { en: 'San Polo, on the Grand Canal', it: 'San Polo, sul Canal Grande' },
    arrival: 'boat',
    note: {
      en: 'A 16th-century palazzo with a private jetty and a garden on the canal',
      it: 'Un palazzo del Cinquecento con pontile privato e giardino sul canale',
    },
    altKey: 'venice-hotel-aman',
  },
  {
    id: 'cipriani',
    name: 'Belmond Hotel Cipriani',
    area: { en: 'Giudecca island', it: 'Isola della Giudecca' },
    arrival: 'boat',
    note: {
      en: 'Across the water from San Marco, reached only by boat',
      it: 'Di fronte a San Marco, raggiungibile solo in barca',
    },
    altKey: 'venice-hotel-cipriani',
  },
  {
    id: 'papadopoli',
    name: 'Hotel Papadopoli Venezia',
    area: { en: 'Santa Croce, by the Papadopoli gardens', it: 'Santa Croce, ai Giardini Papadopoli' },
    arrival: 'walk',
    note: {
      en: 'About five minutes on foot from the car, with one small bridge',
      it: 'A circa cinque minuti a piedi dall’auto, con un solo ponticello',
    },
    altKey: 'venice-hotel-papadopoli',
  },
  {
    id: 'santa-chiara',
    name: 'Hotel Santa Chiara',
    area: { en: 'Piazzale Roma', it: 'Piazzale Roma' },
    arrival: 'walk',
    note: {
      en: 'Right on Piazzale Roma: the car stops a few steps from the door',
      it: 'Proprio su Piazzale Roma: l’auto si ferma a pochi passi dalla porta',
    },
    altKey: 'venice-hotel-santa-chiara',
  },
];

// ---------------------------------------------------------------------------
// Nearby cities. No pages yet, so href="#": see TODO-LINKS.md.

export const veniceNearby: { id: string; name: L }[] = [
  { id: 'padua', name: { en: 'Padua', it: 'Padova' } },
  { id: 'treviso', name: { en: 'Treviso', it: 'Treviso' } },
  { id: 'verona', name: { en: 'Verona', it: 'Verona' } },
  { id: 'vicenza', name: { en: 'Vicenza', it: 'Vicenza' } },
  { id: 'cortina-dampezzo', name: { en: 'Cortina d’Ampezzo', it: 'Cortina d’Ampezzo' } },
  { id: 'trieste', name: { en: 'Trieste', it: 'Trieste' } },
];

// ---------------------------------------------------------------------------
// Blog preview: the first three planned Venice guides (venice blog plan).
// Not written yet, so href="#" and "Coming soon": see TODO-LINKS.md.

export const veniceGuides: { id: string; title: L; excerpt: L }[] = [
  {
    id: 'venice-one-day',
    title: { en: 'Venice in one day', it: 'Venezia in un giorno' },
    excerpt: {
      en: 'A realistic route from Piazzale Roma to San Marco and back, with where to eat and when to beat the crowds.',
      it: 'Un itinerario realistico da Piazzale Roma a San Marco e ritorno, con dove mangiare e quando evitare la folla.',
    },
  },
  {
    id: 'marco-polo-to-venice',
    title: { en: 'Marco Polo Airport to Venice: car, bus, boat or water taxi', it: 'Dall’aeroporto Marco Polo a Venezia: auto, bus, battello o taxi acqueo' },
    excerpt: {
      en: 'Every way into the city compared on time, luggage and cost, and which one suits your hotel.',
      it: 'Tutti i modi per arrivare in città, confrontati per tempi, bagagli e costi, e quale conviene per il vostro hotel.',
    },
  },
  {
    id: 'venice-to-dolomites',
    title: { en: 'Venice to the Dolomites by car', it: 'Da Venezia alle Dolomiti in auto' },
    excerpt: {
      en: 'The drive to Cortina and the Tre Cime in a day, with the stops worth making on the way up.',
      it: 'Il viaggio fino a Cortina e alle Tre Cime in giornata, con le soste che valgono la pena lungo la salita.',
    },
  },
];

// ---------------------------------------------------------------------------
// "Where your driver meets you": the Leaflet map around Piazzale Roma.
// Coordinates are approximate, for orientation.

export const veniceMeetMap = {
  center: { lat: 45.4384, lng: 12.3155 },
  zoom: { phone: 15, wide: 16 },
  places: [
    { id: 'piazzale-roma', main: true, lat: 45.4379, lng: 12.3186, name: { en: 'Piazzale Roma: drop-off and pickup', it: 'Piazzale Roma: arrivo e partenza' } },
    { id: 'tronchetto', lat: 45.4404, lng: 12.3048, name: { en: 'Tronchetto car park', it: 'Parcheggio del Tronchetto' } },
    { id: 'santa-lucia', lat: 45.4411, lng: 12.3209, name: { en: 'Santa Lucia station', it: 'Stazione Santa Lucia' } },
    { id: 'marittima', lat: 45.4392, lng: 12.3128, name: { en: 'Marittima cruise terminal', it: 'Terminal crociere Marittima' } },
  ],
};

// ---------------------------------------------------------------------------
// Copy

const en = {
  meta: {
    title: 'Venice Chauffeur Service & Airport Transfers | Ciao Italian Taxi Service',
    description:
      'Venice chauffeur service from Marco Polo and Treviso airports to Piazzale Roma, cruise terminals and the Dolomites. Fixed quotes, Mercedes and BMW, 24/7.',
    ogTitle: 'Venice Chauffeur Service: Airport Transfers to Piazzale Roma',
    ogDescription:
      'Fixed-price rides from Marco Polo, Treviso and the cruise terminals to the edge of the lagoon, plus day trips to the Veneto and the Dolomites.',
  },
  hero: {
    eyebrow: 'Venice · Veneto · VCE · TSF',
    h1: 'Venice Chauffeur Service, from the Airport to the Water’s Edge',
    lead:
      'No car can drive into Venice. Every road ends at Piazzale Roma, the Tronchetto or the cruise terminals, and from there the city goes on by water and on foot. Our Venice chauffeur service gets you to that edge without stress: met at Marco Polo or Treviso, driven over the causeway in a Mercedes or BMW, and dropped at the point closest to your hotel, with clear directions for the last stretch. One fixed quote, and a driver who knows exactly where the road stops.',
    trust: [
      'Fixed price quoted before you book',
      'Flight tracking and free waiting time [[VERIFY:loc-venice-wait]]',
      'Meet & greet with name sign',
    ],
  },
  form: {
    heading: 'Get your Venice quote',
    note: 'Where and when, and we reply with a fixed price, usually within [[DATA:response-time]].',
    pickup: 'Pickup',
    pickupPh: 'e.g. Marco Polo (VCE)',
    dropoff: 'Drop-off',
    dropoffPh: 'e.g. Piazzale Roma',
    date: 'Date',
    time: 'Time',
    vehicle: 'Vehicle',
    vehicleNone: 'Suggest the right one',
    phone: 'Phone',
    notes: 'Notes',
    notesPh: 'Flight, train or ship, your hotel, extra stops',
    returnTrip: 'Return trip',
    returnHint: 'add the return date and time in the notes',
    submit: 'Get my fixed price',
    submitNote: 'No payment needed to request a quote.',
    more: 'Your details and more options',
    moreHint: 'name, email, phone, luggage, vehicle',
  },
  numbers: {
    eyebrow: 'Venice by the numbers',
    heading: 'Four numbers that explain every Venice transfer',
    items: [
      { icon: 'plane' as IconName, value: 13, suffix: ' km', label: 'from Marco Polo Airport to Piazzale Roma' },
      { icon: 'car' as IconName, value: 0, suffix: '', label: 'cars in the historic centre: the road stops at the lagoon' },
      { icon: 'map-pin' as IconName, value: 118, suffix: '', label: 'small islands make up the city' },
      { icon: 'bridge' as IconName, value: 400, suffix: '+', label: 'bridges, most of them with steps' },
    ],
    note: 'Approximate figures [[VERIFY:loc-venice-distances]]',
  },
  journey: {
    eyebrow: 'Only in Venice',
    heading: 'Road meets water: how a Venice transfer works',
    lead: 'Your ride ends where the road does. Here is the whole journey, from the plane to your room.',
    steps: [
      { icon: 'plane-landing' as IconName, title: 'Arrivals', body: 'Your driver waits with a name sign, tracking your flight.' },
      { icon: 'car' as IconName, title: 'Your car', body: 'Mercedes or BMW over the causeway, about 20 minutes from VCE.' },
      { icon: 'signpost' as IconName, title: 'Piazzale Roma or Tronchetto', body: 'The last point a car can reach. We stop at the bay closest to your way on.' },
      { icon: 'waves' as IconName, title: 'Water bus, water taxi or on foot', body: 'Your choice for the last stretch, bought on the spot or booked by your hotel.' },
      { icon: 'hotel' as IconName, title: 'Your hotel', body: 'By the canal door or the front door, with your bags.' },
    ],
    tipsHeading: 'Three things to know before you land',
    tips: [
      {
        icon: 'luggage' as IconName,
        title: 'Luggage and bridges',
        body: 'Most walks in Venice cross a bridge with steps. Pack wheels you can lift, and ask your hotel whether it can send someone to help with bags.',
      },
      {
        icon: 'sailboat' as IconName,
        title: 'Going on by boat',
        body: 'We drive, we don’t run or book boats. From Piazzale Roma the water bus runs down the Grand Canal, and private water taxis wait at the rank by the bridge. [[VERIFY:loc-venice-boat-options]]',
      },
      {
        icon: 'map-pin' as IconName,
        title: 'Check your hotel’s door',
        body: 'Some hotels have their own jetty on a canal, others are a short walk. Tell us your hotel and we’ll tell you which way to go from the car.',
      },
    ],
  },
  airports: {
    eyebrow: 'Arrivals',
    heading: 'Venice airport, station and cruise port transfers',
    lead: 'Three airports, two stations and the cruise terminals. We meet you at each one, with the distance and drive time from Piazzale Roma.',
    from: 'From',
    book: 'Book a pickup',
    more: 'See all [Venice airport transfer options](todo:venice-airport-page)',
    note: 'Road distances and typical drive times from Piazzale Roma [[VERIFY:loc-venice-distances]]',
  },
  fleet: {
    eyebrow: 'Fleet',
    heading: 'Our Venice fleet: Mercedes and BMW, nothing less',
    lead: 'Cruise luggage, airport runs and long days in the mountains. Pick a car to see what it carries.',
    tabsLabel: 'Choose a car',
    passengers: 'passengers',
    bags: 'suitcases',
    bestFor: 'Best for',
    from: 'From',
    book: 'Book this car',
  },
  destinations: {
    eyebrow: 'Sights',
    heading: 'Top ==Destinations== in Venice',
    lead: 'The sights our guests ask about most, with the walk from where the car stops. Filter by district.',
    filterLabel: 'Filter by district',
    all: 'All',
    free: 'Free',
    ticketed: 'Ticketed',
    walk: '~{n} min walk from Piazzale Roma',
    walkStart: 'Starts at Piazzale Roma',
    shown: '{n} of {total} sights shown',
    note: 'Walking times are approximate [[VERIFY:loc-venice-walk-times]]',
  },
  lagoon: {
    eyebrow: 'Beyond the centre',
    heading: 'The lagoon and experiences',
    lead: 'The islands and the moments that make a Venice stay. These go by boat or on foot, not by car, so here is how long each takes.',
    note: 'Boat times are approximate, from the nearest stop [[VERIFY:loc-venice-boat-times]]',
  },
  weather: {
    eyebrow: 'Plan your dates',
    heading: 'Venice weather and when to go',
    lead: 'Average highs and lows by month, and what each season brings to the lagoon.',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthsLong: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    high: 'High',
    low: 'Low',
    now: 'This month',
    flags: {
      sun: 'Peak sun',
      fog: 'Fog',
      tide: 'Acqua alta season',
      carnival: 'Carnival',
      fee: 'Access fee days',
    },
    legend: 'Average high / low in °C [[VERIFY:loc-venice-climate]]',
    flagsHeading: 'What the icons mean',
    tips: [
      'Fog can slow the motorway in winter, so we add buffer time to airport runs.',
      'In acqua alta season pack waterproof boots. The MOSE barriers are usually raised, and we’ll tell you if your hotel jetty is affected.',
    ],
    feeHeading: 'The Venice access fee',
    feeBody:
      'On set days, mostly weekends and holidays from April to July, day visitors to the old town pay an access fee and carry a QR code. Guests staying overnight in Venice are exempt but still register. [[VERIFY:loc-venice-access-fee | check 2027 calendar at cda.ve.it]]',
    feeLink: 'Check the official calendar',
    newTab: '(opens in a new tab)',
  },
  trips: {
    eyebrow: 'Beyond the lagoon',
    heading: 'Day trips and one-way rides from Venice',
    lead: 'The Veneto is made for a car: hill towns, Palladian villas, Prosecco vineyards and the Dolomites, all within a morning’s drive.',
    tabsLabel: 'Rides from Venice',
    tabTrips: 'Day trips',
    tabTransfers: 'One-way rides',
    tripsNote: 'Driver waits while you explore',
    from: 'From',
    book: 'Book this ride',
    routePage: 'Route guide',
    crossBorder: 'Cross-border',
    distance: 'Distance',
    time: 'Drive time',
    note: 'All km and times are approximate, from Piazzale Roma [[VERIFY:loc-venice-distances]]',
  },
  why: {
    eyebrow: 'Why us',
    heading: 'Why travellers book their Venice driver with us',
    videoNote: '16:9 film: arrivals, the causeway and the drop-off at Piazzale Roma, no sound',
    caption: 'From arrivals to the edge of the lagoon.',
    reasons: [
      {
        icon: 'tag' as IconName,
        title: 'Fixed quote, no meter.',
        body: 'The price you’re quoted is the price you pay. [[VERIFY:pricing-inclusions]]',
      },
      {
        icon: 'signpost' as IconName,
        title: 'The right drop-off point.',
        body: 'Piazzale Roma, the Tronchetto or the right cruise quay, chosen for your hotel.',
      },
      {
        icon: 'timer' as IconName,
        title: 'On time, fog or not.',
        body: 'We track flights and add winter buffers for trains and ships.',
      },
      {
        icon: 'clock' as IconName,
        title: 'Booking 24/7.',
        body: 'Request a quote at any hour by form or email.',
      },
    ],
  },
  hotels: {
    eyebrow: 'Hotels',
    heading: 'Top ==Hotels== in Venice and How to Reach Them',
    lead: 'We drive guests to these hotels’ nearest road point every week. The badge shows how you go on from the car.',
    arrival: 'Arrival by',
    arrivalBoat: 'Boat to the hotel jetty',
    arrivalWalk: 'Walk from Piazzale Roma',
    stars: 'Stars [[VERIFY:loc-venice-hotel-stars]]',
    book: 'Book a transfer to this hotel',
    listNote: 'Listed for convenience only, with no partnership implied. Hotel access to be confirmed [[VERIFY:loc-venice-hotel-access]].',
  },
  nearby: {
    eyebrow: 'Nearby',
    heading: 'Explore more of the Veneto',
    lead: 'Our drivers cover the whole region. These city pages are coming soon.',
    soon: 'Coming soon',
    hub: 'See all the cities we cover',
  },
  blog: {
    eyebrow: 'Travel blog',
    heading: 'Plan your Venice trip',
    lead: 'Practical Venice guides from the people who drive to the lagoon every day. The first three are on the way.',
    soon: 'Coming soon',
    all: 'Read our other travel guides',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Venice chauffeur service FAQ',
    items: [
      {
        q: 'Can a car take me to my hotel in Venice?',
        a: 'Only if your hotel is on the mainland, on the Lido or right at Piazzale Roma. The historic centre has no roads, so every car stops at Piazzale Roma, the Tronchetto or the cruise terminals. From there you go on by water bus, water taxi or on foot, and we tell you which is best for your hotel.',
      },
      {
        q: 'What is the best way to get from Venice Marco Polo Airport to my hotel?',
        a: 'With luggage, a private car to Piazzale Roma takes about 20 minutes, then a short walk or boat ride to your hotel. The airport bus goes to the same place for less money but with a wait and no help with bags. Boats from the airport cross the lagoon directly: the water bus is slower, and a private water taxi costs far more.',
      },
      {
        q: 'How far is Venice airport from Piazzale Roma?',
        a: 'Marco Polo Airport (VCE) is about 13 km from Piazzale Roma. By car it usually takes around 20 minutes, up to 25 at busy times. Treviso Airport (TSF) is about 40 km away, roughly 35 minutes.',
      },
      {
        q: 'Can I use a ride-hailing app in Venice?',
        a: 'No app can take a car into the historic centre, because there are no roads. On the mainland, availability is patchy and prices change with demand. For the airport run, a pre-booked car at a fixed price meets you at arrivals and takes you straight to Piazzale Roma. [[VERIFY:loc-venice-ride-hailing]]',
      },
      {
        q: 'Do you pick up from Treviso Airport and the cruise terminals?',
        a: 'Yes. We meet flights at Treviso (TSF) and Verona (VRN) as well as Marco Polo, and ships at the Marittima, Fusina and Marghera. Send us your flight or ship and we plan the pickup around it.',
      },
      {
        q: 'Can you drive us from Venice to the Dolomites or Cortina?',
        a: 'Yes. Cortina d’Ampezzo is about 2 hours 15 minutes from Piazzale Roma. We can drive you one way, or make it a day trip with stops at Lake Misurina or the Tre Cime, with the driver waiting.',
      },
      {
        q: 'Do day-trippers need to pay the Venice access fee?',
        a: 'On set days, mostly weekends and holidays from spring to summer, day visitors to the old town pay a fee and book a QR code online. Guests staying overnight in Venice are exempt but still register. Check the official calendar before you travel. [[VERIFY:loc-venice-access-fee]]',
      },
      {
        q: 'How is the price of a Venice chauffeur service worked out?',
        a: 'We quote one fixed price for the route, the car and the date, with no meter running. Day trips include the driver’s waiting time. Tell us your pickup, drop-off and number of bags and we reply with the total. [[VERIFY:pricing-inclusions]]',
      },
    ],
  },
  routeMap: {
    eyebrow: 'Piazzale Roma and the Veneto',
    heading: 'Where your Venice driver can take you',
    summary:
      'Every ride starts or ends at Piazzale Roma, the last stop for cars at the lagoon’s edge. The dotted lines show the rides our guests book most, from the airports to the Prosecco hills and the Dolomites, with the usual distance and drive time.',
    footnote: 'Illustrative map, not to scale. Distances and times are approximate and depend on traffic.',
    cta: 'Get a fixed price for your ride',
  },
  meet: {
    eyebrow: 'Meeting point',
    heading: 'Where your driver meets you',
    lead: 'Piazzale Roma is the bus and car terminus at the head of the Constitution Bridge. Your driver waits in the private-car bays here, or at the Tronchetto when that suits your way on better.',
    points: [
      'Leaving Venice: walk or come by boat to Piazzale Roma. We send the exact bay and a photo of it with your booking. [[VERIFY:loc-venice-meeting-bay]]',
      'From the station: cross the Constitution Bridge, about 5 minutes on foot.',
      'From a cruise ship: we meet you at the quay, so you won’t need this map.',
    ],
    mapLabel: 'Map of Piazzale Roma, the Tronchetto, Santa Lucia station and the Marittima cruise terminal',
    loading: 'The map loads when you scroll here.',
    failed: 'The map could not load. Piazzale Roma is at the end of the road bridge into Venice, next to Santa Lucia station.',
    listHeading: 'Places on the map',
  },
  cta: {
    heading: 'Ready when you land in Venice',
    body: 'Send your flight, train or ship and get a fixed price to Piazzale Roma, the cruise terminal or anywhere in the Veneto.',
    book: 'Get my fixed price',
    email: 'Email us',
  },
  /** Sticky phone bar on this page. */
  bookNow: 'Book now',
};

export type VeniceCopy = typeof en;

const it: VeniceCopy = {
  meta: {
    title: 'Autista privato a Venezia e transfer aeroporto | Ciao Italian Taxi Service',
    description:
      'Autista privato a Venezia da Marco Polo e Treviso a Piazzale Roma, ai terminal crociere e alle Dolomiti. Prezzo fisso, Mercedes e BMW, 24 ore su 24.',
    ogTitle: 'Autista privato a Venezia: transfer aeroporto fino a Piazzale Roma',
    ogDescription:
      'Transfer a prezzo fisso da Marco Polo, Treviso e dai terminal crociere fino al bordo della laguna, più gite in Veneto e nelle Dolomiti.',
  },
  hero: {
    eyebrow: 'Venezia · Veneto · VCE · TSF',
    h1: 'Autista privato a Venezia, dall’aeroporto fino al bordo della laguna',
    lead:
      'A Venezia non si entra in auto. Ogni strada finisce a Piazzale Roma, al Tronchetto o ai terminal crociere, e da lì la città prosegue sull’acqua e a piedi. Il nostro servizio di autista privato a Venezia vi porta fino a quel confine senza pensieri: vi aspettiamo a Marco Polo o a Treviso, attraversiamo il ponte translagunare in Mercedes o BMW e vi lasciamo nel punto più vicino al vostro hotel, con indicazioni chiare per l’ultimo tratto. Un solo prezzo fisso e un autista che sa esattamente dove finisce la strada.',
    trust: [
      'Prezzo fisso comunicato prima della prenotazione',
      'Monitoraggio del volo e attesa gratuita [[VERIFY:loc-venice-wait]]',
      'Accoglienza con cartello nominativo',
    ],
  },
  form: {
    heading: 'Ricevete il preventivo per Venezia',
    note: 'Dove e quando: vi rispondiamo con un prezzo fisso, di solito entro [[DATA:response-time]].',
    pickup: 'Partenza',
    pickupPh: 'es. Marco Polo (VCE)',
    dropoff: 'Destinazione',
    dropoffPh: 'es. Piazzale Roma',
    date: 'Data',
    time: 'Ora',
    vehicle: 'Veicolo',
    vehicleNone: 'Consigliatecelo voi',
    phone: 'Telefono',
    notes: 'Note',
    notesPh: 'Volo, treno o nave, hotel, soste',
    returnTrip: 'Viaggio di ritorno',
    returnHint: 'indicate data e ora del ritorno nelle note',
    submit: 'Ricevete il prezzo fisso',
    submitNote: 'Per il preventivo non serve alcun pagamento.',
    more: 'I vostri dati e altre opzioni',
    moreHint: 'nome, email, telefono, bagagli, veicolo',
  },
  numbers: {
    eyebrow: 'Venezia in numeri',
    heading: 'Quattro numeri che spiegano ogni transfer a Venezia',
    items: [
      { icon: 'plane' as IconName, value: 13, suffix: ' km', label: 'dall’aeroporto Marco Polo a Piazzale Roma' },
      { icon: 'car' as IconName, value: 0, suffix: '', label: 'auto nel centro storico: la strada finisce alla laguna' },
      { icon: 'map-pin' as IconName, value: 118, suffix: '', label: 'piccole isole formano la città' },
      { icon: 'bridge' as IconName, value: 400, suffix: '+', label: 'ponti, quasi tutti con gradini' },
    ],
    note: 'Dati indicativi [[VERIFY:loc-venice-distances]]',
  },
  journey: {
    eyebrow: 'Solo a Venezia',
    heading: 'Dove la strada incontra l’acqua: come funziona un transfer a Venezia',
    lead: 'Il viaggio in auto finisce dove finisce la strada. Ecco il percorso completo, dall’aereo alla vostra camera.',
    steps: [
      { icon: 'plane-landing' as IconName, title: 'Arrivi', body: 'L’autista vi aspetta con il cartello nominativo e segue il vostro volo.' },
      { icon: 'car' as IconName, title: 'La vostra auto', body: 'Mercedes o BMW sul ponte translagunare, circa 20 minuti da VCE.' },
      { icon: 'signpost' as IconName, title: 'Piazzale Roma o Tronchetto', body: 'L’ultimo punto raggiungibile in auto. Ci fermiamo nello stallo più comodo per proseguire.' },
      { icon: 'waves' as IconName, title: 'Vaporetto, taxi acqueo o a piedi', body: 'Scegliete voi l’ultimo tratto, con il biglietto sul posto o la prenotazione del vostro hotel.' },
      { icon: 'hotel' as IconName, title: 'Il vostro hotel', body: 'Dalla porta d’acqua o dall’ingresso principale, con i vostri bagagli.' },
    ],
    tipsHeading: 'Tre cose da sapere prima di atterrare',
    tips: [
      {
        icon: 'luggage' as IconName,
        title: 'Bagagli e ponti',
        body: 'Quasi ogni passeggiata a Venezia attraversa un ponte con gradini. Portate valigie che riuscite a sollevare e chiedete al vostro hotel se può mandare qualcuno ad aiutarvi.',
      },
      {
        icon: 'sailboat' as IconName,
        title: 'Proseguire in barca',
        body: 'Noi guidiamo: non gestiamo né prenotiamo barche. Da Piazzale Roma il vaporetto percorre il Canal Grande e i taxi acquei privati aspettano allo stazio vicino al ponte. [[VERIFY:loc-venice-boat-options]]',
      },
      {
        icon: 'map-pin' as IconName,
        title: 'Controllate l’ingresso dell’hotel',
        body: 'Alcuni hotel hanno un pontile sul canale, altri sono a pochi minuti a piedi. Diteci il vostro hotel e vi diciamo da che parte andare una volta scesi dall’auto.',
      },
    ],
  },
  airports: {
    eyebrow: 'Arrivi',
    heading: 'Transfer da aeroporto, stazione e porto crociere a Venezia',
    lead: 'Tre aeroporti, due stazioni e i terminal crociere. Vi aspettiamo in ognuno, con distanza e tempo di guida da Piazzale Roma.',
    from: 'Da',
    book: 'Prenotate il ritiro',
    more: 'Scoprite tutti i [transfer dall’aeroporto di Venezia](todo:venice-airport-page)',
    note: 'Distanze stradali e tempi di guida indicativi da Piazzale Roma [[VERIFY:loc-venice-distances]]',
  },
  fleet: {
    eyebrow: 'Flotta',
    heading: 'La nostra flotta a Venezia: solo Mercedes e BMW',
    lead: 'Bagagli da crociera, transfer aeroporto e lunghe giornate in montagna. Scegliete un’auto per vedere cosa porta.',
    tabsLabel: 'Scegliete un’auto',
    passengers: 'passeggeri',
    bags: 'valigie',
    bestFor: 'Ideale per',
    from: 'Da',
    book: 'Prenotate quest’auto',
  },
  destinations: {
    eyebrow: 'Da vedere',
    heading: 'Le ==mete imperdibili== di Venezia',
    lead: 'I luoghi più richiesti dai nostri clienti, con il tempo a piedi da dove si ferma l’auto. Filtrate per sestiere.',
    filterLabel: 'Filtrate per sestiere',
    all: 'Tutti',
    free: 'Gratis',
    ticketed: 'A pagamento',
    walk: '~{n} min a piedi da Piazzale Roma',
    walkStart: 'Parte da Piazzale Roma',
    shown: '{n} luoghi su {total}',
    note: 'Tempi a piedi indicativi [[VERIFY:loc-venice-walk-times]]',
  },
  lagoon: {
    eyebrow: 'Oltre il centro',
    heading: 'La laguna e le esperienze',
    lead: 'Le isole e i momenti che rendono speciale un soggiorno a Venezia. Ci si va in barca o a piedi, non in auto: ecco quanto serve per ciascuno.',
    note: 'Tempi in battello indicativi, dalla fermata più vicina [[VERIFY:loc-venice-boat-times]]',
  },
  weather: {
    eyebrow: 'Scegliete le date',
    heading: 'Meteo a Venezia e periodo migliore',
    lead: 'Massime e minime medie mese per mese e cosa porta ogni stagione in laguna.',
    months: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
    monthsLong: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
    high: 'Max',
    low: 'Min',
    now: 'Questo mese',
    flags: {
      sun: 'Pieno sole',
      fog: 'Nebbia',
      tide: 'Stagione dell’acqua alta',
      carnival: 'Carnevale',
      fee: 'Giorni del contributo d’accesso',
    },
    legend: 'Massima / minima media in °C [[VERIFY:loc-venice-climate]]',
    flagsHeading: 'Cosa indicano le icone',
    tips: [
      'D’inverno la nebbia può rallentare l’autostrada: aggiungiamo margine ai transfer per l’aeroporto.',
      'Nella stagione dell’acqua alta portate stivali impermeabili. Il MOSE di solito viene alzato e vi avvisiamo se il pontile del vostro hotel ne risente.',
    ],
    feeHeading: 'Il contributo d’accesso a Venezia',
    feeBody:
      'In giorni stabiliti, soprattutto weekend e festivi da aprile a luglio, chi visita il centro storico in giornata paga un contributo d’accesso e porta con sé un codice QR. Chi pernotta a Venezia è esente, ma si registra comunque. [[VERIFY:loc-venice-access-fee | check 2027 calendar at cda.ve.it]]',
    feeLink: 'Consultate il calendario ufficiale',
    newTab: '(si apre in una nuova scheda)',
  },
  trips: {
    eyebrow: 'Oltre la laguna',
    heading: 'Gite in giornata e transfer da Venezia',
    lead: 'Il Veneto è fatto per l’auto: borghi in collina, ville palladiane, vigneti del Prosecco e Dolomiti, tutti a una mattinata di strada.',
    tabsLabel: 'Viaggi da Venezia',
    tabTrips: 'Gite in giornata',
    tabTransfers: 'Transfer di sola andata',
    tripsNote: 'L’autista vi aspetta',
    from: 'Da',
    book: 'Prenotate questo viaggio',
    routePage: 'Guida alla tratta',
    crossBorder: 'Oltre confine',
    distance: 'Distanza',
    time: 'Tempo di guida',
    note: 'Distanze e tempi indicativi, da Piazzale Roma [[VERIFY:loc-venice-distances]]',
  },
  why: {
    eyebrow: 'Perché noi',
    heading: 'Perché i viaggiatori scelgono noi come autista a Venezia',
    videoNote: 'Video 16:9: arrivi, ponte translagunare e arrivo a Piazzale Roma, senza audio',
    caption: 'Dagli arrivi fino al bordo della laguna.',
    reasons: [
      {
        icon: 'tag' as IconName,
        title: 'Prezzo fisso, niente tassametro.',
        body: 'Il prezzo del preventivo è quello che pagate. [[VERIFY:pricing-inclusions]]',
      },
      {
        icon: 'signpost' as IconName,
        title: 'Il punto di arrivo giusto.',
        body: 'Piazzale Roma, il Tronchetto o la banchina giusta, scelti in base al vostro hotel.',
      },
      {
        icon: 'timer' as IconName,
        title: 'Puntuali, anche con la nebbia.',
        body: 'Monitoriamo i voli e d’inverno aggiungiamo margine per treni e navi.',
      },
      {
        icon: 'clock' as IconName,
        title: 'Prenotazioni 24 ore su 24.',
        body: 'Chiedete un preventivo a qualsiasi ora con il modulo o via email.',
      },
    ],
  },
  hotels: {
    eyebrow: 'Hotel',
    heading: 'I ==migliori hotel== di Venezia e come raggiungerli',
    lead: 'Ogni settimana accompagniamo ospiti fino al punto stradale più vicino a questi hotel. Il badge indica come proseguire una volta scesi dall’auto.',
    arrival: 'Arrivo',
    arrivalBoat: 'In barca al pontile dell’hotel',
    arrivalWalk: 'A piedi da Piazzale Roma',
    stars: 'Stelle [[VERIFY:loc-venice-hotel-stars]]',
    book: 'Prenotate il transfer per questo hotel',
    listNote: 'Elenco a puro titolo di comodità, senza alcuna partnership. Accesso agli hotel da confermare [[VERIFY:loc-venice-hotel-access]].',
  },
  nearby: {
    eyebrow: 'Nei dintorni',
    heading: 'Scoprite il resto del Veneto',
    lead: 'I nostri autisti coprono tutta la regione. Le pagine di queste città arriveranno presto.',
    soon: 'In arrivo',
    hub: 'Scoprite tutte le città che serviamo',
  },
  blog: {
    eyebrow: 'Blog di viaggio',
    heading: 'Organizzate il vostro viaggio a Venezia',
    lead: 'Guide pratiche su Venezia, scritte da chi arriva in laguna ogni giorno. Le prime tre sono in arrivo.',
    soon: 'In arrivo',
    all: 'Leggete le altre guide di viaggio',
  },
  faq: {
    eyebrow: 'Domande',
    heading: 'Domande frequenti sull’autista privato a Venezia',
    items: [
      {
        q: 'Un’auto può portarmi fino al mio hotel a Venezia?',
        a: 'Solo se l’hotel è in terraferma, al Lido o proprio a Piazzale Roma. Il centro storico non ha strade, quindi ogni auto si ferma a Piazzale Roma, al Tronchetto o ai terminal crociere. Da lì si prosegue in vaporetto, in taxi acqueo o a piedi, e vi diciamo noi qual è la soluzione migliore per il vostro hotel.',
      },
      {
        q: 'Qual è il modo migliore per andare dall’aeroporto Marco Polo al mio hotel?',
        a: 'Con i bagagli, un’auto privata fino a Piazzale Roma impiega circa 20 minuti, poi una breve passeggiata o un tratto in barca fino all’hotel. Il bus dell’aeroporto arriva nello stesso punto e costa meno, ma con l’attesa e senza aiuto con le valigie. Dall’aeroporto si può anche attraversare la laguna in barca: il servizio di linea è più lento e il taxi acqueo privato costa molto di più.',
      },
      {
        q: 'Quanto dista l’aeroporto di Venezia da Piazzale Roma?',
        a: 'L’aeroporto Marco Polo (VCE) è a circa 13 km da Piazzale Roma. In auto servono di solito una ventina di minuti, fino a 25 nelle ore di punta. L’aeroporto di Treviso (TSF) è a circa 40 km, circa 35 minuti.',
      },
      {
        q: 'Posso usare un’app di trasporto con conducente a Venezia?',
        a: 'Nessuna app può portare un’auto nel centro storico, perché non ci sono strade. In terraferma la disponibilità è variabile e i prezzi cambiano con la domanda. Per l’aeroporto, un’auto prenotata a prezzo fisso vi aspetta agli arrivi e vi porta dritti a Piazzale Roma. [[VERIFY:loc-venice-ride-hailing]]',
      },
      {
        q: 'Venite a prenderci anche all’aeroporto di Treviso e ai terminal crociere?',
        a: 'Sì. Accogliamo i voli a Treviso (TSF) e Verona (VRN) oltre che a Marco Polo, e le navi alla Marittima, a Fusina e a Marghera. Mandateci volo o nave e organizziamo il ritiro di conseguenza.',
      },
      {
        q: 'Potete portarci da Venezia alle Dolomiti o a Cortina?',
        a: 'Sì. Cortina d’Ampezzo è a circa 2 ore e 15 minuti da Piazzale Roma. Possiamo accompagnarvi solo andata oppure organizzare una gita in giornata con soste al Lago di Misurina o alle Tre Cime, con l’autista che vi aspetta.',
      },
      {
        q: 'Chi visita Venezia in giornata deve pagare il contributo d’accesso?',
        a: 'In giorni stabiliti, soprattutto weekend e festivi tra primavera ed estate, chi visita il centro storico in giornata paga un contributo e prenota online un codice QR. Chi pernotta a Venezia è esente, ma si registra comunque. Controllate il calendario ufficiale prima di partire. [[VERIFY:loc-venice-access-fee]]',
      },
      {
        q: 'Come si calcola il prezzo di un autista privato a Venezia?',
        a: 'Vi comunichiamo un unico prezzo fisso per tratta, auto e data, senza tassametro. Nelle gite in giornata l’attesa dell’autista è inclusa. Indicateci partenza, destinazione e numero di bagagli e vi rispondiamo con il totale. [[VERIFY:pricing-inclusions]]',
      },
    ],
  },
  routeMap: {
    eyebrow: 'Piazzale Roma e il Veneto',
    heading: 'Dove può portarvi il vostro autista a Venezia',
    summary:
      'Ogni viaggio parte o arriva a Piazzale Roma, l’ultimo punto per le auto al bordo della laguna. Le linee tratteggiate mostrano i percorsi più richiesti dai nostri clienti, dagli aeroporti alle colline del Prosecco e alle Dolomiti, con distanza e tempo di guida abituali.',
    footnote: 'Mappa illustrativa, non in scala. Distanze e tempi indicativi, variano con il traffico.',
    cta: 'Ricevete il prezzo fisso per il vostro viaggio',
  },
  meet: {
    eyebrow: 'Punto d’incontro',
    heading: 'Dove vi aspetta l’autista',
    lead: 'Piazzale Roma è il capolinea di bus e auto, all’inizio del Ponte della Costituzione. L’autista vi aspetta negli stalli per le auto private, oppure al Tronchetto quando è più comodo per proseguire.',
    points: [
      'In partenza da Venezia: arrivate a piedi o in barca a Piazzale Roma. Con la prenotazione vi mandiamo lo stallo esatto e una sua foto. [[VERIFY:loc-venice-meeting-bay]]',
      'Dalla stazione: attraversate il Ponte della Costituzione, circa 5 minuti a piedi.',
      'Da una nave da crociera: vi aspettiamo in banchina, questa mappa non vi serve.',
    ],
    mapLabel: 'Mappa di Piazzale Roma, del Tronchetto, della stazione Santa Lucia e del terminal crociere Marittima',
    loading: 'La mappa si carica quando arrivate qui.',
    failed: 'Non è stato possibile caricare la mappa. Piazzale Roma è alla fine del ponte stradale per Venezia, accanto alla stazione Santa Lucia.',
    listHeading: 'Luoghi sulla mappa',
  },
  cta: {
    heading: 'Pronti al vostro arrivo a Venezia',
    body: 'Mandateci volo, treno o nave e ricevete un prezzo fisso fino a Piazzale Roma, al terminal crociere o in qualsiasi località del Veneto.',
    book: 'Ricevete il prezzo fisso',
    email: 'Scriveteci',
  },
  bookNow: 'Prenotate ora',
};

export const veniceCopy: Record<Lang, VeniceCopy> = { en, it };
