import type { Lang } from './i18n';
import type { IconName } from './icons';

/**
 * The one fleet, shared by every page: the homepage "Vehicle types" section,
 * the fleet sections of the location pages (Rome, Milan), the vehicle choice
 * in the contact form and in the location pages' booking forms, and the
 * ?vehicle= pre-selection. Premium and luxury chauffeur cars only (owner
 * decision, 24 Nov 2026): Mercedes-Benz E-Class, S-Class and V-Class, BMW
 * 5 Series and 7 Series. Add or remove a car here and every page follows.
 *
 * Capacity (owner's figures, 25-26 Dec 2026, V-Class included) is in
 * `capacity`: the one source for the capacity table (CapacityTable.tsx) and
 * every fleet card's spec chips. A car without confirmed figures has no
 * `capacity` and shows [[VEHICLE:{id}-capacity]]; a missing hand-bag count is
 * `handBags: null` and shows [[VEHICLE:{id}-hand-bags]]. Never a guess.
 *
 * No prices: prices are intentionally not shown on the site (owner decision,
 * 25 Dec 2026; see docs/PLACEHOLDERS.md).
 * Each car is "or similar": the model class is promised, not a specific car.
 */

export type FleetCategory = 'individual' | 'groups' | 'events';

/** Tab order and labels. A tab with no vehicles is not rendered. */
export const fleetCategories: { id: FleetCategory; label: Record<Lang, string> }[] = [
  { id: 'individual', label: { en: 'Individual travel', it: 'Viaggi individuali' } },
  { id: 'groups', label: { en: 'Small groups', it: 'Piccoli gruppi' } },
  { id: 'events', label: { en: 'Events', it: 'Eventi' } },
];

/** The class pill in the capacity table: Business, First Class or Luxury Van. */
export type VehicleClass = 'business' | 'first' | 'van';

export const vehicleClassLabel: Record<VehicleClass, Record<Lang, string>> = {
  business: { en: 'Business', it: 'Business' },
  first: { en: 'First Class', it: 'First Class' },
  van: { en: 'Luxury Van', it: 'Van di lusso' },
};

/**
 * Confirmed capacity. `table` strings are the capacity table's cells (the
 * asterisk points at its footnote); `short` strings are the fleet cards'
 * spec chips.
 */
export interface Capacity {
  cls: VehicleClass;
  passengers: { table: Record<Lang, string>; short: Record<Lang, string> };
  suitcases: Record<Lang, string>;
  /** null until the owner gives the count: shows [[VEHICLE:{id}-hand-bags]]. */
  handBags: { table: Record<Lang, string>; short: Record<Lang, string> } | null;
}

const STANDARD_SALOON_BAGS = {
  table: { en: '2 carry-on bags', it: '2 bagagli a mano' },
  short: { en: '2 carry-on', it: '2 a mano' },
};

export interface Vehicle {
  /** Stable id: the ?vehicle= value on the booking link and the placeholder prefix. */
  id: string;
  /** Display name per language (Mercedes calls it "Classe S" in Italy). */
  name: Record<Lang, string>;
  /** Class shown above the name on location-page cards. */
  tier: Record<Lang, string>;
  /** Stored in the quote request and shown in the email alert. One language, so alerts read the same. */
  formValue: string;
  /** Booking button label. */
  cta: Record<Lang, string>;
  categories: FleetCategory[];
  description: Record<Lang, string>;
  bestFor: Record<Lang, string>;
  /** Short "best for" tags for the location-page cards. */
  bestTags: Record<Lang, string[]>;
  /** Standard passengers: prefilled in the quote form by the "Book" buttons. null until confirmed. */
  passengers: number | null;
  /** Confirmed capacity; absent until the owner supplies the figures. */
  capacity?: Capacity;
  /**
   * Photo: file name in src/assets/ (no extension) once it exists. Until then
   * the slide shows a placeholder. `altKey` is the row in
   * content/image-alt-text.md, already written so the photo can be briefed to match.
   */
  photo?: string;
  altKey: string;
}

