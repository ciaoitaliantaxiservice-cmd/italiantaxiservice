# Image alt text

The single source of alt text for every image on the site. The build reads
this table (`src/data/image-alt.ts`): English goes on `/en/` pages, Italian on
`/it/` pages. Edit a cell here and rebuild; nothing else needs to change.

Rules the build enforces: every image the site renders must have a row, and
both cells must be filled. A missing row or an empty cell stops the build.

How to write one:

- Describe what is in the frame, as you would to someone on the phone.
- Write each language natively; do not translate word for word.
- Under about 160 characters. No "image of" or "photo of".
- Do not use alt text to stuff keywords; the file names and page copy do that.

| Image | English (`/en/`) | Italiano (`/it/`) |
|---|---|---|
| `private-chauffeur-rome-airport-transfer` | Illustrated chauffeur opening the rear door of a black Mercedes for a passenger in Rome, with the Colosseum and St Peter's Basilica behind | Autista illustrato che apre la portiera di una Mercedes nera a una passeggera a Roma, con il Colosseo e San Pietro sullo sfondo |
| `italian-chauffeur-service-portrait` | A woman in a dark blazer and green silk scarf stands beside a black saloon on a sunlit street of ochre buildings. | Una donna in blazer scuro e foulard di seta verde, in piedi accanto a una berlina nera in una via assolata tra palazzi color ocra. |
| `rome-private-transfer-colosseum` | A chauffeur in a dark suit opens the rear door of a black saloon on a cobbled street, the Colosseum glowing in evening light behind. | Su una strada di sampietrini, l’autista in abito scuro apre la portiera posteriore di una berlina nera; alle spalle, il Colosseo nella luce del tramonto. |
| `milan-private-transfer-duomo-galleria` | Outside the Galleria Vittorio Emanuele II, with the Duomo beyond, a chauffeur holds open the door of a black saloon for a passenger carrying a briefcase. | Davanti alla Galleria Vittorio Emanuele II, con il Duomo sullo sfondo, l’autista tiene aperta la portiera della berlina nera per una passeggera con la valigetta. |
| `florence-private-transfer-duomo` | A black saloon waits in a narrow street of ochre houses and window boxes, with Brunelleschi’s dome and Giotto’s bell tower at the far end. | Una berlina nera ferma in una via stretta tra case color ocra e fioriere ai davanzali; in fondo, la cupola del Brunelleschi e il campanile di Giotto. |
| `venezia-transfer-piazzale-roma` | At Piazzale Roma in Venice, a chauffeur lifts a suitcase from a black saloon for a passenger, with the Ponte della Costituzione and a water taxi behind. | A Piazzale Roma, a Venezia, l’autista scarica una valigia dalla berlina nera per una passeggera; dietro, il Ponte della Costituzione e un taxi acqueo. |
| `naples-private-transfer-vesuvius` | A black saloon parked on the Naples waterfront under palm trees, with a ferry in the harbour and Vesuvius beyond. | Una berlina nera sul lungomare di Napoli, all’ombra delle palme, con un traghetto in porto e il Vesuvio sullo sfondo. |
| `amalfi-coast-private-transfer-positano` | A black saloon on the coast road above Positano, between a lemon tree and bougainvillea, with the village stepping down the cliff to the sea. | Una berlina nera sulla strada costiera sopra Positano, tra un limone e la bouganville, con il paese che scende a gradoni verso il mare. |
| `logo` | Ciao Italian Taxi Service | Ciao Italian Taxi Service, logo |
| `logo-emblem-reversed` | Ciao Italian Taxi Service | Ciao Italian Taxi Service, logo |

## Pending photos (homepage "Where We Serve" and "Vehicle types")

These photos are not shot or chosen yet; their slots show `[[IMG:…]]`
placeholders (see `docs/PLACEHOLDERS.md`). The alt text is written first, so
it doubles as the photo brief: pick or shoot a photo that matches the row,
or update the row to match the photo you use. Save the file under the key
below in `src/assets/` and set `photo` in `src/data/service-areas.ts` or
`src/data/fleet.ts`.

