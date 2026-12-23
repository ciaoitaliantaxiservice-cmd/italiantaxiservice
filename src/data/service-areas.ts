import { cities } from './cities';
import { routes, type Lang } from './i18n';

/**
 * The service areas in the homepage "Where we serve" carousel, in display
 * order. Each links to its location page on the playbook's URL pattern
 * (/en/locations/{city}/, /it/localita/{citta}/), whether or not that page
 * is built yet: docs/PLACEHOLDERS.md lists the ones still missing.
 *
 * Photos: add the file to src/assets/ and set `photo` to its name. Until then
 * the card shows a placeholder of the same size. `altKey` is the row in
 * content/image-alt-text.md; the alt text is written already, so the photo
 * can be briefed to match it.
 */
export interface ServiceArea {
  id: string;
  slug: Record<Lang, string>;
  name: Record<Lang, string>;
  photo?: string;
  /** object-position for the 3:4 crop of a wider photo, e.g. '70% 50%'. */
  focus?: string;
  altKey: string;
}

export const serviceAreas: ServiceArea[] = [
  {
    id: 'rome',
    slug: { en: 'rome', it: 'roma' },
    name: { en: 'Rome', it: 'Roma' },
    altKey: 'rome-service-area-colosseum',
    photo: 'rome-service-area-colosseum',
    focus: '71% 50%',
  },
  {
    id: 'milan',
    slug: { en: 'milan', it: 'milano' },
    name: { en: 'Milan', it: 'Milano' },
    altKey: 'milan-service-area-duomo',
    photo: 'milan-service-area-duomo',
    focus: '79% 50%',
  },
  {
    id: 'florence',
    slug: { en: 'florence', it: 'firenze' },
    name: { en: 'Florence', it: 'Firenze' },
    altKey: 'florence-service-area-duomo',
    photo: 'florence-service-area-duomo',
    focus: '88% 50%',
  },
  {
    id: 'venice',
    slug: { en: 'venice', it: 'venezia' },
    name: { en: 'Venice', it: 'Venezia' },
    altKey: 'venice-service-area-grand-canal',
    photo: 'venice-service-area-grand-canal',
    focus: '55% 50%',
  },
  {
    id: 'naples',
    slug: { en: 'naples', it: 'napoli' },
    name: { en: 'Naples', it: 'Napoli' },
    altKey: 'naples-service-area-vesuvius',
    photo: 'naples-service-area-vesuvius',
    focus: '71% 50%',
  },
  {
    id: 'amalfi-coast',
    slug: { en: 'amalfi-coast', it: 'costiera-amalfitana' },
    name: { en: 'Amalfi Coast', it: 'Costiera Amalfitana' },
    altKey: 'amalfi-coast-service-area-positano',
    photo: 'amalfi-coast-service-area-positano',
    focus: '81% 50%',
  },
  {
    id: 'lake-como',
    slug: { en: 'lake-como', it: 'lago-di-como' },
    name: { en: 'Lake Como', it: 'Lago di Como' },
    altKey: 'lake-como-service-area-bellagio',
    photo: 'lake-como-service-area-bellagio',
    focus: '78% 50%',
  },
  {
    id: 'pisa',
    slug: { en: 'pisa', it: 'pisa' },
    name: { en: 'Pisa', it: 'Pisa' },
    altKey: 'pisa-service-area-leaning-tower',
    photo: 'pisa-service-area-leaning-tower',
    focus: '78% 50%',
  },
  {
    id: 'bologna',
    slug: { en: 'bologna', it: 'bologna' },
    name: { en: 'Bologna', it: 'Bologna' },
    altKey: 'bologna-service-area-two-towers',
    photo: 'bologna-service-area-two-towers',
    focus: '77% 50%',
  },
  {
    id: 'verona',
    slug: { en: 'verona', it: 'verona' },
    name: { en: 'Verona', it: 'Verona' },
    altKey: 'verona-service-area-arena',
    photo: 'verona-service-area-arena',
    focus: '55% 50%',
  },
];

// Areas that already have a city page must link to exactly that page.
for (const area of serviceAreas) {
  const city = cities.find((c) => c.id === area.id);
  if (city && (city.slug.en !== area.slug.en || city.slug.it !== area.slug.it)) {
    throw new Error(`service-areas.ts: slug for "${area.id}" differs from cities.ts`);
  }
}

export function areaPath(area: ServiceArea, lang: Lang): string {
  return `${routes.locations[lang]}${area.slug[lang]}/`;
}

/** True when the location page is built (it may still be a noindex stub). */
export function areaPageExists(area: ServiceArea): boolean {
  return cities.some((c) => c.id === area.id);
}
