/**
 * The Florence location page. Every Rome section is here, in a different
 * order and with its own layouts (owner brief, 2 Dec 2026), built around one
 * idea: walk the city, let us drive you to and from it, and out into Tuscany.
 *
 *  1 hero: breadcrumbs above the H1, form card left, photo in a tall arch
 *    right · 2 quick facts · 3 airports, station and port as a departure
 *    board · 4 ZTL and drop-off guide (Florence only) · 5 fleet ·
 *    6 top destinations (offset grid) · 7 day trips / one-way transfers (tabs)
 *    · 8 what Florence is famous for · 9 why us (video left) · 10 top hotels
 *    · 11 nearby cities · 12 blog · 13 FAQ · 14 route map · 15 CTA band.
 *
 * Copy and facts: src/data/florence.ts. Route map: src/data/route-maps.ts.
 * Placeholders: docs/PLACEHOLDERS.md. Links not built yet (href="#"):
 * TODO-LINKS.md.
 *
 * "Book" buttons are links with data-prefill: QuoteFormScript fills the
 * booking form in place and scrolls to it. Their href (?…#quote-form) still
 * works in a new tab.
 */
import Icon from '../Icon';
import CtaBand from '../CtaBand';
import Tricolore from '../Tricolore';
import Picture from '../Picture';
import Breadcrumbs from '../Breadcrumbs';
import BookingForm from '../BookingForm';
import RichText from '../RichText';
import TabsScript from '../TabsScript';
import Marked from '../Marked';
import { ImagePlaceholder, Marker, PricePlaceholder } from '../Placeholders';
import { RouteMapFigure, RouteMapList } from './RouteMap';
import { altFor } from '../../data/image-alt';
import { routes, type Lang } from '../../data/i18n';
import { bookingHref } from '../../data/site.mjs';
import { cityById, cityPath } from '../../data/cities';
import { fleet, vehiclePlaceholderIds, type Vehicle } from '../../data/fleet';
import { florenceRouteMap } from '../../data/route-maps';
import type { Crumb } from '../../data/schema';
import {
  florenceCopy,
  florenceGateways,
  florenceFleetExtras,
  FLORENCE_FLEET_ORDER,
  florenceDestinations,
  florenceDayTrips,
  florenceTransfers,
  florenceHotels,
  florenceNearby,
  FLORENCE_ID,
  FLORENCE_HERO_PHOTO,
} from '../../data/florence';
import { latestPosts, postPath, blogCopy } from '../../data/blog';

/** href for a same-page "Book" link: real query string + the form anchor. */
function bookHref(params: Record<string, string>): string {
  return `?${new URLSearchParams(params).toString()}#quote-form`;
}

function Eyebrow({ text, tricolore }: { text: string; tricolore?: boolean }) {
  return (
    <p className="eyebrow">
      {tricolore && <Tricolore />}
      <span className="label">{text}</span>
    </p>
  );
}