| Image | English (`/en/`) | Italiano (`/it/`) |
|---|---|---|
| `rome-service-area-colosseum` | The Colosseum in warm evening light seen from a quiet street in central Rome | Il Colosseo nella calda luce della sera visto da una via tranquilla del centro di Roma |
| `milan-service-area-duomo` | The white marble spires of Milan Cathedral against a clear sky above Piazza del Duomo | Le guglie di marmo bianco del Duomo di Milano contro il cielo limpido sopra Piazza del Duomo |
| `florence-service-area-duomo` | Terracotta rooftops of Florence with Brunelleschi’s dome rising above them | I tetti in cotto di Firenze con la cupola del Brunelleschi che svetta sopra di loro |
| `venice-service-area-grand-canal` | A gondola on the Grand Canal in Venice, with palazzi and the domes of Santa Maria della Salute beyond | Una gondola sul Canal Grande a Venezia, con i palazzi e le cupole di Santa Maria della Salute sullo sfondo |
| `naples-service-area-vesuvius` | The Bay of Naples with boats in the harbour and Mount Vesuvius on the horizon | Il Golfo di Napoli con le barche nel porto e il Vesuvio all’orizzonte |
| `amalfi-coast-service-area-positano` | Colourful houses of Positano stacked on the cliffs above the sea on the Amalfi Coast | Le case colorate di Positano arroccate sulla scogliera sopra il mare in Costiera Amalfitana |
| `lake-como-service-area-bellagio` | The lakeside village of Bellagio on Lake Como with mountains behind | Il borgo di Bellagio sulla riva del Lago di Como con le montagne sullo sfondo |
| `pisa-service-area-leaning-tower` | The Leaning Tower and the cathedral on Piazza dei Miracoli in Pisa | La Torre Pendente e il Duomo in Piazza dei Miracoli a Pisa |
| `bologna-service-area-two-towers` | The Two Towers, Asinelli and Garisenda, rising above the red rooftops of Bologna | Le Due Torri, Asinelli e Garisenda, che svettano sopra i tetti rossi di Bologna |
| `verona-service-area-arena` | The Roman Arena in Piazza Bra, Verona, in warm evening light | L’Arena romana in Piazza Bra a Verona, nella calda luce della sera |
| `mercedes-s-class-chauffeur-car` | Black Mercedes S-Class luxury sedan for first-class chauffeur service in Italy | Mercedes Classe S nera, berlina di lusso per servizio con autista di prima classe in Italia |
| `mercedes-e-class-chauffeur-car` | Black Mercedes E-Class executive sedan for private chauffeur transfers in Italy | Mercedes Classe E nera, berlina executive per transfer privati con autista in Italia |
| `bmw-5-series-chauffeur-car` | Black BMW 5 Series business sedan for private chauffeur transfers in Italy | BMW Serie 5 nera, berlina business per transfer privati con autista in Italia |
| `bmw-7-series-chauffeur-car` | Black BMW 7 Series luxury sedan for private chauffeur service in Italy | BMW Serie 7 nera, berlina di lusso per servizio privato con autista in Italia |
| `mercedes-v-class-chauffeur-car` | Black Mercedes V-Class luxury van for group and family transfers in Italy | Mercedes Classe V nera, van di lusso per transfer di gruppi e famiglie in Italia |

## Pending photos (homepage attractions)

For the "Browse Italy's top attractions" slider (`photo` in
`src/data/attractions.ts`). Three slots can reuse photos already briefed
elsewhere in this file: Leaning Tower → `pisa-service-area-leaning-tower`,
Trevi Fountain → `rome-trevi-fountain`, Uffizi → `florence-uffizi-gallery-arno`.
The others:

| Key | English | Italiano |
|---|---|---|
| `venice-st-marks-square` | St Mark’s Basilica and the Campanile across St Mark’s Square in Venice in early morning light | La Basilica di San Marco e il Campanile in Piazza San Marco a Venezia, nella luce del primo mattino |
| `capri-faraglioni` | The three Faraglioni rocks rising from the clear blue sea off the coast of Capri | I tre Faraglioni che emergono dal mare azzurro al largo di Capri |
| `pompeii-ruins-vesuvius` | The columns of the Forum at Pompeii with Mount Vesuvius on the horizon | Le colonne del Foro di Pompei con il Vesuvio all’orizzonte |
| `rome-vatican-museums-staircase` | The spiral staircase of the Vatican Museums with its ornate bronze balustrade, seen from above | La scala elicoidale dei Musei Vaticani con la balaustra in bronzo decorata, vista dall’alto |

## Rome page photos (destinations, hotels)

Sources in `src/assets/rome/`; Trevi reuses the homepage photo. The hotel
photos are generic luxury-hotel scenes, not the listed properties, so their
alt text describes the scene and never names the hotel (the name stays in the
card heading).

