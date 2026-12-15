/**
 * The Amalfi Coast region page (/en/locations/amalfi-coast/,
 * /it/localita/costiera-amalfitana/): its shared, language-neutral facts and
 * its copy in both languages.
 *
 * Page id `loc-amalfi-coast` (docs/seo-site-expansion-playbook.md §2.3).
 * Copy from the owner's files amalfi-coast-page-content-en.md / -it.md
 * (approved 15 Dec 2026), word for word, with the standing rules applied
 * over them:
 * - no "NCC" anywhere (no licence claims): the Italian title, H1 and
 *   keyword say "autista privato in Costiera Amalfitana";
 * - titles stay within 75 characters: the English title drops "from" and
 *   reads "Amalfi Coast Private Driver & Naples Transfers".
 *
 * The page's idea: "One road, many towns, no stress." The coast is a string
 * of towns on one narrow cliff road, the SS163 Amalfitana.
 *
 * Owner decisions (15 Dec 2026): one region page now (Positano, Amalfi and
 * Ravello pages come later as its children); the summer plate rule is
 * covered as "we plan around them", never as an exemption; Paestum is a day
 * trip, Capri stays ferry-only. We never promise a car can reach a hotel's
 * door in Positano, and we never run or book boats.
 *
 * Distances are approximate, outside summer traffic
 * ([[VERIFY:loc-amalfi-distances]]); prices are placeholders, none invented.
 * Italian register: "voi". `it` is typed as `typeof en`.
 */
import type { Lang } from './i18n';
import type { IconName } from './icons';

type L = Record<Lang, string>;

export const AMALFI_ID = 'loc-amalfi-coast';

/** The hero photo (src/assets/locations/), alt text in content/image-alt-text.md. */
export const AMALFI_HERO_PHOTO = 'amalfi-coast-private-transfer-positano';

/** The drop-off towns offered in the form (a suggestion list; any text is allowed). */
export const amalfiDropoffTowns = [
  'Positano', 'Praiano', 'Furore', 'Amalfi', 'Atrani', 'Ravello', 'Minori', 'Maiori', 'Cetara', 'Vietri sul Mare', 'Sorrento',
];

// ---------------------------------------------------------------------------
// Town strip, west to east. The anchor (#positano …) is each town card's id.
// Photos: PLACEHOLDER(IMG:loc-amalfi-town-{id}). Stops: [[VERIFY:loc-amalfi-dropoffs]].

export interface CoastTown {
  id: string;
  name: string;
  line: L;
  stop: L;
  fromNaples: L;
  fromSalerno: L;
}

export const amalfiTowns: CoastTown[] = [
  {
    id: 'positano',
    name: 'Positano',
    line: {
      en: 'The coast’s most photographed town, houses stacked down to Spiaggia Grande. Steps everywhere: pack light or let a porter help.',
      it: 'Il paese più fotografato della Costiera, case a gradoni fino alla Spiaggia Grande. Scale ovunque: viaggiate leggeri o fatevi aiutare da un facchino.',
    },
    stop: {
      en: 'Upper road (Sponda / Chiesa Nuova) or the lower one-way road near Piazza dei Mulini',
      it: 'Strada alta (Sponda / Chiesa Nuova) o strada bassa a senso unico vicino a Piazza dei Mulini',
    },
    fromNaples: { en: '60 km · ~1 h 20', it: '60 km · ~1 h 20' },
    fromSalerno: { en: '40 km · ~1 h 15', it: '40 km · ~1 h 15' },
  },
  {
    id: 'praiano',
    name: 'Praiano',
    line: {
      en: 'Quieter, with the best sunsets and the little beach at Marina di Praia.',
      it: 'Più tranquilla, con i tramonti più belli e la spiaggetta di Marina di Praia.',
    },
    stop: { en: 'Hotel entrances on the SS163', it: 'Ingressi degli hotel sulla SS163' },
    fromNaples: { en: '65 km · ~1 h 25', it: '65 km · ~1 h 25' },
    fromSalerno: { en: '35 km · ~1 h', it: '35 km · ~1 h' },
  },
  {
    id: 'furore',
    name: 'Furore',
    line: {
      en: 'A village spread up the mountain, famous for its fjord and bridge.',
      it: 'Un paese sparso sulla montagna, famoso per il fiordo e il suo ponte.',
    },
    stop: { en: 'Fiordo di Furore lay-by (short stop only)', it: 'Piazzola del Fiordo di Furore (sosta breve)' },
    fromNaples: { en: '70 km · ~1 h 30', it: '70 km · ~1 h 30' },
    fromSalerno: { en: '30 km · ~55 min', it: '30 km · ~55 min' },
  },
  {
    id: 'amalfi',
    name: 'Amalfi',
    line: {
      en: 'The old sea republic, its cathedral and the busiest harbour, where coast ferries leave.',
      it: 'L’antica repubblica marinara, il Duomo e il porto da cui partono i traghetti.',
    },
    stop: { en: 'Piazza Flavio Gioia, by the harbour', it: 'Piazza Flavio Gioia, sul porto' },
    fromNaples: { en: '70 km · ~1 h 30', it: '70 km · ~1 h 30' },
    fromSalerno: { en: '25 km · ~45 min', it: '25 km · ~45 min' },
  },
  {
    id: 'atrani',
    name: 'Atrani',
    line: {
      en: 'A tiny fishing village a five-minute walk from Amalfi.',
      it: 'Un minuscolo borgo di pescatori a cinque minuti a piedi da Amalfi.',
    },
    stop: { en: 'Atrani road entrance / Amalfi harbour', it: 'Ingresso di Atrani / porto di Amalfi' },
    fromNaples: { en: '70 km · ~1 h 30', it: '70 km · ~1 h 30' },
    fromSalerno: { en: '24 km · ~45 min', it: '24 km · ~45 min' },
  },
  {
    id: 'ravello',
    name: 'Ravello',
    line: {
      en: 'High above the sea, with gardens, villas and summer concerts.',
      it: 'In alto sul mare, tra giardini, ville e concerti estivi.',
    },
    stop: { en: 'Tunnel entrance by Piazza Duomo', it: 'Galleria vicino a Piazza Duomo' },
    fromNaples: { en: '65 km · ~1 h 25', it: '65 km · ~1 h 25' },
    fromSalerno: { en: '28 km · ~50 min', it: '28 km · ~50 min' },
  },
  {
    id: 'minori',
    name: 'Minori',
    line: {
      en: 'A relaxed beach town with a Roman villa and pastry shops.',
      it: 'Paese di mare rilassato, con una villa romana e ottime pasticcerie.',
    },
    stop: { en: 'Seafront', it: 'Lungomare' },
    fromNaples: { en: '68 km · ~1 h 30', it: '68 km · ~1 h 30' },
    fromSalerno: { en: '22 km · ~40 min', it: '22 km · ~40 min' },
  },
  {
    id: 'maiori',
    name: 'Maiori',
    line: {
      en: 'The longest beach on the coast, good for families.',
      it: 'La spiaggia più lunga della Costiera, perfetta per le famiglie.',
    },
    stop: { en: 'Seafront', it: 'Lungomare' },
    fromNaples: { en: '66 km · ~1 h 25', it: '66 km · ~1 h 25' },
    fromSalerno: { en: '20 km · ~35 min', it: '20 km · ~35 min' },
  },
  {
    id: 'cetara',
    name: 'Cetara',
    line: {
      en: 'Fishing village known for its anchovies and colatura sauce.',
      it: 'Borgo di pescatori famoso per le alici e la colatura.',
    },
    stop: { en: 'Harbour', it: 'Porto' },
    fromNaples: { en: '62 km · ~1 h 15', it: '62 km · ~1 h 15' },
    fromSalerno: { en: '12 km · ~25 min', it: '12 km · ~25 min' },
  },
  {
    id: 'vietri',
    name: 'Vietri sul Mare',
    line: {
      en: 'Gateway to the coast and home of hand-painted ceramics.',
      it: 'Porta della Costiera e patria della ceramica dipinta a mano.',
    },
    stop: { en: 'Town centre', it: 'Centro' },
    fromNaples: { en: '55 km · ~1 h', it: '55 km · ~1 h' },
    fromSalerno: { en: '5 km · ~15 min', it: '5 km · ~15 min' },
  },
];

