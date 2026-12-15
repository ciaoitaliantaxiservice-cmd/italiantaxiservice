# Keyword map — Ciao Italian Taxi Service

One primary cluster per page per language. No cluster is targeted twice, in either
language, which is what keeps the EN and IT trees from competing with each other
or with themselves.

**How this was built.** Live SERP sampling (Nov 2026) across EN and IT for airport
transfer, city-to-city, private-driver and price-intent queries covering Rome,
Milan, Florence, Venice, Naples and the Amalfi Coast. Volumes are not listed —
no keyword tool was licensed for this build, and inventing numbers would make
the map look more certain than it is. Priority below is a judgement call from
observed SERP composition and commercial intent, not a metric.

**Constraint applied throughout:** no licence or permit terminology. In Italian
this is a live risk, because the highest-volume commercial term in the market is
literally a licence category (`NCC` / *noleggio con conducente*). Every Italian
cluster below is therefore built on `transfer privato`, `auto con autista` and
`servizio con autista`. `scripts/verify-seo.mjs` fails the build if `NCC` or any
licence wording reaches rendered copy.

---

## English

### `/en/` — Home
**Primary cluster:** private transfers Italy / Italy chauffeur service

| Role | Query |
|---|---|
| Head | private transfer italy |
| Head | italy chauffeur service |
| Supporting | private driver italy airport |
| Supporting | italy airport transfer private car |
| Supporting | chauffeured car service italy |
| Long tail | fixed price transfer italy no meter |
| Long tail | english speaking driver italy transfer |

**On-page:** H1 names the service and the country. The services section splits
into the three intents (airport / city-to-city / driver day) so the page can rank
for the head term while funnelling each intent onward. FAQ targets the
question-shaped SERP features seen on these queries.
**Priority:** high.

### `/en/locations/` — Locations hub
**Primary cluster:** Italy transfer destinations / which cities covered

| Role | Query |
|---|---|
| Head | italy transfer destinations |
| Head | airport transfers italy cities |
| Supporting | transfer service rome milan florence venice |
| Supporting | italy private transfer coverage areas |
| Long tail | do private transfers cover the amalfi coast |

**On-page:** the hub's job is routing, not ranking for city head terms — those
belong to the city pages. Each card carries unique text and names the airports,
ports and stations for that area, which is the distinguishing content.
**Priority:** medium. Becomes high once the city pages are live and this page is
the internal-link spine.

### `/en/about/` — About
**Primary cluster:** brand and trust ("is X legitimate")

| Role | Query |
|---|---|
| Head | ciao italian taxi service |
| Head | ciao italian taxi service reviews |
| Supporting | is this italy transfer company reliable |
| Supporting | who are the drivers italy transfer |
| Long tail | italy private transfer company vetting drivers |

**On-page:** brand-defence page. Deliberately carries no rating markup and no
review claims; the trust table is factual placeholders only.
**Priority:** low for traffic, high for conversion — it is the page people open
before paying.

### `/en/contact/` — Contact
**Primary cluster:** transactional — get a quote / book a driver

| Role | Query |
|---|---|
| Head | italy transfer quote |
| Head | book private driver italy |
| Supporting | italy airport transfer booking |
| Supporting | request transfer price italy |
| Long tail | get a quote for a private transfer in italy |

**On-page:** the form is the content. Short lead, four required fields,
alternative channels beside it.
**Priority:** high intent, low volume.

---

## Italiano

### `/it/` — Home
**Cluster principale:** transfer privato Italia / auto con autista

| Ruolo | Query |
|---|---|
| Testa | transfer privato italia |
| Testa | auto con autista italia |
| Supporto | servizio transfer aeroporto italia |
| Supporto | trasferimento privato aeroporto prezzo fisso |
| Supporto | autista privato per trasferte di lavoro |
| Coda lunga | preventivo transfer privato tariffa fissa |
| Coda lunga | transfer con fattura per azienda |

**In pagina:** la pagina italiana è costruita su esigenze diverse da quella
inglese — trasferte di lavoro, eventi, fattura elettronica — non sulla
tripartizione aeroporto/città/giornata usata in inglese. Le FAQ coprono ZTL,
fattura e bagagli, che in italiano sono le domande reali.
**Priorità:** alta.

### `/it/localita/` — Località
**Cluster principale:** zone e aeroporti serviti

| Ruolo | Query |
|---|---|
| Testa | transfer aeroporti italiani città |
| Testa | zone servite transfer privato |
| Supporto | transfer roma milano firenze venezia napoli |
| Supporto | trasferimento costiera amalfitana con autista |
| Coda lunga | quali città coprite per i transfer privati |

**In pagina:** stesso ruolo di smistamento della versione inglese, con testi di
scheda scritti in italiano e non tradotti.
**Priorità:** media.

### `/it/chi-siamo/` — Chi siamo
**Cluster principale:** brand e affidabilità

