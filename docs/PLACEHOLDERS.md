# Placeholders

Every `[[TYPE:ID]]` still on the site (see `docs/seo-site-expansion-playbook.md` §7).
The same ID is used in EN and IT, so one fix fills both. Delete a row when
it is filled.

Find them in the built site with
`grep -o 'data-placeholder="[^"]*"' -r dist | sort -u`, and in the source
with `grep -rn "PLACEHOLDER(" src`.

## Homepage hero illustration

Pages: `/en/` and `/it/`. Source: `src/assets/home/private-chauffeur-rome-airport-transfer.webp`.

| ID | Type | What's needed | Where to fill it | Status |
|---|---|---|---|---|
| home-hero-clean | IMG | The same illustration without the "Fiumicino airport transfer · approx. 45 min" card baked in (that text stays English on `/it/`). Once supplied, the card is rebuilt as a real EN/IT element over the image | replace the WebP above, then add the card in `HomeBody.tsx` | open |

## Homepage: "Where We Serve" / "Dove operiamo"

Pages: `/en/` and `/it/`.

| ID | Type | What's needed | Where to fill it | Status |
|---|---|---|---|---|
| stat-1 | TEXT | Number of cities and areas served, e.g. "10+" | `home.areas.stats` in `src/data/content/en.ts` and `it.ts` | open |
| stat-2 | TEXT | Number of airports covered | same | open |
| stat-3 | TEXT | Years of service | same | open |
| city-rome | IMG | Rome: the Colosseum in evening light | `photo` in `src/data/service-areas.ts` | open |
| city-milan | IMG | Milan: the Duomo spires | same | open |
| city-florence | IMG | Florence: rooftops and Brunelleschi’s dome | same | open |
| city-venice | IMG | Venice: the Grand Canal | same | open |
| city-naples | IMG | Naples: the bay with Vesuvius | same | open |
| city-amalfi-coast | IMG | Positano on the Amalfi Coast | same | open |
| city-lake-como | IMG | Bellagio lakefront on Lake Como | same | open |
| city-pisa | IMG | The Leaning Tower, Piazza dei Miracoli | same | open |
| city-bologna | IMG | Bologna’s Two Towers | same | open |
| city-verona | IMG | The Arena, Piazza Bra | same | open |

**City photo spec:** portrait 4:5 crop (at least 960×1200), WebP, with the
subject centred, because a dark overlay and the city name sit over the middle.
Each photo's alt text (EN and IT) is already written in
`content/image-alt-text.md`; choose a photo that matches it, or update the row.
Put the file in `src/assets/` under the key from that table, for example
`rome-service-area-colosseum.webp`.

## Homepage: "Browse Italy's top attractions" / "Le migliori attrazioni d’Italia"

Pages: `/en/` and `/it/`. Data in `src/data/attractions.ts`. Photo keys and
alt text: `content/image-alt-text.md`, "Pending photos (homepage attractions)".

| ID | Type | What's needed | Where to fill it | Status |
|---|---|---|---|---|
| home-attr-st-marks | IMG | St Mark’s Square, Venice | `photo` in `src/data/attractions.ts` | open |
| home-attr-leaning-tower | IMG | The Leaning Tower, Piazza dei Miracoli | same | open |
| home-attr-capri | IMG | Capri: the Faraglioni or the Blue Grotto | same | open |
| home-attr-uffizi | IMG | The Uffizi Gallery, Florence | same | open |
| home-attr-pompeii | IMG | The ruins of Pompeii with Vesuvius | same | open |
| home-attr-trevi | IMG | The Trevi Fountain, Rome | same | open |
| home-attr-vatican-museums | IMG | The Vatican Museums | same | open |
| home-attr-capri-rating | VERIFY | Google Maps rating and review count of the place itself (the figure supplied, 3.9 from 100 reviews, is a boat tour’s rating) | `rating`, `reviews` in `src/data/attractions.ts` | open |
| home-attr-uffizi-rating | VERIFY | Google Maps rating and review count of the Uffizi Gallery (the figure supplied, 4.0 from 48, is a guided tour’s) | same | open |
| home-attr-pompeii-rating | VERIFY | Google Maps rating and review count of the Pompeii archaeological park (the figure supplied, 4.8 from 1.7K, is a day tour’s) | same | open |

