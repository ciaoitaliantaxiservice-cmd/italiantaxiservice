# Links to add later

Pages that the site already points at with `href="#"` (or not at all yet),
because the page they should open does not exist. When one is built, swap
the `#` for its URL (EN and IT) and delete its row here. In the code, each
spot is marked `// TODO: link … page when created`.

## Rome page: "Major cities near Rome" (`src/components/sections/RomeBody.tsx`, data in `src/data/rome.ts` → `romeNearby`)

| City | EN page to create | IT page to create | Status |
|---|---|---|---|
| Pisa | `/en/locations/pisa/` | `/it/localita/pisa/` | `href="#"` |
| Siena | `/en/locations/siena/` | `/it/localita/siena/` | `href="#"` |
| Perugia | `/en/locations/perugia/` | `/it/localita/perugia/` | `href="#"` |
| Orvieto | `/en/locations/orvieto/` | `/it/localita/orvieto/` | `href="#"` |
| Assisi | `/en/locations/assisi/` | `/it/localita/assisi/` | `href="#"` |
| Viterbo | `/en/locations/viterbo/` | `/it/localita/viterbo/` | `href="#"` |

## Rome page: "Top destinations in Rome" (`romeDestinations`)

Sight pages now have a URL pattern (3 Dec 2026, see "Homepage: Browse
Italy's top attractions" below): `/en/attractions/{sight}-{city}/` and
`/it/attrazioni/{luogo}-{citta}/`. Use the same slugs here when the pages
exist (Colosseum and Trevi Fountain already have theirs).

| Destination | Status |
|---|---|
| Colosseum | `href="#"` |
| Vatican & St. Peter's | `href="#"` |
| Trevi Fountain | `href="#"` |
| Pantheon | `href="#"` |
| Spanish Steps | `href="#"` |
| Roman Forum | `href="#"` |
| Trastevere | `href="#"` |
| Villa Borghese | `href="#"` |

## Rome page: cards that should link to their own page once built

Today these cards only have a "Book" button that fills in the form.

| Card | EN page to create | IT page to create |
|---|---|---|
| Fiumicino Airport (FCO) | `/en/airport-transfers/rome-fiumicino/` | `/it/transfer-aeroporto/roma-fiumicino/` |
| Ciampino Airport (CIA) | `/en/airport-transfers/rome-ciampino/` | `/it/transfer-aeroporto/roma-ciampino/` |
| Rome → Florence | `/en/routes/rome-to-florence/` | `/it/tratte/roma-firenze/` |
| Rome → Naples | `/en/routes/rome-to-naples/` | `/it/tratte/roma-napoli/` |
| Rome → Amalfi Coast | `/en/routes/rome-to-amalfi-coast/` | `/it/tratte/roma-costiera-amalfitana/` |
| Rome → Positano | `/en/routes/rome-to-positano/` | `/it/tratte/roma-positano/` |
| Rome → Pisa | `/en/routes/rome-to-pisa/` | `/it/tratte/roma-pisa/` |
| Rome → Siena | `/en/routes/rome-to-siena/` | `/it/tratte/roma-siena/` |
| Rome → Orvieto | `/en/routes/rome-to-orvieto/` | `/it/tratte/roma-orvieto/` |
| Rome → Tivoli | `/en/routes/rome-to-tivoli/` | `/it/tratte/roma-tivoli/` |
| Rome → Civitavecchia | `/en/routes/rome-to-civitavecchia/` | `/it/tratte/roma-civitavecchia/` |

## Milan page: "Cities near Milan" (`src/components/sections/MilanBody.tsx`, data in `src/data/milan.ts` → `milanNearby`)

| City | EN page to create | IT page to create | Status |
|---|---|---|---|
| Monza | `/en/locations/monza/` | `/it/localita/monza/` | `href="#"` |
| Pavia | `/en/locations/pavia/` | `/it/localita/pavia/` | `href="#"` |
| Como | `/en/locations/como/` (or the planned `/en/locations/lake-como/`) | `/it/localita/como/` (or `/it/localita/lago-di-como/`) | `href="#"` |
| Bergamo | `/en/locations/bergamo/` | `/it/localita/bergamo/` | `href="#"` |
| Lugano | `/en/cross-border-transfers/milan-to-lugano/` (playbook §2.2) | `/it/transfer-internazionali/milano-lugano/` | `href="#"` |
| Brescia | `/en/locations/brescia/` | `/it/localita/brescia/` | `href="#"` |
| Turin | `/en/locations/turin/` | `/it/localita/torino/` | `href="#"` |
| Verona | `/en/locations/verona/` | `/it/localita/verona/` | `href="#"` |

## Milan page: "Top destinations in Milan" (`milanDestinations`)

Same open question as Rome: no URL pattern for sight pages yet.

| Destination | Status |
|---|---|
| Duomo di Milano | `href="#"` |
| Galleria Vittorio Emanuele II | `href="#"` |
| The Last Supper / Il Cenacolo | `href="#"` |
| Navigli | `href="#"` |
| Brera | `href="#"` |
| Porta Nuova | `href="#"` |
| Castello Sforzesco | `href="#"` |
| Teatro alla Scala | `href="#"` |

## Florence page (`src/components/sections/FlorenceBody.tsx`, data in `src/data/florence.ts`)

Live links on the page: the Rome location page (Florence to Rome row), the
Locations hub (breadcrumb and "See all the cities we cover") and the five
Florence guides. Everything else is `href="#"` until its page exists.

| Link text (EN / IT) | Target when live (EN / IT) | Where on the Florence page |
|---|---|---|
| Florence airport transfer options / transfer dall’aeroporto di Firenze | `/en/airport-transfers/florence-peretola/` · `/it/transfer-aeroporto/firenze-peretola/` | Airport section (`todo:florence-airport-page`) |
| Pisa Airport transfer page / pagina dedicata ai transfer dall’aeroporto di Pisa | `/en/airport-transfers/pisa-galilei/` · `/it/transfer-aeroporto/pisa-galilei/` | Blog post "Pisa Airport to Florence" (`todo:pisa-airport-page`) |
| Pisa, Siena, Lucca, Bologna, Arezzo, San Gimignano | `/en/locations/{city}/` · `/it/localita/{citta}/` | Nearby cities |
| Route guide: Florence to Rome, Venice, Milan, Pisa, Siena, Bologna, Forte dei Marmi | `/en/routes/florence-to-{city}/` · `/it/tratte/firenze-{citta}/` | Day trips tab "One-way transfers" |
| 10 attraction cards (Duomo, Uffizi, Accademia, Ponte Vecchio, Signoria, Piazzale Michelangelo, Pitti/Boboli, Mercato Centrale, Santa Croce, Medici Chapels) | future attraction pages | Top Destinations |
| 6 hotel cards | future hotel pages (if any); today the button fills in the form | Top Hotels |
| "All Florence guides" | today `/en/blog/#guides-florence` (live); posts 6 to 12 of `florence-blog-plan.md` join that list when written | Blog preview |

The Rome page's "Florence" nearby card now links to the Florence page. The
Milan page has no Florence card.

## Venice page (`src/components/sections/VeniceBody.tsx`, data in `src/data/venice.ts`)

Live links on the page: the Florence and Milan location pages (one-way rides
tab), the Locations hub, the blog hub and the access-fee site (external).
Everything else is `href="#"` until its page exists.

| Link text (EN / IT) | Target when live (EN / IT) | Where on the Venice page |
|---|---|---|
| Venice airport transfer options / transfer dall’aeroporto di Venezia | `/en/airport-transfers/venice-marco-polo/` · `/it/transfer-aeroporto/venezia-marco-polo/` | Airport tickets (`todo:venice-airport-page`) |
| Padua, Treviso, Verona, Vicenza, Cortina d’Ampezzo, Trieste | `/en/locations/{city}/` · `/it/localita/{citta}/` | Nearby cities |
| Route guide: Venice to Trieste, Bologna, Ljubljana, Florence, Milan, Lake Como | `/en/routes/venice-to-{city}/` · `/it/tratte/venezia-{citta}/` (Ljubljana: cross-border pattern, playbook §2) | Ride ribbon, tab "One-way rides" |
| 12 sight cards (Piazza San Marco, Basilica and Campanile, Doge’s Palace, Rialto, Grand Canal, Accademia, Guggenheim, Salute, Bovolo, Acqua Alta, La Fenice, Frari) | `/en/attractions/{sight}-venice/` · `/it/attrazioni/{luogo}-venezia/` (St Mark’s Square is already in the homepage table below) | Top Destinations |
| 3 planned guides: Venice in one day; Marco Polo Airport to Venice; Venice to the Dolomites by car | `/en/blog/{slug}/` · `/it/blog/{slug}/` | Blog preview ("Coming soon") |
| 6 hotel cards | none: the button fills in the form ("Piazzale Roma, for {hotel}") | Top Hotels |

The Florence page's "Venice" one-way row now links to the Venice page, and
the homepage St Mark’s card (fallback `venice`) links to it too. The Rome
page has no Venice card.

## Naples page (`src/components/sections/NaplesBody.tsx`, data in `src/data/naples.ts`)

Live links on the page: the Amalfi Coast page (day-trip steps, nearby), Rome
and Florence (one-way rides, nearby), the Locations hub. Everything else is
`href="#"` until its page exists.

| Link text (EN / IT) | Target when live (EN / IT) | Where on the Naples page |
|---|---|---|
| Naples airport transfer options / transfer dall’aeroporto di Napoli | `/en/airport-transfers/naples-capodichino/` · `/it/transfer-aeroporto/napoli-capodichino/` | Hub switcher (`todo:naples-airport-page`) |
| Sorrento, Pompeii, Salerno, Caserta | `/en/locations/{city}/` · `/it/localita/{citta}/` | Nearby cities |
| 10 destination tiles (Spaccanapoli, Plebiscito, Castel dell’Ovo, Castel Nuovo, MANN, Duomo, Galleria Umberto, Gesù Nuovo, Quartieri Spagnoli, Chiaia) | `/en/attractions/{sight}-naples/` · `/it/attrazioni/{luogo}-napoli/` | Top Destinations |
| 3 planned guides: Naples to Pompeii; Naples airport to Capri; Pompeii and Vesuvius in one day | `/en/blog/{slug}/` · `/it/blog/{slug}/` (naples blog plan) | Blog preview ("Coming soon") |
| All Naples guides / Tutte le guide su Napoli | a Naples guides list (blog tag or hub) | Blog preview button |
| Route pages: naples-to-positano, -amalfi, -sorrento, -pompeii, -salerno, -rome | `/en/routes/naples-to-{x}/` · `/it/tratte/napoli-{x}/` | Not linked yet (no "Route guide" link on this page) |
| 8 hotel rows | none: the link fills in the form ("{hotel}, Naples") | Top Hotels |

## Amalfi Coast page (`src/components/sections/AmalfiBody.tsx`, data in `src/data/amalfi.ts`)

Live links on the page: Naples (day-trip postcard, nearby), Rome (nearby),
the Locations hub. This page is the future parent of the Positano, Amalfi and
Ravello town pages.

| Link text (EN / IT) | Target when live (EN / IT) | Where on the Amalfi Coast page |
|---|---|---|
| Town pages: Positano, Amalfi, Ravello | `/en/locations/positano/` etc. (parent `loc-amalfi-coast`) | Town strip cards (today they keep the `#positano`… anchors) |
| Sorrento, Salerno, Pompeii, Capri | `/en/locations/{city}/` · `/it/localita/{citta}/` | Nearby; "Beyond the coast" chips (plain text today) |
| 10 destination panels | `/en/attractions/{sight}-amalfi-coast/` · `/it/attrazioni/{luogo}-costiera-amalfitana/` | Top Destinations |
| 3 planned guides: Naples to Positano; Rome to the Amalfi Coast; Path of the Gods | `/en/blog/{slug}/` · `/it/blog/{slug}/` (amalfi coast blog plan) | Blog preview ("Coming soon") |
| All Amalfi Coast guides / Tutte le guide sulla Costiera | an Amalfi Coast guides list | Blog preview button |
| Airport pages (naples-capodichino, salerno-costa-damalfi, rome-fiumicino) and airport-destination pages (`/en/airport-transfers/naples-capodichino/positano/`, `…/amalfi/`, `/en/airport-transfers/rome-fiumicino/amalfi-coast/`) | per playbook §2 | Not linked yet (matrix rows are the natural place) |
| Route pages: naples-to-ravello, salerno-to-positano, naples-cruise-port-to-amalfi | `/en/routes/{x}/` · `/it/tratte/{x}/` | Not linked yet |
| 10 hotel rows | none: the button fills in the form ("{hotel}, {town}") | Top Hotels |

## Milan page: cards that should link to their own page once built

Today these only fill in the booking form.

| Card | EN page to create | IT page to create |
|---|---|---|
| Malpensa (MXP) | `/en/airport-transfers/milan-malpensa/` | `/it/transfer-aeroporto/milano-malpensa/` |
| Linate (LIN) | `/en/airport-transfers/milan-linate/` | `/it/transfer-aeroporto/milano-linate/` |
| Bergamo (BGY) | `/en/airport-transfers/milan-bergamo/` | `/it/transfer-aeroporto/bergamo-orio-al-serio/` |
| Milan → Como, Bellagio, Stresa, Turin, Verona, Venice | `/en/routes/milan-to-{city}/` | `/it/tratte/milano-{citta}/` |
| Milan → Serravalle, Fidenza Village, Franciacorta Village | decide: route pages or day-trip pages | |
| Milan → Lugano | `/en/cross-border-transfers/milan-to-lugano/` | `/it/transfer-internazionali/milano-lugano/` |

The route and airport hubs (`/en/routes/`, `/en/airport-transfers/` and
their IT versions) must go live first (playbook §2.2: children never exist
without their hub). The homepage "Where We Serve" links to Lake Como, Pisa,
Bologna and Verona are tracked in `docs/PLACEHOLDERS.md`.

## Homepage: "Browse Italy's top attractions" (`src/components/sections/TopAttractions.tsx`, data in `src/data/attractions.ts` → `attractions`)

URL pattern for attraction pages (decided 3 Dec 2026, playbook §2.2):
`/en/attractions/{sight}-{city}/` and `/it/attrazioni/{luogo}-{citta}/`.

These cards do **not** use `href="#"`. Until its page exists, each card links
to the closest page that does (the "Links to now" column). The swap is
automatic: `attractionHref()` links to the final URL as soon as a page with
that path is in the registry (`src/data/pages.ts`). So building the page is
enough; then delete its row here. To send a card somewhere else meanwhile,
change its `fallback` in `src/data/attractions.ts`.

| Attraction | EN page to create | IT page to create | Links to now |
|---|---|---|---|
| Colosseum, Forum & Palatine Hill | `/en/attractions/colosseum-rome/` | `/it/attrazioni/colosseo-roma/` | Rome page |
| St Mark's Square | `/en/attractions/st-marks-square-venice/` | `/it/attrazioni/piazza-san-marco-venezia/` | Venice page |
| Leaning Tower of Pisa | `/en/attractions/leaning-tower-pisa/` | `/it/attrazioni/torre-di-pisa/` | Florence page |
| Capri and the Blue Grotto | `/en/attractions/capri-blue-grotto/` | `/it/attrazioni/capri-grotta-azzurra/` | Amalfi Coast page |
| Uffizi Gallery | `/en/attractions/uffizi-gallery-florence/` | `/it/attrazioni/galleria-uffizi-firenze/` | Florence page |
| Pompeii | `/en/attractions/pompeii-ruins/` | `/it/attrazioni/scavi-di-pompei/` | Guide "Best day trips from Rome by car" |
| Trevi Fountain | `/en/attractions/trevi-fountain-rome/` | `/it/attrazioni/fontana-di-trevi-roma/` | Rome page |
| Vatican Museums | `/en/attractions/vatican-museums/` | `/it/attrazioni/musei-vaticani/` | Rome page |
| Duomo di Milano | `/en/attractions/milan-cathedral/` | `/it/attrazioni/duomo-di-milano/` | Milan page |

Before building the first attraction page, add the attractions hub
(`/en/attractions/`, `/it/attrazioni/`): the playbook's rule is that children
never go live without their hub.

## Homepage: "Frequently requested routes" route cards (`src/components/sections/HomeBody.tsx`, data in `src/data/content/en.ts` and `it.ts` → `home.routes`)

Redesign of 23 Dec 2026: the routes table became cards. Each card's title
(From → To) should link to its route or airport page once that page exists;
until then the title is plain text and the card's "Quote this route" button
fills the instant-quote form. The EN and IT lists are written separately and
are not the same six routes, so both are listed. URL patterns: playbook §2.2.

| Card (EN / IT) | EN page to create | IT page to create | Status |
|---|---|---|---|
| Fiumicino Airport (FCO) → Rome city centre / Aeroporto di Fiumicino → Roma centro | `/en/airport-transfers/rome-fiumicino/rome-city-centre/` | `/it/transfer-aeroporto/roma-fiumicino/roma-centro/` | not linked |
| Malpensa Airport (MXP) → Milan city centre / Aeroporto di Malpensa → Milano centro | `/en/airport-transfers/milan-malpensa/milan-city-centre/` | `/it/transfer-aeroporto/milano-malpensa/milano-centro/` | not linked |
| Florence → Siena and Chianti / Firenze → Chianti | `/en/routes/florence-to-siena/` | `/it/tratte/firenze-siena/` | not linked |
| Naples Airport (NAP) → Positano (EN only) | `/en/airport-transfers/naples-capodichino/positano/` | `/it/transfer-aeroporto/napoli-capodichino/positano/` | not linked |
| Aeroporto di Napoli → Sorrento (IT only) | `/en/airport-transfers/naples-capodichino/sorrento/` | `/it/transfer-aeroporto/napoli-capodichino/sorrento/` | not linked |
| Venice Airport (VCE) → Piazzale Roma / Aeroporto di Venezia → Piazzale Roma | `/en/airport-transfers/venice-marco-polo/piazzale-roma/` | `/it/transfer-aeroporto/venezia-marco-polo/piazzale-roma/` | not linked |
| Rome → Florence (EN only) | `/en/routes/rome-to-florence/` | `/it/tratte/roma-firenze/` | not linked |
| Milano → Lago di Como (IT only) | `/en/routes/milan-to-lake-como/` | `/it/tratte/milano-lago-di-como/` | not linked |