| Key | English | Italiano |
|---|---|---|
| `rome-st-peters-basilica-vatican` | St. Peter’s Basilica and its dome seen across St. Peter’s Square in Vatican City | La Basilica di San Pietro e la sua cupola viste da Piazza San Pietro, nella Città del Vaticano |
| `rome-trevi-fountain` | The Trevi Fountain in Rome with its marble statues and turquoise water | La Fontana di Trevi a Roma con le sue statue di marmo e l’acqua turchese |
| `rome-pantheon` | The portico and columns of the Pantheon on Piazza della Rotonda in Rome | Il pronao e le colonne del Pantheon in Piazza della Rotonda a Roma |
| `rome-spanish-steps` | The Spanish Steps climbing to the Trinità dei Monti church in Rome | La scalinata di Piazza di Spagna che sale alla chiesa di Trinità dei Monti a Roma |
| `rome-roman-forum` | Columns and ruins of the Roman Forum below the Palatine Hill in Rome | Colonne e rovine del Foro Romano ai piedi del Palatino, a Roma |
| `rome-trastevere` | An ivy-covered lane with trattoria tables in Trastevere, Rome | Un vicolo coperto d’edera con i tavoli di una trattoria a Trastevere, Roma |
| `rome-villa-borghese` | Tree-lined paths and the lake temple in the Villa Borghese park in Rome | Viali alberati e il tempietto sul lago nel parco di Villa Borghese a Roma |
| `rome-hotel-luxury-spanish-steps` | Elegant hotel entrance near the Spanish Steps in Rome | L’ingresso elegante di un hotel vicino a Piazza di Spagna, a Roma |
| `rome-hotel-luxury-garden-courtyard` | Tranquil garden courtyard of a luxury hotel in Rome | Il tranquillo cortile con giardino di un hotel di lusso a Roma |
| `rome-hotel-luxury-facade-via-veneto` | Classic hotel façade on a tree-lined Rome avenue | La facciata classica di un hotel su un viale alberato di Roma |
| `rome-hotel-luxury-entrance-grand` | Grand luxury hotel entrance in central Rome | Il grande ingresso di un hotel di lusso nel centro di Roma |
| `rome-hotel-luxury-entrance-dome-view` | Luxury hotel entrance with a glass canopy, a church dome on the Rome skyline in the distance | L’ingresso di un hotel di lusso con pensilina in vetro e, in lontananza, una cupola sul profilo di Roma |
| `rome-hotel-luxury-facade-city-street` | Boutique luxury hotel façade on a central Rome street | La facciata di un hotel boutique di lusso in una via del centro di Roma |

## Pending photos (Milan page: destinations, hotels)

The fleet photos are the shared ones above. Each photo must match its row (or
the row is updated with it). File name = key.

| Key | English | Italiano |
|---|---|---|
| `milan-duomo-cathedral-rooftop` | Visitors on the marble rooftop terraces of Milan Cathedral, among the Gothic spires. | Visitatori sulle terrazze di marmo del Duomo di Milano, tra le guglie gotiche. |
| `milan-galleria-vittorio-emanuele` | The glass-and-iron dome of the Galleria Vittorio Emanuele II in Milan, above its mosaic floor. | La cupola in vetro e ferro della Galleria Vittorio Emanuele II a Milano, sopra il pavimento a mosaico. |
| `milan-santa-maria-delle-grazie` | The brick church of Santa Maria delle Grazie in Milan, home of Leonardo’s Last Supper. | La chiesa in mattoni di Santa Maria delle Grazie a Milano, che custodisce il Cenacolo di Leonardo. |
| `milan-navigli-canal` | Bars and old houses along the Naviglio Grande canal in Milan at dusk. | Locali e case di ringhiera lungo il Naviglio Grande a Milano, all’imbrunire. |
| `milan-brera-district` | A cobbled street with café tables and flower boxes in the Brera district of Milan. | Una via acciottolata con i tavolini dei caffè e le fioriere nel quartiere di Brera, a Milano. |
| `milan-porta-nuova-bosco-verticale` | The tree-covered Bosco Verticale towers beside the glass skyscrapers of Porta Nuova in Milan. | Le torri del Bosco Verticale ricoperte di alberi accanto ai grattacieli di vetro di Porta Nuova, a Milano. |
| `milan-castello-sforzesco` | The brick gate tower of the Castello Sforzesco in Milan, seen across the fountain in front. | La torre d’ingresso in mattoni del Castello Sforzesco a Milano, vista oltre la fontana antistante. |
| `milan-teatro-alla-scala` | The neoclassical façade of the Teatro alla Scala opera house in Milan. | La facciata neoclassica del Teatro alla Scala a Milano. |
| `milan-hotel-four-seasons` | The cloistered courtyard of the Four Seasons Hotel Milano in the fashion district. | Il chiostro del Four Seasons Hotel Milano, nel quartiere della moda. |
| `milan-hotel-park-hyatt` | The entrance of Park Hyatt Milano, a few steps from the Galleria. | L’ingresso del Park Hyatt Milano, a pochi passi dalla Galleria. |
| `milan-hotel-armani` | The stone façade of the Armani Hotel Milano on Via Manzoni. | La facciata in pietra dell’Armani Hotel Milano in via Manzoni. |
| `milan-hotel-mandarin-oriental` | The entrance of the Mandarin Oriental, Milan, on a quiet street near Brera. | L’ingresso del Mandarin Oriental, Milan, in una via tranquilla vicino a Brera. |
| `milan-hotel-bulgari` | The garden terrace of the Bulgari Hotel Milano in Brera. | La terrazza sul giardino del Bulgari Hotel Milano, a Brera. |
| `milan-hotel-palazzo-parigi` | The grand entrance hall of Palazzo Parigi hotel in Milan. | La grande hall d’ingresso dell’hotel Palazzo Parigi a Milano. |
| `milan-hotel-principe-di-savoia` | The white façade of the Hotel Principe di Savoia on Piazza della Repubblica in Milan. | La facciata bianca dell’Hotel Principe di Savoia in piazza della Repubblica a Milano. |
| `milan-hotel-excelsior-gallia` | The Belle Époque façade of the Excelsior Hotel Gallia beside Milano Centrale station. | La facciata Belle Époque dell’Excelsior Hotel Gallia accanto alla stazione di Milano Centrale. |

