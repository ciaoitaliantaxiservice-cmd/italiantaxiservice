/**
 * Illustrated route maps: a hub city, its most-booked rides drawn as dotted
 * lines on a stylised, not-to-scale map, and the same rides as an HTML list.
 * Rendered by src/components/sections/RouteMap.tsx. View-only: no tiles, no
 * clicks, no libraries.
 *
 * One entry per city. Coordinates are in the map's own viewBox (1000 × 760
 * for every map): `pin` is the destination, `ctrl` the control point of the
 * quadratic curve from the hub, `label` where the name sits (the distance
 * line goes 20 units below it). `car` animates a small car along the route
 * (seconds); leave it out for very short routes.
 *
 * The scenery behind the routes (coast, rivers, hills) is drawn per city by
 * the backdrop named in `backdrop` (see RouteMap.tsx).
 */
import type { Lang } from './i18n';

type L = Record<Lang, string>;

export type RouteKind = 'airport' | 'port' | 'town' | 'wine';

export interface MapDestination {
  id: string;
  name: L;
  kind: RouteKind;
  km: number;
  time: L;
  pin: { x: number; y: number };
  ctrl: { x: number; y: number };
  label: { x: number; y: number; anchor: 'start' | 'middle' | 'end' };
  car?: { dur: number; begin: number };
}

export interface RouteMapData {
  id: string;
  /** Prefix for the SVG ids, unique per page. */
  idPrefix: string;
  viewBox: { w: number; h: number };
  backdrop: 'florence' | 'venice' | 'naples' | 'amalfi';
  hub: { x: number; y: number; name: L };
  /** The SVG's accessible name and description (role="img"). */
  title: L;
  desc: L;
  /** Share of the overflow to scroll on phones so the hub is in view. */
  scrollStart: number;
  destinations: MapDestination[];
  /**
   * Ferry-only crossings (Naples, Amalfi Coast): a dashed line from `from`
   * (default: the hub) to an island drawn by the backdrop. No car on them,
   * and they are not in the ride list.
   */
  ferries?: { id: string; from?: { x: number; y: number }; to: { x: number; y: number }; ctrl: { x: number; y: number } }[];
}

export const routeMapUi: Record<
  Lang,
  { tags: Record<RouteKind, string>; legendRoute: string; legendCar: string; legendPin: string; swipe: string; listHeading: string }
> = {
  en: {
    tags: { airport: 'Airport transfer', port: 'Cruise port', town: 'Day trip', wine: 'Wine country' },
    legendRoute: 'Popular ride',
    legendCar: 'Our car on the way',
    legendPin: 'Destination',
    swipe: 'Swipe to explore the map',
    listHeading: 'Rides from {hub}',
  },
  it: {
    tags: { airport: 'Transfer aeroporto', port: 'Porto crociere', town: 'Gita in giornata', wine: 'Terre del vino' },
    legendRoute: 'Percorso richiesto',
    legendCar: 'La nostra auto in viaggio',
    legendPin: 'Destinazione',
    swipe: 'Scorrete per esplorare la mappa',
    listHeading: 'Percorsi da {hub}',
  },
};

