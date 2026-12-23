/**
 * Italy's top attractions: the homepage slider ("Browse Italy's top
 * attractions", src/components/sections/TopAttractions.tsx).
 *
 * URLs. Each sight has its own page to come, under one slug pattern
 * (decided 3 Dec 2026, playbook §2 rules: localised, lowercase, hyphenated):
 *   EN /en/attractions/{sight}-{city}/    IT /it/attrazioni/{luogo}-{citta}/
 * Until that page exists the card links to `fallback`, the closest page that
 * does exist. The switch is automatic: as soon as a page with the final path
 * is in the registry (src/data/pages.ts), the card links to it. Every final
 * slug is listed in TODO-LINKS.md.
 *
 * Ratings. Google Maps ratings of the sight itself, supplied by the owner on
 * 3 Dec 2026 (`rating`, `reviews`). They describe the place, not our
 * service, so the card says "Google reviews" and no Review/AggregateRating
 * schema is emitted. Where only a tour product's rating was available, the
 * rating waits for the place's own figure: PLACEHOLDER(VERIFY:home-attr-{id}-rating).
 *
 * Photos: `photo` is a file in src/assets; without one the card shows
 * PLACEHOLDER(IMG:home-attr-{id}).
 */
import type { Lang } from './i18n';

type L = Record<Lang, string>;

export type AttractionFallback = { city: string } | { post: string };

export interface Attraction {
  id: string;
  name: L;
  /** The location badge on the photo. */
  place: L;
  line: L;
  /** Final page slug, without the /attractions/ or /attrazioni/ prefix. */
  slug: L;
  fallback: AttractionFallback;
  rating?: number;
  reviews?: number;
  photo?: string;
  /** object-position for the 4:3 crop of a wider photo, e.g. '80% 50%'. */
  focus?: string;
}

export const ATTRACTIONS_RATINGS_DATE = '2026-12-03';

export const attractionBase: Record<Lang, string> = {
  en: '/en/attractions/',
  it: '/it/attrazioni/',
};