The Colosseum and Duomo di Milano cards use the Rome and Milan location
photos. Ratings shown are Google Maps figures supplied by the owner on
3 Dec 2026; refresh them now and then.

## The premium fleet (homepage "Vehicle types", Rome and Milan fleet sections, both booking forms)

Pages: `/en/`, `/it/`, the Rome page and the Milan page. One shared fleet
(owner decision, 24 Nov 2026: luxury cars only). All values go in
`src/data/fleet.ts`, and every page updates from there. Prices and capacities
are never added to the JSON-LD.

| ID | Type | What's needed | Status |
|---|---|---|---|
| vehicle-e-class, vehicle-5-series, vehicle-s-class, vehicle-7-series, vehicle-v-class | IMG | Photo of each car | open |
| e-class-pax, 5-series-pax, s-class-pax, 7-series-pax, v-class-pax | VEHICLE | Maximum passengers per car | open |
| e-class-bags, 5-series-bags, s-class-bags, 7-series-bags, v-class-bags | VEHICLE | Large suitcases per car | open |
| e-class-from, 5-series-from, s-class-from, 7-series-from, v-class-from | PRICE | One-way "from" price, EUR | open |

**Vehicle photo spec:** landscape 4:3 (at least 1200×900), WebP. Use the
actual car (or the same model and colour), front three-quarter view, with a
clean background. The alt text in `content/image-alt-text.md` assumes a black
car, so change it if the car is another colour.

**Adding or removing a car:** edit `fleet` in `src/data/fleet.ts`. The
homepage tabs and slides, the Rome and Milan fleet cards and every form's
vehicle list update from that.

## Rome page (`loc-rome`): `/en/locations/rome/` and `/it/localita/roma/`

Facts and copy live in `src/data/rome.ts`; each slot there has a
`// PLACEHOLDER(TYPE:ID)` comment. Prices and capacities never go into JSON-LD.

| ID | Type | What's needed | Status |
|---|---|---|---|
| (fleet) | — | The fleet cards use the shared fleet IDs above (`e-class-from`, `v-class-bags`…) | see above |
| loc-rome-fco-from, loc-rome-cia-from, loc-rome-civitavecchia-from, loc-rome-termini-from | PRICE | Fixed fare to central Rome, sedan | open |
| loc-rome-route-{florence, naples, amalfi-coast, positano, pisa, siena, orvieto, tivoli, civitavecchia}-from | PRICE | One-way "from" price per route, sedan | open |
| loc-rome-video | IMG | Intro video for "Why riders choose us", 16:9 | open |
| loc-rome-dest-{vatican, trevi, pantheon, spanish-steps, forum, trastevere, villa-borghese} | IMG | Destination photos, 4:3, at least 960×720, WebP (the Colosseum card uses the existing photo) | open |
| loc-rome-hotel-{hassler, de-russie, eden, st-regis, cavalieri, artemide} | IMG | Hotel photos you have the right to use, 4:3 | open |
| loc-rome-hotels | VERIFY | Confirm the hotel list and star ratings (no partnership is claimed) | open |
| loc-rome-faq-waiting | DATA | Free waiting time at the airports, in minutes | open |
| loc-rome-faq-payment | TEXT | Accepted payment methods and deposit policy | open |
| loc-rome-faq-cancellation | TEXT | Cancellation window and terms | open |

Alt text for every pending photo is already in `content/image-alt-text.md`
(section "Pending photos (Rome page…)"); the file name is the row key.

## Contact page: `/en/contact/` and `/it/contatti/`

Copy lives in `contact` in `src/data/content/en.ts` and `it.ts`.

| ID | Type | What's needed | Status |
|---|---|---|---|
| contact-response-time | TEXT | How soon you reply to messages (e.g. "2 hours"); shown in the success message, the "Fast reply" card and the first FAQ | open |
| contact-faq-payment | TEXT | Accepted payment methods and deposit policy (FAQ "How do I pay?") | open |
| contact-address | DATA | The address card: fill `site.address` in `src/data/site.mjs` (`[[STREET ADDRESS]]`, `[[POSTCODE]]`, `[[CITY]]`, `[[REGION]]`). Once real, it also appears in the Organization schema automatically | open |

## Milan page (`loc-milan`): `/en/locations/milan/` and `/it/localita/milano/`

Facts and copy live in `src/data/milan.ts`; each slot there has a
`// PLACEHOLDER(TYPE:ID)` comment. Fleet slots use the shared fleet IDs above.
Prices never go into JSON-LD.