// ---------------------------------------------------------------------------
// "Which town, from where" matrix.

export const amalfiMatrixTowns = ['Positano', 'Amalfi', 'Ravello'];

export const amalfiMatrix: { id: string; from: L; pickup: L; cells: [string, string, string] }[] = [
  { id: 'nap', from: { en: 'Naples Airport (NAP)', it: 'Aeroporto di Napoli (NAP)' }, pickup: { en: 'Naples Airport (NAP)', it: 'Aeroporto di Napoli (NAP)' }, cells: ['60 km · ~1 h 20', '70 km · ~1 h 30', '65 km · ~1 h 25'] },
  { id: 'naples', from: { en: 'Naples centre / cruise port', it: 'Napoli centro / porto crociere' }, pickup: { en: 'Naples centre / cruise port', it: 'Napoli centro / porto crociere' }, cells: ['60 km · ~1 h 20', '65 km · ~1 h 30', '65 km · ~1 h 20'] },
  { id: 'centrale', from: { en: 'Napoli Centrale station', it: 'Stazione Napoli Centrale' }, pickup: { en: 'Napoli Centrale station', it: 'Stazione Napoli Centrale' }, cells: ['60 km · ~1 h 20', '68 km · ~1 h 30', '65 km · ~1 h 20'] },
  { id: 'salerno', from: { en: 'Salerno station / port', it: 'Stazione / porto di Salerno' }, pickup: { en: 'Salerno station / port', it: 'Stazione / porto di Salerno' }, cells: ['40 km · ~1 h 15', '25 km · ~45 min', '28 km · ~50 min'] },
  { id: 'qsr', from: { en: 'Salerno Airport (QSR)', it: 'Aeroporto di Salerno (QSR)' }, pickup: { en: 'Salerno Airport (QSR)', it: 'Aeroporto di Salerno (QSR)' }, cells: ['60 km · ~1 h 30', '45 km · ~1 h', '45 km · ~1 h'] },
  { id: 'sorrento', from: { en: 'Sorrento', it: 'Sorrento' }, pickup: { en: 'Sorrento', it: 'Sorrento' }, cells: ['17 km · ~40 min', '33 km · ~1 h', '40 km · ~1 h 15'] },
  { id: 'fco', from: { en: 'Rome Fiumicino (FCO)', it: 'Roma Fiumicino (FCO)' }, pickup: { en: 'Rome Fiumicino Airport (FCO)', it: 'Aeroporto di Roma Fiumicino (FCO)' }, cells: ['290 km · ~3 h 45', '300 km · ~3 h 50', '295 km · ~3 h 40'] },
];

// ---------------------------------------------------------------------------
// Top destinations (horizontal accordion). No pages yet, so href="#".
// Photos: PLACEHOLDER(IMG:loc-amalfi-dest-{id}).

export interface CoastDestination {
  id: string;
  name: L;
  line: L;
  town: L;
  ticket: 'free' | 'ticketed';
  ticketLabel: L;
  stop: L;
  altKey: string;
}