export const florenceRouteMap: RouteMapData = {
  id: 'florence',
  idPrefix: 'fl',
  viewBox: { w: 1000, h: 760 },
  backdrop: 'florence',
  hub: { x: 520, y: 390, name: { en: 'Florence', it: 'Firenze' } },
  title: { en: 'Illustrated map of rides from Florence', it: 'Mappa illustrata dei percorsi da Firenze' },
  desc: {
    en: 'Stylised, not-to-scale map with dotted routes from Florence to its airports and to towns across Tuscany and Emilia-Romagna.',
    it: 'Mappa stilizzata, non in scala, con i percorsi tratteggiati da Firenze ai suoi aeroporti e alle città della Toscana e dell’Emilia-Romagna.',
  },
  scrollStart: 0.45,
  destinations: [
    {
      id: 'flr',
      name: { en: 'Florence Airport · FLR', it: 'Aeroporto di Firenze · FLR' },
      kind: 'airport',
      km: 6,
      time: { en: '20 min', it: '20 min' },
      pin: { x: 443, y: 328 },
      ctrl: { x: 491, y: 347 },
      label: { x: 443, y: 290, anchor: 'middle' },
      car: { dur: 5.4, begin: 0 },
    },
    {
      id: 'fiesole',
      name: { en: 'Fiesole', it: 'Fiesole' },
      kind: 'town',
      km: 8,
      time: { en: '20 min', it: '20 min' },
      pin: { x: 606, y: 322 },
      ctrl: { x: 552, y: 342 },
      label: { x: 624, y: 316, anchor: 'start' },
    },
    {
      id: 'bologna',
      name: { en: 'Bologna · BLQ', it: 'Bologna · BLQ' },
      kind: 'airport',
      km: 105,
      time: { en: '1 h 20', it: '1 h 20' },
      pin: { x: 556, y: 72 },
      ctrl: { x: 589, y: 237 },
      label: { x: 576, y: 76, anchor: 'start' },
      car: { dur: 8.6, begin: 1.8 },
    },
    {
      id: 'lucca',
      name: { en: 'Lucca', it: 'Lucca' },
      kind: 'town',
      km: 80,
      time: { en: '1 h 10', it: '1 h 10' },
      pin: { x: 250, y: 318 },
      ctrl: { x: 373, y: 397 },
      label: { x: 250, y: 278, anchor: 'middle' },
      car: { dur: 8.0, begin: 2.7 },
    },
    {
      id: 'pisa',
      name: { en: 'Pisa · PSA Airport', it: 'Pisa · Aeroporto PSA' },
      kind: 'airport',
      km: 85,
      time: { en: '1 h 10', it: '1 h 10' },
      pin: { x: 208, y: 410 },
      ctrl: { x: 361, y: 350 },
      label: { x: 188, y: 414, anchor: 'end' },
      car: { dur: 8.5, begin: 3.6 },
    },
    {
      id: 'livorno',
      name: { en: 'Livorno · Cruise port', it: 'Livorno · Porto crociere' },
      kind: 'port',
      km: 100,
      time: { en: '1 h 15', it: '1 h 15' },
      pin: { x: 192, y: 512 },
      ctrl: { x: 376, y: 503 },
      label: { x: 176, y: 552, anchor: 'start' },
      car: { dur: 9.0, begin: 4.5 },
    },
    {
      id: 'volterra',
      name: { en: 'Volterra', it: 'Volterra' },
      kind: 'town',
      km: 80,
      time: { en: '1 h 20', it: '1 h 20' },
      pin: { x: 330, y: 612 },
      ctrl: { x: 389, y: 471 },
      label: { x: 330, y: 652, anchor: 'middle' },
      car: { dur: 8.2, begin: 0.4 },
    },
    {
      id: 'san-gimignano',
      name: { en: 'San Gimignano', it: 'San Gimignano' },
      kind: 'town',
      km: 57,
      time: { en: '1 h', it: '1 h' },
      pin: { x: 425, y: 555 },
      ctrl: { x: 499, y: 488 },
      label: { x: 425, y: 595, anchor: 'middle' },
      car: { dur: 6.7, begin: 1.3 },
    },
    {
      id: 'greve',
      name: { en: 'Greve in Chianti', it: 'Greve in Chianti' },
      kind: 'wine',
      km: 30,
      time: { en: '40 min', it: '40 min' },
      pin: { x: 572, y: 530 },
      ctrl: { x: 524, y: 468 },
      label: { x: 592, y: 534, anchor: 'start' },
      car: { dur: 6.1, begin: 2.2 },
    },
    {
      id: 'siena',
      name: { en: 'Siena', it: 'Siena' },
      kind: 'town',
      km: 75,
      time: { en: '1 h 10', it: '1 h 10' },
      pin: { x: 556, y: 652 },
      ctrl: { x: 580, y: 515 },
      label: { x: 576, y: 656, anchor: 'start' },
      car: { dur: 7.8, begin: 3.1 },
    },
    {
      id: 'arezzo',
      name: { en: 'Arezzo', it: 'Arezzo' },
      kind: 'town',
      km: 80,
      time: { en: '1 h 10', it: '1 h 10' },
      pin: { x: 790, y: 540 },
      ctrl: { x: 631, y: 508 },
      label: { x: 810, y: 544, anchor: 'start' },
      car: { dur: 8.4, begin: 4.0 },
    },
    {
      id: 'montepulciano',
      name: { en: 'Montepulciano', it: 'Montepulciano' },
      kind: 'wine',
      km: 120,
      time: { en: '1 h 40', it: '1 h 40' },
      pin: { x: 716, y: 700 },
      ctrl: { x: 668, y: 514 },
      label: { x: 736, y: 704, anchor: 'start' },
      car: { dur: 9.2, begin: 4.9 },
    },
  ],
};