export const fleet: Vehicle[] = [
  {
    id: 'e-class',
    name: { en: 'Mercedes-Benz E-Class', it: 'Mercedes-Benz Classe E' },
    tier: { en: 'Business saloon', it: 'Berlina business' },
    formValue: 'Mercedes-Benz E-Class (or similar)',
    cta: { en: 'Book the E-Class', it: 'Prenotate la Classe E' },
    categories: ['individual', 'groups', 'events'],
    description: {
      en: 'The all-rounder of our premium fleet. Comfortable for three hours on the autostrada, discreet outside a hotel or a client’s office, and with a boot that takes proper holiday luggage.',
      it: 'La più versatile della nostra flotta premium. Comoda per tre ore di autostrada, discreta davanti a un hotel o all’ufficio di un cliente, con un bagagliaio che accoglie le valigie di una vacanza vera.',
    },
    bestFor: {
      en: 'Airport transfers, city-to-city runs, couples and small families',
      it: 'Transfer aeroportuali, tratte fra città, coppie e piccole famiglie',
    },
    bestTags: { en: ['Airport', 'City', 'Business'], it: ['Aeroporto', 'Città', 'Lavoro'] },
    passengers: 3,
    capacity: {
      cls: 'business',
      passengers: { table: { en: '3 (4 max*)', it: '3 (4 max*)' }, short: { en: '3 (4 max)', it: '3 (4 max)' } },
      suitcases: { en: '2', it: '2' },
      handBags: STANDARD_SALOON_BAGS,
    },
    altKey: 'mercedes-e-class-chauffeur-car',
    photo: 'mercedes-e-class-chauffeur-car',
  },
  {
    id: '5-series',
    name: { en: 'BMW 5 Series', it: 'BMW Serie 5' },
    tier: { en: 'Business saloon', it: 'Berlina business' },
    formValue: 'BMW 5 Series (or similar)',
    cta: { en: 'Book the 5 Series', it: 'Prenotate la Serie 5' },
    categories: ['individual', 'groups'],
    description: {
      en: 'A business saloon with a calm, composed ride and a cabin that stays quiet at motorway speed. A strong pick for the longer runs, like Milan to the lakes or Rome to Florence.',
      it: 'Una berlina business dalla guida composta, con un abitacolo che resta silenzioso anche in autostrada. Ideale per le tratte lunghe, come Milano verso i laghi o Roma–Firenze.',
    },
    bestFor: {
      en: 'Business travel and longer journeys between cities',
      it: 'Trasferte di lavoro e lunghe percorrenze fra città',
    },
    bestTags: { en: ['Business', 'Long distance'], it: ['Lavoro', 'Lunghe tratte'] },
    passengers: 3,
    capacity: {
      cls: 'business',
      passengers: { table: { en: '3 (4 max*)', it: '3 (4 max*)' }, short: { en: '3 (4 max)', it: '3 (4 max)' } },
      suitcases: { en: '2', it: '2' },
      handBags: STANDARD_SALOON_BAGS,
    },
    altKey: 'bmw-5-series-chauffeur-car',
    photo: 'bmw-5-series-chauffeur-car',
  },
  {
    id: 's-class',
    name: { en: 'Mercedes-Benz S-Class', it: 'Mercedes-Benz Classe S' },
    tier: { en: 'First-class saloon', it: 'Berlina di rappresentanza' },
    formValue: 'Mercedes-Benz S-Class (or similar)',
    cta: { en: 'Book the S-Class', it: 'Prenotate la Classe S' },
    categories: ['individual', 'events'],
    description: {
      en: 'Our flagship saloon: a quiet, spacious rear cabin made for working, resting or simply watching Italy go by. It is the car we send when the journey should feel like part of the stay.',
      it: 'La nostra ammiraglia: un abitacolo posteriore silenzioso e spazioso, fatto per lavorare, riposare o guardare l’Italia scorrere dal finestrino. È l’auto che mandiamo quando anche il viaggio deve far parte del soggiorno.',
    },
    bestFor: {
      en: 'VIP guests, senior executives, weddings and long-haul arrivals',
      it: 'Ospiti VIP, dirigenti, matrimoni e arrivi da voli intercontinentali',
    },
    bestTags: { en: ['VIP', 'Executives', 'Weddings'], it: ['VIP', 'Dirigenti', 'Matrimoni'] },
    passengers: 3,
    capacity: {
      cls: 'first',
      passengers: {
        table: { en: '3 (2 with center console)', it: '3 (2 con bracciolo centrale)' },
        short: { en: '3 (2 with console)', it: '3 (2 con bracciolo)' },
      },
      suitcases: { en: '2', it: '2' },
      handBags: STANDARD_SALOON_BAGS,
    },
    altKey: 'mercedes-s-class-chauffeur-car',
    photo: 'mercedes-s-class-chauffeur-car',
  },
  {
    id: '7-series',
    name: { en: 'BMW 7 Series', it: 'BMW Serie 7' },
    tier: { en: 'First-class saloon', it: 'Berlina di rappresentanza' },
    formValue: 'BMW 7 Series (or similar)',
    cta: { en: 'Book the 7 Series', it: 'Prenotate la Serie 7' },
    categories: ['individual', 'events'],
    description: {
      en: 'A first-class saloon with generous rear legroom and a hushed cabin, for the guest who wants to arrive rested. Equally at home at a gala dinner or after an overnight flight.',
      it: 'Una berlina di rappresentanza con ampio spazio per le gambe dietro e un abitacolo ovattato, per l’ospite che vuole arrivare riposato. A suo agio a una cena di gala come dopo un volo notturno.',
    },
    bestFor: {
      en: 'Executives, special occasions and long-haul arrivals',
      it: 'Dirigenti, occasioni speciali e arrivi da voli intercontinentali',
    },
    bestTags: { en: ['Executives', 'Events', 'Long-haul'], it: ['Dirigenti', 'Eventi', 'Voli lunghi'] },
    passengers: 3,
    capacity: {
      cls: 'first',
      passengers: {
        table: { en: '3 (2 with center console)', it: '3 (2 con bracciolo centrale)' },
        short: { en: '3 (2 with console)', it: '3 (2 con bracciolo)' },
      },
      suitcases: { en: '2 (up to 3)', it: '2 (fino a 3)' },
      handBags: STANDARD_SALOON_BAGS,
    },
    altKey: 'bmw-7-series-chauffeur-car',
    photo: 'bmw-7-series-chauffeur-car',
  },
  {
    id: 'v-class',
    name: { en: 'Mercedes-Benz V-Class', it: 'Mercedes-Benz Classe V' },
    tier: { en: 'Luxury van', it: 'Van di lusso' },
    formValue: 'Mercedes-Benz V-Class (or similar)',
    cta: { en: 'Book the V-Class', it: 'Prenotate la Classe V' },
    categories: ['groups', 'events'],
    description: {
      en: 'A premium people carrier with facing seats and room for everyone’s luggage, so families and small groups travel together in one car instead of two. A favourite for ski trips, outlet days and Fashion Week teams.',
      it: 'Un van premium con sedili contrapposti e spazio per i bagagli di tutti, così famiglie e piccoli gruppi viaggiano insieme in un’auto sola invece che in due. Il preferito per la neve, le giornate agli outlet e i team della Fashion Week.',
    },
    bestFor: {
      en: 'Families, small groups, events and lots of luggage',
      it: 'Famiglie, piccoli gruppi, eventi e tanti bagagli',
    },
    bestTags: { en: ['Families', 'Groups', 'Events'], it: ['Famiglie', 'Gruppi', 'Eventi'] },
    // Owner's figures: 7 passengers (25 Dec 2026); up to 7 large suitcases
    // and 2 carry-on bags, the same as the saloons (26 Dec 2026).
    // No quote-form prefill: a V-Class party can be anything from 4 to 7.
    passengers: null,
    capacity: {
      cls: 'van',
      passengers: { table: { en: '7', it: '7' }, short: { en: '7', it: '7' } },
      suitcases: { en: 'Up to 7', it: 'Fino a 7' },
      handBags: STANDARD_SALOON_BAGS,
    },
    altKey: 'mercedes-v-class-chauffeur-car',
    photo: 'mercedes-v-class-chauffeur-car',
  },
];