## Pending photos (Milan blog posts)

One lead image per post, 16:9, at least 1600×900. File name = key, in
`src/assets/blog/`; then set `photo: true` on the post's `image` in
`src/data/blog-milan.ts`.

| Key | English | Italiano |
|---|---|---|
| `milan-taxi-rank-centrale-station` | White taxis waiting in line at the rank outside Milano Centrale station. | Taxi bianchi in fila al posteggio davanti alla stazione di Milano Centrale. |
| `milan-malpensa-arrivals-chauffeur` | A chauffeur holding a name board for arriving passengers in the arrivals hall at Milan Malpensa. | Un autista con un cartello con il nome dei passeggeri nella sala arrivi di Milano Malpensa. |
| `milan-taxi-or-uber-street` | A traveller with a phone and a suitcase on the kerb of a busy street in central Milan as a white taxi pulls up. | Una viaggiatrice con telefono e valigia sul marciapiede di una via trafficata del centro di Milano, mentre arriva un taxi bianco. |
| `milan-taxi-fares-meter` | The lit taxi meter on the dashboard of a Milan taxi at night, with city lights blurred beyond the windscreen. | Il tassametro acceso sul cruscotto di un taxi milanese di notte, con le luci della città sfocate oltre il parabrezza. |
| `milan-day-trip-lake-como-bellagio` | A black saloon on the lakeside road near Bellagio on Lake Como, with villas and mountains across the water. | Una berlina nera sulla strada del lago vicino a Bellagio, sul Lago di Como, con ville e montagne sull’altra sponda. |

## Florence page hero

The hero photo is the Florence card photo, saved again under the file name
the Florence brief asks for (`src/assets/locations/florence-private-driver-duomo.webp`).
Alt text from the brief.

| Key | English | Italiano |
|---|---|---|
| `florence-private-driver-duomo` | Black sedan parked on a narrow stone street in Florence with Brunelleschi’s Duomo dome in the background | Berlina nera parcheggiata in una stretta via di Firenze con la cupola del Brunelleschi sullo sfondo |

## Pending photos (Florence page: destinations, hotels)

The fleet photos are the shared ones above. Each photo must match its row (or
the row is updated with it). File name = key, WebP. Hotel photos only with
the hotel’s permission; never their logos.

