/**
 * The Naples location page (/en/locations/naples/, /it/localita/napoli/):
 * its shared, language-neutral facts and its copy in both languages.
 *
 * Page id `loc-naples` (docs/seo-site-expansion-playbook.md §2.3). Copy from
 * the owner's files naples-page-content-en.md / -it.md (approved 15 Dec 2026),
 * word for word, with one rule applied over them: no "NCC" anywhere (standing
 * owner rule, no licence claims). The Italian title, H1, description and
 * og:title say "autista privato a Napoli" instead of "NCC Napoli".
 *
 * The page's idea: "Naples is the gateway to the whole Bay." Guests land,
 * arrive by train or step off a ship here, then go on to Pompeii, Sorrento,
 * the Amalfi Coast or a ferry to Capri.
 *
 * Owner decisions (15 Dec 2026): a real map of the port area (section 16;
 * drawn with Leaflet + OpenStreetMap like the Venice and contact maps: no
 * key, no cookies, loaded only near the viewport), Salerno Airport shown,
 * Pompeii + Vesuvius sold as a transfer with waiting time, not a tour.
 *
 * Distances and drive times are approximate road figures from Piazza
 * Municipio, outside rush hour ([[VERIFY:loc-naples-distances]]). Prices are
 * placeholders until the owner sets them; none is invented. We never run or
 * sell ferries or tickets: we drive to and from the piers.
 *
 * Italian register: "voi". `it` is typed as `typeof en`, so a key missing
 * from either language fails the build.
 */
import type { Lang } from './i18n';
import type { IconName } from './icons';

type L = Record<Lang, string>;

export const NAPLES_ID = 'loc-naples';

/** The hero photo (src/assets/locations/), alt text in content/image-alt-text.md. */
export const NAPLES_HERO_PHOTO = 'naples-private-transfer-vesuvius';

// ---------------------------------------------------------------------------
// Hub switcher: Airport / Train / Port. Fares: PLACEHOLDER(PRICE:loc-naples-{id}-sedan).

export type HubGroup = 'air' | 'rail' | 'sea';

export interface NaplesHub {
  id: string;
  group: HubGroup;
  /** Short badge: an IATA code or a word. */
  code: string;
  icon: IconName;
  name: L;
  body: L;
  /** "Where your driver waits". May contain a [[VERIFY]] marker. */
  waits: L;
  tips: Record<Lang, string[]>;
  /** "7 km · ~20 min" (the distance chips). */
  facts: L;
  /** What the "Book" button puts in the pickup field. */
  pickup: L;
  priceNote: string;
}

export const naplesHubs: NaplesHub[] = [
  {
    id: 'nap',
    group: 'air',
    code: 'NAP',
    icon: 'plane',
    name: { en: 'Naples International Airport Capodichino (NAP)', it: 'Aeroporto Internazionale di Napoli Capodichino (NAP)' },
    body: {
      en: 'The main airport for Naples, the Amalfi Coast and Sorrento, only 7 km from the centre. Your driver waits in arrivals with a name sign and tracks your flight, so a delay doesn’t cost you anything extra.',
      it: 'Lo scalo principale per Napoli, la Costiera Amalfitana e Sorrento, a soli 7 km dal centro. L’autista vi aspetta agli arrivi con un cartello col vostro nome e segue il volo: un ritardo non vi costa nulla in più.',
    },
    waits: {
      en: 'Arrivals hall, by the exit [[VERIFY:loc-naples-nap-meeting | exact meeting point]]',
      it: 'Sala arrivi, vicino all’uscita [[VERIFY:loc-naples-nap-meeting]]',
    },
    tips: {
      en: ['Go straight to Positano or Sorrento without stopping in the city', 'Child seats on request'],
      it: ['Andate direttamente a Positano o Sorrento senza passare dalla città', 'Seggiolini per bambini su richiesta'],
    },
    facts: { en: '7 km · ~20 min', it: '7 km · ~20 min' },
    pickup: { en: 'Naples Airport (NAP)', it: 'Aeroporto di Napoli (NAP)' },
    priceNote: 'NAP to centre, E-Class',
  },
  {
    id: 'qsr',
    group: 'air',
    code: 'QSR',
    icon: 'plane-landing',
    name: { en: 'Salerno Costa d’Amalfi Airport (QSR)', it: 'Aeroporto di Salerno Costa d’Amalfi (QSR)' },
    body: {
      en: 'The closest airport to the eastern Amalfi Coast. Handy for Amalfi, Ravello and Maiori, and about an hour from Naples.',
      it: 'L’aeroporto più vicino alla Costiera orientale. Comodo per Amalfi, Ravello e Maiori, a circa un’ora da Napoli.',
    },
    waits: { en: 'Arrivals exit', it: 'Uscita arrivi' },
    tips: {
      en: ['Fewer flights than Naples, so check your schedule', 'Ideal for a split stay, coast first, Naples after'],
      it: ['Meno voli rispetto a Napoli, controllate gli orari', 'Ideale per un soggiorno diviso, prima la Costiera e poi Napoli'],
    },
    facts: { en: '75 km · ~1 h', it: '75 km · ~1 h' },
    pickup: { en: 'Salerno Airport (QSR)', it: 'Aeroporto di Salerno (QSR)' },
    priceNote: 'QSR to Naples, E-Class',
  },
  {
    id: 'fco',
    group: 'air',
    code: 'FCO',
    icon: 'plane',
    name: { en: 'Rome Fiumicino Airport (FCO)', it: 'Aeroporto di Roma Fiumicino (FCO)' },
    body: {
      en: 'Many long-haul flights land in Rome. Instead of a train change and luggage on the platform, we drive you door to door down the A1.',
      it: 'Molti voli intercontinentali atterrano a Roma. Invece di cambiare treno con le valigie, vi portiamo da porta a porta lungo l’A1.',
    },
    waits: { en: 'Arrivals, Terminal 1 or 3', it: 'Arrivi, Terminal 1 o 3' },
    tips: {
      en: ['A comfort stop on the way is included on request', 'Book the V-Class for groups with big cases'],
      it: ['Sosta lungo il tragitto su richiesta', 'Scegliete la Classe V per gruppi con bagagli grandi'],
    },
    facts: { en: '235 km · ~2 h 45', it: '235 km · ~2 h 45' },
    pickup: { en: 'Rome Fiumicino Airport (FCO)', it: 'Aeroporto di Roma Fiumicino (FCO)' },
    priceNote: 'FCO to Naples, E-Class',
  },
  {
    id: 'centrale',
    group: 'rail',
    code: 'NA C.LE',
    icon: 'train',
    name: { en: 'Napoli Centrale / Piazza Garibaldi', it: 'Napoli Centrale / Piazza Garibaldi' },
    body: {
      en: 'High-speed trains from Rome, Florence and Milan arrive here. We meet you at the head of the platform and walk you past the busy square to the car.',
      it: 'Qui arrivano i treni veloci da Roma, Firenze e Milano. Vi aspettiamo in testa al binario e vi accompagniamo all’auto, lontano dalla confusione della piazza.',
    },
    waits: { en: 'Head of your platform with a name sign', it: 'In testa al binario con cartello nominativo' },
    tips: {
      en: ['Skip the taxi queue in Piazza Garibaldi', 'Connect straight to Sorrento or the coast'],
      it: ['Evitate la coda dei taxi in Piazza Garibaldi', 'Proseguite subito per Sorrento o la Costiera'],
    },
    facts: { en: '3 km · ~10 min to the centre', it: '3 km · ~10 min dal centro' },
    pickup: { en: 'Napoli Centrale station', it: 'Stazione Napoli Centrale' },
    priceNote: 'Centrale to hotel',
  },
  {
    id: 'afragola',
    group: 'rail',
    code: 'AFR',
    icon: 'train',
    name: { en: 'Napoli Afragola (high-speed)', it: 'Napoli Afragola (alta velocità)' },
    body: {
      en: 'Some fast trains stop at Afragola, north of the city, and not at Centrale. Check your ticket. If it says Afragola, we meet you there. [[VERIFY:loc-naples-afragola]]',
      it: 'Alcuni treni veloci fermano solo ad Afragola, a nord della città. Controllate il biglietto: se c’è scritto Afragola, vi aspettiamo lì. [[VERIFY:loc-naples-afragola]]',
    },
    waits: { en: 'Main hall exit', it: 'Uscita dell’atrio principale' },
    tips: {
      en: ['Good for going straight to Caserta or the A1', 'Easy road access, no city traffic'],
      it: ['Comoda per Caserta o l’A1', 'Accesso stradale facile, niente traffico cittadino'],
    },
    facts: { en: '15 km · ~25 min to the centre', it: '15 km · ~25 min dal centro' },
    pickup: { en: 'Napoli Afragola station', it: 'Stazione Napoli Afragola' },
    priceNote: 'Afragola to centre',
  },
  {
    id: 'cruise',
    group: 'sea',
    code: 'PORT',
    icon: 'ship',
    name: { en: 'Stazione Marittima (cruise terminal)', it: 'Stazione Marittima (terminal crociere)' },
    body: {
      en: 'Cruise ships berth at the Stazione Marittima, right by Piazza Municipio. We meet you outside the terminal for a city tour, a Pompeii day or a run to the Amalfi Coast, and get you back before all-aboard with time to spare.',
      it: 'Le navi da crociera attraccano alla Stazione Marittima, accanto a Piazza Municipio. Vi aspettiamo fuori dal terminal per un giro in città, una giornata a Pompei o un transfer in Costiera, e vi riportiamo a bordo con largo anticipo.',
    },
    waits: {
      en: 'Terminal exit [[VERIFY:loc-naples-cruise-meeting]]',
      it: 'Uscita del terminal [[VERIFY:loc-naples-cruise-meeting]]',
    },
    tips: {
      en: ['Tell us your ship and all-aboard time', 'Pompeii + Vesuvius fits a full port day'],
      it: ['Comunicateci nave e orario di imbarco', 'Pompei + Vesuvio stanno in una giornata in porto'],
    },
    facts: { en: '0.5 km to Municipio', it: '0,5 km da Municipio' },
    pickup: { en: 'Naples cruise terminal (Stazione Marittima)', it: 'Terminal crociere di Napoli (Stazione Marittima)' },
    priceNote: 'cruise port to Pompeii',
  },
  {
    id: 'beverello',
    group: 'sea',
    code: 'BEV',
    icon: 'anchor',
    name: { en: 'Molo Beverello (fast ferries)', it: 'Molo Beverello (aliscafi)' },
    body: {
      en: 'Hydrofoils and fast ferries to Capri, Ischia, Procida and Sorrento leave from Molo Beverello. We drop you as close to the ticket booths as traffic allows.',
      it: 'Da Molo Beverello partono aliscafi e traghetti veloci per Capri, Ischia, Procida e Sorrento. Vi lasciamo il più vicino possibile alle biglietterie.',
    },
    waits: { en: 'Via Acton / Molo Beverello drop-off area', it: 'Area di sosta Via Acton / Molo Beverello' },
    tips: {
      en: ['Allow 30 minutes for tickets and boarding in summer', 'We can collect you on your return ferry'],
      it: ['In estate calcolate 30 minuti per biglietti e imbarco', 'Possiamo riprendervi al ritorno'],
    },
    facts: { en: '7 km from NAP · ~25 min', it: '7 km da NAP · ~25 min' },
    pickup: { en: 'Molo Beverello, Naples', it: 'Molo Beverello, Napoli' },
    priceNote: 'NAP to Molo Beverello',
  },
  {
    id: 'portadimassa',
    group: 'sea',
    code: 'P. MASSA',
    icon: 'ship',
    name: { en: 'Calata Porta di Massa (slower and car ferries)', it: 'Calata Porta di Massa (traghetti lenti e con auto)' },
    body: {
      en: 'The slower ferries, and the ones that carry cars, use Porta di Massa, a short walk east of Beverello. Many travellers go to the wrong pier, so check your ticket.',
      it: 'I traghetti più lenti e quelli che trasportano auto partono da Porta di Massa, a pochi minuti a piedi a est del Beverello. Molti viaggiatori sbagliano molo: controllate il biglietto.',
    },
    waits: { en: 'Porta di Massa terminal entrance', it: 'Ingresso del terminal di Porta di Massa' },
    tips: {
      en: ['Cheaper, slower crossings to Capri, Ischia and Procida', 'We confirm the pier with you the day before'],
      it: ['Traversate più lente ed economiche per Capri, Ischia e Procida', 'Vi confermiamo il molo il giorno prima'],
    },
    facts: { en: '1 km from Beverello', it: '1 km dal Beverello' },
    pickup: { en: 'Calata Porta di Massa, Naples', it: 'Calata Porta di Massa, Napoli' },
    priceNote: 'NAP to Porta di Massa',
  },
];