export const attractions: Attraction[] = [
  {
    id: 'colosseum',
    name: { en: 'Colosseum, Forum & Palatine Hill', it: 'Colosseo, Foro Romano e Palatino' },
    place: { en: 'Rome', it: 'Roma' },
    line: {
      en: 'The amphitheatre of ancient Rome, with the ruins of the Forum beside it.',
      it: 'L’anfiteatro dell’antica Roma e, accanto, le rovine del Foro.',
    },
    slug: { en: 'colosseum-rome', it: 'colosseo-roma' },
    fallback: { city: 'rome' },
    rating: 4.8,
    reviews: 515000,
    photo: 'rome-private-transfer-colosseum',
  },
  {
    id: 'st-marks',
    name: { en: 'St Mark’s Square', it: 'Piazza San Marco' },
    place: { en: 'Venice', it: 'Venezia' },
    line: {
      en: 'St Mark’s Basilica, the Doge’s Palace and the lagoon, in one square.',
      it: 'Basilica di San Marco, Palazzo Ducale e la laguna, in un’unica piazza.',
    },
    slug: { en: 'st-marks-square-venice', it: 'piazza-san-marco-venezia' },
    fallback: { city: 'venice' },
    rating: 4.7,
    reviews: 198000,
    photo: 'venice-st-marks-square',
  },
  {
    id: 'leaning-tower',
    name: { en: 'Leaning Tower of Pisa', it: 'Torre di Pisa' },
    place: { en: 'Pisa', it: 'Pisa' },
    line: {
      en: 'The bell tower that leans, on the lawns of Piazza dei Miracoli.',
      it: 'Il campanile pendente, sui prati di Piazza dei Miracoli.',
    },
    slug: { en: 'leaning-tower-pisa', it: 'torre-di-pisa' },
    fallback: { city: 'florence' },
    rating: 4.7,
    reviews: 205000,
    photo: 'pisa-service-area-leaning-tower',
    focus: '80% 50%',
  },
  {
    id: 'capri',
    name: { en: 'Capri and the Blue Grotto', it: 'Capri e la Grotta Azzurra' },
    place: { en: 'Capri', it: 'Capri' },
    line: {
      en: 'Limestone cliffs, the Faraglioni rocks and the glowing Blue Grotto.',
      it: 'Scogliere a picco, i Faraglioni e la luce blu della Grotta Azzurra.',
    },
    slug: { en: 'capri-blue-grotto', it: 'capri-grotta-azzurra' },
    fallback: { city: 'amalfi-coast' },
    photo: 'capri-faraglioni',
  },
  {
    id: 'uffizi',
    name: { en: 'Uffizi Gallery', it: 'Galleria degli Uffizi' },
    place: { en: 'Florence', it: 'Firenze' },
    line: {
      en: 'Botticelli, Leonardo and Michelangelo in Florence’s great gallery.',
      it: 'Botticelli, Leonardo e Michelangelo nella grande galleria di Firenze.',
    },
    slug: { en: 'uffizi-gallery-florence', it: 'galleria-uffizi-firenze' },
    fallback: { city: 'florence' },
    photo: 'florence-uffizi-gallery-arno',
    focus: '40% 50%',
  },
  {
    id: 'pompeii',
    name: { en: 'Pompeii', it: 'Scavi di Pompei' },
    place: { en: 'Pompeii', it: 'Pompei' },
    line: {
      en: 'The Roman town buried by Vesuvius in AD 79, a day trip from Rome.',
      it: 'La città romana sepolta dal Vesuvio nel 79 d.C., in gita da Roma.',
    },
    slug: { en: 'pompeii-ruins', it: 'scavi-di-pompei' },
    fallback: { post: 'day-trips-from-rome' },
    photo: 'pompeii-ruins-vesuvius',
  },
  {
    id: 'trevi',
    name: { en: 'Trevi Fountain', it: 'Fontana di Trevi' },
    place: { en: 'Rome', it: 'Roma' },
    line: {
      en: 'Rome’s grandest Baroque fountain: one coin, and you come back.',
      it: 'La più grande fontana barocca di Roma: una moneta e si ritorna.',
    },
    slug: { en: 'trevi-fountain-rome', it: 'fontana-di-trevi-roma' },
    fallback: { city: 'rome' },
    rating: 4.7,
    reviews: 534000,
    photo: 'rome-trevi-fountain',
  },
  {
    id: 'vatican-museums',
    name: { en: 'Vatican Museums', it: 'Musei Vaticani' },
    place: { en: 'Vatican City', it: 'Città del Vaticano' },
    line: {
      en: 'The popes’ collections and Michelangelo’s Sistine Chapel ceiling.',
      it: 'Le collezioni dei papi e la volta della Cappella Sistina di Michelangelo.',
    },
    slug: { en: 'vatican-museums', it: 'musei-vaticani' },
    fallback: { city: 'rome' },
    rating: 4.6,
    reviews: 215000,
    photo: 'rome-vatican-museums-staircase',
  },
  {
    id: 'milan-duomo',
    name: { en: 'Duomo di Milano', it: 'Duomo di Milano' },
    place: { en: 'Milan', it: 'Milano' },
    line: {
      en: 'A Gothic cathedral with rooftop terraces among the marble spires.',
      it: 'Una cattedrale gotica con le terrazze tra le guglie di marmo.',
    },
    slug: { en: 'milan-cathedral', it: 'duomo-di-milano' },
    fallback: { city: 'milan' },
    rating: 4.8,
    reviews: 214000,
    photo: 'milan-private-transfer-duomo-galleria',
  },
];

export const attractionsCopy: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    label: string;
    prev: string;
    next: string;
    page: string;
    explore: string;
    reviews: string;
    ratingLabel: string;
    source: string;
  }
> = {
  en: {
    eyebrow: 'While you’re here',
    heading: 'Browse Italy’s top ==attractions==',
    lead: 'The sights most visitors come for, and a driver to take you to each one, door to door.',
    label: 'Top attractions in Italy',
    prev: 'Previous attractions',
    next: 'Next attractions',
    page: 'Show attractions, page {n} of {total}',
    explore: 'Explore',
    reviews: '{n} Google reviews',
    ratingLabel: 'Rated {r} out of 5 from {n} Google reviews',
    source: 'Ratings from Google Maps, December 2026.',
  },
  it: {
    eyebrow: 'Già che ci siete',
    heading: 'Le migliori ==attrazioni== d’Italia',
    lead: 'I luoghi per cui si viene in Italia, e un autista che vi porta fino a ciascuno, porta a porta.',
    label: 'Le principali attrazioni d’Italia',
    prev: 'Attrazioni precedenti',
    next: 'Attrazioni successive',
    page: 'Mostra le attrazioni, pagina {n} di {total}',
    explore: 'Scoprite',
    reviews: '{n} recensioni Google',
    ratingLabel: 'Valutazione {r} su 5 da {n} recensioni Google',
    source: 'Valutazioni da Google Maps, dicembre 2026.',
  },
};