| Key | English | Italiano |
|---|---|---|
| `florence-duomo-brunelleschi-dome` | Brunelleschi’s red-tiled dome and Giotto’s bell tower rising above the rooftops of Florence. | La cupola di cotto rosso del Brunelleschi e il Campanile di Giotto sopra i tetti di Firenze. |
| `florence-uffizi-gallery-arno` | The Uffizi Gallery colonnade seen from the Arno riverside in Florence | Il loggiato della Galleria degli Uffizi visto dal lungarno a Firenze |
| `florence-accademia-david` | Michelangelo’s marble David under the skylit tribune of the Galleria dell’Accademia in Florence. | Il David di Michelangelo sotto la tribuna illuminata dall’alto della Galleria dell’Accademia, a Firenze. |
| `florence-ponte-vecchio-sunset` | The Ponte Vecchio and its overhanging goldsmiths’ shops reflected in the Arno at sunset. | Ponte Vecchio con le botteghe degli orafi sospese sull’Arno, riflesse nel fiume al tramonto. |
| `florence-piazza-della-signoria-palazzo-vecchio` | The stone tower of Palazzo Vecchio above Piazza della Signoria and the statues of the Loggia dei Lanzi. | La torre di pietra di Palazzo Vecchio sopra Piazza della Signoria e le statue della Loggia dei Lanzi. |
| `florence-piazzale-michelangelo-view` | The view over Florence from Piazzale Michelangelo, with the bridges on the Arno and the cathedral dome. | Il panorama di Firenze da Piazzale Michelangelo, con i ponti sull’Arno e la cupola del Duomo. |
| `florence-pitti-palace-boboli-gardens` | Terraced lawns and statues of the Boboli Gardens climbing the hill behind Palazzo Pitti in Florence. | I prati a terrazze e le statue del Giardino di Boboli che salgono la collina dietro Palazzo Pitti, a Firenze. |
| `florence-mercato-centrale-food-market` | Stalls of cheese, cured meats and fresh produce inside the Mercato Centrale in Florence. | Banchi di formaggi, salumi e prodotti freschi dentro il Mercato Centrale di Firenze. |
| `florence-basilica-santa-croce` | The white marble façade of the Basilica di Santa Croce across its wide square in Florence. | La facciata di marmo bianco della Basilica di Santa Croce oltre l’ampia piazza, a Firenze. |
| `florence-medici-chapels-san-lorenzo` | The dome of the Medici Chapels behind the basilica of San Lorenzo in Florence. | La cupola delle Cappelle Medicee dietro la basilica di San Lorenzo, a Firenze. |
| `florence-hotel-four-seasons` | The palace and private gardens of the Four Seasons Hotel Firenze in Borgo Pinti. | Il palazzo e il parco privato del Four Seasons Hotel Firenze, in Borgo Pinti. |
| `florence-hotel-st-regis` | The riverside façade of The St. Regis Florence on Piazza Ognissanti. | La facciata sull’Arno di The St. Regis Florence, in Piazza Ognissanti. |
| `florence-hotel-savoy` | The façade of Hotel Savoy on Piazza della Repubblica in Florence. | La facciata dell’Hotel Savoy in Piazza della Repubblica, a Firenze. |
| `florence-hotel-portrait` | The Lungarno entrance of Portrait Firenze, a few steps from the Ponte Vecchio. | L’ingresso sul lungarno del Portrait Firenze, a pochi passi da Ponte Vecchio. |
| `florence-hotel-helvetia-bristol` | The historic entrance of the Helvetia & Bristol hotel near Palazzo Strozzi in Florence. | L’ingresso storico dell’hotel Helvetia & Bristol vicino a Palazzo Strozzi, a Firenze. |
| `florence-hotel-villa-san-michele` | The arcaded front of Belmond Villa San Michele among the cypresses on the Fiesole hillside. | Il loggiato di Belmond Villa San Michele tra i cipressi sulla collina di Fiesole. |

## Pending photos (Florence blog posts)

One lead image per post, 16:9, at least 1600×900. File name = key, in
`src/assets/blog/`; then set `photo: true` on the post's `image` in
`src/data/blog-florence.ts`.

| Key | English | Italiano |
|---|---|---|
| `florence-one-day-duomo-square-morning` | Early-morning light on the Duomo and the Baptistery, with the cathedral square still quiet. | La luce del primo mattino sul Duomo e sul Battistero, con la piazza ancora tranquilla. |
| `florence-free-view-san-miniato-steps` | Visitors sitting on the steps below San Miniato al Monte, looking over Florence at sunset. | Persone sedute sulla scalinata di San Miniato al Monte che guardano Firenze al tramonto. |
| `pisa-airport-arrivals-chauffeur-sign` | A chauffeur holding a name sign in the arrivals hall of Pisa Airport. | Un autista con un cartello nominativo nella sala arrivi dell’aeroporto di Pisa. |
| `florence-palazzo-vecchio-tower-signoria` | The tower of Palazzo Vecchio against a blue sky above the crowds in Piazza della Signoria. | La torre di Palazzo Vecchio contro il cielo azzurro sopra la folla di Piazza della Signoria. |
| `tuscany-day-trip-cypress-road-val-dorcia` | A black saloon on a cypress-lined road winding through the green hills of the Val d’Orcia. | Una berlina nera su una strada di cipressi che sale tra le colline verdi della Val d’Orcia. |

## Pending photos (Venice page: destinations, lagoon, hotels)

The hero is `venezia-transfer-piazzale-roma` (above). St Mark’s Square and the
Grand Canal reuse `venice-st-marks-square` and `venice-service-area-grand-canal`
(above); the fleet photos are the shared ones. Each photo must match its row
(or the row is updated with it). File name = key, WebP. Hotel photos only
with the hotel’s permission; never their logos.