/**
 * Venice: Piazzale Roma is the hub, the last point a car can reach. The
 * lagoon, its islands and the Adriatic are drawn by VeniceBackdrop.
 * [[VERIFY:loc-venice-distances]] covers the km and times.
 */
export const veniceRouteMap: RouteMapData = {
  id: 'venice',
  idPrefix: 'vn',
  viewBox: { w: 1000, h: 760 },
  backdrop: 'venice',
  hub: { x: 540, y: 470, name: { en: 'Venice · Piazzale Roma', it: 'Venezia · Piazzale Roma' } },
  title: { en: 'Illustrated map of rides from Piazzale Roma, Venice', it: 'Mappa illustrata dei percorsi da Piazzale Roma, Venezia' },
  desc: {
    en: 'Stylised, not-to-scale map of the Venetian lagoon with dotted routes from Piazzale Roma to the airports, the Veneto towns, the beach at Jesolo, the Prosecco hills and Cortina in the Dolomites.',
    it: 'Mappa stilizzata, non in scala, della laguna di Venezia con i percorsi tratteggiati da Piazzale Roma agli aeroporti, alle città del Veneto, alla spiaggia di Jesolo, alle colline del Prosecco e a Cortina nelle Dolomiti.',
  },
  scrollStart: 0.5,
  destinations: [
    {
      id: 'mestre',
      name: { en: 'Mestre station', it: 'Stazione di Mestre' },
      kind: 'town',
      km: 9,
      time: { en: '15 min', it: '15 min' },
      pin: { x: 462, y: 424 },
      ctrl: { x: 500, y: 456 },
      label: { x: 444, y: 420, anchor: 'end' },
    },
    {
      id: 'vce',
      name: { en: 'Marco Polo Airport · VCE', it: 'Aeroporto Marco Polo · VCE' },
      kind: 'airport',
      km: 13,
      time: { en: '20 min', it: '20 min' },
      pin: { x: 600, y: 372 },
      ctrl: { x: 560, y: 410 },
      label: { x: 620, y: 368, anchor: 'start' },
      car: { dur: 5.6, begin: 0 },
    },
    {
      id: 'treviso',
      name: { en: 'Treviso · TSF Airport', it: 'Treviso · Aeroporto TSF' },
      kind: 'airport',
      km: 40,
      time: { en: '35 min', it: '35 min' },
      pin: { x: 470, y: 250 },
      ctrl: { x: 520, y: 352 },
      label: { x: 452, y: 254, anchor: 'end' },
      car: { dur: 7.0, begin: 1.4 },
    },
    {
      id: 'jesolo',
      name: { en: 'Jesolo beach', it: 'Spiaggia di Jesolo' },
      kind: 'town',
      km: 45,
      time: { en: '50 min', it: '50 min' },
      pin: { x: 800, y: 318 },
      ctrl: { x: 640, y: 352 },
      label: { x: 800, y: 290, anchor: 'middle' },
      car: { dur: 7.4, begin: 2.6 },
    },
    {
      id: 'padua',
      name: { en: 'Padua', it: 'Padova' },
      kind: 'town',
      km: 40,
      time: { en: '40 min', it: '40 min' },
      pin: { x: 300, y: 530 },
      ctrl: { x: 420, y: 528 },
      label: { x: 300, y: 568, anchor: 'middle' },
      car: { dur: 7.0, begin: 0.8 },
    },
    {
      id: 'vicenza',
      name: { en: 'Vicenza', it: 'Vicenza' },
      kind: 'town',
      km: 75,
      time: { en: '1 h', it: '1 h' },
      pin: { x: 200, y: 428 },
      ctrl: { x: 360, y: 458 },
      label: { x: 200, y: 386, anchor: 'middle' },
      car: { dur: 8.0, begin: 3.4 },
    },
    {
      id: 'verona',
      name: { en: 'Verona', it: 'Verona' },
      kind: 'town',
      km: 120,
      time: { en: '1 h 30', it: '1 h 30' },
      pin: { x: 84, y: 500 },
      ctrl: { x: 300, y: 470 },
      label: { x: 84, y: 540, anchor: 'start' },
      car: { dur: 9.0, begin: 1.9 },
    },
    {
      id: 'prosecco',
      name: { en: 'Prosecco hills', it: 'Colline del Prosecco' },
      kind: 'wine',
      km: 85,
      time: { en: '1 h 15', it: '1 h 15' },
      pin: { x: 380, y: 150 },
      ctrl: { x: 450, y: 300 },
      label: { x: 362, y: 154, anchor: 'end' },
      car: { dur: 8.4, begin: 4.2 },
    },
    {
      id: 'cortina',
      name: { en: 'Cortina d’Ampezzo', it: 'Cortina d’Ampezzo' },
      kind: 'town',
      km: 160,
      time: { en: '2 h 15', it: '2 h 15' },
      pin: { x: 640, y: 66 },
      ctrl: { x: 600, y: 260 },
      label: { x: 660, y: 70, anchor: 'start' },
      car: { dur: 9.6, begin: 3.0 },
    },
  ],
};