export const amalfiDestinations: CoastDestination[] = [
  {
    id: 'positano-beach',
    name: { en: 'Positano & Spiaggia Grande', it: 'Positano e Spiaggia Grande' },
    line: {
      en: 'The main beach under the pastel houses and the domed church of Santa Maria Assunta.',
      it: 'La spiaggia principale sotto le case color pastello e la cupola di Santa Maria Assunta.',
    },
    town: { en: 'Positano', it: 'Positano' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    stop: { en: 'Piazza dei Mulini area', it: 'zona Piazza dei Mulini' },
    altKey: 'amalfi-coast-positano-spiaggia-grande',
  },
  {
    id: 'amalfi-cathedral',
    name: { en: 'Amalfi Cathedral (Duomo di Sant’Andrea)', it: 'Duomo di Amalfi (Sant’Andrea)' },
    line: {
      en: 'The striped facade at the top of 62 steps, above Amalfi’s main square.',
      it: 'La facciata a strisce in cima a 62 gradini, sopra la piazza principale.',
    },
    town: { en: 'Amalfi', it: 'Amalfi' },
    ticket: 'ticketed',
    ticketLabel: { en: 'Ticketed cloister', it: 'Chiostro a pagamento' },
    stop: { en: 'Piazza Flavio Gioia', it: 'Piazza Flavio Gioia' },
    altKey: 'amalfi-coast-amalfi-cathedral',
  },
  {
    id: 'villa-rufolo',
    name: { en: 'Villa Rufolo, Ravello', it: 'Villa Rufolo, Ravello' },
    line: {
      en: 'Medieval gardens hanging over the sea, home to the summer concerts.',
      it: 'Giardini medievali sospesi sul mare, sede dei concerti estivi.',
    },
    town: { en: 'Ravello', it: 'Ravello' },
    ticket: 'ticketed',
    ticketLabel: { en: 'Ticketed', it: 'A pagamento' },
    stop: { en: 'Piazza Duomo tunnel', it: 'galleria di Piazza Duomo' },
    altKey: 'amalfi-coast-villa-rufolo-ravello',
  },
  {
    id: 'villa-cimbrone',
    name: { en: 'Villa Cimbrone & the Terrace of Infinity', it: 'Villa Cimbrone e la Terrazza dell’Infinito' },
    line: {
      en: 'A clifftop belvedere lined with marble busts.',
      it: 'Un belvedere sulla scogliera ornato da busti di marmo.',
    },
    town: { en: 'Ravello', it: 'Ravello' },
    ticket: 'ticketed',
    ticketLabel: { en: 'Ticketed', it: 'A pagamento' },
    stop: { en: 'Piazza Duomo tunnel, then a 10-minute walk', it: 'galleria di Piazza Duomo, poi 10 minuti a piedi' },
    altKey: 'amalfi-coast-villa-cimbrone-terrace',
  },
  {
    id: 'path-of-the-gods',
    name: { en: 'Path of the Gods (Sentiero degli Dei)', it: 'Sentiero degli Dei' },
    line: {
      en: 'The famous hike from Bomerano (Agerola) to Nocelle above Positano. We drop you at the start and can collect you at the end.',
      it: 'Il celebre percorso da Bomerano (Agerola) a Nocelle sopra Positano. Vi lasciamo alla partenza e possiamo riprendervi all’arrivo.',
    },
    town: { en: 'Agerola', it: 'Agerola' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    stop: { en: 'Bomerano trailhead', it: 'partenza a Bomerano' },
    altKey: 'amalfi-coast-path-of-the-gods',
  },
  {
    id: 'fiordo-di-furore',
    name: { en: 'Fiordo di Furore', it: 'Fiordo di Furore' },
    line: {
      en: 'A deep sea inlet crossed by a road bridge, with a hidden pebble beach.',
      it: 'Un’insenatura profonda attraversata dal ponte, con una spiaggetta nascosta.',
    },
    town: { en: 'Furore', it: 'Furore' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    stop: { en: 'Short stop only', it: 'Solo sosta breve' },
    altKey: 'amalfi-coast-fiordo-di-furore',
  },
  {
    id: 'emerald-grotto',
    name: { en: 'Emerald Grotto (Grotta dello Smeraldo)', it: 'Grotta dello Smeraldo' },
    line: {
      en: 'A sea cave lit green by sunlight from below the water.',
      it: 'Una grotta marina illuminata di verde dalla luce che filtra sotto l’acqua.',
    },
    town: { en: 'Conca dei Marini', it: 'Conca dei Marini' },
    ticket: 'ticketed',
    ticketLabel: { en: 'Ticketed', it: 'A pagamento' },
    stop: { en: 'Lift entrance on the SS163', it: 'ascensore sulla SS163' },
    altKey: 'amalfi-coast-emerald-grotto',
  },
  {
    id: 'atrani',
    name: { en: 'Atrani & Atrani Beach', it: 'Atrani e la sua spiaggia' },
    line: {
      en: 'A tiny village square and a small beach, five minutes from Amalfi on foot.',
      it: 'Una piazzetta minuscola e una piccola spiaggia, a cinque minuti a piedi da Amalfi.',
    },
    town: { en: 'Atrani', it: 'Atrani' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    stop: { en: 'Amalfi harbour', it: 'porto di Amalfi' },
    altKey: 'amalfi-coast-atrani-beach',
  },
  {
    id: 'marina-di-praia',
    name: { en: 'Praiano & Marina di Praia', it: 'Praiano e Marina di Praia' },
    line: {
      en: 'Sunsets over Positano and a cove with fishing boats.',
      it: 'Tramonti su Positano e una caletta con le barche dei pescatori.',
    },
    town: { en: 'Praiano', it: 'Praiano' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    stop: { en: 'Marina di Praia road', it: 'strada di Marina di Praia' },
    altKey: 'amalfi-coast-marina-di-praia',
  },
  {
    id: 'vietri-cetara',
    name: { en: 'Vietri sul Mare & Cetara', it: 'Vietri sul Mare e Cetara' },
    line: {
      en: 'Ceramic workshops in Vietri, anchovies and colatura in Cetara.',
      it: 'Le botteghe di ceramica di Vietri, le alici e la colatura di Cetara.',
    },
    town: { en: 'Vietri · Cetara', it: 'Vietri · Cetara' },
    ticket: 'free',
    ticketLabel: { en: 'Free', it: 'Gratis' },
    stop: { en: 'Town centres', it: 'centro' },
    altKey: 'amalfi-coast-vietri-ceramics',
  },
];

// ---------------------------------------------------------------------------
// Day-trip postcards (from Amalfi). Prices: PLACEHOLDER(PRICE:loc-amalfi-trip-{id}).

export const amalfiTrips: { id: string; name: L; km: number; time: L; line: L; dropoff: L; naplesLink?: boolean }[] = [
  {
    id: 'pompeii',
    name: { en: 'Pompeii', it: 'Pompei' },
    km: 45,
    time: { en: '~1 h 10', it: '~1 h 10' },
    line: { en: 'The Roman city under Vesuvius, via the Valico di Chiunzi pass.', it: 'La città romana ai piedi del Vesuvio, attraverso il Valico di Chiunzi.' },
    dropoff: { en: 'Pompeii', it: 'Pompei' },
  },
  {
    id: 'agerola',
    name: { en: 'Path of the Gods / Agerola', it: 'Sentiero degli Dei / Agerola' },
    km: 18,
    time: { en: '~35 min', it: '~35 min' },
    line: { en: 'Drop-off at Bomerano, pickup in Positano or Nocelle.', it: 'Partenza da Bomerano, ritiro a Positano o Nocelle.' },
    dropoff: { en: 'Bomerano (Agerola), Path of the Gods', it: 'Bomerano (Agerola), Sentiero degli Dei' },
  },
  {
    id: 'sorrento',
    name: { en: 'Sorrento', it: 'Sorrento' },
    km: 33,
    time: { en: '~1 h', it: '~1 h' },
    line: { en: 'Lemon groves, shopping and sea views over the Bay of Naples.', it: 'Limoneti, shopping e vista sul Golfo di Napoli.' },
    dropoff: { en: 'Sorrento', it: 'Sorrento' },
  },
  {
    id: 'ravello',
    name: { en: 'Ravello & Villa Cimbrone', it: 'Ravello e Villa Cimbrone' },
    km: 7,
    time: { en: '~20 min', it: '~20 min' },
    line: { en: 'Half a day of gardens above the sea.', it: 'Mezza giornata tra giardini sospesi sul mare.' },
    dropoff: { en: 'Ravello', it: 'Ravello' },
  },
  {
    id: 'naples',
    name: { en: 'Naples', it: 'Napoli' },
    km: 65,
    time: { en: '~1 h 30', it: '~1 h 30' },
    line: { en: 'Pizza, the old town and the Archaeological Museum in one day.', it: 'Pizza, centro storico e Museo Archeologico in un giorno.' },
    dropoff: { en: 'Naples', it: 'Napoli' },
    naplesLink: true,
  },
  {
    id: 'paestum',
    name: { en: 'Paestum', it: 'Paestum' },
    km: 65,
    time: { en: '~1 h 20', it: '~1 h 20' },
    line: { en: 'Three Greek temples in open fields, older than the Parthenon.', it: 'Tre templi greci in aperta campagna, più antichi del Partenone.' },
    dropoff: { en: 'Paestum', it: 'Paestum' },
  },
];

// ---------------------------------------------------------------------------
// Season wheel: average high / low °C ([[VERIFY:loc-amalfi-climate]]) and
// the season bands drawn around the ring (0 = January).

export const amalfiClimate: { high: number; low: number }[] = [
  { high: 13, low: 7 }, { high: 13, low: 7 }, { high: 15, low: 9 }, { high: 18, low: 11 },
  { high: 22, low: 15 }, { high: 26, low: 18 }, { high: 29, low: 21 }, { high: 29, low: 22 },
  { high: 26, low: 19 }, { high: 22, low: 16 }, { high: 17, low: 12 }, { high: 14, low: 9 },
];

export const amalfiSeasons: { id: 'ferry' | 'plates' | 'closed' | 'festival' | 'lemons'; icon: IconName; months: number[] }[] = [
  { id: 'ferry', icon: 'ship', months: [3, 4, 5, 6, 7, 8, 9] },
  { id: 'plates', icon: 'car', months: [6, 7] },
  { id: 'closed', icon: 'hotel', months: [10, 11, 0, 1, 2] },
  { id: 'festival', icon: 'drama', months: [5, 6, 7, 8] },
  { id: 'lemons', icon: 'citrus', months: [2, 3, 4, 5, 6, 7, 8] },
];

// ---------------------------------------------------------------------------
// Hotels by town (tabs). Photos: PLACEHOLDER(IMG:loc-amalfi-hotel-{id}).

export const amalfiHotelTowns: { id: string; name: string; hotels: { id: string; name: string; line: L; stop: L; altKey: string; marker?: string }[] }[] = [
  {
    id: 'positano',
    name: 'Positano',
    hotels: [
      { id: 'le-sirenuse', name: 'Le Sirenuse', line: { en: 'Iconic red hotel above the main beach.', it: 'L’iconico hotel rosso sopra la spiaggia principale.' }, stop: { en: 'Via Cristoforo Colombo, at the hotel', it: 'Via Cristoforo Colombo, davanti all’hotel' }, altKey: 'amalfi-coast-hotel-le-sirenuse' },
      { id: 'san-pietro', name: 'Il San Pietro di Positano', line: { en: 'Built into the cliff just east of town, with its own lift to the sea.', it: 'Scavato nella roccia appena a est del paese, con ascensore fino al mare.' }, stop: { en: 'Hotel entrance on the SS163', it: 'ingresso sulla SS163' }, altKey: 'amalfi-coast-hotel-san-pietro-positano' },
      { id: 'villa-franca', name: 'Hotel Villa Franca', line: { en: 'Rooftop pool and views over the whole town.', it: 'Piscina sul tetto e vista su tutto il paese.' }, stop: { en: 'Viale Pasitea', it: 'Viale Pasitea' }, altKey: 'amalfi-coast-hotel-villa-franca' },
      { id: 'palazzo-murat', name: 'Palazzo Murat', line: { en: 'An 18th-century palazzo in the pedestrian heart of town.', it: 'Palazzo del Settecento nel cuore pedonale del paese.' }, stop: { en: 'Nearest road point, then a short walk', it: 'punto stradale più vicino, poi pochi passi' }, altKey: 'amalfi-coast-hotel-palazzo-murat' },
    ],
  },
  {
    id: 'amalfi',
    name: 'Amalfi',
    hotels: [
      { id: 'anantara-convento', name: 'Anantara Convento di Amalfi Grand Hotel', line: { en: 'A former monastery on the cliff above Amalfi.', it: 'Ex convento sulla scogliera sopra Amalfi.' }, stop: { en: 'Hotel lift on the SS163', it: 'ascensore dell’hotel sulla SS163' }, altKey: 'amalfi-coast-hotel-anantara-convento', marker: '[[VERIFY:loc-amalfi-convento-name]]' },
      { id: 'santa-caterina', name: 'Hotel Santa Caterina', line: { en: 'Lemon gardens and a sea-level lido just west of Amalfi.', it: 'Giardini di limoni e lido sul mare appena a ovest di Amalfi.' }, stop: { en: 'Hotel entrance', it: 'ingresso dell’hotel' }, altKey: 'amalfi-coast-hotel-santa-caterina' },
    ],
  },
  {
    id: 'ravello',
    name: 'Ravello',
    hotels: [
      { id: 'caruso', name: 'Caruso, A Belmond Hotel', line: { en: 'A palace hotel with an infinity pool over the coast.', it: 'Palazzo con piscina a sfioro sulla Costiera.' }, stop: { en: 'Piazza Duomo area', it: 'zona Piazza Duomo' }, altKey: 'amalfi-coast-hotel-caruso-ravello' },
      { id: 'palazzo-avino', name: 'Palazzo Avino', line: { en: 'A 12th-century villa with a beach club below.', it: 'Villa del XII secolo con beach club sottostante.' }, stop: { en: 'Hotel entrance', it: 'ingresso dell’hotel' }, altKey: 'amalfi-coast-hotel-palazzo-avino' },
      { id: 'villa-cimbrone', name: 'Villa Cimbrone', line: { en: 'Stay inside the famous gardens.', it: 'Soggiornate dentro i celebri giardini.' }, stop: { en: 'Piazza Duomo tunnel, then a walk with porter service', it: 'galleria di Piazza Duomo, poi a piedi con servizio facchinaggio' }, altKey: 'amalfi-coast-hotel-villa-cimbrone', marker: '[[VERIFY:loc-amalfi-cimbrone-access]]' },
    ],
  },
  {
    id: 'praiano',
    name: 'Praiano',
    hotels: [
      { id: 'casa-angelina', name: 'Casa Angelina', line: { en: 'White design hotel with wide views towards Positano.', it: 'Hotel bianco di design con ampia vista verso Positano.' }, stop: { en: 'Hotel entrance', it: 'ingresso dell’hotel' }, altKey: 'amalfi-coast-hotel-casa-angelina' },
    ],
  },
];

export const amalfiNearby: { id: string; name: L; cityLink?: 'naples' | 'rome' }[] = [
  { id: 'naples', name: { en: 'Naples', it: 'Napoli' }, cityLink: 'naples' },
  { id: 'sorrento', name: { en: 'Sorrento', it: 'Sorrento' } },
  { id: 'salerno', name: { en: 'Salerno', it: 'Salerno' } },
  { id: 'pompeii', name: { en: 'Pompeii', it: 'Pompei' } },
  { id: 'capri', name: { en: 'Capri', it: 'Capri' } },
  { id: 'rome', name: { en: 'Rome', it: 'Roma' }, cityLink: 'rome' },
];

export const amalfiGuides: { id: string; title: L }[] = [
  { id: 'naples-to-positano', title: { en: 'Naples to Positano: every way compared', it: 'Da Napoli a Positano: tutti i modi a confronto' } },
  { id: 'rome-to-amalfi-coast', title: { en: 'Rome to the Amalfi Coast without the train changes', it: 'Da Roma alla Costiera Amalfitana senza cambi di treno' } },
  { id: 'path-of-the-gods', title: { en: 'Path of the Gods: where to start and how to get back', it: 'Sentiero degli Dei: da dove partire e come tornare' } },
];

// ---------------------------------------------------------------------------
// Copy

const en = {
  meta: {
    title: 'Amalfi Coast Private Driver & Naples Transfers | Ciao Italian Taxi Service',
    description:
      'Private driver to Positano, Amalfi and Ravello from Naples airport, Rome, Salerno and the cruise ports. Mercedes & BMW, fixed quote, no buses or parking.',
    ogTitle: 'Amalfi Coast Private Driver and Transfers',
    ogDescription:
      'Naples airport to Positano, Rome to Amalfi, Salerno to Ravello: fixed-price transfers in a Mercedes or BMW along the coast road.',
  },
  sectionLabel: 'Section',
  hero: {
    eyebrow: 'Amalfi Coast · Positano · Amalfi · Ravello · from NAP, FCO, Salerno',
    h1: 'Amalfi Coast Private Driver: Positano, Amalfi, Ravello and the Road Between',
    lead:
      'The Amalfi Coast is one road and a dozen towns clinging to the cliffs. Getting there with luggage, and getting between towns in summer, is the part nobody puts on a postcard. Our Amalfi Coast private driver service picks you up at Naples airport, the Naples or Salerno station, the cruise port or even Rome Fiumicino, and takes you along the coast road to the closest point to your hotel. One fixed quote, a Mercedes or BMW, and a driver who drives these bends every day.',
    trust: ['Fixed price before you book', 'Flight and ship tracking', 'Help with luggage to the drop-off point'],
  },
  form: {
    heading: 'Plan your coast transfer',
    note: 'Two short steps. We reply with a fixed price, usually within [[DATA:response-time]].',
    step1: 'Your route',
    step2: 'Your details',
    next: 'Next',
    pickup: 'Pickup',
    pickupPh: 'e.g. Naples Airport NAP, Salerno station, Rome FCO',
    dropoff: 'Drop-off town',
    dropoffPh: 'Positano, Amalfi, Ravello… or Other',
    date: 'Date',
    time: 'Time',
    vehicle: 'Vehicle',
    vehicleNone: 'Suggest the right one',
    phone: 'Phone',
    hotel: 'Hotel name',
    hotelPh: 'So we can confirm the exact stop',
    notes: 'Notes',
    notesPh: 'Flight, train or ship, extra stops',
    returnTrip: 'Return trip',
    returnHint: 'add the return date and time in the notes',
    submit: 'Get my fixed price',
    submitNote: 'No payment needed to request a quote.',
  },
  towns: {
    eyebrow: 'West to east',
    heading: 'Choose your town on the coast',
    lead: 'From Positano in the west to Vietri sul Mare in the east, the SS163 links them all. Pick a town to see where the car stops and how long it takes to get there.',
    tabsLabel: 'Towns on the Amalfi Coast, west to east',
    stop: 'Car stops at',
    fromNaples: 'From Naples',
    fromSalerno: 'From Salerno',
    book: 'Book a transfer to {town}',
    west: 'West',
    east: 'East',
    note: 'Car stops and drive times [[VERIFY:loc-amalfi-dropoffs]] [[VERIFY:loc-amalfi-distances]]',
  },
  matrix: {
    eyebrow: 'Routes',
    heading: 'Amalfi Coast transfer times: which town, from where',
    lead: 'The routes our guests book most, in one table. Click any cell to fill in your booking form.',
    caption: 'Approximate distance and drive time to Positano, Amalfi and Ravello',
    from: 'From',
    book: 'Book',
    under: 'In July and August the coast road can add 30 to 60 minutes. We time your pickup around it.',
    note: '[[VERIFY:loc-amalfi-distances]]',
  },
  road: {
    eyebrow: 'The SS163',
    heading: 'Driving the Amalfi Coast road: why a driver makes sense',
    lead: 'The SS163 is one of the most beautiful roads in Europe, and one of the hardest to drive.',
    cards: [
      { icon: 'route' as IconName, title: 'Narrow bends and big buses', body: 'For long stretches two vehicles can barely pass, and the SITA buses need the whole road on the hairpins. Our drivers know where to wait and where to go.' },
      { icon: 'parking' as IconName, title: 'Parking is scarce and expensive', body: 'Towns have very few spaces, and in summer they fill early. With a driver there’s nothing to park: you step out and the car moves on.' },
      { icon: 'calendar' as IconName, title: 'Summer plate rules', body: 'On peak days, visitors’ cars can only use the road on alternate dates by number plate. We plan your route and timing around these rules, so you don’t have to.' },
    ],
    line: 'You enjoy the view from the passenger seat. That’s the point.',
  },
  cars: {
    eyebrow: 'Fleet',
    heading: 'Which car for the Amalfi Coast?',
    lead: 'All our cars are recent Mercedes and BMW. On this road, the right choice depends on your group and your luggage.',
    noteLabel: 'Road note:',
    book: 'Book this car',
    items: [
      { id: 'couple', title: 'For two', cars: ['e-class', '5-series'], body: 'Comfortable and easy on the bends; room for two large cases.', note: 'the smoothest pick for Positano’s narrow upper road.' },
      { id: 'special', title: 'For a special trip', cars: ['s-class', '7-series'], body: 'Extra legroom and quiet for the long run from Rome or a honeymoon arrival.', note: 'allow a few extra minutes on the tightest hairpins.' },
      { id: 'group', title: 'For families and groups', cars: ['v-class'], body: 'Up to 7 passengers and serious luggage space.', note: 'our most booked car for the coast, because nobody wants to split a group in two cars.' },
    ],
    capacity: 'Capacities: [[VEHICLE:fleet-capacity]]',
  },
  destinations: {
    eyebrow: 'Sights',
    heading: 'Top ==Destinations== on the Amalfi Coast',
    lead: 'Ten places our guests ask for, and where the car can leave you for each.',
    stop: 'Car stops',
    beyond: 'Beyond the coast',
    beyondItems: ['Sorrento', 'Capri (ferry from Positano or Amalfi in season)', 'Pompeii (on the way from Naples)'],
    note: '[[VERIFY:loc-amalfi-dropoffs]]',
  },
  trips: {
    eyebrow: 'Day trips',
    heading: 'Day trips from the Amalfi Coast',
    lead: 'Stay on the coast, see more of Campania. The button fills in your booking form.',
    fromAmalfi: 'from Amalfi',
    book: 'Book this trip',
    from: 'From €',
    naples: 'Our Naples page',
    note: '[[VERIFY:loc-amalfi-distances]]',
  },
  seasons: {
    eyebrow: 'When to go',
    heading: 'Amalfi Coast weather and the best time to go',
    lead: 'The coast changes completely with the seasons. Here’s what each month is like.',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthsLong: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    centre: 'Average °C, high / low',
    now: 'This month',
    high: 'High',
    low: 'Low',
    month: 'Month',
    notes: 'Seasonal notes',
    flags: {
      ferry: 'Coast ferries: roughly April to October [[VERIFY:loc-amalfi-ferry-season]]',
      plates: 'Plate-rule days for visitors’ cars: peak summer. We plan around them.',
      closed: 'Many hotels closed: November to March',
      festival: 'Ravello Festival: summer',
      lemons: 'Lemon season: spring and summer',
    },
    tipLabel: 'Driver tip:',
    tip: 'May, June and September give you warm sea, open hotels and lighter traffic than August. Book the earliest pickup from Naples in high season and you beat most of the coast-road queues.',
    caption: 'Average monthly temperatures and seasonal notes for the Amalfi Coast.',
    note: '[[VERIFY:loc-amalfi-climate]]',
  },
  why: {
    eyebrow: 'Why us',
    heading: 'Why travellers book their Amalfi Coast driver with us',
    items: [
      { icon: 'tag' as IconName, title: 'Fixed price', body: 'One quote before you book, tolls and fuel included [[VERIFY:loc-amalfi-price-includes]]' },
      { icon: 'route' as IconName, title: 'Coast-road drivers', body: 'They drive the SS163 every day and know every lay-by' },
      { icon: 'luggage' as IconName, title: 'Luggage handled', body: 'Help to the drop-off point; porter on request where available [[VERIFY:loc-amalfi-porter]]' },
      { icon: 'car' as IconName, title: 'Mercedes & BMW', body: 'Recent, clean, air-conditioned' },
    ],
    videoNote: '21:9 poster, car on a coast-road bend',
    videoTitle: 'Ciao Italian Taxi Service car driving the Amalfi Coast road above the sea',
  },
  hotels: {
    eyebrow: 'Hotels',
    heading: 'Top ==Hotels== on the Amalfi Coast',
    lead: 'Where our guests stay, and where the car stops for each.',
    tabsLabel: 'Hotels by town',
    stop: 'Car stops at',
    book: 'Book a transfer to this hotel',
    stars: 'Stars [[VERIFY:loc-amalfi-hotel-stars]]',
    note: 'Car stop for each hotel [[VERIFY:loc-amalfi-hotel-access]] · Listed for convenience only, with no partnership implied.',
  },
  nearby: {
    eyebrow: 'Nearby',
    heading: 'Nearby cities and places',
    soon: 'Coming soon',
    hub: 'See all the cities we cover',
  },
  blog: {
    eyebrow: 'Travel blog',
    heading: 'Amalfi Coast travel guides',
    soon: 'Coming soon',
    all: 'All Amalfi Coast guides',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Amalfi Coast transfers: your questions',
    items: [
      { q: 'How do I get from Naples airport to Positano?', a: 'The easiest way is a private transfer: about 60 km and 1 h 20 outside summer traffic. Your driver meets you in arrivals and takes you to the closest point to your hotel, with no bus changes or luggage on ferries.' },
      { q: 'How long is the transfer from Naples to Amalfi or Ravello?', a: 'About 1 h 30 to Amalfi and 1 h 25 to Ravello from central Naples or the airport. Allow extra time in July and August.' },
      { q: 'Is it better to arrive via Naples or Salerno?', a: 'For Positano and Praiano, Naples is usually best. For Amalfi, Ravello, Minori and Maiori, Salerno station is closer: about 45 minutes to Amalfi.' },
      { q: 'Can you pick us up at Rome airport and drive to the Amalfi Coast?', a: 'Yes. Rome Fiumicino to Positano or Amalfi is about 3 h 45 by car, door to door, with a comfort stop on request.' },
      { q: 'Can the car drive to our hotel in Positano?', a: 'Some hotels sit on the road, many don’t. Positano is built on steps, so we drop you at the closest road point and help with your luggage. Tell us your hotel and we’ll confirm the exact stop.' },
      { q: 'Do the summer plate restrictions on the Amalfi Coast road affect our transfer?', a: 'On peak days, visitors’ cars can only use the SS163 on alternate dates by number plate. We plan your route and timing around these rules, so you don’t need to worry about them.' },
      { q: 'Can you drop us at the start of the Path of the Gods and collect us in Positano?', a: 'Yes. We drop you at Bomerano (Agerola) and meet you at the end in Positano or Nocelle at the time you choose.' },
      { q: 'Can you collect cruise passengers in Naples or Salerno for a day on the coast?', a: 'Yes. We meet you at the cruise terminal, drive the coast with stops at Positano, Amalfi or Ravello, and get you back on board with time to spare.' },
    ],
  },
  routeMap: {
    eyebrow: 'The coast road',
    heading: 'Where we drive on the Amalfi Coast',
    summary: 'One road, many towns. These are the routes our cars run every day.',
    capri: 'Capri: ferry only, in season.',
    footnote: 'Illustrative map, not to scale. Distances and times are approximate and depend on traffic.',
    cta: 'Get a fixed price for your ride',
  },
  cta: {
    heading: 'Your coast transfer, sorted',
    body: 'Tell us where you land and where you’re staying. We’ll send a fixed price and take care of the road.',
    book: 'Get my fixed price',
    email: 'Email us',
  },
  bookNow: 'Book now',
};

export type AmalfiCopy = typeof en;

const it: AmalfiCopy = {
  meta: {
    title: 'Autista privato in Costiera Amalfitana | Ciao Italian Taxi Service',
    description:
      'Transfer privati per Positano, Amalfi e Ravello dall’aeroporto di Napoli, da Roma, Salerno e dai porti crociere. Mercedes e BMW, preventivo fisso.',
    ogTitle: 'Autista privato e transfer in Costiera Amalfitana',
    ogDescription:
      'Aeroporto di Napoli–Positano, Roma–Amalfi, Salerno–Ravello: transfer a prezzo fisso in Mercedes o BMW lungo la strada costiera.',
  },
  sectionLabel: 'Sezione',
  hero: {
    eyebrow: 'Costiera Amalfitana · Positano · Amalfi · Ravello · da NAP, FCO, Salerno',
    h1: 'Autista privato in Costiera Amalfitana: Positano, Amalfi, Ravello e la strada che le unisce',
    lead:
      'La Costiera Amalfitana è una sola strada e una dozzina di paesi aggrappati alla roccia. Arrivarci con i bagagli, e spostarsi da un paese all’altro d’estate, è la parte che nessuno mette in cartolina. Il nostro servizio di autista privato in Costiera vi accoglie all’aeroporto di Napoli, alle stazioni di Napoli o Salerno, al porto crociere o persino a Roma Fiumicino, e vi porta lungo la strada costiera fino al punto più vicino al vostro hotel. Un preventivo fisso, una Mercedes o una BMW e un autista che percorre queste curve ogni giorno.',
    trust: ['Prezzo fisso prima di prenotare', 'Monitoraggio di voli e navi', 'Aiuto con i bagagli fino al punto di sosta'],
  },
  form: {
    heading: 'Organizzate il vostro transfer in Costiera',
    note: 'Due brevi passi. Vi rispondiamo con un prezzo fisso, di solito entro [[DATA:response-time]].',
    step1: 'Il vostro percorso',
    step2: 'I vostri dati',
    next: 'Avanti',
    pickup: 'Partenza',
    pickupPh: 'es. Aeroporto di Napoli NAP, stazione di Salerno, Roma FCO',
    dropoff: 'Destinazione',
    dropoffPh: 'Positano, Amalfi, Ravello… o Altro',
    date: 'Data',
    time: 'Ora',
    vehicle: 'Veicolo',
    vehicleNone: 'Consigliateci voi',
    phone: 'Telefono',
    hotel: 'Hotel',
    hotelPh: 'Per confermarvi il punto di sosta esatto',
    notes: 'Note',
    notesPh: 'Volo, treno o nave, soste extra',
    returnTrip: 'Andata e ritorno',
    returnHint: 'indicate data e ora del ritorno nelle note',
    submit: 'Ricevete il prezzo fisso',
    submitNote: 'Nessun pagamento per richiedere un preventivo.',
  },
  towns: {
    eyebrow: 'Da ovest a est',
    heading: 'Scegliete il vostro paese in Costiera',
    lead: 'Da Positano a ovest fino a Vietri sul Mare a est, la SS163 li unisce tutti. Scegliete un paese per vedere dove si ferma l’auto e quanto dura il viaggio.',
    tabsLabel: 'Paesi della Costiera Amalfitana, da ovest a est',
    stop: 'Sosta auto',
    fromNaples: 'Da Napoli',
    fromSalerno: 'Da Salerno',
    book: 'Prenotate un transfer per {town}',
    west: 'Ovest',
    east: 'Est',
    note: 'Punti di sosta e tempi [[VERIFY:loc-amalfi-dropoffs]] [[VERIFY:loc-amalfi-distances]]',
  },
  matrix: {
    eyebrow: 'Percorsi',
    heading: 'Tempi di transfer in Costiera Amalfitana: quale paese, da dove',
    lead: 'I percorsi più richiesti in un’unica tabella. Cliccate una cella per compilare il modulo.',
    caption: 'Distanza e tempo di guida indicativi per Positano, Amalfi e Ravello',
    from: 'Da',
    book: 'Prenota',
    under: 'A luglio e agosto la strada costiera può aggiungere da 30 a 60 minuti. Organizziamo l’orario di partenza di conseguenza.',
    note: '[[VERIFY:loc-amalfi-distances]]',
  },
  road: {
    eyebrow: 'La SS163',
    heading: 'La strada della Costiera Amalfitana: perché conviene un autista',
    lead: 'La SS163 è una delle strade più belle d’Europa, e una delle più difficili da guidare.',
    cards: [
      { icon: 'route' as IconName, title: 'Curve strette e autobus grandi', body: 'In molti tratti due veicoli passano a fatica, e sui tornanti gli autobus SITA occupano tutta la carreggiata. I nostri autisti sanno dove aspettare e quando passare.' },
      { icon: 'parking' as IconName, title: 'Parcheggi rari e costosi', body: 'I posti nei paesi sono pochissimi e d’estate si riempiono presto. Con l’autista non c’è nulla da parcheggiare: scendete e l’auto riparte.' },
      { icon: 'calendar' as IconName, title: 'Targhe alterne d’estate', body: 'Nei giorni di punta le auto dei visitatori possono percorrere la strada solo a giorni alterni in base alla targa. Le teniamo in conto noi quando pianifichiamo percorso e orari.' },
    ],
    line: 'Voi vi godete il panorama dal sedile. È proprio questo il punto.',
  },
  cars: {
    eyebrow: 'Flotta',
    heading: 'Quale auto per la Costiera Amalfitana?',
    lead: 'Tutte le nostre auto sono Mercedes e BMW recenti. Su questa strada la scelta giusta dipende dal gruppo e dai bagagli.',
    noteLabel: 'Nota:',
    book: 'Prenotate questa auto',
    items: [
      { id: 'couple', title: 'In due', cars: ['e-class', '5-series'], body: 'Comode e agili in curva, con spazio per due valigie grandi.', note: 'la scelta più fluida per la strada alta di Positano.' },
      { id: 'special', title: 'Per un viaggio speciale', cars: ['s-class', '7-series'], body: 'Più spazio e silenzio per il lungo viaggio da Roma o un arrivo in luna di miele.', note: 'qualche minuto in più sui tornanti più stretti.' },
      { id: 'group', title: 'Famiglie e gruppi', cars: ['v-class'], body: 'Fino a 7 passeggeri e tanto spazio per i bagagli.', note: 'la più richiesta in Costiera, perché nessuno vuole dividere il gruppo in due auto.' },
    ],
    capacity: 'Capienza: [[VEHICLE:fleet-capacity]]',
  },
  destinations: {
    eyebrow: 'Da vedere',
    heading: 'Top ==Destinazioni== in Costiera Amalfitana',
    lead: 'Dieci luoghi che i nostri ospiti chiedono, e dove l’auto vi può lasciare.',
    stop: 'Sosta',
    beyond: 'Oltre la Costiera',
    beyondItems: ['Sorrento', 'Capri (traghetto da Positano o Amalfi in stagione)', 'Pompei (lungo la strada da Napoli)'],
    note: '[[VERIFY:loc-amalfi-dropoffs]]',
  },
  trips: {
    eyebrow: 'Gite',
    heading: 'Gite di un giorno dalla Costiera Amalfitana',
    lead: 'Restate in Costiera e scoprite il resto della Campania. Il pulsante compila il modulo per voi.',
    fromAmalfi: 'da Amalfi',
    book: 'Prenotate questa gita',
    from: 'Da €',
    naples: 'La nostra pagina su Napoli',
    note: '[[VERIFY:loc-amalfi-distances]]',
  },
  seasons: {
    eyebrow: 'Quando andare',
    heading: 'Meteo in Costiera Amalfitana e periodo migliore',
    lead: 'La Costiera cambia completamente con le stagioni. Ecco com’è ogni mese.',
    months: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'],
    monthsLong: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
    centre: '°C medi, max / min',
    now: 'Questo mese',
    high: 'Max',
    low: 'Min',
    month: 'Mese',
    notes: 'Note stagionali',
    flags: {
      ferry: 'Traghetti in Costiera circa aprile–ottobre [[VERIFY:loc-amalfi-ferry-season]]',
      plates: 'Giorni di targhe alterne per le auto dei visitatori in piena estate (le teniamo in conto noi)',
      closed: 'Molti hotel chiusi da novembre a marzo',
      festival: 'Ravello Festival in estate',
      lemons: 'Stagione dei limoni in primavera ed estate',
    },
    tipLabel: 'Consiglio dell’autista:',
    tip: 'maggio, giugno e settembre offrono mare caldo, hotel aperti e meno traffico di agosto. In alta stagione scegliete la partenza più presto da Napoli e evitate gran parte delle code.',
    caption: 'Temperature medie mensili e note stagionali della Costiera Amalfitana.',
    note: '[[VERIFY:loc-amalfi-climate]]',
  },
  why: {
    eyebrow: 'Perché noi',
    heading: 'Perché i viaggiatori scelgono noi come autista in Costiera',
    items: [
      { icon: 'tag' as IconName, title: 'Prezzo fisso', body: 'Un preventivo prima di prenotare, pedaggi e carburante inclusi [[VERIFY:loc-amalfi-price-includes]]' },
      { icon: 'route' as IconName, title: 'Autisti della Costiera', body: 'Percorrono la SS163 ogni giorno e ne conoscono ogni piazzola' },
      { icon: 'luggage' as IconName, title: 'Bagagli gestiti', body: 'Aiuto fino al punto di sosta; facchino su richiesta dove disponibile [[VERIFY:loc-amalfi-porter]]' },
      { icon: 'car' as IconName, title: 'Mercedes e BMW', body: 'Auto recenti, pulite e climatizzate' },
    ],
    videoNote: 'Poster 21:9, auto su un tornante della strada costiera',
    videoTitle: 'Auto di Ciao Italian Taxi Service sulla strada della Costiera Amalfitana sopra il mare',
  },
  hotels: {
    eyebrow: 'Hotel',
    heading: 'Top ==Hotel== in Costiera Amalfitana',
    lead: 'Dove soggiornano i nostri ospiti, e dove si ferma l’auto per ciascun hotel.',
    tabsLabel: 'Hotel per paese',
    stop: 'Sosta',
    book: 'Prenotate un transfer per questo hotel',
    stars: 'Stelle [[VERIFY:loc-amalfi-hotel-stars]]',
    note: 'Punto di sosta per ogni hotel [[VERIFY:loc-amalfi-hotel-access]] · Elenco solo indicativo, senza alcuna collaborazione.',
  },
  nearby: {
    eyebrow: 'Nei dintorni',
    heading: 'Città e luoghi vicini',
    soon: 'In arrivo',
    hub: 'Tutte le città che serviamo',
  },
  blog: {
    eyebrow: 'Blog di viaggio',
    heading: 'Guide di viaggio sulla Costiera Amalfitana',
    soon: 'In arrivo',
    all: 'Tutte le guide sulla Costiera',
  },
  faq: {
    eyebrow: 'Domande frequenti',
    heading: 'Transfer in Costiera Amalfitana: le vostre domande',
    items: [
      { q: 'Come si arriva dall’aeroporto di Napoli a Positano?', a: 'Il modo più semplice è un transfer privato: circa 60 km e 1 h 20 fuori dal traffico estivo. L’autista vi accoglie agli arrivi e vi porta al punto più vicino al vostro hotel, senza cambi di autobus né valigie sui traghetti.' },
      { q: 'Quanto dura il transfer da Napoli ad Amalfi o Ravello?', a: 'Circa 1 h 30 per Amalfi e 1 h 25 per Ravello dal centro di Napoli o dall’aeroporto. A luglio e agosto calcolate più tempo.' },
      { q: 'Conviene arrivare da Napoli o da Salerno?', a: 'Per Positano e Praiano di solito conviene Napoli. Per Amalfi, Ravello, Minori e Maiori la stazione di Salerno è più vicina: circa 45 minuti fino ad Amalfi.' },
      { q: 'Potete prenderci all’aeroporto di Roma e portarci in Costiera?', a: 'Sì. Da Roma Fiumicino a Positano o Amalfi ci vogliono circa 3 h 45 in auto, da porta a porta, con una sosta su richiesta.' },
      { q: 'L’auto può arrivare fino al nostro hotel a Positano?', a: 'Alcuni hotel sono sulla strada, molti no. Positano è costruita a gradoni: vi lasciamo nel punto stradale più vicino e vi aiutiamo con i bagagli. Indicateci l’hotel e vi confermiamo il punto esatto.' },
      { q: 'Le targhe alterne estive in Costiera riguardano il nostro transfer?', a: 'Nei giorni di punta le auto dei visitatori possono percorrere la SS163 solo a giorni alterni in base alla targa. Teniamo in conto queste regole quando pianifichiamo percorso e orari, così voi non dovete pensarci.' },
      { q: 'Potete lasciarci all’inizio del Sentiero degli Dei e riprenderci a Positano?', a: 'Sì. Vi lasciamo a Bomerano (Agerola) e vi aspettiamo all’arrivo a Positano o Nocelle all’orario che preferite.' },
      { q: 'Potete accogliere i crocieristi a Napoli o Salerno per una giornata in Costiera?', a: 'Sì. Vi aspettiamo al terminal crociere, percorriamo la Costiera con soste a Positano, Amalfi o Ravello e vi riportiamo a bordo con largo anticipo.' },
    ],
  },
  routeMap: {
    eyebrow: 'La strada costiera',
    heading: 'Dove vi portiamo in Costiera Amalfitana',
    summary: 'Una strada, tanti paesi. Questi sono i percorsi che le nostre auto fanno ogni giorno.',
    capri: 'Capri: solo traghetto, in stagione.',
    footnote: 'Mappa illustrativa, non in scala. Distanze e tempi sono indicativi e dipendono dal traffico.',
    cta: 'Ricevete un prezzo fisso per il vostro percorso',
  },
  cta: {
    heading: 'Il vostro transfer in Costiera, già organizzato',
    body: 'Diteci dove atterrate e dove alloggiate. Vi inviamo un prezzo fisso e alla strada pensiamo noi.',
    book: 'Ricevete il prezzo fisso',
    email: 'Scriveteci',
  },
  bookNow: 'Prenotate ora',
};

export const amalfiCopy: Record<Lang, AmalfiCopy> = { en, it };