| Key | English | Italiano |
|---|---|---|
| `venice-st-marks-basilica-campanile` | The gold mosaics and domes of St Mark’s Basilica, with the brick Campanile rising beside it. | I mosaici d’oro e le cupole della Basilica di San Marco, con il campanile di mattoni accanto. |
| `venice-doges-palace-bridge-of-sighs` | The white stone Bridge of Sighs crossing a narrow canal between the Doge’s Palace and the old prisons. | Il Ponte dei Sospiri in pietra bianca sopra un rio stretto, tra Palazzo Ducale e le antiche prigioni. |
| `venice-rialto-bridge-market` | The Rialto Bridge over the Grand Canal in morning light, with market stalls on the bank beside it. | Il Ponte di Rialto sul Canal Grande nella luce del mattino, con i banchi del mercato sulla riva. |
| `venice-accademia-gallery-bridge` | The view from the wooden Accademia Bridge down the Grand Canal to the dome of the Salute. | La vista dal ponte di legno dell’Accademia lungo il Canal Grande fino alla cupola della Salute. |
| `venice-peggy-guggenheim-collection` | The low white palazzo of the Peggy Guggenheim Collection seen from a boat on the Grand Canal. | Il palazzo bianco e basso della Collezione Peggy Guggenheim visto da una barca sul Canal Grande. |
| `venice-santa-maria-della-salute` | The white domes of Santa Maria della Salute at the mouth of the Grand Canal, gondolas moored in front. | Le cupole bianche di Santa Maria della Salute all’imbocco del Canal Grande, con le gondole ormeggiate davanti. |
| `venice-scala-contarini-del-bovolo` | The spiral staircase of white arches of the Scala Contarini del Bovolo, seen from its courtyard. | La scala a chiocciola ad archi bianchi della Scala Contarini del Bovolo, vista dalla corte. |
| `venice-libreria-acqua-alta` | Books piled in a gondola and bathtubs inside the Libreria Acqua Alta bookshop in Castello. | Libri impilati in una gondola e nelle vasche da bagno della Libreria Acqua Alta, a Castello. |
| `venice-teatro-la-fenice` | The gilded boxes and red velvet of the auditorium of Teatro La Fenice. | I palchi dorati e il velluto rosso della sala del Teatro La Fenice. |
| `venice-frari-scuola-san-rocco` | Titian’s Assumption glowing above the high altar of the Frari basilica. | L’Assunta di Tiziano che risplende sopra l’altare maggiore della basilica dei Frari. |
| `venice-murano-glassblowing` | A Murano glassmaker shaping a glowing bulb of molten glass at the mouth of a furnace. | Un maestro vetraio di Murano modella una bolla di vetro incandescente davanti alla fornace. |
| `venice-burano-torcello` | Brightly painted houses reflected in a canal on the island of Burano. | Case dai colori vivaci che si specchiano in un canale dell’isola di Burano. |
| `venice-lido-beach` | Striped beach cabins and umbrellas on the sand of the Lido, facing the Adriatic. | Capanne a righe e ombrelloni sulla spiaggia del Lido, davanti all’Adriatico. |
| `venice-gondola-grand-canal` | A gondolier rowing a black gondola past palazzi on the Grand Canal. | Un gondoliere rema su una gondola nera davanti ai palazzi del Canal Grande. |
| `venice-cicchetti-rialto-market` | Small cicchetti on bread and a glass of wine on the counter of a bàcaro near the Rialto Market. | Cicchetti su pane e un’ombra di vino sul banco di un bàcaro vicino al Mercato di Rialto. |
| `venice-hotel-gritti-palace` | The façade of The Gritti Palace on the Grand Canal, with its landing stage in front. | La facciata del Gritti Palace sul Canal Grande, con il pontile davanti. |
| `venice-hotel-danieli` | The pink Gothic façade of Hotel Danieli on the Riva degli Schiavoni waterfront. | La facciata gotica rosa dell’Hotel Danieli sulla Riva degli Schiavoni. |
| `venice-hotel-aman` | The palazzo of Aman Venice on the Grand Canal, with its garden by the water. | Il palazzo dell’Aman Venice sul Canal Grande, con il giardino sull’acqua. |
| `venice-hotel-cipriani` | Belmond Hotel Cipriani on Giudecca island, with St Mark’s across the water. | Il Belmond Hotel Cipriani sull’isola della Giudecca, con San Marco sull’altra riva. |
| `venice-hotel-papadopoli` | The entrance of Hotel Papadopoli Venezia beside the Papadopoli gardens in Santa Croce. | L’ingresso dell’Hotel Papadopoli Venezia accanto ai Giardini Papadopoli, a Santa Croce. |
| `venice-hotel-santa-chiara` | Hotel Santa Chiara on Piazzale Roma, at the head of the Grand Canal. | L’Hotel Santa Chiara su Piazzale Roma, all’inizio del Canal Grande. |

## Pending photos (Naples page: destinations, hotels)

The hero is `naples-private-transfer-vesuvius` (above); the copy file’s
`naples-private-driver-bay-vesuvius` can replace it later with its own row.
Fleet photos are the shared ones. Each photo must match its row (or the row is
updated with it). File name = key, WebP. Hotel photos only with the hotel’s
permission; never their logos.