| ID | Type | What's needed | Status |
|---|---|---|---|
| loc-milan-mxp-from, loc-milan-lin-from, loc-milan-bgy-from, loc-milan-centrale-from | PRICE | Fixed fare to central Milan, E-Class | open |
| loc-milan-route-{como, bellagio, stresa, lugano, serravalle, fidenza, franciacorta, turin, verona, venice}-from | PRICE | One-way "from" price per route, E-Class | open |
| loc-milan-video | IMG | Intro video for "Why us", 16:9 | open |
| loc-milan-dest-{duomo, galleria, last-supper, navigli, brera, porta-nuova, castello, scala} | IMG | Destination photos, 4:3 (the first tile shows larger), WebP | open |
| loc-milan-hotel-{four-seasons, park-hyatt, armani, mandarin, bulgari, palazzo-parigi, principe, gallia} | IMG | Hotel photos you have the right to use, square crop | open |
| loc-milan-hotels | VERIFY | Confirm the hotel list and star ratings (no partnership is claimed) | open |
| loc-milan-faq-waiting | DATA | Free waiting time at the airports, in minutes (also shown in the Milan airport guide) | open |
| loc-milan-faq-uber | VERIFY | Uber's current options in Milan (premium cars with professional drivers; city taxis through the app) | open |
| loc-milan-faq-flat-fare | VERIFY | That city taxis still apply a flat fare Malpensa ↔ Milan, and that Linate and Bergamo rides are metered | open |

Alt text for every pending photo is already in `content/image-alt-text.md`
(section "Pending photos (Milan page…)"); the file name is the row key.

## Florence page (`loc-florence`): `/en/locations/florence/` and `/it/localita/firenze/`

Facts and copy live in `src/data/florence.ts` (route map: `src/data/route-maps.ts`);
each slot has a `// PLACEHOLDER(TYPE:ID)` comment. Fleet capacities use the
shared fleet IDs above (`e-class-pax`, `v-class-bags`…). Prices never go
into JSON-LD.

| ID | Type | What's needed | Status |
|---|---|---|---|
| loc-florence-og | IMG | Social sharing image, 1200×630: black sedan with the Duomo dome behind (the page uses the default OG image until then) | open |
| loc-florence-wait | VERIFY | Free waiting minutes at the airports (hero trust chip) | open |
| response-time | DATA | How soon you reply with a quote (e.g. "2 hours"), under the form heading. Same answer as `contact-response-time` | open |
| loc-florence-facts | VERIFY | Road km and drive times in the "at a glance" strip | open |
| loc-florence-flr-sedan, loc-florence-psa-sedan, loc-florence-blq-sedan, loc-florence-smn-sedan, loc-florence-livorno-sedan | PRICE | "From" fare per arrival point, E-Class (PSA also shown in the Pisa Airport guide) | open |
| loc-florence-livorno-policy | VERIFY | Wording of the ship-time promise for Livorno cruise transfers | open |
| loc-florence-ztl-hotels | VERIFY | How hotel plate registration works for our cars in the ZTL | open |
| loc-florence-fleet-wifi | VERIFY | Wi-Fi in the E-Class | open |
| loc-florence-{e-class, s-class, v-class, 5-series, 7-series}-from | PRICE | "From" price per car in Florence | open |
| loc-florence-dest-{duomo, uffizi, accademia, ponte-vecchio, signoria, piazzale, pitti, mercato, santa-croce, medici-chapels} | IMG | Destination photos, portrait/square/landscape crops, WebP; file names and alt text in `content/image-alt-text.md` | open |
| loc-florence-trip-{siena-sg, chianti, pisa-lucca, orcia, cinque-terre, outlets} | PRICE | Day-trip price, driver waits | open |
| loc-florence-routes | VERIFY | Road km and drive times for day trips and one-way transfers | open |
| pricing-inclusions | VERIFY | What the fixed quote includes (tolls, waiting on the day) | open |
| loc-florence-video | IMG | 16:9 pickup, ride and drop-off video, no sound | open |
| loc-florence-hotel-{four-seasons, st-regis, savoy, portrait, helvetia-bristol, villa-san-michele} | IMG | Hotel photos you have the right to use (no logos) | open |
| child-seat-policy | VERIFY | Child seats on request and free of charge (FAQ, Pisa Airport guide) | open |