// ---------------------------------------------------------------------------
// Fleet comparison table. Capacities and "best for" are the copy file's,
// all under [[VEHICLE:fleet-capacity]] until confirmed per car.

export const naplesFleet: { id: string; pax: L; bags: L; bestFor: L }[] = [
  { id: 'e-class', pax: { en: 'up to 3', it: 'fino a 3' }, bags: { en: '2 large + 2 small', it: '2 grandi + 2 piccoli' }, bestFor: { en: 'Airport runs and couples', it: 'Transfer aeroporto e coppie' } },
  { id: '5-series', pax: { en: 'up to 3', it: 'fino a 3' }, bags: { en: '2 large + 2 small', it: '2 grandi + 2 piccoli' }, bestFor: { en: 'Business trips and city transfers', it: 'Viaggi di lavoro e transfer in città' } },
  { id: 's-class', pax: { en: 'up to 3', it: 'fino a 3' }, bags: { en: '2 large + 2 small', it: '2 grandi + 2 piccoli' }, bestFor: { en: 'VIP arrivals and special occasions', it: 'Arrivi VIP e occasioni speciali' } },
  { id: '7-series', pax: { en: 'up to 3', it: 'fino a 3' }, bags: { en: '2 large + 2 small', it: '2 grandi + 2 piccoli' }, bestFor: { en: 'Executive travel in full comfort', it: 'Viaggi executive in pieno comfort' } },
  { id: 'v-class', pax: { en: 'up to 7', it: 'fino a 7' }, bags: { en: '6 large + carry-ons', it: '6 grandi + bagagli a mano' }, bestFor: { en: 'Families, groups and the Amalfi Coast with luggage', it: 'Famiglie, gruppi e Costiera con valigie' } },
];

// ---------------------------------------------------------------------------
// Top destinations (bento grid). No pages yet, so href="#": TODO-LINKS.md.
// Photos: PLACEHOLDER(IMG:loc-naples-dest-{id}); `altKey` = file name and row
// in content/image-alt-text.md. Drop-offs: [[VERIFY:loc-naples-dropoffs]].

export interface NaplesDestination {
  id: string;
  name: L;
  line: L;
  area: L;
  ticket: 'free' | 'ticketed' | 'mixed';
  ticketLabel: L;
  dropoff: L;
  altKey: string;
}