| Key | English | Italiano |
|---|---|---|
| `naples-spaccanapoli-street` | Narrow Spaccanapoli street in Naples’ historic centre with shops and people walking | Stretta via di Spaccanapoli nel centro storico di Napoli con negozi e passanti |
| `naples-piazza-plebiscito-royal-palace` | Wide Piazza del Plebiscito in Naples with the curved colonnade and church dome | Piazza del Plebiscito a Napoli con il colonnato curvo e la cupola della chiesa |
| `naples-castel-dell-ovo-lungomare` | Castel dell’Ovo on the Naples waterfront at sunset with boats in the small harbour | Castel dell’Ovo sul lungomare di Napoli al tramonto con le barche nel piccolo porto |
| `naples-castel-nuovo-maschio-angioino` | Castel Nuovo in Naples with its round stone towers and white triumphal arch | Castel Nuovo a Napoli con le torri rotonde in pietra e l’arco trionfale bianco |
| `naples-national-archaeological-museum` | Roman marble statues in a gallery of the Naples National Archaeological Museum | Statue romane in marmo in una sala del Museo Archeologico Nazionale di Napoli |
| `naples-cathedral-san-gennaro` | Gothic facade of Naples Cathedral on Via Duomo | Facciata gotica del Duomo di Napoli su Via Duomo |
| `naples-galleria-umberto-via-toledo` | Glass and iron dome of Galleria Umberto I in Naples seen from below | Cupola in vetro e ferro della Galleria Umberto I a Napoli vista dal basso |
| `naples-santa-chiara-majolica-cloister` | Majolica-tiled columns and benches in the cloister of Santa Chiara, Naples | Colonne e panche maiolicate nel chiostro di Santa Chiara a Napoli |
| `naples-quartieri-spagnoli-street` | Narrow street in the Quartieri Spagnoli in Naples with laundry hanging between buildings | Vicolo dei Quartieri Spagnoli a Napoli con il bucato steso tra i palazzi |
| `naples-posillipo-bay-vesuvius-view` | View of the Bay of Naples and Vesuvius from the Posillipo hill | Vista del Golfo di Napoli e del Vesuvio dalla collina di Posillipo |
| `naples-hotel-grand-hotel-vesuvio` | Exterior of Grand Hotel Vesuvio in Lungomare / Santa Lucia, Naples | Esterno di Grand Hotel Vesuvio a Lungomare / Santa Lucia, Napoli |
| `naples-hotel-grand-hotel-santa-lucia` | Exterior of Grand Hotel Santa Lucia in Lungomare / Santa Lucia, Naples | Esterno di Grand Hotel Santa Lucia a Lungomare / Santa Lucia, Napoli |
| `naples-hotel-eurostars-excelsior` | Exterior of Eurostars Hotel Excelsior in Lungomare / Santa Lucia, Naples | Esterno di Eurostars Hotel Excelsior a Lungomare / Santa Lucia, Napoli |
| `naples-hotel-romeo` | Exterior of Romeo Napoli in Port & Municipio, Naples | Esterno di Romeo Napoli a Porto e Municipio, Napoli |
| `naples-hotel-palazzo-alabardieri` | Exterior of Palazzo Alabardieri in Chiaia, Naples | Esterno di Palazzo Alabardieri a Chiaia, Napoli |
| `naples-hotel-santa-chiara-boutique` | Exterior of Santa Chiara Boutique Hotel in the Centro Storico, Naples | Esterno di Santa Chiara Boutique Hotel nel Centro Storico, Napoli |
| `naples-hotel-san-francesco-al-monte` | Exterior of Hotel San Francesco al Monte on Corso Vittorio Emanuele, Naples | Esterno di Hotel San Francesco al Monte su Corso Vittorio Emanuele, Napoli |
| `naples-hotel-starhotels-terminus` | Exterior of Starhotels Terminus by Piazza Garibaldi, Naples | Esterno di Starhotels Terminus in Piazza Garibaldi, Napoli |

## Pending photos (Amalfi Coast page: towns, destinations, hotels)

The hero is `amalfi-coast-private-transfer-positano` (above); the copy file’s
`amalfi-coast-private-driver-positano` (Positano seen from the sea) can
replace it later with its own row. Fleet photos are the shared ones. Same
rules as above: file name = key, WebP; hotel photos only with permission,
never their logos.