| Ruolo | Query |
|---|---|
| Testa | ciao italian taxi service chi siamo |
| Testa | ciao italian taxi service opinioni |
| Supporto | servizio transfer privato affidabile italia |
| Supporto | come vengono scelti gli autisti |
| Coda lunga | azienda transfer privato con fattura elettronica |

**In pagina:** pagina di reputazione. Nessuna valutazione, nessuna recensione,
nessuna cifra non verificata.
**Priorità:** bassa per volume, alta per conversione.

### `/it/contatti/` — Contatti
**Cluster principale:** transazionale — preventivo

| Ruolo | Query |
|---|---|
| Testa | preventivo transfer privato |
| Testa | prenotare auto con autista |
| Supporto | richiesta preventivo trasferimento aeroporto |
| Supporto | contatti servizio transfer privato |
| Coda lunga | chiedere preventivo transfer con fattura |

**Priorità:** intento alto, volume basso.

---

## City pages — planned, currently `noindex`

The twelve city stubs (six areas × two languages) carry `noindex, follow` and are
excluded from `sitemap.xml`. Both are driven by the single
`CITY_PAGES_INDEXABLE` flag in `src/data/seo.ts`; flip it only once each page has
real routes, journey times and prices.

The city head terms below are the commercially valuable half of this map and are
reserved for those pages. **Do not** target them on the hub, or the hub and the
city page will compete.

| Area | EN primary | IT primary |
|---|---|---|
| Rome | rome airport transfer / fiumicino to rome private transfer | transfer fiumicino roma centro |
| Milan (**built 24 Nov 2026**, indexable; see below) | milan taxi service | taxi Milano / transfer privato Milano |
| Florence (**built 2 Dec 2026**, indexable; see below) | private driver florence | autista privato Firenze |
| Venice (**built 15 Dec 2026**, indexable; see below) | venice chauffeur service | autista privato Venezia |
| Naples (**built 15 Dec 2026**, indexable; see below) | naples private driver | autista privato Napoli |
| Amalfi Coast (**built 15 Dec 2026**, indexable; see below) | amalfi coast private driver | autista privato Costiera Amalfitana |

Per city page, when written:

- one primary cluster, named in H1 and title;
- a real route table with journey times and prices (not the placeholder table);
- the airports, ports and stations for that area;
- what is specific to driving there — Venice's handover point, the SS163's
  constraints, Rome's ZTL — since that is the only content competitors do not
  already have;
- at least 400 words of text that exists nowhere else on the site, in either
  language, before the flag is flipped.

### Milan page and Milan guides (owner keyword brief, 24 Nov 2026)

One primary per URL, so the page and the five guides do not compete:

| URL (EN / IT) | EN primary | Also covers (EN) | IT primary |
|---|---|---|---|
| `/en/locations/milan/` · `/it/localita/milano/` | milan taxi service | milan taxi, milan airport taxi service, taxi transfer from milan airport, milan bergamo airport taxi service, milan taxi booking online, book a taxi in milan, best taxi service in milan, milan taxi service number | taxi Milano, transfer privato Milano |
| `how-to-get-a-taxi-in-milan` · `come-prendere-un-taxi-a-milano` | getting a taxi in milan | how to order a taxi in milan, which taxi service works in milan | come prendere un taxi a Milano |
| `milan-airport-taxi-malpensa-linate-bergamo` · `taxi-aeroporti-milano-malpensa-linate-bergamo` | taxi from milan airport | taxi milan airport, malpensa / linate / bergamo transfer | taxi aeroporti Milano |
| `taxi-or-uber-in-milan` · `taxi-o-uber-a-milano` | taxi or uber in milan | does uber operate in milan | taxi o Uber Milano |
| `milan-taxi-fares-prices` · `tariffe-taxi-milano-prezzi` | are taxis expensive in milan | milan taxi fares, malpensa flat fare | tariffe taxi Milano |
| `best-day-trips-from-milan-by-car` · `gite-da-milano-con-autista` | day trips from milan by car | lake como, outlets, lugano by chauffeur | gite da Milano con autista |

### Florence page and Florence guides (owner brief, 2 Dec 2026)

One primary per URL. Posts 6 to 12 of the plan are not written yet; their
primaries (what to see in Florence in 3 days, what is Florence famous for,
shopping, viewpoints, non-touristy, Florence airport to city centre, Florence
ZTL) stay reserved for them.