export default function FlorenceBody({ lang, crumbs }: { lang: Lang; crumbs: Crumb[] }) {
  const c = florenceCopy[lang];
  const florence = lang === 'en' ? 'Florence' : 'Firenze';
  const posts = latestPosts(3, 'florence');
  const cars = FLORENCE_FLEET_ORDER.map((id) => fleet.find((v) => v.id === id)).filter((v): v is Vehicle => v !== undefined);

  return (
    <>
      {/* 1. Hero: breadcrumbs above the H1; the form card on the left overlaps
          the stone band, the photo stands in a tall arch on the right. */}
      <section className="fl-hero" aria-labelledby="florence-h1">
        <div className="fl-hero__band">
          <Breadcrumbs lang={lang} crumbs={crumbs} className="fl-hero__crumbs" />
          <div className="wrap fl-hero__grid">
            <div className="fl-hero__copy">
              <p className="eyebrow">
                <Tricolore />
                <span className="label">{c.hero.eyebrow}</span>
              </p>
              <h1 id="florence-h1">{c.hero.h1}</h1>
              <p className="fl-hero__lead">{c.hero.lead}</p>
              <ul className="fl-hero__trust">
                {c.hero.trust.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    <span>
                      <RichText text={item} lang={lang} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fl-hero__arch">
              <Picture
                name={FLORENCE_HERO_PHOTO}
                alt={altFor(FLORENCE_HERO_PHOTO, lang)}
                sizes="(min-width: 64rem) 420px, (min-width: 40rem) 60vw, 80vw"
                loading="eager"
                fetchPriority="low"
              />
            </div>
          </div>
        </div>
        <div className="wrap fl-hero__form">
          <BookingForm lang={lang} copy={c.form} />
        </div>
      </section>

      {/* 2. Quick facts strip. */}
      <section className="section fl-facts" aria-labelledby="florence-facts-heading">
        <div className="wrap">
          <div className="fl-facts__head">
            <h2 className="title-sm" id="florence-facts-heading">
              {c.facts.heading}
            </h2>
            <p>{c.facts.lead}</p>
          </div>
          <ul className="fl-facts__tiles">
            {c.facts.items.map((f) => (
              <li key={f.figure}>
                <span className="icon-badge">
                  <Icon name={f.icon} />
                </span>
                <p className="fl-facts__figure">{f.figure}</p>
                <p className="fl-facts__label">{f.label}</p>
              </li>
            ))}
          </ul>
          <p className="note fl-note">
            <RichText text={c.facts.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 3. Airports, station and cruise port: a departure board of cards. */}
      <section className="section fl-dark" id="airports" aria-labelledby="florence-airports-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.airports.eyebrow} />
            <h2 id="florence-airports-heading">{c.airports.heading}</h2>
            <p>{c.airports.lead}</p>
          </div>
          <ul className="fl-board">
            {florenceGateways.map((g) => (
              <li className="fl-board__card" key={g.id}>
                <div className="fl-board__top">
                  <span className="fl-board__code" aria-hidden="true">
                    {g.code.split('').map((ch, i) => (
                      <span key={i}>{ch}</span>
                    ))}
                  </span>
                  <Icon name={g.icon} />
                </div>
                <h3 className="fl-board__name">{g.name[lang]}</h3>
                {g.facts && <p className="fl-board__facts">{g.facts[lang]}</p>}
                <p className="fl-board__body">{g.body[lang]}</p>
                <ul className="fl-board__chips">
                  {g.chips[lang].map((chip) => (
                    <li key={chip}>
                      <RichText text={chip} lang={lang} />
                    </li>
                  ))}
                </ul>
                <div className="fl-board__foot">
                  <p className="price">
                    <span>{c.airports.from}</span>{' '}
                    {/* PLACEHOLDER(PRICE:loc-florence-{id}-sedan) */}
                    <PricePlaceholder id={`${FLORENCE_ID}-${g.id}-sedan`} note={g.priceNote} />
                  </p>
                  <a
                    className="btn btn--on-dark"
                    href={bookHref({ pickup: g.pickup[lang] })}
                    data-prefill=""
                    data-pickup={g.pickup[lang]}
                    aria-label={`${c.airports.book}: ${g.name[lang]}`}
                  >
                    {c.airports.book}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="fl-board__more">
            {/* TODO: link the Florence airport page when created (listed in TODO-LINKS.md) */}
            <RichText text={c.airports.more} lang={lang} />
          </p>
        </div>
      </section>

      {/* 4. The ZTL and drop-off guide: rules left, neighbourhoods right. */}
      <section className="section section--tint" id="ztl" aria-labelledby="florence-ztl-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.ztl.eyebrow} />
            <h2 className="accent-title" id="florence-ztl-heading">
              {c.ztl.heading}
            </h2>
            <p>{c.ztl.lead}</p>
          </div>
          <div className="fl-ztl">
            <div className="fl-ztl__rules">
              <h3 className="title-sm">{c.ztl.rulesHeading}</h3>
              <ul>
                {c.ztl.rules.map((r) => (
                  <li key={r.title}>
                    <span className="icon-badge">
                      <Icon name={r.icon} />
                    </span>
                    <div>
                      <h4>{r.title}</h4>
                      <p>
                        <RichText text={r.body} lang={lang} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="fl-ztl__areas">
              <h3 className="title-sm">{c.ztl.areasHeading}</h3>
              <ul>
                {c.ztl.areas.map((a) => (
                  <li key={a.name}>
                    <Icon name="map-pin" />
                    <p>
                      <strong>{a.name}</strong>
                      {`: ${a.note}`}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Fleet: horizontal cards, photo left, chips right. Shared fleet data. */}
      <section className="section" id="fleet" aria-labelledby="florence-fleet-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.fleet.eyebrow} />
            <h2 className="accent-title" id="florence-fleet-heading">
              {c.fleet.heading}
            </h2>
            <p>{c.fleet.lead}</p>
          </div>
          <ul className="fl-cars">
            {cars.map((v) => {
              const ph = vehiclePlaceholderIds(v);
              const extra = florenceFleetExtras[v.id];
              altFor(v.altKey, lang); // the row must exist before the photo does
              return (
                <li className="fl-car" key={v.id}>
                  <div className="fl-car__media">
                    {/* PLACEHOLDER(IMG:vehicle-{id}) until the photo is in src/assets/ */}
                    {v.photo ? (
                      <Picture name={v.photo} alt={altFor(v.altKey, lang)} sizes="(min-width: 64rem) 280px, 92vw" loading="lazy" />
                    ) : (
                      <ImagePlaceholder id={ph.img} note={v.name.en} />
                    )}
                  </div>
                  <div className="fl-car__main">
                    <p className="fl-car__tier">{v.tier[lang]}</p>
                    <h3 className="fl-car__name">{v.name[lang]}</h3>
                    {extra && (
                      <p className="fl-car__best">
                        <strong>{`${c.fleet.bestFor}: `}</strong>
                        {extra.bestFor[lang]}
                      </p>
                    )}
                  </div>
                  <ul className="fl-car__chips">
                    <li>
                      <Icon name="users" />
                      {/* PLACEHOLDER(VEHICLE:{id}-pax) */}
                      <span>
                        {v.passengers ?? <Marker type="VEHICLE" id={ph.pax} />} {c.fleet.passengers}
                      </span>
                    </li>
                    <li>
                      <Icon name="luggage" />
                      {/* PLACEHOLDER(VEHICLE:{id}-bags) */}
                      <span>
                        {v.suitcases ?? <Marker type="VEHICLE" id={ph.bags} />} {c.fleet.bags}
                      </span>
                    </li>
                    {extra?.chips[lang].map((chip) => (
                      <li key={chip}>
                        <Icon name="check" />
                        <span>
                          <RichText text={chip} lang={lang} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="fl-car__foot">
                    <p className="price">
                      <span>{c.fleet.from}</span>{' '}
                      {/* PLACEHOLDER(PRICE:loc-florence-{id}-from) */}
                      <PricePlaceholder id={`${FLORENCE_ID}-${v.id}-from`} note={`${v.name.en}, Florence`} />
                    </p>
                    <a
                      className="btn btn--outline"
                      href={bookHref({ vehicle: v.id })}
                      data-prefill=""
                      data-vehicle={v.id}
                      aria-label={`${c.fleet.book}: ${v.name[lang]}`}
                    >
                      {c.fleet.book}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. Top destinations: an offset image grid (not a carousel). Pages: TODO-LINKS.md. */}
      <section className="section section--tint" id="destinations" aria-labelledby="florence-dest-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.destinations.eyebrow} />
            <h2 id="florence-dest-heading">
              <Marked text={c.destinations.heading} />
            </h2>
            <p>{c.destinations.lead}</p>
          </div>
          <ol className="fl-sights">
            {florenceDestinations.map((d, i) => {
              altFor(d.altKey, lang); // the row must exist before the photo does
              // TODO: link attraction page when created (listed in TODO-LINKS.md)
              const href = '#';
              return (
                <li className={`fl-sight fl-sight--${i % 3}`} key={d.id}>
                  <a className="fl-sight__link" href={href}>
                    <div className="fl-sight__media">
                      {d.photo ? (
                        <Picture
                          name={d.photo}
                          alt={altFor(d.altKey, lang)}
                          title={d.name[lang]}
                          sizes="(min-width: 64rem) 880px, (min-width: 40rem) 110vw, 225vw"
                          loading="lazy"
                        />
                      ) : (
                        // PLACEHOLDER(IMG:loc-florence-dest-{id})
                        <ImagePlaceholder id={`${FLORENCE_ID}-dest-${d.id}`} note={`${d.altKey}.webp`} />
                      )}
                    </div>
                    <div className="fl-sight__text">
                      <h3 className="fl-sight__name">{d.name[lang]}</h3>
                      <p>{d.line[lang]}</p>
                      <ul className="fl-sight__chips">
                        {d.chips[lang].map((chip) => (
                          <li key={chip}>{chip}</li>
                        ))}
                      </ul>
                    </div>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 7. Day trips and one-way transfers, in two tabs. Route pages: TODO-LINKS.md. */}
      <section className="section" id="trips" aria-labelledby="florence-trips-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.trips.eyebrow} />
            <h2 className="accent-title" id="florence-trips-heading">
              {c.trips.heading}
            </h2>
            <p>{c.trips.lead}</p>
          </div>
          <div className="fl-tabs" data-tabs="">
            <div className="fl-tabs__list" role="tablist" aria-label={c.trips.tabsLabel}>
              <button
                type="button"
                role="tab"
                className="fl-tabs__tab"
                id="fl-tab-trips"
                aria-selected="true"
                aria-controls="fl-panel-trips"
              >
                <Icon name="mountain" />
                {c.trips.tabTrips}
              </button>
              <button
                type="button"
                role="tab"
                className="fl-tabs__tab"
                id="fl-tab-transfers"
                aria-selected="false"
                aria-controls="fl-panel-transfers"
                tabIndex={-1}
              >
                <Icon name="route" />
                {c.trips.tabTransfers}
              </button>
            </div>

            <div className="fl-tabs__panel" id="fl-panel-trips" role="tabpanel" aria-labelledby="fl-tab-trips">
              <h3 className="fl-tabs__heading">
                {c.trips.tabTrips}
                <span className="fl-tabs__sub">{` · ${c.trips.tripsNote}`}</span>
              </h3>
              <ul className="fl-trips">
                {florenceDayTrips.map((t) => (
                  <li className="fl-trip" key={t.id}>
                    <h4 className="fl-trip__name">{t.name[lang]}</h4>
                    <p className="fl-trip__line">{t.line[lang]}</p>
                    <dl className="fl-trip__facts">
                      <div>
                        <dt>{c.trips.distance}</dt>
                        <dd>{t.distance[lang]}</dd>
                      </div>
                      <div>
                        <dt>{c.trips.time}</dt>
                        <dd>{t.time[lang]}</dd>
                      </div>
                    </dl>
                    <div className="fl-trip__foot">
                      <p className="price">
                        <span>{c.trips.from}</span>{' '}
                        {/* PLACEHOLDER(PRICE:loc-florence-trip-{id}) */}
                        <PricePlaceholder id={`${FLORENCE_ID}-trip-${t.id}`} note={`${t.name.en}, day trip`} />
                      </p>
                      <a
                        className="text-link fl-link"
                        href={bookHref({ pickup: florence, dropoff: t.dropoff[lang] })}
                        data-prefill=""
                        data-pickup={florence}
                        data-dropoff={t.dropoff[lang]}
                        aria-label={`${c.trips.bookTrip}: ${t.name[lang]}`}
                      >
                        {c.trips.bookTrip}
                        <Icon name="arrow-right" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fl-tabs__panel" id="fl-panel-transfers" role="tabpanel" aria-labelledby="fl-tab-transfers">
              <h3 className="fl-tabs__heading">{c.trips.tabTransfers}</h3>
              <ul className="fl-transfers">
                {florenceTransfers.map((r) => {
                  const [before, after] = c.trips.fromFlorence.split('{to}');
                  const to = r.to[lang];
                  return (
                    <li className="fl-transfer" key={r.id}>
                      <h4 className="fl-transfer__name">
                        {before}
                        {r.cityLink ? <a href={cityPath(cityById(r.cityLink), lang)}>{to}</a> : to}
                        {after}
                      </h4>
                      <p className="fl-transfer__facts">
                        <span className="visually-hidden">{`${c.trips.distance}: `}</span>
                        {r.distance}
                        {' · '}
                        <span className="visually-hidden">{`${c.trips.time}: `}</span>
                        {r.time}
                      </p>
                      {/* TODO: link route page when created (listed in TODO-LINKS.md) */}
                      <a className="fl-transfer__guide" href="#">
                        {c.trips.routePage}
                      </a>
                      <a
                        className="btn btn--outline fl-transfer__book"
                        href={bookHref({ pickup: florence, dropoff: to })}
                        data-prefill=""
                        data-pickup={florence}
                        data-dropoff={to}
                        aria-label={`${c.trips.bookRoute}: ${florence} – ${to}`}
                      >
                        {c.trips.bookRoute}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <p className="note fl-note">
            <RichText text={c.trips.note} lang={lang} />
          </p>
          <TabsScript />
        </div>
      </section>

      {/* 8. What is Florence famous for? */}
      <section className="section section--tint" aria-labelledby="florence-famous-heading">
        <div className="wrap fl-famous">
          <div className="section__head">
            <Eyebrow text={c.famous.eyebrow} />
            <h2 className="accent-title" id="florence-famous-heading">
              {c.famous.heading}
            </h2>
            <p>{c.famous.lead}</p>
          </div>
          <ul className="fl-famous__chips">
            {c.famous.chips.map((chip) => (
              <li key={chip.label}>
                <Icon name={chip.icon} />
                <span>{chip.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Why us: the video on the left, four cards on the right. */}
      <section className="section" id="why" aria-labelledby="florence-why-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.why.eyebrow} />
            <h2 className="accent-title" id="florence-why-heading">
              {c.why.heading}
            </h2>
          </div>
          <div className="fl-why">
            <figure className="fl-why__media">
              {/* PLACEHOLDER(IMG:loc-florence-video): pickup, ride and drop-off video, no sound. */}
              <div className="video-slot">
                <ImagePlaceholder id={`${FLORENCE_ID}-video`} note={c.why.videoNote} className="img-placeholder--dark" />
                <span className="video-slot__play" aria-hidden="true">
                  <Icon name="play" />
                </span>
              </div>
              <figcaption>{c.why.caption}</figcaption>
            </figure>
            <ul className="fl-why__cards">
              {c.why.reasons.map((r) => (
                <li key={r.title}>
                  <span className="icon-badge">
                    <Icon name={r.icon} />
                  </span>
                  <h3>{r.title}</h3>
                  <p>
                    <RichText text={r.body} lang={lang} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Top hotels: wide cards with the driver's note. */}
      <section className="section section--tint" id="hotels" aria-labelledby="florence-hotels-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.hotels.eyebrow} />
            <h2 id="florence-hotels-heading">
              <Marked text={c.hotels.heading} />
            </h2>
            <p>{c.hotels.lead}</p>
          </div>
          {/* All six are 5-star (confirmed by the owner, 2 Dec 2026). */}
          <ul className="fl-hotels">
            {florenceHotels.map((h) => {
              altFor(h.altKey, lang); // the row must exist before the photo does
              const dropoff = `${h.name}, ${h.area[lang]}, ${florence}`;
              return (
                <li className="fl-hotel" key={h.id}>
                  <div className="fl-hotel__media">
                    {/* PLACEHOLDER(IMG:loc-florence-hotel-{id}) */}
                    <ImagePlaceholder id={`${FLORENCE_ID}-hotel-${h.id}`} note={h.name} />
                  </div>
                  <div className="fl-hotel__body">
                    <h3 className="fl-hotel__name">{h.name}</h3>
                    <p className="fl-hotel__meta">
                      <span className="stars" role="img" aria-label={c.hotels.starsLabel.replace('{n}', String(h.stars))}>
                        {Array.from({ length: h.stars }, (_, i) => (
                          <Icon name="star" key={i} />
                        ))}
                      </span>
                      <span>{h.area[lang]}</span>
                    </p>
                    <p className="fl-hotel__note">
                      <Icon name="car" />
                      <span>
                        <strong>{`${c.hotels.driverNote}: `}</strong>
                        {h.note[lang]}
                      </span>
                    </p>
                  </div>
                  <a
                    className="btn btn--outline fl-hotel__book"
                    href={bookHref({ dropoff })}
                    data-prefill=""
                    data-dropoff={dropoff}
                    aria-label={`${c.hotels.book}: ${h.name}`}
                  >
                    {c.hotels.book}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="note fl-note">{c.hotels.listNote}</p>
        </div>
      </section>

      {/* 11. Nearby cities: chips. No pages yet, so href="#": TODO-LINKS.md. */}
      <section className="section" id="nearby" aria-labelledby="florence-nearby-heading">
        <div className="wrap fl-nearby">
          <div className="section__head">
            <Eyebrow text={c.nearby.eyebrow} />
            <h2 className="accent-title" id="florence-nearby-heading">
              {c.nearby.heading}
            </h2>
            <p>{c.nearby.lead}</p>
          </div>
          <ul className="fl-nearby__chips">
            {florenceNearby.map((city) => {
              // TODO: link city page when created (listed in TODO-LINKS.md)
              const href = '#';
              return (
                <li key={city.id}>
                  <a href={href}>
                    <Icon name="map-pin" />
                    <span>{city.name[lang]}</span>
                    <span className="fl-nearby__soon">{c.nearby.soon}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p>
            <a className="text-link fl-link" href={routes.locations[lang]}>
              {c.nearby.hub}
              <Icon name="arrow-right" />
            </a>
          </p>
        </div>
      </section>

      {/* 12. Blog: three latest Florence guides. */}
      <section className="section section--tint" id="blog" aria-labelledby="florence-blog-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.blog.eyebrow} />
            <h2 className="accent-title" id="florence-blog-heading">
              {c.blog.heading}
            </h2>
            <p>{c.blog.lead}</p>
          </div>
          <ul className="rgrid rgrid--3">
            {posts.map((p) => (
              <li className="post-card" key={p.id}>
                <h3 className="post-card__title">
                  <a href={postPath(p, lang)}>{p.h1[lang]}</a>
                </h3>
                <p>{p.excerpt[lang]}</p>
                <p className="post-card__meta">
                  <Icon name="book-open" />
                  <span>{blogCopy[lang].minutes.replace('{n}', String(p.minutes))}</span>
                </p>
                <span className="post-card__more" aria-hidden="true">
                  {c.blog.read}
                  <Icon name="arrow-right" />
                </span>
              </li>
            ))}
          </ul>
          <p className="rgrid__more">
            <a className="btn btn--outline" href={`${routes.blog[lang]}#guides-florence`}>
              {c.blog.all}
            </a>
          </p>
        </div>
      </section>

      {/* 13. FAQ accordion. Matches the FAQPage JSON-LD. */}
      <section className="section" id="faq" aria-labelledby="florence-faq-heading">
        <div className="wrap wrap--narrow">
          <div className="section__head">
            <Eyebrow text={c.faq.eyebrow} />
            <h2 className="accent-title" id="florence-faq-heading">
              {c.faq.heading}
            </h2>
          </div>
          <div className="fl-faq">
            {c.faq.items.map((item) => (
              <details className="fl-qa" key={item.q}>
                <summary>
                  <h3 className="fl-qa__q">{item.q}</h3>
                  <Icon name="chevron-down" className="fl-qa__icon" />
                </summary>
                <div className="fl-qa__a">
                  <p>
                    <RichText text={item.a} lang={lang} />
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Route map, just above the booking band. */}
      <section className="section rm-section" id="florence-routes" aria-labelledby="florence-routes-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.routeMap.eyebrow} />
            <h2 id="florence-routes-heading">{c.routeMap.heading}</h2>
            <p>{c.routeMap.summary}</p>
          </div>
          <div className="rm-grid">
            <RouteMapFigure map={florenceRouteMap} lang={lang} />
            <RouteMapList map={florenceRouteMap} lang={lang} />
          </div>
          <p className="note rm-foot">{c.routeMap.footnote}</p>
          <a className="btn btn--primary btn--lg rm-cta" href="#quote-form">
            <Icon name="tag" />
            {c.routeMap.cta}
          </a>
        </div>
      </section>

      {/* 15. Final booking band. No phone or WhatsApp (owner rule); email goes to booking@. */}
      <CtaBand
        lang={lang}
        heading={c.cta.heading}
        body={c.cta.body}
        quote={{ href: '#quote-form', label: c.cta.book }}
        email={{ href: bookingHref, label: c.cta.email }}
      />
    </>
  );
}