| Key | English | Italiano |
|---|---|---|
| `amalfi-coast-town-positano` | View of Positano on the Amalfi Coast from the coast road | Veduta di Positano in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-praiano` | View of Praiano on the Amalfi Coast from the coast road | Veduta di Praiano in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-furore` | View of Furore on the Amalfi Coast from the coast road | Veduta di Furore in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-amalfi` | View of Amalfi on the Amalfi Coast from the coast road | Veduta di Amalfi in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-atrani` | View of Atrani on the Amalfi Coast from the coast road | Veduta di Atrani in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-ravello` | View of Ravello on the Amalfi Coast from the coast road | Veduta di Ravello in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-minori` | View of Minori on the Amalfi Coast from the coast road | Veduta di Minori in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-maiori` | View of Maiori on the Amalfi Coast from the coast road | Veduta di Maiori in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-cetara` | View of Cetara on the Amalfi Coast from the coast road | Veduta di Cetara in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-town-vietri` | View of Vietri sul Mare on the Amalfi Coast from the coast road | Veduta di Vietri sul Mare in Costiera Amalfitana dalla strada costiera |
| `amalfi-coast-positano-spiaggia-grande` | Spiaggia Grande beach in Positano with umbrellas and the domed church above | Spiaggia Grande di Positano con ombrelloni e la cupola della chiesa |
| `amalfi-coast-amalfi-cathedral` | Striped facade and steep staircase of Amalfi Cathedral | Facciata a strisce e scalinata del Duomo di Amalfi |
| `amalfi-coast-villa-rufolo-ravello` | Garden terrace of Villa Rufolo in Ravello overlooking the sea | Terrazza nel giardino di Villa Rufolo a Ravello sul mare |
| `amalfi-coast-villa-cimbrone-terrace` | Marble busts on the Terrace of Infinity at Villa Cimbrone, Ravello | Busti di marmo sulla Terrazza dell’Infinito di Villa Cimbrone, Ravello |
| `amalfi-coast-path-of-the-gods` | Hikers on the Path of the Gods trail with the coast far below | Escursionisti sul Sentiero degli Dei con la costa in basso |
| `amalfi-coast-fiordo-di-furore` | Fiordo di Furore inlet with the arched road bridge above the beach | Il Fiordo di Furore con il ponte ad arco sopra la spiaggia |
| `amalfi-coast-emerald-grotto` | Green-lit water inside the Emerald Grotto on the Amalfi Coast | Acqua verde smeraldo all’interno della Grotta dello Smeraldo |
| `amalfi-coast-atrani-beach` | Small beach and houses of Atrani tucked into the cliff | Spiaggetta e case di Atrani incastonate nella roccia |
| `amalfi-coast-marina-di-praia` | Fishing boats in the small cove of Marina di Praia | Barche di pescatori nella caletta di Marina di Praia |
| `amalfi-coast-vietri-ceramics` | Hand-painted ceramic tiles displayed outside a shop in Vietri sul Mare | Piastrelle di ceramica dipinte a mano esposte davanti a una bottega di Vietri sul Mare |
| `amalfi-coast-hotel-le-sirenuse` | Exterior of Le Sirenuse in Positano, Amalfi Coast | Esterno di Le Sirenuse a Positano, Costiera Amalfitana |
| `amalfi-coast-hotel-san-pietro-positano` | Exterior of Il San Pietro di Positano in Positano, Amalfi Coast | Esterno di Il San Pietro di Positano a Positano, Costiera Amalfitana |
| `amalfi-coast-hotel-villa-franca` | Exterior of Hotel Villa Franca in Positano, Amalfi Coast | Esterno di Hotel Villa Franca a Positano, Costiera Amalfitana |
| `amalfi-coast-hotel-palazzo-murat` | Exterior of Palazzo Murat in Positano, Amalfi Coast | Esterno di Palazzo Murat a Positano, Costiera Amalfitana |
| `amalfi-coast-hotel-anantara-convento` | Exterior of Anantara Convento di Amalfi Grand Hotel in Amalfi, Amalfi Coast | Esterno di Anantara Convento di Amalfi Grand Hotel a Amalfi, Costiera Amalfitana |
| `amalfi-coast-hotel-santa-caterina` | Exterior of Hotel Santa Caterina in Amalfi, Amalfi Coast | Esterno di Hotel Santa Caterina a Amalfi, Costiera Amalfitana |
| `amalfi-coast-hotel-caruso-ravello` | Exterior of Caruso, A Belmond Hotel in Ravello, Amalfi Coast | Esterno di Caruso, A Belmond Hotel a Ravello, Costiera Amalfitana |
| `amalfi-coast-hotel-palazzo-avino` | Exterior of Palazzo Avino in Ravello, Amalfi Coast | Esterno di Palazzo Avino a Ravello, Costiera Amalfitana |
| `amalfi-coast-hotel-villa-cimbrone` | Exterior of Villa Cimbrone in Ravello, Amalfi Coast | Esterno di Villa Cimbrone a Ravello, Costiera Amalfitana |
| `amalfi-coast-hotel-casa-angelina` | Exterior of Casa Angelina in Praiano, Amalfi Coast | Esterno di Casa Angelina a Praiano, Costiera Amalfitana |

Images with no alt text on purpose (decorative, `alt=""` or `aria-hidden`):
the inline header logo mark (the wordmark beside it names the link), the
Lucide icons (each sits next to a text label) and the map tiles.
