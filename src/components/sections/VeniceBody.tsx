/**
 * The Venice location page, built around one idea: where the road ends, the
 * lagoon begins (owner plan, 15 Dec 2026). Same theme as Rome, Milan and
 * Florence, its own layouts, and four Venice-only motifs (LagoonMotifs.tsx):
 * wave dividers, ticket cards with perforated edges, a drifting "tide line"
 * under the eyebrows, and a glass panel over the hero photo.
 *
 *  1 hero: full-width photo with a wave edge, copy on a glass panel, and the
 *    booking form as a "boarding pass" bar overlapping the wave · 2 Venice by
 *    the numbers (dark band, count-up) · 3 Road meets water (Venice only) ·
 *    4 airports, stations and cruise terminals as ticket stubs · 5 fleet as a
 *    tabbed viewer · 6 top destinations with a district filter · 7 the lagoon
 *    and experiences (zigzag) · 8 weather and when to go (12-month strip,
 *    access-fee callout) · 9 day trips / one-way rides (route ribbon, tabs) ·
 *    10 why us (film banner, four points) · 11 top hotels with "arrival by"
 *    badges · 12 nearby cities · 13 blog preview · 14 FAQ · 15 route map ·
 *    16 where your driver meets you (Leaflet map) · 17 CTA band.
 *
 * Copy and facts: src/data/venice.ts. Route map: src/data/route-maps.ts.
 * Placeholders: docs/PLACEHOLDERS.md. Links not built yet (href="#"):
 * TODO-LINKS.md.
 *
 * Everything is in the server HTML. VeniceScript adds the reveal, count-up,
 * current-month mark and district filter; TabsScript (rendered once) turns
 * the fleet viewer and the ride ribbon into tabs; MeetMapScript loads
 * the map near the viewport. "Book" links prefill the form (QuoteFormScript).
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
import VeniceScript from '../VeniceScript';
import MeetMapScript from '../MeetMapScript';
import { WaveEdge, TideEyebrow, GlassPanel } from '../LagoonMotifs';
import { ImagePlaceholder, Marker, PricePlaceholder } from '../Placeholders';
import { RouteMapFigure, RouteMapList } from './RouteMap';
import { altFor } from '../../data/image-alt';
import { routes, type Lang } from '../../data/i18n';
import { bookingHref } from '../../data/site.mjs';
import { cityById, cityPath } from '../../data/cities';
import { fleet, vehiclePlaceholderIds, type Vehicle } from '../../data/fleet';
import { veniceRouteMap } from '../../data/route-maps';
import type { Crumb } from '../../data/schema';
import {
  veniceCopy,
  veniceGateways,
  veniceFleetExtras,
  VENICE_FLEET_ORDER,
  veniceAreas,
  veniceDestinations,
  veniceExperiences,
  veniceClimate,
  monthFlagIcon,
  VENICE_ACCESS_FEE_URL,
  veniceDayTrips,
  veniceTransfers,
  veniceHotels,
  veniceNearby,
  veniceGuides,
  veniceMeetMap,
  VENICE_ID,
  VENICE_HERO_PHOTO,
  type MonthFlag,
  type VeniceRide,
} from '../../data/venice';

/** href for a same-page "Book" link: real query string + the form anchor. */
function bookHref(params: Record<string, string>): string {
  return `?${new URLSearchParams(params).toString()}#quote-form`;
}

const NOSCRIPT_MAP_CSS =
  '<style>.meet-map__loading { display: none; } .meet-map__failed { display: block; }</style>';