/** Placeholder ids, shared by EN and IT (see docs/PLACEHOLDERS.md). */
export const vehiclePlaceholderIds = (v: Vehicle) => ({
  img: `vehicle-${v.id}`,
  capacity: `${v.id}-capacity`,
  handBags: `${v.id}-hand-bags`,
});

export function vehicleById(id: string): Vehicle | undefined {
  return fleet.find((v) => v.id === id);
}

/**
 * One spec chip on a fleet card: icon, its spoken label and the value shown.
 * `placeholder` (a VEHICLE id) replaces the value while the figure is missing.
 */
export interface CapacitySpec {
  icon: IconName;
  label: string;
  value: string;
  placeholder?: string;
}

const specLabels: Record<Lang, { passengers: string; suitcases: string; handBags: string }> = {
  en: { passengers: 'Passengers', suitcases: 'Large suitcases', handBags: 'Hand bags' },
  it: { passengers: 'Passeggeri', suitcases: 'Valigie grandi', handBags: 'Bagagli a mano' },
};

/**
 * The spec chips every fleet card shows (passengers, suitcases, hand bags),
 * read from `capacity` so they always match the capacity table. null when the
 * car has no confirmed figures: the card shows its capacity placeholder.
 */
export function capacitySpecs(v: Vehicle, lang: Lang): CapacitySpec[] | null {
  const cap = v.capacity;
  if (!cap) return null;
  const l = specLabels[lang];
  return [
    { icon: 'users', label: l.passengers, value: cap.passengers.short[lang] },
    { icon: 'luggage', label: l.suitcases, value: cap.suitcases[lang] },
    cap.handBags
      ? { icon: 'briefcase', label: l.handBags, value: cap.handBags.short[lang] }
      : { icon: 'briefcase', label: l.handBags, value: '', placeholder: `${v.id}-hand-bags` },
  ];
}