## Venice page (`loc-venice`): `/en/locations/venice/` and `/it/localita/venezia/`

Facts and copy live in `src/data/venice.ts` (route map: `src/data/route-maps.ts`);
each slot has a `// PLACEHOLDER(TYPE:ID)` comment. Fleet capacities use the
shared fleet IDs above. `response-time`, `pricing-inclusions` and
`child-seat-policy` are the shared ones listed under Florence. Prices never
go into JSON-LD.

| ID | Type | What's needed | Status |
|---|---|---|---|
| loc-venice-og | IMG | Social sharing image, 1200×630 (the page uses the default OG image until then) | open |
| loc-venice-wait | VERIFY | Free waiting minutes at the airports (hero trust chip) | open |
| loc-venice-distances | VERIFY | Road km and drive times from Piazzale Roma: numbers band, ticket cards, ride ribbon | open |
| loc-venice-station-meet | VERIFY | How the driver meets guests at Santa Lucia station (exit, walk over the Constitution Bridge) | open |
| loc-venice-cruise-terminal | VERIFY | Which terminal (Marittima, Fusina, Marghera) each cruise line uses in 2027 | open |
| loc-venice-boat-options | VERIFY | Water bus from Piazzale Roma and the water taxi rank by the bridge (we don't book boats) | open |
| loc-venice-{vce, tsf, vrn, santa-lucia, mestre, cruise}-sedan | PRICE | "From" fare per arrival point, E-Class | open |
| loc-venice-{e-class, s-class, v-class, 5-series, 7-series}-from | PRICE | "From" price per car in Venice | open |
| loc-venice-dest-{san-marco, basilica, doges-palace, rialto, grand-canal, accademia, guggenheim, salute, bovolo, acqua-alta, fenice, frari} | IMG | Destination photos, 3:2, WebP; file names and alt text in `content/image-alt-text.md` ("Pending photos (Venice page…)") | open |
| loc-venice-walk-times | VERIFY | Walking minutes from Piazzale Roma to each sight, and free/ticketed | open |
| loc-venice-exp-{murano, burano, lido, gondola, cicchetti} | IMG | Lagoon and experience photos, 16:10 | open |
| loc-venice-boat-times | VERIFY | Boat times to Murano, Burano/Torcello and the Lido; gondola ride length | open |
| loc-venice-climate | VERIFY | Monthly average high / low (°C) and the month flags | open |
| loc-venice-access-fee | VERIFY | 2027 access-fee calendar and rules (check cda.ve.it): weather callout and FAQ | open |
| loc-venice-trip-{treviso, padua, jesolo, vicenza, bassano, prosecco, verona, garda, cortina} | PRICE | Day-trip price, driver waits | open |
| loc-venice-trip-{trieste, bologna, ljubljana, florence, milan, como} | PRICE | One-way price (Ljubljana is cross-border) | open |
| loc-venice-video | IMG | 21:9 / 16:9 film: arrivals, the causeway and the Piazzale Roma drop-off, no sound, poster image, no autoplay | open |
| loc-venice-hotel-{gritti, danieli, aman, cipriani, papadopoli, santa-chiara} | IMG | Hotel photos you have the right to use (no logos) | open |
| loc-venice-hotel-stars | VERIFY | Star rating of each of the six hotels | open |
| loc-venice-hotel-access | VERIFY | Each hotel's access: own jetty / boat only / walk from Piazzale Roma | open |
| loc-venice-ride-hailing | VERIFY | FAQ answer on ride-hailing apps in Venice (no brand named) | open |
| loc-venice-meeting-bay | VERIFY | The exact Piazzale Roma bay the driver uses, and the photo sent with bookings | open |

## Naples page (`loc-naples`): `/en/locations/naples/` and `/it/localita/napoli/`

Facts and copy live in `src/data/naples.ts` (route map: `src/data/route-maps.ts`);
each slot has a `PLACEHOLDER(TYPE:ID)` comment. Fleet photos and capacities
use the shared fleet IDs above; `response-time` is the shared one. Prices
never go into JSON-LD.

| ID | Type | What's needed | Status |
|---|---|---|---|
| loc-naples-og | IMG | Social sharing image, 1200×630, black Mercedes on the Lungomare with Vesuvius behind (the default OG image until then) | open |
| loc-naples-wait | VERIFY | Free waiting minutes (hero trust chip) | open |
| loc-naples-facts | VERIFY | The four "Naples in 30 seconds" figures | open |
| loc-naples-distances | VERIFY | Road km and drive times from Piazza Municipio: hubs, day trips, one-way rides, route map | open |
| loc-naples-nap-meeting | VERIFY | Exact meeting point in the NAP arrivals hall | open |
| loc-naples-afragola | VERIFY | Which fast trains stop only at Afragola | open |
| loc-naples-cruise-meeting | VERIFY | Where the driver waits at the Stazione Marittima | open |
| loc-naples-{nap, qsr, fco, centrale, afragola, cruise, beverello, portadimassa}-sedan | PRICE | "From" fare per arrival hub, E-Class (route in the tooltip) | open |
| loc-naples-ferry-times | VERIFY | Crossing times to Capri, Ischia, Procida and Sorrento | open |
| fleet-capacity | VEHICLE | Passengers and luggage per car in the Naples comparison table (the copy's figures until confirmed) | open |
| loc-naples-dest-{spaccanapoli, plebiscito, castel-dell-ovo, castel-nuovo, mann, duomo, galleria-toledo, gesu-santa-chiara, quartieri-spagnoli, chiaia-posillipo} | IMG | Destination photos, WebP; file names and alt text in `content/image-alt-text.md` ("Pending photos (Naples page…)") | open |
| loc-naples-dropoffs | VERIFY | Car drop-off points and ZTL edges for the ten sights | open |
| loc-naples-trip-{herculaneum, pompeii, vesuvius, caserta, sorrento, positano, amalfi, ravello} | PRICE | Day-trip price, driver waits | open |
| loc-naples-pompeii-day | VERIFY | Sample timings of the Pompeii + Vesuvius day | open |
| loc-naples-climate | VERIFY | Monthly air high / low and sea temperature (°C) | open |
| loc-naples-video-poster, loc-naples-video | IMG | 4:5 poster (driver opening a door by the Lungomare) and the 30–45 s video, no autoplay | open |
| loc-naples-hotel-{vesuvio, santa-lucia, excelsior, romeo, alabardieri, santa-chiara, san-francesco, terminus} | IMG | Hotel photos you have the right to use (no logos) | open |
| loc-naples-hotel-stars | VERIFY | Star rating of each of the eight hotels | open |
| loc-naples-price-includes | VERIFY | What the fixed quote includes (FAQ: tolls, fuel, waiting at arrivals) | open |
| loc-naples-port-map | VERIFY | Pin positions on the port map (Beverello, Stazione Marittima, Porta di Massa, Municipio) | open |
| loc-naples-port-map-static | IMG | Optional static picture of the port shown before the live map loads | open |

## Amalfi Coast page (`loc-amalfi-coast`): `/en/locations/amalfi-coast/` and `/it/localita/costiera-amalfitana/`

Facts and copy live in `src/data/amalfi.ts` (route map: `src/data/route-maps.ts`).
Fleet photos and capacities use the shared fleet IDs above.

| ID | Type | What's needed | Status |
|---|---|---|---|
| loc-amalfi-og | IMG | Social sharing image, 1200×630, black car on the SS163 bend above Positano | open |
| loc-amalfi-distances | VERIFY | Road km and drive times: town strip, matrix, day trips, route map (outside summer traffic) | open |
| loc-amalfi-dropoffs | VERIFY | Where the car stops in each town and for each sight | open |
| loc-amalfi-town-{positano, praiano, furore, amalfi, atrani, ravello, minori, maiori, cetara, vietri} | IMG | Town photos from the coast road, WebP; names and alt text in `content/image-alt-text.md` ("Pending photos (Amalfi Coast page…)") | open |
| loc-amalfi-dest-{positano-beach, amalfi-cathedral, villa-rufolo, villa-cimbrone, path-of-the-gods, fiordo-di-furore, emerald-grotto, atrani, marina-di-praia, vietri-cetara} | IMG | Destination photos | open |
| loc-amalfi-trip-{pompeii, agerola, sorrento, ravello, naples, paestum} | PRICE | Day-trip price from Amalfi, driver waits | open |
| loc-amalfi-climate | VERIFY | Monthly average high / low (°C) | open |
| loc-amalfi-ferry-season | VERIFY | Coast ferry season (roughly April to October) | open |
| loc-amalfi-price-includes | VERIFY | Tolls and fuel included in the quote | open |
| loc-amalfi-porter | VERIFY | Porter service on request, and where | open |
| loc-amalfi-video-poster | IMG | 21:9 poster, car on a coast-road bend (video brief as Naples, no autoplay) | open |
| loc-amalfi-hotel-{le-sirenuse, san-pietro, villa-franca, palazzo-murat, anantara-convento, santa-caterina, caruso, palazzo-avino, villa-cimbrone, casa-angelina} | IMG | Hotel photos you have the right to use (no logos) | open |
| loc-amalfi-hotel-stars | VERIFY | Star rating of each of the ten hotels | open |
| loc-amalfi-hotel-access | VERIFY | The car stop for each hotel | open |
| loc-amalfi-convento-name | VERIFY | Current name of the Anantara Convento di Amalfi Grand Hotel (formerly NH Collection) | open |
| loc-amalfi-cimbrone-access | VERIFY | Villa Cimbrone access: tunnel stop, walk and porter | open |
| loc-amalfi-qsr-flights | VERIFY | Salerno Airport (QSR) flights (plan only; not on the page yet) | open |

## Blog: `/en/blog/` and `/it/blog/`

| ID | Type | What's needed | Status |
|---|---|---|---|
| blog-rome-taxi-flat-fares | VERIFY | The current official Rome taxi flat fares from Fiumicino and Ciampino to inside the Aurelian Walls, in "Rome taxi prices" (`src/data/blog.ts`) | open |
| post-milan-taxi-guide, post-milan-airport-taxi, post-milan-taxi-or-uber, post-milan-taxi-fares, post-milan-day-trips | IMG | Lead photo per Milan guide, 16:9, at least 1600×900; brief and alt text in `content/image-alt-text.md` ("Pending photos (Milan blog posts)") | open |
| blog-milan-malpensa-flat-fare | VERIFY | Malpensa ↔ Milan taxi flat fare still in force (airport guide, fares guide) | open |
| blog-milan-taxi-tariffs | VERIFY | Current Milan taxi tariff structure (starting charges by time of day, per-km and per-minute rates, supplements) matches the fares guide | open |
| blog-milan-uber-options | VERIFY | Uber's current options in Milan, as described in "Taxi or Uber in Milan" | open |
| post-florence-one-day, post-florence-free, post-florence-pisa-airport, post-florence-top-10, post-florence-day-trips | IMG | Lead photo per Florence guide, 16:9, at least 1600×900; brief and alt text in `content/image-alt-text.md` ("Pending photos (Florence blog posts)") | open |
| post-florence-one-day-mondays | VERIFY | Uffizi and Accademia closing day (Monday) | open |
| post-florence-free-san-miniato | VERIFY | San Miniato: free entry and the monks' afternoon chant | open |
| post-florence-free-rose-garden | VERIFY | Rose Garden free entry and opening season | open |
| post-florence-free-cascine-market | VERIFY | The Tuesday-morning market at Le Cascine | open |
| post-florence-free-first-sunday | VERIFY | Current free-entry scheme for state museums (first Sunday of the month) | open |
| post-florence-pisa-pisamover, post-florence-pisa-trains, post-florence-pisa-bus, post-florence-pisa-last-departures | VERIFY | PisaMover frequency and time; Pisa–Florence regional train times; direct bus time; last evening departures | open |
| post-florence-top-10-dropoffs | VERIFY | Nearest car drop-off point for each of the ten sights | open |
| post-florence-day-trips-arezzo-fair | VERIFY | Arezzo antiques fair, first weekend of each month | open |

## Location pages linked from the homepage but not built yet

The "Where We Serve" cards link to these on purpose, ahead of the pages, so
they return 404 until built. Build each one per the playbook (EN and IT
together).

| Area | EN | IT | Status |
|---|---|---|---|
| Lake Como | `/en/locations/lake-como/` | `/it/localita/lago-di-como/` | missing (404) |
| Pisa | `/en/locations/pisa/` | `/it/localita/pisa/` | missing (404) |
| Bologna | `/en/locations/bologna/` | `/it/localita/bologna/` | missing (404) |
| Verona | `/en/locations/verona/` | `/it/localita/verona/` | missing (404) |

Every city that had a noindex stub now has its full page (Naples and the
Amalfi Coast were the last, 15 Dec 2026).