export default function VeniceBody({ lang, crumbs }: { lang: Lang; crumbs: Crumb[] }) {
  const c = veniceCopy[lang];
  const origin = lang === 'en' ? 'Venice (Piazzale Roma)' : 'Venezia (Piazzale Roma)';
  const cars = VENICE_FLEET_ORDER.map((id) => fleet.find((v) => v.id === id)).filter((v): v is Vehicle => v !== undefined);
  const areas = veniceAreas.filter((a) => veniceDestinations.some((d) => d.areas.includes(a.id)));
  const areaName = (id: string) => veniceAreas.find((a) => a.id === id)?.name[lang] ?? id;
  const allFlags: MonthFlag[] = ['sun', 'fog', 'tide', 'carnival', 'fee'];
  const maxHigh = Math.max(...veniceClimate.map((m) => m.high));

  const meetConfig = {
    center: veniceMeetMap.center,
    zoom: veniceMeetMap.zoom,
    places: veniceMeetMap.places.map((p) => ({ name: p.name[lang], lat: p.lat, lng: p.lng, main: !!p.main })),
  };

  /** One stop on the route ribbon (both tabs). */
  const stop = (r: VeniceRide, kind: 'trip' | 'transfer', i: number, total: number) => {
    // Two columns from 64rem, filled top to bottom: the last stop of each
    // column ends its line.
    const rows = Math.ceil(total / 2);
    const end = i === rows - 1 || i === total - 1;
    const name = r.name[lang];
    return (
      <li className={end ? 'vn-stop vn-stop--end' : 'vn-stop'} key={r.id}>
        <span className="vn-stop__dot" aria-hidden="true" />
        <div className="vn-stop__body">
          <h4 className="vn-stop__name">
            {r.cityLink ? <a href={cityPath(cityById(r.cityLink), lang)}>{name}</a> : name}
            {r.crossBorder && <span className="vn-chip vn-chip--soft">{c.trips.crossBorder}</span>}
          </h4>
          <p className="vn-stop__facts">
            <span className="visually-hidden">{`${c.trips.distance}: `}</span>
            {`${r.km} km`}
            {' · '}
            <span className="visually-hidden">{`${c.trips.time}: `}</span>
            {r.time[lang]}
          </p>
          <p className="vn-stop__line">{r.line[lang]}</p>
          <div className="vn-stop__foot">
            <p className="price">
              <span>{c.trips.from}</span>{' '}
              {/* PLACEHOLDER(PRICE:loc-venice-trip-{id}) */}
              <PricePlaceholder
                id={`${VENICE_ID}-trip-${r.id}`}
                note={`${r.name.en}, ${kind === 'trip' ? 'day trip' : 'one way'}`}
              />
            </p>
            {kind === 'transfer' && (
              // TODO: link route page when created (listed in TODO-LINKS.md)
              <a className="vn-stop__guide" href="#">
                {c.trips.routePage}
              </a>
            )}
            <a
              className="text-link vn-link"
              href={bookHref({ pickup: origin, dropoff: r.dropoff[lang] })}
              data-prefill=""
              data-pickup={origin}
              data-dropoff={r.dropoff[lang]}
              aria-label={`${c.trips.book}: ${name}`}
            >
              {c.trips.book}
              <Icon name="arrow-right" />
            </a>
          </div>
        </div>
      </li>
    );
  };

  return (
    <div className="vn" data-venice="">
      {/* 1. Hero: full-width photo with a wave edge, copy on a glass panel. */}
      <section className="vn-hero" aria-labelledby="venice-h1">
        <div className="vn-hero__media">
          <Picture
            name={VENICE_HERO_PHOTO}
            alt={altFor(VENICE_HERO_PHOTO, lang)}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
          <WaveEdge className="wave-edge--white vn-hero__wave" />
        </div>
        <div className="wrap vn-hero__inner">
          <GlassPanel className="vn-hero__panel">
            <Breadcrumbs lang={lang} crumbs={crumbs} className="vn-hero__crumbs" />
            <p className="eyebrow">
              <Tricolore />
              <span className="label">{c.hero.eyebrow}</span>
            </p>
            <h1 id="venice-h1">{c.hero.h1}</h1>
            <p className="vn-hero__lead">{c.hero.lead}</p>
            <ul className="vn-hero__trust">
              {c.hero.trust.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>
                    <RichText text={item} lang={lang} />
                  </span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </div>
      </section>

      {/* The booking form as a "boarding pass" bar, overlapping the wave. */}
      <div className="wrap vn-pass">
        <BookingForm lang={lang} copy={c.form} layout="pass" />
      </div>

      {/* 2. Venice by the numbers: a dark band with a wave top, count-up figures. */}
      <WaveEdge className="wave-edge--notte vn-numbers__wave" />
      <section className="vn-numbers" aria-labelledby="venice-numbers-heading" data-reveal="">
        <div className="wrap">
          <div className="vn-numbers__head">
            <TideEyebrow text={c.numbers.eyebrow} />
            <h2 className="title-sm" id="venice-numbers-heading">
              {c.numbers.heading}
            </h2>
          </div>
          <ul className="vn-numbers__list">
            {c.numbers.items.map((n) => (
              <li key={n.label}>
                <Icon name={n.icon} />
                <p className="vn-numbers__fig">
                  <span aria-hidden="true" data-count={n.value} data-suffix={n.suffix}>
                    {`${n.value}${n.suffix}`}
                  </span>
                  <span className="visually-hidden">{`${n.value}${n.suffix}`}</span>
                </p>
                <p className="vn-numbers__label">{n.label}</p>
              </li>
            ))}
          </ul>
          <p className="note vn-numbers__note">
            <RichText text={c.numbers.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 3. Road meets water: the five-step journey and three tips (Venice only). */}
      <section className="section vn-journey" id="road-meets-water" aria-labelledby="venice-journey-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.journey.eyebrow} />
            <h2 id="venice-journey-heading">{c.journey.heading}</h2>
            <p>{c.journey.lead}</p>
          </div>
          <ol className="vn-steps" data-reveal="">
            {c.journey.steps.map((s, i) => (
              <li className="vn-step" key={s.title} style={{ ['--i' as string]: i }}>
                <span className="vn-step__dot">
                  <Icon name={s.icon} />
                </span>
                <h3 className="vn-step__title">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <h3 className="title-sm vn-tips__heading">{c.journey.tipsHeading}</h3>
          <ul className="vn-tips">
            {c.journey.tips.map((tip) => (
              <li key={tip.title} data-reveal="">
                <span className="icon-badge">
                  <Icon name={tip.icon} />
                </span>
                <h4>{tip.title}</h4>
                <p>
                  <RichText text={tip.body} lang={lang} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Airports, stations and cruise terminals: ticket stubs, 2 x 3. */}
      <section className="section section--tint" id="airports" aria-labelledby="venice-airports-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.airports.eyebrow} />
            <h2 id="venice-airports-heading">{c.airports.heading}</h2>
            <p>{c.airports.lead}</p>
          </div>
          <ul className="vn-tickets">
            {veniceGateways.map((g) => (
              <li className="ticket vn-ticket" key={g.id} data-reveal="">
                <div className="ticket__stub">
                  <span
                    className={`ticket__code${g.code.length > 3 ? ' ticket__code--long' : ''}`}
                    aria-hidden="true"
                  >
                    {g.code}
                  </span>
                  <Icon name={g.icon} />
                  <span className="ticket__facts">
                    {g.facts[lang].split(' · ').map((part) => (
                      <span key={part}>{part}</span>
                    ))}
                  </span>
                </div>
                <div className="ticket__main">
                  <h3 className="vn-ticket__name">{g.name[lang]}</h3>
                  <p className="vn-ticket__body">
                    <RichText text={g.body[lang]} lang={lang} />
                  </p>
                  <ul className="vn-chips">
                    {g.chips[lang].map((chip) => (
                      <li key={chip}>
                        <RichText text={chip} lang={lang} />
                      </li>
                    ))}
                  </ul>
                  <div className="vn-ticket__foot">
                    <p className="price">
                      <span>{c.airports.from}</span>{' '}
                      {/* PLACEHOLDER(PRICE:loc-venice-{id}-sedan) */}
                      <PricePlaceholder id={`${VENICE_ID}-${g.id}-sedan`} note={g.priceNote} />
                    </p>
                    <a
                      className="btn btn--outline"
                      href={bookHref({ pickup: g.pickup[lang] })}
                      data-prefill=""
                      data-pickup={g.pickup[lang]}
                      aria-label={`${c.airports.book}: ${g.name[lang]}`}
                    >
                      {c.airports.book}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="note vn-note">
            <RichText text={c.airports.note} lang={lang} />
          </p>
          <p className="vn-more">
            {/* TODO: link the Venice airport page when created (listed in TODO-LINKS.md) */}
            <RichText text={c.airports.more} lang={lang} />
          </p>
        </div>
      </section>

      {/* 5. Fleet: a tabbed viewer, one large car at a time. Shared fleet data. */}
      <section className="section" id="fleet" aria-labelledby="venice-fleet-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.fleet.eyebrow} />
            <h2 className="accent-title" id="venice-fleet-heading">
              {c.fleet.heading}
            </h2>
            <p>{c.fleet.lead}</p>
          </div>
          <div className="vn-viewer" data-tabs="">
            <div className="vn-viewer__tabs" role="tablist" aria-label={c.fleet.tabsLabel}>
              {cars.map((v, i) => (
                <button
                  type="button"
                  role="tab"
                  className="vn-viewer__tab"
                  id={`vn-car-tab-${v.id}`}
                  aria-selected={i === 0 ? 'true' : 'false'}
                  aria-controls={`vn-car-${v.id}`}
                  tabIndex={i === 0 ? undefined : -1}
                  key={v.id}
                >
                  {v.name[lang]}
                </button>
              ))}
            </div>
            {cars.map((v) => {
              const ph = vehiclePlaceholderIds(v);
              const extra = veniceFleetExtras[v.id];
              altFor(v.altKey, lang); // the row must exist before the photo does
              return (
                <div
                  className="vn-viewer__panel"
                  id={`vn-car-${v.id}`}
                  role="tabpanel"
                  aria-labelledby={`vn-car-tab-${v.id}`}
                  key={v.id}
                >
                  <div className="vn-viewer__media">
                    {/* PLACEHOLDER(IMG:vehicle-{id}) until the photo is in src/assets/ */}
                    {v.photo ? (
                      <Picture name={v.photo} alt={altFor(v.altKey, lang)} sizes="(min-width: 64rem) 640px, 92vw" loading="lazy" />
                    ) : (
                      <ImagePlaceholder id={ph.img} note={v.name.en} />
                    )}
                  </div>
                  <div className="vn-viewer__info">
                    <p className="vn-viewer__tier">{v.tier[lang]}</p>
                    <h3 className="vn-viewer__name">{v.name[lang]}</h3>
                    {extra && (
                      <p className="vn-viewer__best">
                        <strong>{`${c.fleet.bestFor}: `}</strong>
                        {extra.bestFor[lang]}
                      </p>
                    )}
                    <ul className="vn-chips vn-chips--spec">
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
                    <div className="vn-viewer__foot">
                      <p className="price">
                        <span>{c.fleet.from}</span>{' '}
                        {/* PLACEHOLDER(PRICE:loc-venice-{id}-from) */}
                        <PricePlaceholder id={`${VENICE_ID}-${v.id}-from`} note={`${v.name.en}, Venice`} />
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
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Top destinations with a district filter. Pages: TODO-LINKS.md. */}
      <section className="section section--tint" id="destinations" aria-labelledby="venice-dest-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.destinations.eyebrow} />
            <h2 id="venice-dest-heading">
              <Marked text={c.destinations.heading} />
            </h2>
            <p>{c.destinations.lead}</p>
          </div>
          {/* Shown by VeniceScript: without script every card is listed. */}
          <div className="vn-filters" role="group" aria-label={c.destinations.filterLabel} data-filters="" hidden>
            <button type="button" className="vn-filter" data-filter="all" aria-pressed="true">
              {c.destinations.all}
            </button>
            {areas.map((a) => (
              <button type="button" className="vn-filter" data-filter={a.id} aria-pressed="false" key={a.id}>
                {a.name[lang]}
              </button>
            ))}
          </div>
          <p className="visually-hidden" aria-live="polite" data-filter-status="" data-template={c.destinations.shown} />
          <ul className="vn-dests">
            {veniceDestinations.map((d) => {
              altFor(d.altKey, lang); // the row must exist before the photo does
              // TODO: link attraction page when created (listed in TODO-LINKS.md)
              const href = '#';
              return (
                <li className="vn-dest" key={d.id} data-areas={d.areas.join(' ')}>
                  <a className="vn-dest__link" href={href}>
                    <div className="vn-dest__media">
                      {d.photo ? (
                        <Picture
                          name={d.photo}
                          alt={altFor(d.altKey, lang)}
                          title={d.name[lang]}
                          sizes="(min-width: 64rem) 470px, (min-width: 40rem) 56vw, 110vw"
                          loading="lazy"
                        />
                      ) : (
                        // PLACEHOLDER(IMG:loc-venice-dest-{id})
                        <ImagePlaceholder id={`${VENICE_ID}-dest-${d.id}`} note={`${d.altKey}.webp`} />
                      )}
                      <span className="vn-dest__area">
                        <Icon name="map-pin" />
                        {areaName(d.areas[0])}
                      </span>
                    </div>
                    <div className="vn-dest__body">
                      <h3 className="vn-dest__name">{d.name[lang]}</h3>
                      <p>{d.line[lang]}</p>
                      <ul className="vn-chips">
                        <li className={d.ticket === 'free' ? 'vn-chip--free' : undefined}>
                          <Icon name={d.ticket === 'free' ? 'check' : 'ticket'} />
                          {d.ticket === 'free' ? c.destinations.free : c.destinations.ticketed}
                        </li>
                        <li>
                          <Icon name="footprints" />
                          {d.walk === 0
                            ? c.destinations.walkStart
                            : c.destinations.walk.replace('{n}', String(d.walk))}
                        </li>
                      </ul>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="note vn-note">
            <RichText text={c.destinations.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 7. The lagoon and experiences: zigzag rows, photo left then right. */}
      <section className="section" id="lagoon" aria-labelledby="venice-lagoon-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.lagoon.eyebrow} />
            <h2 className="accent-title" id="venice-lagoon-heading">
              {c.lagoon.heading}
            </h2>
            <p>{c.lagoon.lead}</p>
          </div>
          <ul className="vn-lagoon">
            {veniceExperiences.map((x) => {
              altFor(x.altKey, lang); // the row must exist before the photo does
              return (
                <li className="vn-exp" key={x.id} data-reveal="">
                  <div className="vn-exp__media">
                    {/* PLACEHOLDER(IMG:loc-venice-exp-{id}) */}
                    <ImagePlaceholder id={`${VENICE_ID}-exp-${x.id}`} note={`${x.altKey}.webp`} />
                  </div>
                  <div className="vn-exp__text">
                    <span className="icon-badge">
                      <Icon name={x.icon} />
                    </span>
                    <h3>{x.name[lang]}</h3>
                    <p>{x.body[lang]}</p>
                    <p className="vn-chip">
                      <Icon name={x.id === 'cicchetti' ? 'footprints' : 'sailboat'} />
                      {x.time[lang]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="note vn-note">
            <RichText text={c.lagoon.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 8. Weather and when to go: a 12-month strip, then the access fee. */}
      <section className="section section--tint" id="weather" aria-labelledby="venice-weather-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.weather.eyebrow} />
            <h2 className="accent-title" id="venice-weather-heading">
              {c.weather.heading}
            </h2>
            <p>{c.weather.lead}</p>
          </div>
          <ol className="vn-months" data-months="">
            {veniceClimate.map((m, i) => (
              <li className="vn-month" key={i} data-month={i}>
                <p className="vn-month__name">
                  <span aria-hidden="true">{c.weather.months[i]}</span>
                  <span className="visually-hidden">{c.weather.monthsLong[i]}</span>
                </p>
                <span className="vn-month__now" data-now="" hidden>
                  {c.weather.now}
                </span>
                <Icon name={m.icon} className="vn-month__icon" />
                <div className="vn-month__bar" aria-hidden="true">
                  <span style={{ height: `${Math.round((m.high / maxHigh) * 100)}%` }} />
                </div>
                <p className="vn-month__temps">
                  <span>
                    <span className="visually-hidden">{`${c.weather.high} `}</span>
                    {`${m.high}°`}
                  </span>
                  <span className="vn-month__low">
                    <span className="visually-hidden">{`${c.weather.low} `}</span>
                    {`${m.low}°`}
                  </span>
                </p>
                {m.flags.length > 0 && (
                  <ul className="vn-month__flags">
                    {m.flags.map((f) => (
                      <li key={f} title={c.weather.flags[f]}>
                        <Icon name={monthFlagIcon[f]} />
                        <span className="visually-hidden">{c.weather.flags[f]}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <div className="vn-weather__foot">
            <div>
              <p className="note">
                <RichText text={c.weather.legend} lang={lang} />
              </p>
              <h3 className="vn-weather__flags-heading">{c.weather.flagsHeading}</h3>
              <ul className="vn-flags">
                {allFlags.map((f) => (
                  <li key={f}>
                    <Icon name={monthFlagIcon[f]} />
                    <span>{c.weather.flags[f]}</span>
                  </li>
                ))}
              </ul>
              <ul className="vn-weather__tips">
                {c.weather.tips.map((tip) => (
                  <li key={tip}>
                    <Icon name="car" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="vn-fee" aria-labelledby="venice-fee-heading">
              <span className="icon-badge">
                <Icon name="ticket" />
              </span>
              <h3 id="venice-fee-heading">{c.weather.feeHeading}</h3>
              <p>
                <RichText text={c.weather.feeBody} lang={lang} />
              </p>
              <a className="text-link vn-link" href={VENICE_ACCESS_FEE_URL} target="_blank" rel="noopener">
                {c.weather.feeLink}
                <span className="visually-hidden">{` ${c.weather.newTab}`}</span>
                <Icon name="external-link" />
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* 9. Day trips and one-way rides: a vertical route ribbon in two tabs. */}
      <section className="section" id="trips" aria-labelledby="venice-trips-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.trips.eyebrow} />
            <h2 className="accent-title" id="venice-trips-heading">
              {c.trips.heading}
            </h2>
            <p>{c.trips.lead}</p>
          </div>
          <div className="vn-rides" data-tabs="">
            <div className="vn-rides__tabs" role="tablist" aria-label={c.trips.tabsLabel}>
              <button
                type="button"
                role="tab"
                className="vn-rides__tab"
                id="vn-tab-trips"
                aria-selected="true"
                aria-controls="vn-panel-trips"
              >
                <Icon name="mountain" />
                {c.trips.tabTrips}
              </button>
              <button
                type="button"
                role="tab"
                className="vn-rides__tab"
                id="vn-tab-transfers"
                aria-selected="false"
                aria-controls="vn-panel-transfers"
                tabIndex={-1}
              >
                <Icon name="route" />
                {c.trips.tabTransfers}
              </button>
            </div>
            <div className="vn-rides__panel" id="vn-panel-trips" role="tabpanel" aria-labelledby="vn-tab-trips">
              <h3 className="vn-rides__heading">
                {c.trips.tabTrips}
                <span className="vn-rides__sub">{` · ${c.trips.tripsNote}`}</span>
              </h3>
              <ol className="vn-ribbon" style={{ ['--rows' as string]: Math.ceil(veniceDayTrips.length / 2) }}>
                {veniceDayTrips.map((r, i) => stop(r, 'trip', i, veniceDayTrips.length))}
              </ol>
            </div>
            <div className="vn-rides__panel" id="vn-panel-transfers" role="tabpanel" aria-labelledby="vn-tab-transfers">
              <h3 className="vn-rides__heading">{c.trips.tabTransfers}</h3>
              <ol className="vn-ribbon" style={{ ['--rows' as string]: Math.ceil(veniceTransfers.length / 2) }}>
                {veniceTransfers.map((r, i) => stop(r, 'transfer', i, veniceTransfers.length))}
              </ol>
            </div>
          </div>
          <p className="note vn-note">
            <RichText text={c.trips.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 10. Why us: a full-width film banner, then four points in a row. */}
      <section className="section section--tint" id="why" aria-labelledby="venice-why-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.why.eyebrow} />
            <h2 className="accent-title" id="venice-why-heading">
              {c.why.heading}
            </h2>
          </div>
          <figure className="vn-film">
            {/* PLACEHOLDER(IMG:loc-venice-video): lazy, no autoplay, poster first. */}
            <div className="video-slot vn-film__slot">
              <ImagePlaceholder id={`${VENICE_ID}-video`} note={c.why.videoNote} className="img-placeholder--dark" />
              <span className="video-slot__play" aria-hidden="true">
                <Icon name="play" />
              </span>
            </div>
            <figcaption>{c.why.caption}</figcaption>
          </figure>
          <ul className="vn-why">
            {c.why.reasons.map((r) => (
              <li key={r.title} data-reveal="">
                <Icon name={r.icon} />
                <h3>{r.title}</h3>
                <p>
                  <RichText text={r.body} lang={lang} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. Top hotels: two columns, each with its "arrival by" badge. */}
      <section className="section" id="hotels" aria-labelledby="venice-hotels-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.hotels.eyebrow} />
            <h2 id="venice-hotels-heading">
              <Marked text={c.hotels.heading} />
            </h2>
            <p>{c.hotels.lead}</p>
          </div>
          <ul className="vn-hotels">
            {veniceHotels.map((h) => {
              altFor(h.altKey, lang); // the row must exist before the photo does
              const dropoff = lang === 'en' ? `Piazzale Roma, for ${h.name}` : `Piazzale Roma, per ${h.name}`;
              return (
                <li className="vn-hotel" key={h.id} data-reveal="">
                  <div className="vn-hotel__media">
                    {/* PLACEHOLDER(IMG:loc-venice-hotel-{id}) */}
                    <ImagePlaceholder id={`${VENICE_ID}-hotel-${h.id}`} note={h.name} />
                  </div>
                  <div className="vn-hotel__body">
                    <h3 className="vn-hotel__name">{h.name}</h3>
                    <p className="vn-hotel__area">{h.area[lang]}</p>
                    <p className={`vn-badge vn-badge--${h.arrival}`}>
                      <Icon name={h.arrival === 'boat' ? 'sailboat' : 'footprints'} />
                      <span>
                        <strong>{`${c.hotels.arrival}: `}</strong>
                        {h.arrival === 'boat' ? c.hotels.arrivalBoat : c.hotels.arrivalWalk}
                      </span>
                    </p>
                    <p className="vn-hotel__note">{h.note[lang]}</p>
                    <p className="vn-hotel__stars">
                      <Icon name="star" />
                      <span>
                        <RichText text={c.hotels.stars} lang={lang} />
                      </span>
                    </p>
                    <a
                      className="btn btn--outline vn-hotel__book"
                      href={bookHref({ dropoff })}
                      data-prefill=""
                      data-dropoff={dropoff}
                      aria-label={`${c.hotels.book}: ${h.name}`}
                    >
                      {c.hotels.book}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="note vn-note">
            <RichText text={c.hotels.listNote} lang={lang} />
          </p>
        </div>
      </section>

      {/* 12. Nearby cities: chips. No pages yet, so href="#": TODO-LINKS.md. */}
      <section className="section section--tint" id="nearby" aria-labelledby="venice-nearby-heading">
        <div className="wrap vn-nearby">
          <div className="section__head">
            <TideEyebrow text={c.nearby.eyebrow} />
            <h2 className="accent-title" id="venice-nearby-heading">
              {c.nearby.heading}
            </h2>
            <p>{c.nearby.lead}</p>
          </div>
          <ul className="vn-nearby__chips">
            {veniceNearby.map((city) => {
              // TODO: link city page when created (listed in TODO-LINKS.md)
              const href = '#';
              return (
                <li key={city.id}>
                  <a href={href}>
                    <Icon name="map-pin" />
                    <span>{city.name[lang]}</span>
                    <span className="vn-nearby__soon">{c.nearby.soon}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p>
            <a className="text-link vn-link" href={routes.locations[lang]}>
              {c.nearby.hub}
              <Icon name="arrow-right" />
            </a>
          </p>
        </div>
      </section>

      {/* 13. Blog preview: the first three planned Venice guides. */}
      <section className="section" id="blog" aria-labelledby="venice-blog-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.blog.eyebrow} />
            <h2 className="accent-title" id="venice-blog-heading">
              {c.blog.heading}
            </h2>
            <p>{c.blog.lead}</p>
          </div>
          <ul className="vn-guides">
            {veniceGuides.map((g) => (
              <li className="vn-guide" key={g.id}>
                <span className="vn-guide__soon">{c.blog.soon}</span>
                <h3 className="vn-guide__title">
                  {/* TODO: link the guide when written (listed in TODO-LINKS.md) */}
                  <a href="#">{g.title[lang]}</a>
                </h3>
                <p>{g.excerpt[lang]}</p>
                <Icon name="book-open" className="vn-guide__icon" />
              </li>
            ))}
          </ul>
          <p className="vn-more">
            <a className="btn btn--outline" href={routes.blog[lang]}>
              {c.blog.all}
            </a>
          </p>
        </div>
      </section>

      {/* 14. FAQ accordion. Matches the FAQPage JSON-LD. */}
      <section className="section section--tint" id="faq" aria-labelledby="venice-faq-heading">
        <div className="wrap wrap--narrow">
          <div className="section__head">
            <TideEyebrow text={c.faq.eyebrow} />
            <h2 className="accent-title" id="venice-faq-heading">
              {c.faq.heading}
            </h2>
          </div>
          <div className="vn-faq">
            {c.faq.items.map((item, i) => (
              <details className="vn-qa" key={item.q}>
                <summary>
                  <span className="vn-qa__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="vn-qa__q">{item.q}</h3>
                  <Icon name="plus" className="vn-qa__icon" />
                </summary>
                <div className="vn-qa__a">
                  <p>
                    <RichText text={item.a} lang={lang} />
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Route map: Piazzale Roma as the hub, the lagoon drawn as water. */}
      <section className="section rm-section" id="venice-routes" aria-labelledby="venice-routes-heading">
        <div className="wrap">
          <div className="section__head">
            <TideEyebrow text={c.routeMap.eyebrow} />
            <h2 id="venice-routes-heading">{c.routeMap.heading}</h2>
            <p>{c.routeMap.summary}</p>
          </div>
          <div className="rm-grid">
            <RouteMapFigure map={veniceRouteMap} lang={lang} />
            <RouteMapList map={veniceRouteMap} lang={lang} />
          </div>
          <p className="note rm-foot">{c.routeMap.footnote}</p>
          <a className="btn btn--primary btn--lg rm-cta" href="#quote-form">
            <Icon name="tag" />
            {c.routeMap.cta}
          </a>
        </div>
      </section>

      {/* 16. Where your driver meets you: a lazy Leaflet map of Piazzale Roma. */}
      <section className="section section--tint vn-meet" id="meeting-point" aria-labelledby="venice-meet-heading">
        <div className="wrap vn-meet__grid">
          <div className="vn-meet__text">
            <TideEyebrow text={c.meet.eyebrow} />
            <h2 className="accent-title" id="venice-meet-heading">
              {c.meet.heading}
            </h2>
            <p className="vn-meet__lead">{c.meet.lead}</p>
            <ul className="vn-meet__points">
              {c.meet.points.map((p) => (
                <li key={p}>
                  <Icon name="check" />
                  <span>
                    <RichText text={p} lang={lang} />
                  </span>
                </li>
              ))}
            </ul>
            <h3 className="meet-map__list-heading">{c.meet.listHeading}</h3>
            <ul className="meet-map__places">
              {veniceMeetMap.places.map((p) => (
                <li key={p.id} className={p.main ? 'is-main' : undefined}>
                  <span className="meet-map__dot" aria-hidden="true" />
                  {p.name[lang]}
                </li>
              ))}
            </ul>
          </div>
          <div className="meet-map__frame">
            <div
              className="meet-map__map"
              id="venice-meet-map"
              role="region"
              aria-label={c.meet.mapLabel}
              data-config={JSON.stringify(meetConfig)}
            />
            {/* Static placeholder until Leaflet has drawn the map. */}
            <div className="meet-map__ph" aria-hidden="true">
              <Icon name="map-pin" />
              <p className="meet-map__loading">{c.meet.loading}</p>
              <p className="meet-map__failed">{c.meet.failed}</p>
            </div>
            <noscript dangerouslySetInnerHTML={{ __html: NOSCRIPT_MAP_CSS }} />
          </div>
          <MeetMapScript id="venice-meet-map" />
        </div>
      </section>

      {/* 17. Final booking band with a wave top. No phone or WhatsApp; email goes to booking@. */}
      <WaveEdge className="wave-edge--notte vn-cta__wave" />
      <CtaBand
        lang={lang}
        heading={c.cta.heading}
        body={c.cta.body}
        quote={{ href: '#quote-form', label: c.cta.book }}
        email={{ href: bookingHref, label: c.cta.email }}
      />

      <TabsScript />
      <VeniceScript />
    </div>
  );
}