export const naplesDestinations: NaplesDestination[] = [
  {
    id: 'spaccanapoli',
    name: { en: 'Centro Storico & Spaccanapoli', it: 'Centro Storico e Spaccanapoli' },
    line: {
      en: 'The long straight street that splits the old town in two, lined with churches, workshops and pizzerias. Detour along San Gregorio Armeno for the nativity-figure makers.',
      it: 'La lunga strada dritta che taglia in due la città antica, tra chiese, botteghe e pizzerie. Deviate per San Gregorio Armeno, la via dei presepi.',
    },
    area: { en: 'Centro Storico', it: 'Centro Storico' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    dropoff: { en: 'Piazza del Gesù Nuovo edge (ZTL)', it: 'bordo ZTL di Piazza del Gesù Nuovo' },
    altKey: 'naples-spaccanapoli-street',
  },
  {
    id: 'plebiscito',
    name: { en: 'Piazza del Plebiscito & Royal Palace', it: 'Piazza del Plebiscito e Palazzo Reale' },
    line: {
      en: 'Naples’ grandest square, with the Royal Palace on one side and the colonnade of San Francesco di Paola on the other.',
      it: 'La piazza più grandiosa di Napoli, con il Palazzo Reale da un lato e il colonnato di San Francesco di Paola dall’altro.',
    },
    area: { en: 'San Ferdinando', it: 'San Ferdinando' },
    ticket: 'mixed',
    ticketLabel: { en: 'Free square / Ticketed palace', it: 'Piazza gratis / Palazzo a pagamento' },
    dropoff: { en: 'Via Cesario Console', it: 'Via Cesario Console' },
    altKey: 'naples-piazza-plebiscito-royal-palace',
  },
  {
    id: 'castel-dell-ovo',
    name: { en: 'Castel dell’Ovo, Santa Lucia & Lungomare Caracciolo', it: 'Castel dell’Ovo, Santa Lucia e Lungomare Caracciolo' },
    line: {
      en: 'A seaside castle on its own islet and the long promenade towards Mergellina. Best at sunset.',
      it: 'Un castello sul mare, su un isolotto tutto suo, e la lunga passeggiata verso Mergellina. Il momento migliore è il tramonto.',
    },
    area: { en: 'Santa Lucia', it: 'Santa Lucia' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    dropoff: { en: 'Via Partenope', it: 'Via Partenope' },
    altKey: 'naples-castel-dell-ovo-lungomare',
  },
  {
    id: 'castel-nuovo',
    name: { en: 'Castel Nuovo (Maschio Angioino) & Piazza Municipio', it: 'Castel Nuovo (Maschio Angioino) e Piazza Municipio' },
    line: {
      en: 'The five-towered castle facing the port, a two-minute walk from the cruise terminal.',
      it: 'Il castello dalle torri merlate davanti al porto, a due minuti a piedi dal terminal crociere.',
    },
    area: { en: 'Municipio', it: 'Municipio' },
    ticket: 'ticketed',
    ticketLabel: { en: 'Ticketed', it: 'A pagamento' },
    dropoff: { en: 'Piazza Municipio', it: 'Piazza Municipio' },
    altKey: 'naples-castel-nuovo-maschio-angioino',
  },
  {
    id: 'mann',
    name: { en: 'Naples National Archaeological Museum (MANN)', it: 'Museo Archeologico Nazionale di Napoli (MANN)' },
    line: {
      en: 'Where most of the finest finds from Pompeii and Herculaneum are kept. Visit before or after Pompeii and the ruins make much more sense.',
      it: 'Qui sono conservati i reperti più belli di Pompei ed Ercolano. Visitatelo prima o dopo gli scavi e tutto avrà più senso.',
    },
    area: { en: 'Museo', it: 'Museo' },
    ticket: 'ticketed',
    ticketLabel: { en: 'Ticketed', it: 'A pagamento' },
    dropoff: { en: 'Piazza Museo', it: 'Piazza Museo' },
    altKey: 'naples-national-archaeological-museum',
  },
  {
    id: 'duomo',
    name: { en: 'Naples Cathedral (Duomo di San Gennaro)', it: 'Duomo di Napoli (San Gennaro)' },
    line: {
      en: 'Home of the chapel of San Gennaro, the city’s patron saint, and a mix of Gothic and Baroque.',
      it: 'Custodisce la cappella di San Gennaro, patrono della città, tra gotico e barocco.',
    },
    area: { en: 'Centro Storico', it: 'Centro Storico' },
    ticket: 'mixed',
    ticketLabel: { en: 'Free church / Ticketed treasury', it: 'Chiesa gratis / Tesoro a pagamento' },
    dropoff: { en: 'Via Duomo', it: 'Via Duomo' },
    altKey: 'naples-cathedral-san-gennaro',
  },
  {
    id: 'galleria-toledo',
    name: { en: 'Galleria Umberto I & Via Toledo', it: 'Galleria Umberto I e Via Toledo' },
    line: {
      en: 'A glass-domed 19th-century arcade and the city’s main shopping street right beside it.',
      it: 'La galleria ottocentesca con la cupola di vetro e, accanto, la via dello shopping per eccellenza.',
    },
    area: { en: 'Toledo', it: 'Toledo' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    dropoff: { en: 'Via San Carlo', it: 'Via San Carlo' },
    altKey: 'naples-galleria-umberto-via-toledo',
  },
  {
    id: 'gesu-santa-chiara',
    name: { en: 'Piazza del Gesù Nuovo & Santa Chiara', it: 'Piazza del Gesù Nuovo e Santa Chiara' },
    line: {
      en: 'The diamond-stone facade of Gesù Nuovo and, across the road, the majolica-tiled cloister of Santa Chiara.',
      it: 'La facciata a punta di diamante del Gesù Nuovo e, di fronte, il chiostro maiolicato di Santa Chiara.',
    },
    area: { en: 'Centro Storico', it: 'Centro Storico' },
    ticket: 'mixed',
    ticketLabel: { en: 'Free square / Ticketed cloister', it: 'Piazza gratis / Chiostro a pagamento' },
    dropoff: { en: 'Via Monteoliveto', it: 'Via Monteoliveto' },
    altKey: 'naples-santa-chiara-majolica-cloister',
  },
  {
    id: 'quartieri-spagnoli',
    name: { en: 'Quartieri Spagnoli', it: 'Quartieri Spagnoli' },
    line: {
      en: 'Steep, narrow streets full of washing lines, street murals and tiny trattorias, just above Via Toledo.',
      it: 'Vicoli ripidi e stretti, panni stesi, murales e piccole trattorie, appena sopra Via Toledo.',
    },
    area: { en: 'Quartieri Spagnoli', it: 'Quartieri Spagnoli' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    dropoff: { en: 'Via Toledo side', it: 'lato Via Toledo' },
    altKey: 'naples-quartieri-spagnoli-street',
  },
  {
    id: 'chiaia-posillipo',
    name: { en: 'Chiaia, Mergellina & Posillipo', it: 'Chiaia, Mergellina e Posillipo' },
    line: {
      en: 'Elegant shopping in Chiaia, the fishing harbour of Mergellina and the villa-lined Posillipo hill with views over the whole Bay.',
      it: 'Lo shopping elegante di Chiaia, il porticciolo di Mergellina e la collina di Posillipo con la vista su tutto il Golfo.',
    },
    area: { en: 'Chiaia · Posillipo', it: 'Chiaia · Posillipo' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    dropoff: { en: 'Piazza dei Martiri / Mergellina', it: 'Piazza dei Martiri / Mergellina' },
    altKey: 'naples-posillipo-bay-vesuvius-view',
  },
];

// ---------------------------------------------------------------------------
// Bay day trips (stepper) and one-way rides. Prices: PLACEHOLDER(PRICE:
// loc-naples-trip-{id}). Positano, Amalfi and Ravello link to the Amalfi
// Coast page.

export interface NaplesTrip {
  id: string;
  name: L;
  km: number;
  time: L;
  length: 'half' | 'full';
  line: L;
  dropoff: L;
  amalfi?: boolean;
}

export const naplesTrips: NaplesTrip[] = [
  {
    id: 'herculaneum',
    name: { en: 'Herculaneum', it: 'Ercolano' },
    km: 15,
    time: { en: '~25 min', it: '~25 min' },
    length: 'half',
    line: {
      en: 'Smaller than Pompeii and better preserved, with wooden beams still in place.',
      it: 'Più piccola di Pompei e meglio conservata, con le travi in legno ancora al loro posto.',
    },
    dropoff: { en: 'Herculaneum ruins (Ercolano Scavi)', it: 'Scavi di Ercolano' },
  },
  {
    id: 'pompeii',
    name: { en: 'Pompeii', it: 'Pompei' },
    km: 28,
    time: { en: '~35 min', it: '~35 min' },
    length: 'half',
    line: {
      en: 'The Roman town buried by Vesuvius in 79 AD. Allow at least three hours.',
      it: 'La città romana sepolta dal Vesuvio nel 79 d.C. Calcolate almeno tre ore.',
    },
    dropoff: { en: 'Pompeii Archaeological Park', it: 'Parco Archeologico di Pompei' },
  },
  {
    id: 'vesuvius',
    name: { en: 'Mount Vesuvius', it: 'Vesuvio' },
    km: 30,
    time: { en: '~50 min', it: '~50 min' },
    length: 'half',
    line: {
      en: 'We drive you up to the car park at about 1,000 m; the crater path is a 30-minute walk.',
      it: 'Vi portiamo al parcheggio a circa 1.000 m; il sentiero del cratere è a 30 minuti a piedi.',
    },
    dropoff: { en: 'Mount Vesuvius car park', it: 'Parcheggio del Vesuvio' },
  },
  {
    id: 'caserta',
    name: { en: 'Royal Palace of Caserta', it: 'Reggia di Caserta' },
    km: 35,
    time: { en: '~40 min', it: '~40 min' },
    length: 'half',
    line: {
      en: 'A royal palace bigger than Versailles, with 3 km of gardens and fountains.',
      it: 'Una reggia più grande di Versailles, con 3 km di giardini e fontane.',
    },
    dropoff: { en: 'Royal Palace of Caserta', it: 'Reggia di Caserta' },
  },
  {
    id: 'sorrento',
    name: { en: 'Sorrento', it: 'Sorrento' },
    km: 50,
    time: { en: '~1 h 10', it: '~1 h 10' },
    length: 'full',
    line: {
      en: 'Clifftop town of lemon groves and the classic view across the Bay.',
      it: 'Città sulla scogliera tra limoneti, con la vista classica sul Golfo.',
    },
    dropoff: { en: 'Sorrento', it: 'Sorrento' },
  },
  {
    id: 'positano',
    name: { en: 'Positano', it: 'Positano' },
    km: 60,
    time: { en: '~1 h 20', it: '~1 h 20' },
    length: 'full',
    line: {
      en: 'Pastel houses stacked down to the sea. See our Amalfi Coast page.',
      it: 'Case color pastello che scendono fino al mare. Vedete la pagina Costiera Amalfitana.',
    },
    dropoff: { en: 'Positano', it: 'Positano' },
    amalfi: true,
  },
  {
    id: 'amalfi',
    name: { en: 'Amalfi', it: 'Amalfi' },
    km: 70,
    time: { en: '~1 h 30', it: '~1 h 30' },
    length: 'full',
    line: {
      en: 'The old sea republic, its cathedral and the harbour.',
      it: 'L’antica repubblica marinara, il Duomo e il porto.',
    },
    dropoff: { en: 'Amalfi', it: 'Amalfi' },
    amalfi: true,
  },
  {
    id: 'ravello',
    name: { en: 'Ravello', it: 'Ravello' },
    km: 65,
    time: { en: '~1 h 25', it: '~1 h 25' },
    length: 'full',
    line: {
      en: 'Gardens and terraces high above the coast.',
      it: 'Giardini e terrazze sospesi sopra la costa.',
    },
    dropoff: { en: 'Ravello', it: 'Ravello' },
    amalfi: true,
  },
];

export const naplesOneWay: { id: string; name: L; km: number; time: L; cityLink?: 'rome' | 'florence' }[] = [
  { id: 'salerno', name: { en: 'Salerno', it: 'Salerno' }, km: 55, time: { en: '~50 min', it: '~50 min' } },
  { id: 'rome', name: { en: 'Rome', it: 'Roma' }, km: 225, time: { en: '~2 h 30', it: '~2 h 30' }, cityLink: 'rome' },
  { id: 'matera', name: { en: 'Matera', it: 'Matera' }, km: 260, time: { en: '~3 h', it: '~3 h' } },
  { id: 'bari', name: { en: 'Bari', it: 'Bari' }, km: 260, time: { en: '~3 h', it: '~3 h' } },
  { id: 'florence', name: { en: 'Florence', it: 'Firenze' }, km: 470, time: { en: '~4 h 45', it: '~4 h 45' }, cityLink: 'florence' },
];

// ---------------------------------------------------------------------------
// Weather: air high / low and sea, °C ([[VERIFY:loc-naples-climate]]).

export const naplesClimate: { high: number; low: number; sea: number }[] = [
  { high: 13, low: 5, sea: 15 },
  { high: 14, low: 5, sea: 14 },
  { high: 16, low: 7, sea: 14 },
  { high: 19, low: 10, sea: 15 },
  { high: 23, low: 13, sea: 18 },
  { high: 27, low: 17, sea: 22 },
  { high: 30, low: 20, sea: 25 },
  { high: 30, low: 20, sea: 26 },
  { high: 27, low: 17, sea: 24 },
  { high: 22, low: 13, sea: 21 },
  { high: 17, low: 9, sea: 18 },
  { high: 14, low: 6, sea: 16 },
];

/** Season flags under the chart: icon and the months they cover (0 = Jan). */
export const naplesSeasons: { id: string; icon: IconName; months: number[] }[] = [
  { id: 'ferry', icon: 'ship', months: [3, 4, 5, 6, 7, 8, 9] },
  { id: 'beach', icon: 'umbrella', months: [5, 6, 7, 8] },
  { id: 'nativity', icon: 'tree-pine', months: [10, 11, 0] },
  { id: 'food', icon: 'pizza', months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
];

// ---------------------------------------------------------------------------
// Hotels, grouped by area. Photos: PLACEHOLDER(IMG:loc-naples-hotel-{id}).

export const naplesHotelAreas: { id: string; name: L; hotels: { id: string; name: string; line: L; altKey: string }[] }[] = [
  {
    id: 'lungomare',
    name: { en: 'Lungomare / Santa Lucia', it: 'Lungomare / Santa Lucia' },
    hotels: [
      { id: 'vesuvio', name: 'Grand Hotel Vesuvio', line: { en: 'Historic seafront hotel facing Castel dell’Ovo.', it: 'Storico hotel sul mare, di fronte a Castel dell’Ovo.' }, altKey: 'naples-hotel-grand-hotel-vesuvio' },
      { id: 'santa-lucia', name: 'Grand Hotel Santa Lucia', line: { en: 'Classic hotel on Via Partenope with views over the little harbour.', it: 'Hotel classico su Via Partenope con vista sul porticciolo.' }, altKey: 'naples-hotel-grand-hotel-santa-lucia' },
      { id: 'excelsior', name: 'Eurostars Hotel Excelsior', line: { en: 'Belle-époque rooms on the waterfront, close to the Royal Palace.', it: 'Camere Belle Époque sul lungomare, vicino al Palazzo Reale.' }, altKey: 'naples-hotel-eurostars-excelsior' },
    ],
  },
  {
    id: 'port',
    name: { en: 'Port & Municipio', it: 'Porto e Municipio' },
    hotels: [
      { id: 'romeo', name: 'Romeo Napoli', line: { en: 'Design hotel facing the port, ideal for ferry and cruise days.', it: 'Hotel di design davanti al porto, ideale per giornate di traghetti e crociere.' }, altKey: 'naples-hotel-romeo' },
    ],
  },
  {
    id: 'chiaia',
    name: { en: 'Chiaia', it: 'Chiaia' },
    hotels: [
      { id: 'alabardieri', name: 'Palazzo Alabardieri', line: { en: 'Quiet palazzo hotel in the shopping streets near Piazza dei Martiri.', it: 'Palazzo tranquillo tra le vie dello shopping vicino a Piazza dei Martiri.' }, altKey: 'naples-hotel-palazzo-alabardieri' },
    ],
  },
  {
    id: 'centro',
    name: { en: 'Centro Storico', it: 'Centro Storico' },
    hotels: [
      { id: 'santa-chiara', name: 'Santa Chiara Boutique Hotel', line: { en: 'Small hotel in the old town. The car stops at the ZTL edge, a short walk away.', it: 'Piccolo hotel nel cuore antico. L’auto si ferma al limite della ZTL, a pochi passi.' }, altKey: 'naples-hotel-santa-chiara-boutique' },
    ],
  },
  {
    id: 'hill',
    name: { en: 'Corso Vittorio Emanuele (hill)', it: 'Corso Vittorio Emanuele (collina)' },
    hotels: [
      { id: 'san-francesco', name: 'Hotel San Francesco al Monte', line: { en: 'A former monastery on the hill with terraces over the Bay.', it: 'Ex convento sulla collina con terrazze sul Golfo.' }, altKey: 'naples-hotel-san-francesco-al-monte' },
    ],
  },
  {
    id: 'station',
    name: { en: 'Station / Piazza Garibaldi', it: 'Stazione / Piazza Garibaldi' },
    hotels: [
      { id: 'terminus', name: 'Starhotels Terminus', line: { en: 'Next to Napoli Centrale, practical for early trains.', it: 'Accanto a Napoli Centrale, pratico per i treni del mattino.' }, altKey: 'naples-hotel-starhotels-terminus' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Nearby: the Amalfi Coast and Rome have pages; the rest are href="#".

export const naplesNearby: { id: string; name: L; cityLink?: 'amalfi-coast' | 'rome' }[] = [
  { id: 'amalfi-coast', name: { en: 'Amalfi Coast', it: 'Costiera Amalfitana' }, cityLink: 'amalfi-coast' },
  { id: 'sorrento', name: { en: 'Sorrento', it: 'Sorrento' } },
  { id: 'pompeii', name: { en: 'Pompeii', it: 'Pompei' } },
  { id: 'salerno', name: { en: 'Salerno', it: 'Salerno' } },
  { id: 'caserta', name: { en: 'Caserta', it: 'Caserta' } },
  { id: 'rome', name: { en: 'Rome', it: 'Roma' }, cityLink: 'rome' },
];

export const naplesGuides: { id: string; title: L }[] = [
  { id: 'naples-to-pompeii', title: { en: 'Naples to Pompeii: car, train or tour?', it: 'Da Napoli a Pompei: auto, treno o tour?' } },
  { id: 'naples-airport-to-capri', title: { en: 'Naples airport to Capri: the easiest way via Molo Beverello', it: 'Dall’aeroporto di Napoli a Capri passando dal Molo Beverello' } },
  { id: 'pompeii-and-vesuvius-in-one-day', title: { en: 'Pompeii and Vesuvius in one day', it: 'Pompei e Vesuvio in un giorno' } },
];

// ---------------------------------------------------------------------------
// The port map (Leaflet). Coordinates are approximate, for orientation
// ([[VERIFY:loc-naples-port-map]]).

export const naplesPortMap = {
  center: { lat: 40.8395, lng: 14.2565 },
  zoom: { phone: 15, wide: 16 },
  places: [
    { id: 'beverello', main: true, lat: 40.8372, lng: 14.2547, name: { en: 'Molo Beverello: ferry drop-off and pickup', it: 'Molo Beverello: arrivo e partenza traghetti' } },
    { id: 'marittima', lat: 40.8404, lng: 14.2566, name: { en: 'Stazione Marittima (cruise terminal)', it: 'Stazione Marittima (terminal crociere)' } },
    { id: 'porta-di-massa', lat: 40.8437, lng: 14.2617, name: { en: 'Calata Porta di Massa', it: 'Calata Porta di Massa' } },
    { id: 'municipio', lat: 40.8394, lng: 14.2522, name: { en: 'Piazza Municipio', it: 'Piazza Municipio' } },
  ],
};

// ---------------------------------------------------------------------------
// Copy

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const en = {
  meta: {
    title: 'Naples Private Driver & Airport Transfers | Ciao Italian Taxi Service',
    description:
      'Private driver in Naples from Capodichino airport, Napoli Centrale and the cruise port to Pompeii, Sorrento, Amalfi and the Capri ferry. Mercedes & BMW.',
    ogTitle: 'Naples Private Driver, Airport & Cruise Port Transfers',
    ogDescription:
      'From Capodichino, Napoli Centrale or the cruise terminal to Pompeii, Sorrento, Positano and the Capri ferry, in a Mercedes or BMW.',
  },
  hero: {
    eyebrow: 'Naples · Campania · NAP · Napoli Centrale · Cruise port',
    h1: 'Naples Private Driver: Airport, Port and the Whole Bay',
    lead:
      'Naples is where most journeys around the Bay begin. You land at Capodichino, step off a high-speed train at Napoli Centrale or walk down a cruise ship’s gangway, and the places you came for are still ahead: Pompeii, Sorrento, Positano, the ferry to Capri. Our Naples private driver service links all of them. One fixed quote, a Mercedes or BMW, and a driver who knows the Tangenziale, the port gates and the quickest way out of the city traffic.',
    trust: [
      'Fixed price quoted before you book',
      'Flight and train tracking [[VERIFY:loc-naples-wait | free waiting minutes]]',
      'Meet & greet with name sign',
    ],
  },
  form: {
    heading: 'Get your Naples quote',
    note: 'Tell us where and when. We reply with a fixed price, usually within [[DATA:response-time | reply time]].',
    pickup: 'Pickup',
    pickupPh: 'e.g. Naples Airport NAP or Stazione Marittima',
    dropoff: 'Drop-off',
    dropoffPh: 'e.g. Positano, Pompeii, Molo Beverello',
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
  },
  facts: {
    heading: 'Naples in 30 seconds',
    items: [
      { icon: 'plane' as IconName, figure: '7 km', text: 'Capodichino airport (NAP) sits inside the city, about 20 minutes from the port.' },
      { icon: 'anchor' as IconName, figure: '3 piers', text: 'Cruise ships, fast ferries and car ferries each use a different pier. We drop you at the right one.' },
      { icon: 'landmark' as IconName, figure: '28 km', text: 'Pompeii is about 35 minutes away, Herculaneum even closer.' },
      { icon: 'castle' as IconName, figure: 'UNESCO', text: 'The historic centre is one of the largest in Europe, and much of it is closed to traffic.' },
    ],
    note: '[[VERIFY:loc-naples-facts]]',
  },
  hubs: {
    eyebrow: 'Arrivals',
    heading: 'Naples airport, station and port transfers',
    lead: 'Choose how you arrive. Each hub shows where your driver waits and how long the drive takes.',
    tabsLabel: 'How you arrive',
    groups: { air: 'Airport', rail: 'Train', sea: 'Port' },
    waits: 'Where your driver waits',
    tips: 'Tips',
    from: 'From €',
    book: 'Book a pickup here',
    more: 'See all [Naples airport transfer options](todo:naples-airport-page)',
    note: 'Approximate road figures [[VERIFY:loc-naples-distances]]',
  },
  port: {
    eyebrow: 'Ferries and cruises',
    heading: 'Port of Naples: which pier is yours?',
    lead: 'Three piers sit side by side on the waterfront. Here’s what leaves from each, so you know exactly where we’re taking you.',
    caption: 'The three piers of the Port of Naples',
    cols: { pier: 'Pier', leaves: 'What leaves from it', walk: 'On foot' },
    rows: [
      { pier: 'Stazione Marittima / Molo Angioino', leaves: 'Cruise ships', walk: 'Next to Piazza Municipio' },
      { pier: 'Molo Beverello', leaves: 'Fast ferries and hydrofoils to Capri, Ischia, Procida, Sorrento', walk: 'About 5 min from the cruise terminal' },
      { pier: 'Calata Porta di Massa', leaves: 'Slower ferries and car ferries to Capri, Ischia, Procida', walk: 'About 10 to 15 min east of Beverello' },
    ],
    ferryTimesLabel: 'Ferry times (info only):',
    ferryTimes: 'Capri about 50 min by fast ferry · Ischia about 1 h · Procida about 40 min · Sorrento about 40 min [[VERIFY:loc-naples-ferry-times]]',
    noteLine: 'We drive you to and from the piers. Ferries are run by the ferry companies, so buy your tickets from them.',
    svgTitle: 'Illustrated map of the Port of Naples showing the cruise terminal, Molo Beverello and Calata Porta di Massa with walking routes between them.',
    svgLabels: { city: 'Piazza Municipio', castle: 'Castel Nuovo', marittima: 'Stazione Marittima', beverello: 'Molo Beverello', massa: 'Porta di Massa', walk: 'walk', sea: 'Gulf of Naples' },
  },
  fleet: {
    eyebrow: 'Fleet',
    heading: 'Our cars for Naples and the Bay',
    lead: 'Every car is a recent Mercedes or BMW with air conditioning, Wi-Fi and bottled water. Pick the one that fits your group and your luggage.',
    caption: 'Our cars compared by passengers, luggage and best use',
    cols: { car: 'Car', pax: 'Passengers', bags: 'Luggage', best: 'Best for' },
    book: 'Book',
    note: 'Capacities: [[VEHICLE:fleet-capacity | confirm per car]]',
  },
  destinations: {
    eyebrow: 'Sights',
    heading: 'Top ==Destinations== in Naples',
    lead: 'The places our guests ask for most, with where the car can stop for each one.',
    dropoff: 'Car drop-off',
    note: 'Drop-off points and ZTL edges [[VERIFY:loc-naples-dropoffs]]',
  },
  trips: {
    eyebrow: 'Around the Bay',
    heading: 'Day trips around the Bay of Naples',
    lead: 'Everything you came to Campania for is within two hours of Naples. Pick a stop, and the button fills in your booking form.',
    half: 'Half day',
    full: 'Full day',
    book: 'Book this trip',
    from: 'From €',
    amalfi: 'More on the Amalfi Coast',
    oneWayHeading: 'One-way rides from Naples',
    destination: 'Destination',
    distance: 'Distance',
    time: 'Drive',
    note: 'All figures [[VERIFY:loc-naples-distances]]',
  },
  pompeii: {
    eyebrow: 'Our most-booked day',
    heading: 'Pompeii and Vesuvius in one day',
    lead: 'Our most-booked day from Naples. This is a private transfer with your driver waiting at each stop. You choose the pace, we handle the roads and the parking.',
    steps: [
      { time: '8:00', icon: 'car' as IconName, text: 'Pickup at your hotel or the cruise terminal' },
      { time: '9:00', icon: 'mountain' as IconName, text: 'Vesuvius car park. Walk up to the crater rim; your driver waits' },
      { time: '12:00', icon: 'utensils' as IconName, text: 'Lunch near Pompeii, where your driver suggests a place' },
      { time: '13:30', icon: 'landmark' as IconName, text: 'Pompeii entrance. Explore the ruins; your driver waits' },
      { time: '17:30', icon: 'flag' as IconName, text: 'Back at your hotel or ship' },
    ],
    note: 'Times are a sample [[VERIFY:loc-naples-pompeii-day]]. Tickets for Vesuvius and Pompeii are bought separately on the official sites; book the Vesuvius time slot ahead in summer. We don’t sell tickets or guided tours.',
    book: 'Book a transfer with waiting time',
    dropoff: 'Pompeii',
    notes: 'Vesuvius + Pompeii, driver waits',
  },
  weather: {
    eyebrow: 'When to go',
    heading: 'Naples weather and the best time to visit',
    lead: 'Mild winters, hot summers and a sea that stays warm well into October. Here is the year at a glance.',
    months: MONTHS_EN,
    monthsLong: MONTHS_LONG_EN,
    air: 'Air (high)',
    sea: 'Sea',
    low: 'Air (low)',
    now: 'This month',
    chartLabel: 'Average monthly air high and sea temperature in Naples, °C',
    flags: {
      ferry: 'Ferry season: full timetables to Capri, Ischia and the coast, April to October',
      beach: 'Beach season: June to September',
      nativity: 'Nativity market on San Gregorio Armeno: November to January',
      food: 'Street food: all year',
    } as Record<string, string>,
    tip: 'May, June, September and early October are the sweet spot: warm, the sea is swimmable and the Pompeii queues are shorter than in August.',
    tipLabel: 'Driver tip:',
    caption: 'Average monthly air and sea temperatures in Naples.',
    month: 'Month',
    note: '°C, monthly averages [[VERIFY:loc-naples-climate]]',
  },
  why: {
    eyebrow: 'Why us',
    heading: 'Why travellers book their Naples driver with us',
    points: [
      { title: 'Fixed price, agreed first.', body: 'You get one price before you book. No meter, no surprises at the port.' },
      { title: 'We know the port and the ZTL.', body: 'Which pier, which gate, where a car can stop in the old town: we plan it before you arrive.' },
      { title: 'Flights, trains and ships tracked.', body: 'Delays are on us, and we build buffer time into every cruise day.' },
      { title: 'Mercedes and BMW only.', body: 'Clean, recent cars with a professional driver who speaks English.' },
    ],
    videoNote: '4:5 poster, driver opening a door by the Lungomare · video 30–45 s',
    videoTitle: 'Ciao Italian Taxi Service driver welcoming guests on the Naples seafront',
  },
  hotels: {
    eyebrow: 'Hotels',
    heading: 'Top ==Hotels== in Naples',
    lead: 'We drive to all of them every week. Tap any hotel to book a transfer straight to its door.',
    book: 'Book a transfer to this hotel',
    stars: 'Stars [[VERIFY:loc-naples-hotel-stars]]',
    listNote: 'Listed for convenience only, with no partnership implied.',
  },
  nearby: {
    eyebrow: 'Nearby',
    heading: 'Nearby cities and regions',
    soon: 'Coming soon',
    hub: 'See all the cities we cover',
  },
  blog: {
    eyebrow: 'Travel blog',
    heading: 'Naples travel guides',
    soon: 'Coming soon',
    all: 'All Naples guides',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Naples transfers: your questions',
    items: [
      {
        q: 'How far is Naples airport from the city centre and the port?',
        a: 'Capodichino airport is about 7 km from Piazza Municipio and the port. The drive takes around 20 minutes, a little more at rush hour.',
      },
      {
        q: 'Can you take us from Naples airport straight to Molo Beverello for the Capri ferry?',
        a: 'Yes. It’s one of our most common rides. We track your flight, meet you in arrivals and drop you at Molo Beverello in about 25 minutes. If your ferry leaves from Calata Porta di Massa instead, we take you there.',
      },
      {
        q: 'How far is Pompeii from Naples, and can we see Vesuvius on the same day?',
        a: 'Pompeii is about 28 km from central Naples, roughly 35 minutes by car. Vesuvius and Pompeii fit comfortably into one day: we drive you to both and wait while you visit. Book your entry tickets on the official sites.',
      },
      {
        q: 'How long is the drive from Naples to Positano or Amalfi?',
        a: 'About 1 h 20 to Positano and 1 h 30 to Amalfi outside summer traffic. In July and August, allow extra time on the coast road.',
      },
      {
        q: 'Do you meet cruise passengers at the Stazione Marittima?',
        a: 'Yes. Your driver waits outside the cruise terminal with a name sign. Tell us your ship and all-aboard time and we plan the day with a safe buffer.',
      },
      {
        q: 'Can the car drive into the historic centre of Naples?',
        a: 'Much of the centro storico is a limited traffic zone (ZTL). We drop you at the closest legal point, usually a two- to five-minute walk from your hotel, and help with your luggage.',
      },
      {
        q: 'Can you drive us from Naples to Rome or Rome airport?',
        a: 'Yes. Naples to Rome takes about 2 h 30, and Fiumicino about 2 h 45. It’s door to door, with no train changes or luggage on platforms.',
      },
      {
        q: 'How is the price of a Naples transfer worked out?',
        a: 'The price depends on the route, the car and the time of day. We send you one fixed quote before you book, and it covers tolls, fuel and waiting at arrivals. [[VERIFY:loc-naples-price-includes | confirm what the quote includes]]',
      },
    ],
  },
  routeMap: {
    eyebrow: 'The Bay of Naples',
    heading: 'Where we drive from Naples',
    summary: 'Naples sits in the middle of the Bay. These are the routes our cars run every day.',
    islands: 'Islands (ferry only): Capri, Ischia, Procida.',
    footnote: 'Illustrative map, not to scale. Distances and times are approximate and depend on traffic.',
    cta: 'Get a fixed price for your ride',
  },
  meet: {
    eyebrow: 'Meeting point',
    heading: 'Meeting you at the Port of Naples',
    lead: 'For cruise and ferry pickups, your driver waits in the Molo Beverello / Stazione Marittima area and sends you a message with the exact spot and a photo of the car before you arrive.',
    mapLabel: 'Map of the Port of Naples: Molo Beverello and Stazione Marittima',
    loading: 'The map loads when you scroll here.',
    failed: 'The map could not load. Molo Beverello and the Stazione Marittima sit side by side on the waterfront below Piazza Municipio.',
    listHeading: 'Places on the map',
  },
  cta: {
    heading: 'Ready when you land in Naples',
    body: 'Tell us your flight, train or ship. We’ll send a fixed price and be waiting when you arrive.',
    book: 'Get my fixed price',
    email: 'Email us',
  },
  bookNow: 'Book now',
};

export type NaplesCopy = typeof en;

const it: NaplesCopy = {
  meta: {
    title: 'Autista privato a Napoli e transfer aeroporto | Ciao Italian Taxi Service',
    description:
      'Autista privato a Napoli da Capodichino, dalla stazione Centrale e dal porto verso Pompei, Sorrento, la Costiera e i traghetti per Capri. Mercedes e BMW.',
    ogTitle: 'Autista privato a Napoli: transfer da aeroporto, stazione e porto crociere',
    ogDescription:
      'Da Capodichino, Napoli Centrale o dal terminal crociere verso Pompei, Sorrento, Positano e i traghetti per Capri, in Mercedes o BMW.',
  },
  hero: {
    eyebrow: 'Napoli · Campania · NAP · Napoli Centrale · Porto crociere',
    h1: 'Autista privato a Napoli: aeroporto, porto e tutto il Golfo',
    lead:
      'Napoli è il punto di partenza di quasi ogni viaggio nel Golfo. Atterrate a Capodichino, scendete da un Frecciarossa a Napoli Centrale o da una nave da crociera, e i luoghi per cui siete venuti sono ancora davanti a voi: Pompei, Sorrento, Positano, il traghetto per Capri. Il nostro servizio di autista privato a Napoli li collega tutti. Un preventivo fisso, una Mercedes o una BMW e un autista che conosce la Tangenziale, i varchi del porto e la strada più rapida per uscire dal traffico.',
    trust: [
      'Prezzo fisso prima di prenotare',
      'Monitoraggio di voli e treni [[VERIFY:loc-naples-wait]]',
      'Accoglienza con cartello nominativo',
    ],
  },
  form: {
    heading: 'Richiedete il vostro preventivo per Napoli',
    note: 'Diteci dove e quando. Vi rispondiamo con un prezzo fisso, di solito entro [[DATA:response-time]].',
    pickup: 'Partenza',
    pickupPh: 'es. Aeroporto di Napoli NAP o Stazione Marittima',
    dropoff: 'Destinazione',
    dropoffPh: 'es. Positano, Pompei, Molo Beverello',
    date: 'Data',
    time: 'Ora',
    vehicle: 'Veicolo',
    vehicleNone: 'Consigliateci voi',
    phone: 'Telefono',
    notes: 'Note',
    notesPh: 'Volo, treno o nave, il vostro hotel, soste extra',
    returnTrip: 'Andata e ritorno',
    returnHint: 'indicate data e ora del ritorno nelle note',
    submit: 'Ricevete il prezzo fisso',
    submitNote: 'Nessun pagamento per richiedere un preventivo.',
  },
  facts: {
    heading: 'Napoli in 30 secondi',
    items: [
      { icon: 'plane' as IconName, figure: '7 km', text: 'L’aeroporto di Capodichino (NAP) è dentro la città, a circa 20 minuti dal porto.' },
      { icon: 'anchor' as IconName, figure: '3 moli', text: 'Crociere, aliscafi e traghetti partono da moli diversi. Vi portiamo a quello giusto.' },
      { icon: 'landmark' as IconName, figure: '28 km', text: 'Pompei è a circa 35 minuti, Ercolano ancora più vicina.' },
      { icon: 'castle' as IconName, figure: 'UNESCO', text: 'Il centro storico è tra i più grandi d’Europa, e buona parte è ZTL.' },
    ],
    note: '[[VERIFY:loc-naples-facts]]',
  },
  hubs: {
    eyebrow: 'Arrivi',
    heading: 'Transfer da aeroporto, stazione e porto di Napoli',
    lead: 'Scegliete come arrivate. Per ogni punto vedete dove vi aspetta l’autista e quanto dura il tragitto.',
    tabsLabel: 'Come arrivate',
    groups: { air: 'Aeroporto', rail: 'Treno', sea: 'Porto' },
    waits: 'Dove vi aspetta',
    tips: 'Consigli',
    from: 'Da €',
    book: 'Prenotate il ritiro qui',
    more: 'Tutte le opzioni di [transfer dall’aeroporto di Napoli](todo:naples-airport-page)',
    note: 'Distanze stradali indicative [[VERIFY:loc-naples-distances]]',
  },
  port: {
    eyebrow: 'Traghetti e crociere',
    heading: 'Porto di Napoli: qual è il vostro molo?',
    lead: 'Tre moli uno accanto all’altro sul lungomare. Ecco cosa parte da ciascuno, così sapete esattamente dove vi portiamo.',
    caption: 'I tre moli del porto di Napoli',
    cols: { pier: 'Molo', leaves: 'Cosa parte', walk: 'A piedi' },
    rows: [
      { pier: 'Stazione Marittima / Molo Angioino', leaves: 'Navi da crociera', walk: 'Accanto a Piazza Municipio' },
      { pier: 'Molo Beverello', leaves: 'Aliscafi e traghetti veloci per Capri, Ischia, Procida, Sorrento', walk: 'Circa 5 min dal terminal crociere' },
      { pier: 'Calata Porta di Massa', leaves: 'Traghetti lenti e con auto per Capri, Ischia, Procida', walk: 'Circa 10–15 min a est del Beverello' },
    ],
    ferryTimesLabel: 'Tempi di traversata (solo informativi):',
    ferryTimes: 'Capri circa 50 min in aliscafo · Ischia circa 1 h · Procida circa 40 min · Sorrento circa 40 min [[VERIFY:loc-naples-ferry-times]]',
    noteLine: 'Vi accompagniamo da e per i moli. I traghetti sono gestiti dalle compagnie di navigazione: acquistate i biglietti da loro.',
    svgTitle: 'Mappa illustrata del porto di Napoli con il terminal crociere, Molo Beverello e Calata Porta di Massa e i percorsi a piedi tra i moli.',
    svgLabels: { city: 'Piazza Municipio', castle: 'Castel Nuovo', marittima: 'Stazione Marittima', beverello: 'Molo Beverello', massa: 'Porta di Massa', walk: 'a piedi', sea: 'Golfo di Napoli' },
  },
  fleet: {
    eyebrow: 'Flotta',
    heading: 'Le nostre auto per Napoli e il Golfo',
    lead: 'Ogni auto è una Mercedes o BMW recente, con aria condizionata, Wi-Fi e acqua a bordo. Scegliete quella adatta al vostro gruppo e ai vostri bagagli.',
    caption: 'Le nostre auto a confronto per passeggeri, bagagli e uso ideale',
    cols: { car: 'Auto', pax: 'Passeggeri', bags: 'Bagagli', best: 'Ideale per' },
    book: 'Prenotate',
    note: 'Capienza: [[VEHICLE:fleet-capacity]]',
  },
  destinations: {
    eyebrow: 'Da vedere',
    heading: 'Top ==Destinazioni== a Napoli',
    lead: 'I luoghi che i nostri ospiti chiedono di più, con il punto in cui l’auto può fermarsi per ciascuno.',
    dropoff: 'Sosta auto',
    note: 'Punti di sosta e limiti ZTL [[VERIFY:loc-naples-dropoffs]]',
  },
  trips: {
    eyebrow: 'Nel Golfo',
    heading: 'Gite di un giorno nel Golfo di Napoli',
    lead: 'Tutto ciò per cui siete venuti in Campania è a meno di due ore da Napoli. Scegliete una tappa e il pulsante compila il modulo per voi.',
    half: 'Mezza giornata',
    full: 'Giornata intera',
    book: 'Prenotate questa gita',
    from: 'Da €',
    amalfi: 'Scoprite la Costiera Amalfitana',
    oneWayHeading: 'Transfer di sola andata da Napoli',
    destination: 'Destinazione',
    distance: 'Distanza',
    time: 'Tempo',
    note: 'Tutti i dati [[VERIFY:loc-naples-distances]]',
  },
  pompeii: {
    eyebrow: 'La giornata più richiesta',
    heading: 'Pompei e Vesuvio in un giorno',
    lead: 'La giornata più richiesta da Napoli. È un transfer privato con l’autista che vi aspetta a ogni tappa. Il ritmo lo decidete voi, strade e parcheggi li gestiamo noi.',
    steps: [
      { time: '8:00', icon: 'car' as IconName, text: 'Partenza dal vostro hotel o dal terminal crociere' },
      { time: '9:00', icon: 'mountain' as IconName, text: 'Parcheggio del Vesuvio. Salite al cratere; l’autista vi aspetta' },
      { time: '12:00', icon: 'utensils' as IconName, text: 'Pranzo vicino a Pompei, con un consiglio del vostro autista' },
      { time: '13:30', icon: 'landmark' as IconName, text: 'Ingresso degli scavi di Pompei; l’autista vi aspetta' },
      { time: '17:30', icon: 'flag' as IconName, text: 'Rientro in hotel o in nave' },
    ],
    note: 'Orari indicativi [[VERIFY:loc-naples-pompeii-day]]. I biglietti per Vesuvio e Pompei si acquistano a parte sui siti ufficiali; in estate prenotate in anticipo la fascia oraria del Vesuvio. Non vendiamo biglietti né visite guidate.',
    book: 'Prenotate un transfer con attesa',
    dropoff: 'Pompei',
    notes: 'Vesuvio + Pompei, l’autista aspetta',
  },
  weather: {
    eyebrow: 'Quando andare',
    heading: 'Meteo a Napoli e periodo migliore per visitarla',
    lead: 'Inverni miti, estati calde e un mare che resta caldo fino a ottobre. Ecco l’anno in un colpo d’occhio.',
    months: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
    monthsLong: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
    air: 'Aria (max)',
    sea: 'Mare',
    low: 'Aria (min)',
    now: 'Questo mese',
    chartLabel: 'Temperature medie mensili a Napoli, aria (massima) e mare, °C',
    flags: {
      ferry: 'Stagione dei traghetti, aprile–ottobre',
      beach: 'Stagione balneare, giugno–settembre',
      nativity: 'Mercatino dei presepi a San Gregorio Armeno, novembre–gennaio',
      food: 'Cibo di strada, tutto l’anno',
    },
    tip: 'maggio, giugno, settembre e inizio ottobre sono il momento ideale: fa caldo, si fa il bagno e a Pompei c’è meno coda che ad agosto.',
    tipLabel: 'Consiglio dell’autista:',
    caption: 'Temperature medie mensili di aria e mare a Napoli.',
    month: 'Mese',
    note: '°C, medie mensili [[VERIFY:loc-naples-climate]]',
  },
  why: {
    eyebrow: 'Perché noi',
    heading: 'Perché i viaggiatori scelgono noi come autista a Napoli',
    points: [
      { title: 'Prezzo fisso, concordato prima.', body: 'Un solo prezzo prima di prenotare. Nessun tassametro, nessuna sorpresa al porto.' },
      { title: 'Conosciamo il porto e la ZTL.', body: 'Quale molo, quale varco, dove può fermarsi l’auto nel centro storico: lo pianifichiamo prima del vostro arrivo.' },
      { title: 'Voli, treni e navi monitorati.', body: 'I ritardi sono a carico nostro e in ogni giornata di crociera calcoliamo un margine di sicurezza.' },
      { title: 'Solo Mercedes e BMW.', body: 'Auto pulite e recenti, con autista professionista che parla inglese.' },
    ],
    videoNote: 'Poster 4:5, l’autista apre la portiera sul lungomare · video 30–45 s',
    videoTitle: 'Autista di Ciao Italian Taxi Service accoglie i clienti sul lungomare di Napoli',
  },
  hotels: {
    eyebrow: 'Hotel',
    heading: 'Top ==Hotel== a Napoli',
    lead: 'Li raggiungiamo tutti ogni settimana. Scegliete il vostro hotel e prenotate il transfer fino alla porta.',
    book: 'Prenotate un transfer per questo hotel',
    stars: 'Stelle [[VERIFY:loc-naples-hotel-stars]]',
    listNote: 'Elenco solo indicativo, senza alcuna collaborazione.',
  },
  nearby: {
    eyebrow: 'Nei dintorni',
    heading: 'Città e zone vicine',
    soon: 'In arrivo',
    hub: 'Tutte le città che serviamo',
  },
  blog: {
    eyebrow: 'Blog di viaggio',
    heading: 'Guide di viaggio su Napoli',
    soon: 'In arrivo',
    all: 'Tutte le guide su Napoli',
  },
  faq: {
    eyebrow: 'Domande frequenti',
    heading: 'Transfer a Napoli: le vostre domande',
    items: [
      {
        q: 'Quanto dista l’aeroporto di Napoli dal centro e dal porto?',
        a: 'Capodichino è a circa 7 km da Piazza Municipio e dal porto. Il tragitto dura circa 20 minuti, qualcosa in più nelle ore di punta.',
      },
      {
        q: 'Potete portarci dall’aeroporto direttamente al Molo Beverello per il traghetto per Capri?',
        a: 'Sì, è uno dei nostri transfer più frequenti. Seguiamo il vostro volo, vi accogliamo agli arrivi e vi lasciamo al Molo Beverello in circa 25 minuti. Se il vostro traghetto parte da Calata Porta di Massa, vi portiamo lì.',
      },
      {
        q: 'Quanto dista Pompei da Napoli? Si può vedere anche il Vesuvio lo stesso giorno?',
        a: 'Pompei è a circa 28 km dal centro di Napoli, circa 35 minuti in auto. Vesuvio e Pompei stanno comodamente in una giornata: vi portiamo in entrambi i posti e vi aspettiamo durante la visita. I biglietti si acquistano sui siti ufficiali.',
      },
      {
        q: 'Quanto dura il tragitto da Napoli a Positano o ad Amalfi?',
        a: 'Circa 1 h 20 per Positano e 1 h 30 per Amalfi, fuori dal traffico estivo. A luglio e agosto calcolate più tempo sulla strada costiera.',
      },
      {
        q: 'Accogliete i crocieristi alla Stazione Marittima?',
        a: 'Sì. L’autista vi aspetta fuori dal terminal crociere con un cartello col vostro nome. Comunicateci nave e orario di rientro a bordo e pianifichiamo la giornata con un margine sicuro.',
      },
      {
        q: 'L’auto può entrare nel centro storico di Napoli?',
        a: 'Buona parte del centro storico è ZTL. Vi lasciamo nel punto consentito più vicino, di solito a due-cinque minuti a piedi dall’hotel, e vi aiutiamo con i bagagli.',
      },
      {
        q: 'Potete portarci da Napoli a Roma o all’aeroporto di Roma?',
        a: 'Sì. Napoli–Roma richiede circa 2 h 30, Fiumicino circa 2 h 45. Da porta a porta, senza cambi di treno né valigie sui binari.',
      },
      {
        q: 'Come si calcola il prezzo di un transfer a Napoli?',
        a: 'Il prezzo dipende dal percorso, dall’auto e dall’orario. Vi inviamo un preventivo fisso prima della prenotazione, che comprende pedaggi, carburante e attesa agli arrivi. [[VERIFY:loc-naples-price-includes]]',
      },
    ],
  },
  routeMap: {
    eyebrow: 'Il Golfo di Napoli',
    heading: 'Dove vi portiamo da Napoli',
    summary: 'Napoli è al centro del Golfo. Questi sono i percorsi che le nostre auto fanno ogni giorno.',
    islands: 'Isole (solo traghetto): Capri, Ischia, Procida.',
    footnote: 'Mappa illustrativa, non in scala. Distanze e tempi sono indicativi e dipendono dal traffico.',
    cta: 'Ricevete un prezzo fisso per il vostro percorso',
  },
  meet: {
    eyebrow: 'Punto d’incontro',
    heading: 'Il punto d’incontro al porto di Napoli',
    lead: 'Per i ritiri da crociere e traghetti, l’autista vi aspetta nella zona Molo Beverello / Stazione Marittima e vi invia un messaggio con il punto esatto e la foto dell’auto prima del vostro arrivo.',
    mapLabel: 'Mappa del porto di Napoli: Molo Beverello e Stazione Marittima',
    loading: 'La mappa si carica quando arrivate qui.',
    failed: 'Impossibile caricare la mappa. Molo Beverello e la Stazione Marittima sono uno accanto all’altra sul lungomare, sotto Piazza Municipio.',
    listHeading: 'Luoghi sulla mappa',
  },
  cta: {
    heading: 'Pronti al vostro arrivo a Napoli',
    body: 'Indicateci volo, treno o nave. Vi inviamo un prezzo fisso e saremo lì ad aspettarvi.',
    book: 'Ricevete il prezzo fisso',
    email: 'Scriveteci',
  },
  bookNow: 'Prenotate ora',
};

export const naplesCopy: Record<Lang, NaplesCopy> = { en, it };