/**
 * Naples: the hub on the waterfront, the Bay as water with the Sorrento
 * peninsula closing it to the south, Vesuvius inland, and Capri, Ischia and
 * Procida as islands reached by ferry only (dashed, no car).
 */
export const naplesRouteMap: RouteMapData = {
  id: 'naples',
  idPrefix: 'np',
  viewBox: { w: 1000, h: 760 },
  backdrop: 'naples',
  hub: { x: 440, y: 338, name: { en: 'Naples', it: 'Napoli' } },
  title: { en: 'Illustrated map of the Bay of Naples', it: 'Mappa illustrata del Golfo di Napoli' },
  desc: {
    en: 'Stylised map with routes from Naples to the airport, Pompeii, Vesuvius, Caserta, Sorrento, Positano, Amalfi and Salerno, and ferry lines to Capri, Ischia and Procida.',
    it: 'Mappa stilizzata con i percorsi da Napoli verso l’aeroporto, Pompei, il Vesuvio, Caserta, Sorrento, Positano, Amalfi e Salerno, e le linee dei traghetti per Capri, Ischia e Procida.',
  },
  scrollStart: 0.4,
  destinations: [
    {
      id: 'nap',
      name: { en: 'Naples Airport (NAP)', it: 'Aeroporto di Napoli (NAP)' },
      kind: 'airport',
      km: 7,
      time: { en: '20 min', it: '20 min' },
      pin: { x: 486, y: 252 },
      ctrl: { x: 452, y: 284 },
      label: { x: 506, y: 248, anchor: 'start' },
      car: { dur: 4.6, begin: 0 },
    },
    {
      id: 'herculaneum',
      name: { en: 'Herculaneum', it: 'Ercolano' },
      kind: 'town',
      km: 15,
      time: { en: '25 min', it: '25 min' },
      pin: { x: 540, y: 396 },
      ctrl: { x: 492, y: 352 },
      label: { x: 556, y: 424, anchor: 'start' },
    },
    {
      id: 'pompeii',
      name: { en: 'Pompeii', it: 'Pompei' },
      kind: 'town',
      km: 28,
      time: { en: '35 min', it: '35 min' },
      pin: { x: 672, y: 470 },
      ctrl: { x: 560, y: 402 },
      label: { x: 692, y: 474, anchor: 'start' },
      car: { dur: 6.4, begin: 1.2 },
    },
    {
      id: 'vesuvius',
      name: { en: 'Vesuvius', it: 'Vesuvio' },
      kind: 'town',
      km: 30,
      time: { en: '50 min', it: '50 min' },
      pin: { x: 612, y: 372 },
      ctrl: { x: 520, y: 318 },
      label: { x: 636, y: 344, anchor: 'start' },
    },
    {
      id: 'caserta',
      name: { en: 'Caserta', it: 'Caserta' },
      kind: 'town',
      km: 35,
      time: { en: '40 min', it: '40 min' },
      pin: { x: 548, y: 112 },
      ctrl: { x: 470, y: 210 },
      label: { x: 570, y: 108, anchor: 'start' },
      car: { dur: 6.8, begin: 2.4 },
    },
    {
      id: 'sorrento',
      name: { en: 'Sorrento', it: 'Sorrento' },
      kind: 'town',
      km: 50,
      time: { en: '1 h 10', it: '1 h 10' },
      pin: { x: 500, y: 596 },
      ctrl: { x: 590, y: 470 },
      label: { x: 482, y: 574, anchor: 'end' },
      car: { dur: 7.6, begin: 3.4 },
    },
    {
      id: 'positano',
      name: { en: 'Positano', it: 'Positano' },
      kind: 'town',
      km: 60,
      time: { en: '1 h 20', it: '1 h 20' },
      pin: { x: 566, y: 696 },
      ctrl: { x: 640, y: 560 },
      label: { x: 548, y: 664, anchor: 'end' },
    },
    {
      id: 'amalfi',
      name: { en: 'Amalfi', it: 'Amalfi' },
      kind: 'town',
      km: 70,
      time: { en: '1 h 30', it: '1 h 30' },
      pin: { x: 692, y: 684 },
      ctrl: { x: 690, y: 540 },
      label: { x: 712, y: 662, anchor: 'start' },
      car: { dur: 8.2, begin: 4.6 },
    },
    {
      id: 'salerno',
      name: { en: 'Salerno', it: 'Salerno' },
      kind: 'town',
      km: 55,
      time: { en: '50 min', it: '50 min' },
      pin: { x: 866, y: 592 },
      ctrl: { x: 730, y: 440 },
      label: { x: 884, y: 634, anchor: 'middle' },
      car: { dur: 7.8, begin: 5.6 },
    },
  ],
  ferries: [
    { id: 'capri', from: { x: 452, y: 352 }, to: { x: 390, y: 708 }, ctrl: { x: 380, y: 520 } },
    { id: 'ischia', from: { x: 430, y: 352 }, to: { x: 150, y: 444 }, ctrl: { x: 290, y: 430 } },
    { id: 'procida', from: { x: 430, y: 350 }, to: { x: 214, y: 392 }, ctrl: { x: 320, y: 384 } },
  ],
};