| URL (EN / IT) | EN primary | Also covers (EN) | IT primary |
|---|---|---|---|
| `/en/locations/florence/` · `/it/localita/firenze/` | private driver florence | florence taxi, florence airport transfer, taxi from florence airport, tuscany private driver, chauffeur florence | autista privato Firenze (also: transfer privato Firenze, taxi aeroporto Firenze, auto con autista Firenze, alternativa al taxi Firenze, autista privato Toscana) |
| `florence-in-one-day` · `firenze-in-un-giorno` | places to visit in florence in 1 day | 10 things to do in florence in one day, top 5 things to see | cosa vedere a Firenze in un giorno |
| `free-things-to-do-in-florence` · `firenze-gratis-cosa-fare` | places to visit in florence for free | is the duomo free | cosa fare gratis a Firenze |
| `pisa-airport-to-florence` · `aeroporto-pisa-firenze` | pisa airport to florence | taxi pisa airport to florence, how far is pisa from florence | aeroporto di Pisa Firenze |
| `top-things-to-do-in-florence` · `cose-da-fare-a-firenze` | top 10 things to do in florence italy | how long each sight takes | cose da fare a Firenze |
| `day-trips-from-florence-by-car` · `gite-da-firenze-in-auto` | day trips from florence | florence to siena by car | gite da Firenze in auto |

The Florence page answers "How do I get from Pisa Airport to Florence?" in
two lines; the guide covers it in depth and owns that query.

### Venice page (owner plan, 15 Dec 2026)

The plan's IT primary was "NCC Venezia"; it is not used (no licence wording,
see the playbook overrides). The planned guides (Venice in one day, Marco Polo
Airport to Venice, Venice to the Dolomites by car, Murano/Burano/Torcello,
Venice access fee) keep their own primaries for when they are written.

| URL (EN / IT) | EN primary | Also covers (EN) | IT primary |
|---|---|---|---|
| `/en/locations/venice/` · `/it/localita/venezia/` | venice chauffeur service | venice private driver, venice airport transfer, marco polo airport transfer, taxi from venice airport to piazzale roma, venice to dolomites private transfer, venice cruise port transfer | autista privato Venezia (also: transfer aeroporto Marco Polo, taxi aeroporto Venezia Piazzale Roma, transfer Venezia Cortina, auto con autista Venezia, transfer porto crociere Venezia) |

### Naples and Amalfi Coast pages (owner plans, 15 Dec 2026)

Both plans gave "NCC Napoli" and "NCC Costiera Amalfitana" as IT primaries;
they are not used (no licence wording, see the playbook overrides). The
planned guides (Naples blog plan, Amalfi Coast blog plan) keep their own
primaries: how far is Pompeii from Naples, Naples airport to Molo Beverello,
how to get from Naples to Positano, Path of the Gods, plate restrictions.

| URL (EN / IT) | EN primary | Also covers (EN) | IT primary |
|---|---|---|---|
| `/en/locations/naples/` · `/it/localita/napoli/` | naples private driver | naples airport transfer, naples capodichino airport transfer, naples cruise port transfer, naples to pompeii private transfer, naples to sorrento transfer, naples to capri ferry terminal transfer, chauffeur service naples, taxi from naples airport to sorrento | autista privato Napoli (also: transfer aeroporto Capodichino, transfer porto di Napoli, Napoli Pompei con autista, transfer Napoli Sorrento, transfer Molo Beverello, auto con autista Napoli, alternativa al taxi Napoli) |
| `/en/locations/amalfi-coast/` · `/it/localita/costiera-amalfitana/` | amalfi coast private driver | naples airport to positano transfer, naples airport to amalfi transfer, naples to ravello private transfer, rome to amalfi coast transfer, salerno to positano transfer, naples cruise port to amalfi, positano to amalfi car service, amalfi coast chauffeur | autista privato Costiera Amalfitana (also: transfer Napoli Positano, transfer aeroporto Napoli Amalfi, transfer Roma Costiera Amalfitana, transfer Salerno Positano) |

The Naples page sends coast queries (Positano, Amalfi, Ravello) to the Amalfi
Coast page; the Amalfi Coast page sends city and Pompeii-from-Naples queries
back to Naples. Future Positano, Amalfi and Ravello pages take the town
primaries ("positano private driver" and so on) from the region page.

---

## Cannibalisation guard

| Risk | Mitigation |
|---|---|
| EN and IT competing for the same query | Separate clusters per language plus reciprocal `hreflang` with one `x-default`. The Italian copy is written natively, so there is no near-duplicate text. |
| Hub vs city pages on city head terms | City head terms are reserved for city pages; the hub targets coverage-shaped queries only. |
| Thin city stubs diluting the site | `noindex` plus sitemap exclusion until each has real content. |
| Home vs contact on quote intent | Home targets the service, contact targets the transaction. Home's CTAs point at `/contact/#quote-form` rather than duplicating the form. |
| Duplicate titles or H1s creeping in | `npm run verify` fails on duplicate title, description or H1 across indexable pages. |

## Not yet done

- No licensed keyword-volume or difficulty data. Re-run this map against a real
  tool before committing budget to any cluster.
- No competitor gap analysis. The SERPs sampled are dominated by aggregators
  (Transfeero, Transferhood, Daytrip) and single-operator sites; a proper gap
  analysis would change the city-page priority order.
- No branded-vs-generic split in Search Console, since the site is not live.
