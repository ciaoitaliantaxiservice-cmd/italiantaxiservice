/**
 * Illustrated route maps: a hub city, its most-booked rides drawn as dotted
 * lines on a stylised, not-to-scale map, and the same rides as an HTML list.
 * Rendered by src/components/sections/RouteMap.tsx. View-only: no tiles, no
 * clicks, no libraries.
 *
 * One entry per city. Coordinates are in the map's own viewBox (1000 × 760
 * for Florence and Venice): `pin` is the destination, `ctrl` the control point of the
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
  backdrop: 'florence' | 'venice';
  hub: { x: number; y: number; name: L };
  /** The SVG's accessible name and description (role="img"). */
  title: L;
  desc: L;
  /** Share of the overflow to scroll on phones so the hub is in view. */
  scrollStart: number;
  destinations: MapDestination[];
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