/**
 * Amalfi Coast: the Sorrento peninsula as land between the Bay of Naples and
 * the Gulf of Salerno, the SS163 as a winding line along its south shore,
 * Amalfi as the hub, and Capri as an island reached by ferry only.
 */
export const amalfiRouteMap: RouteMapData = {
  id: 'amalfi',
  idPrefix: 'ac',
  viewBox: { w: 1000, h: 760 },
  backdrop: 'amalfi',
  hub: { x: 612, y: 478, name: { en: 'Amalfi', it: 'Amalfi' } },
  title: { en: 'Illustrated map of the Amalfi Coast', it: 'Mappa illustrata della Costiera Amalfitana' },
  desc: {
    en: 'Stylised map of the Sorrento peninsula and the Amalfi Coast road, with routes from Amalfi to Positano, Ravello, Praiano, Maiori, Salerno, Sorrento, Naples Airport and Pompeii, and a ferry line to Capri.',
    it: 'Mappa stilizzata della penisola sorrentina e della strada costiera, con i percorsi da Amalfi verso Positano, Ravello, Praiano, Maiori, Salerno, Sorrento, l’aeroporto di Napoli e Pompei, e una linea di traghetto per Capri.',
  },
  scrollStart: 0.55,
  destinations: [
    {
      id: 'maiori',
      name: { en: 'Maiori', it: 'Maiori' },
      kind: 'town',
      km: 6,
      time: { en: '15 min', it: '15 min' },
      pin: { x: 704, y: 452 },
      ctrl: { x: 660, y: 488 },
      label: { x: 716, y: 494, anchor: 'start' },
    },
    {
      id: 'ravello',
      name: { en: 'Ravello', it: 'Ravello' },
      kind: 'town',
      km: 7,
      time: { en: '20 min', it: '20 min' },
      pin: { x: 652, y: 414 },
      ctrl: { x: 612, y: 440 },
      label: { x: 670, y: 396, anchor: 'start' },
    },
    {
      id: 'praiano',
      name: { en: 'Praiano', it: 'Praiano' },
      kind: 'town',
      km: 9,
      time: { en: '20 min', it: '20 min' },
      pin: { x: 506, y: 472 },
      ctrl: { x: 560, y: 500 },
      label: { x: 506, y: 432, anchor: 'middle' },
    },
    {
      id: 'positano',
      name: { en: 'Positano', it: 'Positano' },
      kind: 'town',
      km: 16,
      time: { en: '40 min', it: '40 min' },
      pin: { x: 410, y: 474 },
      ctrl: { x: 510, y: 518 },
      label: { x: 404, y: 514, anchor: 'middle' },
      car: { dur: 6.2, begin: 0 },
    },
    {
      id: 'salerno',
      name: { en: 'Salerno', it: 'Salerno' },
      kind: 'town',
      km: 25,
      time: { en: '45 min', it: '45 min' },
      pin: { x: 868, y: 386 },
      ctrl: { x: 760, y: 470 },
      label: { x: 884, y: 420, anchor: 'start' },
      car: { dur: 6.8, begin: 1.4 },
    },
    {
      id: 'sorrento',
      name: { en: 'Sorrento', it: 'Sorrento' },
      kind: 'town',
      km: 33,
      time: { en: '1 h', it: '1 h' },
      pin: { x: 330, y: 426 },
      ctrl: { x: 470, y: 380 },
      label: { x: 312, y: 404, anchor: 'end' },
      car: { dur: 7.4, begin: 2.8 },
    },
    {
      id: 'pompeii',
      name: { en: 'Pompeii', it: 'Pompei' },
      kind: 'town',
      km: 45,
      time: { en: '1 h 10', it: '1 h 10' },
      pin: { x: 420, y: 250 },
      ctrl: { x: 560, y: 330 },
      label: { x: 440, y: 246, anchor: 'start' },
      car: { dur: 8.0, begin: 4.0 },
    },
    {
      id: 'nap',
      name: { en: 'Naples Airport', it: 'Aeroporto di Napoli' },
      kind: 'airport',
      km: 70,
      time: { en: '1 h 30', it: '1 h 30' },
      pin: { x: 250, y: 96 },
      ctrl: { x: 520, y: 220 },
      label: { x: 272, y: 92, anchor: 'start' },
      car: { dur: 9.2, begin: 5.2 },
    },
  ],
  ferries: [{ id: 'capri', to: { x: 214, y: 604 }, ctrl: { x: 420, y: 640 } }],
};
