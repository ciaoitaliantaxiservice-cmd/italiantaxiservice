/**
 * The Naples location page, built around one idea: Naples is the gateway to
 * the whole Bay (owner plan, 15 Dec 2026). Same theme as the other city
 * pages, its own layouts, and Naples-only motifs (BayMotifs.tsx and
 * naples.css): a low-contrast majolica tile pattern (hero panel and port
 * section only), a thin Vesuvius skyline line (hero edge and CTA band), a
 * segmented hub switcher, and an air-vs-sea temperature chart.
 *
 *  1 hero: diagonal split, photo left cut on a slant, copy and form on a
 *    tile panel right · 2 Naples in 30 seconds (ruler line) · 3 hub switcher
 *    (Airport / Train / Port) · 4 which pier? (port drawing + table) ·
 *    5 fleet comparison table · 6 top destinations (bento) · 7 Bay day trips
 *    (stepper) + one-way rides · 8 Pompeii + Vesuvius in one day ·
 *    9 weather (air vs sea chart) · 10 why us + tall video · 11 hotels by
 *    area · 12 nearby · 13 blog · 14 FAQ (two columns) · 15 route map ·
 *    16 port meeting map (Leaflet) · 17 CTA band.
 *
 * Copy and facts: src/data/naples.ts. Route map: src/data/route-maps.ts.
 * Placeholders: docs/PLACEHOLDERS.md. Links not built yet (href="#"):
 * TODO-LINKS.md.
 *
 * Everything is in the server HTML. TabsScript (rendered once) turns the
 * hub panels into tabs; CityPageScript adds the reveal and the current
 * month; MeetMapScript loads the port map near the viewport. "Book" links
 * prefill the form (QuoteFormScript).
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
import CityPageScript from '../CityPageScript';
import MeetMapScript from '../MeetMapScript';
import { VesuviusLine, PortIllustration } from '../BayMotifs';
import { ImagePlaceholder, Marker } from '../Placeholders';
import { RouteMapFigure, RouteMapList } from './RouteMap';
import { altFor } from '../../data/image-alt';
import { routes, type Lang } from '../../data/i18n';
import { site } from '../../data/site.mjs';
import { cityById, cityPath } from '../../data/cities';
import { fleet } from '../../data/fleet';
import { naplesRouteMap } from '../../data/route-maps';
import type { Crumb } from '../../data/schema';
import {
  naplesCopy,
  naplesHubs,
  naplesFleet,
  naplesDestinations,
  naplesTrips,
  naplesOneWay,
  naplesClimate,
  naplesSeasons,
  naplesHotelAreas,
  naplesNearby,
  naplesGuides,
  naplesPortMap,
  NAPLES_ID,
  NAPLES_HERO_PHOTO,
  type HubGroup,
} from '../../data/naples';

/** href for a same-page "Book" link: real query string + the form anchor. */
function bookHref(params: Record<string, string>): string {
  return `?${new URLSearchParams(params).toString()}#quote-form`;
}

const NOSCRIPT_MAP_CSS =
  '<style>.meet-map__loading { display: none; } .meet-map__failed { display: block; }</style>';

/** Wide bento tiles (two columns); the first card is the large feature tile. */
const WIDE_TILES = new Set(['mann', 'gesu-santa-chiara', 'chiaia-posillipo']);

function Eyebrow({ text, onDark }: { text: string; onDark?: boolean }) {
  return (
    <p className={onDark ? 'eyebrow np-eyebrow np-eyebrow--dark' : 'eyebrow np-eyebrow'}>
      <span className="np-eyebrow__tile" aria-hidden="true" />
      <span className="label">{text}</span>
    </p>
  );
}

/** The air-vs-sea chart: drawn from the data, values printed at each point. */
function WeatherChart({ lang }: { lang: Lang }) {
  const c = naplesCopy[lang].weather;
  const W = 720;
  const H = 300;
  const left = 36;
  const right = 24;
  const step = (W - left - right) / 11;
  const x = (i: number) => left + i * step;
  const y = (t: number) => 262 - (t - 4) * 8;
  const line = (key: 'high' | 'sea') =>
    naplesClimate.map((m, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(m[key]).toFixed(1)}`).join(' ');
  return (
    <svg className="np-chart__svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true" focusable="false">
      {[10, 20, 30].map((t) => (
        <g key={t}>
          <line x1={left - 8} x2={W - right + 8} y1={y(t)} y2={y(t)} className="np-chart__grid" />
          <text x={left - 14} y={y(t) + 4} textAnchor="end" className="np-chart__axis">
            {`${t}°`}
          </text>
        </g>
      ))}
      {naplesClimate.map((m, i) => (
        <g className="np-chart__col" data-month={i} key={i}>
          <rect x={x(i) - step / 2} y={14} width={step} height={252} className="np-chart__band" />
          <text x={x(i)} y={288} textAnchor="middle" className="np-chart__month">
            {c.months[i]}
          </text>
          <text x={x(i)} y={24} textAnchor={i === 0 ? "start" : i === 11 ? "end" : "middle"} className="np-chart__now">
            {c.now}
          </text>
        </g>
      ))}
      <path d={line('sea')} className="np-chart__line np-chart__line--sea" pathLength={1} />
      <path d={line('high')} className="np-chart__line np-chart__line--air" pathLength={1} />
      {naplesClimate.map((m, i) => {
        const airUp = m.high >= m.sea;
        return (
          <g key={i} className="np-chart__pts">
            <circle cx={x(i)} cy={y(m.sea)} r={4} className="np-chart__pt np-chart__pt--sea" />
            <circle cx={x(i)} cy={y(m.high)} r={4.5} className="np-chart__pt np-chart__pt--air" />
            <text x={x(i)} y={y(m.high) + (airUp ? -11 : 20)} textAnchor="middle" className="np-chart__val np-chart__val--air">
              {`${m.high}°`}
            </text>
            <text x={x(i)} y={y(m.sea) + (airUp ? 20 : -11)} textAnchor="middle" className="np-chart__val np-chart__val--sea">
              {`${m.sea}°`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function NaplesBody({ lang, crumbs }: { lang: Lang; crumbs: Crumb[] }) {
  const c = naplesCopy[lang];
  const origin = lang === 'en' ? 'Naples' : 'Napoli';
  const groups: HubGroup[] = ['air', 'rail', 'sea'];
  const groupIcon: Record<HubGroup, 'plane' | 'train' | 'ship'> = { air: 'plane', rail: 'train', sea: 'ship' };
  const amalfiPath = cityPath(cityById('amalfi-coast'), lang);

  const meetConfig = {
    center: naplesPortMap.center,
    zoom: naplesPortMap.zoom,
    places: naplesPortMap.places.map((p) => ({ name: p.name[lang], lat: p.lat, lng: p.lng, main: !!p.main })),
  };

  return (
    <div className="np" data-city-page="naples">
      {/* 1. Hero: diagonal split. Photo left on a slant, copy and form right. */}
      <section className="np-hero" aria-labelledby="naples-h1">
        <div className="np-hero__grid">
          <div className="np-hero__media">
            <Picture
              name={NAPLES_HERO_PHOTO}
              alt={altFor(NAPLES_HERO_PHOTO, lang)}
              sizes="(min-width: 64rem) 60vw, 100vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="np-hero__text majolica">
            <Breadcrumbs lang={lang} crumbs={crumbs} className="np-hero__crumbs" />
            <p className="eyebrow">
              <Tricolore />
              <span className="label">{c.hero.eyebrow}</span>
            </p>
            <h1 id="naples-h1">{c.hero.h1}</h1>
            <p className="np-hero__lead">{c.hero.lead}</p>
            <ul className="np-hero__trust">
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
          <div className="np-hero__form majolica">
            <BookingForm lang={lang} copy={c.form} />
          </div>
        </div>
        <VesuviusLine className="np-hero__line" />
      </section>

      {/* 2. Naples in 30 seconds: one row of four on a thin ruler line. */}
      <section className="np-facts" aria-labelledby="naples-facts-heading">
        <div className="wrap">
          <h2 className="np-facts__heading" id="naples-facts-heading">
            {c.facts.heading}
          </h2>
          <ul className="np-ruler">
            {c.facts.items.map((f) => (
              <li key={f.figure} data-reveal="">
                <span className="np-ruler__tick" aria-hidden="true" />
                <Icon name={f.icon} />
                <p className="np-ruler__fig">{f.figure}</p>
                <p className="np-ruler__text">{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="note np-note">
            <RichText text={c.facts.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 3. Arrive by air, rail or sea: a segmented hub switcher. */}
      <section className="section section--tint" id="arrivals" aria-labelledby="naples-hubs-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.hubs.eyebrow} />
            <h2 id="naples-hubs-heading">{c.hubs.heading}</h2>
            <p>{c.hubs.lead}</p>
          </div>
          <div className="np-hubs" data-tabs="">
            <div className="np-hubs__seg" role="tablist" aria-label={c.hubs.tabsLabel}>
              {groups.map((g, i) => (
                <button
                  type="button"
                  role="tab"
                  className="np-hubs__tab"
                  id={`np-hub-tab-${g}`}
                  aria-selected={i === 0 ? 'true' : 'false'}
                  aria-controls={`np-hub-${g}`}
                  tabIndex={i === 0 ? undefined : -1}
                  key={g}
                >
                  <Icon name={groupIcon[g]} />
                  {c.hubs.groups[g]}
                </button>
              ))}
            </div>
            {groups.map((g) => (
              <div className="np-hubs__panel" id={`np-hub-${g}`} role="tabpanel" aria-labelledby={`np-hub-tab-${g}`} key={g}>
                <p className="np-hubs__group" aria-hidden="true">
                  <Icon name={groupIcon[g]} />
                  {c.hubs.groups[g]}
                </p>
                <ul className="np-hubs__list">
                  {naplesHubs
                    .filter((h) => h.group === g)
                    .map((h) => (
                      <li className="np-hub" key={h.id}>
                        <div className="np-hub__top">
                          <span className="np-hub__code" aria-hidden="true">
                            {h.code}
                          </span>
                          <span className="np-hub__pin" aria-hidden="true">
                            <Icon name="map-pin" />
                          </span>
                        </div>
                        <h3 className="np-hub__name">{h.name[lang]}</h3>
                        <p className="np-hub__facts">
                          <Icon name="clock" />
                          {h.facts[lang]}
                        </p>
                        <p className="np-hub__body">
                          <RichText text={h.body[lang]} lang={lang} />
                        </p>
                        <p className="np-hub__waits">
                          <strong>{`${c.hubs.waits}: `}</strong>
                          <RichText text={h.waits[lang]} lang={lang} />
                        </p>
                        <ul className="np-hub__tips" aria-label={c.hubs.tips}>
                          {h.tips[lang].map((tip) => (
                            <li key={tip}>
                              <Icon name="check" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="np-hub__foot">
                          <a
                            className="btn btn--outline"
                            href={bookHref({ pickup: h.pickup[lang] })}
                            data-prefill=""
                            data-pickup={h.pickup[lang]}
                            aria-label={`${c.hubs.book}: ${h.name[lang]}`}
                          >
                            {c.hubs.book}
                          </a>
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="note np-note">
            <RichText text={c.hubs.note} lang={lang} />
          </p>
          <p className="np-more">
            {/* TODO: link the Naples airport page when created (listed in TODO-LINKS.md) */}
            <RichText text={c.hubs.more} lang={lang} />
          </p>
        </div>
      </section>

      {/* 4. Port of Naples: which pier? Drawing + table, on the tile pattern. */}
      <section className="section np-port majolica" id="port" aria-labelledby="naples-port-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.port.eyebrow} />
            <h2 className="accent-title" id="naples-port-heading">
              {c.port.heading}
            </h2>
            <p>{c.port.lead}</p>
          </div>
          <div className="np-port__grid">
            <figure className="np-port__figure" data-reveal="">
              <PortIllustration title={c.port.svgTitle} labels={c.port.svgLabels} />
            </figure>
            <div className="np-port__info">
              <table className="np-table">
                <caption className="visually-hidden">{c.port.caption}</caption>
                <thead>
                  <tr>
                    <th scope="col">{c.port.cols.pier}</th>
                    <th scope="col">{c.port.cols.leaves}</th>
                    <th scope="col">{c.port.cols.walk}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.port.rows.map((r) => (
                    <tr key={r.pier}>
                      <th scope="row" data-label={c.port.cols.pier}>
                        {r.pier}
                      </th>
                      <td data-label={c.port.cols.leaves}>{r.leaves}</td>
                      <td data-label={c.port.cols.walk}>{r.walk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="np-port__times">
                <Icon name="ship" />
                <span>
                  <strong>{`${c.port.ferryTimesLabel} `}</strong>
                  <RichText text={c.port.ferryTimes} lang={lang} />
                </span>
              </p>
              <p className="np-port__line">
                <Icon name="car" />
                <span>{c.port.noteLine}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Fleet: a comparison table (stacked cards on phones). Shared fleet data. */}
      <section className="section" id="fleet" aria-labelledby="naples-fleet-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.fleet.eyebrow} />
            <h2 className="accent-title" id="naples-fleet-heading">
              {c.fleet.heading}
            </h2>
            <p>{c.fleet.lead}</p>
          </div>
          <table className="np-table np-fleet">
            <caption className="visually-hidden">{c.fleet.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{c.fleet.cols.car}</th>
                <th scope="col">{c.fleet.cols.pax}</th>
                <th scope="col">{c.fleet.cols.bags}</th>
                <th scope="col">{c.fleet.cols.hand}</th>
                <th scope="col">{c.fleet.cols.best}</th>
                <td />
              </tr>
            </thead>
            <tbody>
              {naplesFleet.map((row) => {
                const v = fleet.find((f) => f.id === row.id)!;
                const cap = v.capacity;
                altFor(v.altKey, lang); // the row must exist before the photo does
                return (
                  <tr key={row.id}>
                    <th scope="row" className="np-fleet__car">
                      <div className="np-fleet__thumb">
                        {/* PLACEHOLDER(IMG:vehicle-{id}) until the photo is in src/assets/ */}
                        {v.photo ? (
                          <Picture name={v.photo} alt="" sizes="120px" loading="lazy" />
                        ) : (
                          <ImagePlaceholder id={`vehicle-${v.id}`} note={v.name.en} />
                        )}
                      </div>
                      <div>
                        <h3 className="np-fleet__name">{v.name[lang]}</h3>
                        <span className="np-fleet__tier">{v.tier[lang]}</span>
                      </div>
                    </th>
                    {/* Capacity: the shared figures in src/data/fleet.ts. */}
                    {cap ? (
                      <>
                        <td data-label={c.fleet.cols.pax}>
                          <Icon name="users" />
                          {cap.passengers.table[lang]}
                        </td>
                        <td data-label={c.fleet.cols.bags}>
                          <Icon name="luggage" />
                          {cap.suitcases[lang]}
                        </td>
                        <td data-label={c.fleet.cols.hand}>
                          <Icon name="briefcase" />
                          {cap.handBags ? (
                            cap.handBags.table[lang]
                          ) : (
                            // PLACEHOLDER(VEHICLE:{id}-hand-bags)
                            <Marker type="VEHICLE" id={`${v.id}-hand-bags`} note={v.name.en} />
                          )}
                        </td>
                      </>
                    ) : (
                      <td colSpan={3} data-label={c.fleet.cols.pax}>
                        <Icon name="users" />
                        {/* PLACEHOLDER(VEHICLE:{id}-capacity) */}
                        <Marker type="VEHICLE" id={`${v.id}-capacity`} note={v.name.en} />
                      </td>
                    )}
                    <td data-label={c.fleet.cols.best}>{row.bestFor[lang]}</td>
                    <td className="np-fleet__book">
                      <a
                        className="text-link np-link"
                        href={bookHref({ vehicle: v.id })}
                        data-prefill=""
                        data-vehicle={v.id}
                        aria-label={`${c.fleet.book}: ${v.name[lang]}`}
                      >
                        {c.fleet.book}
                        <Icon name="arrow-right" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="note np-note">
            <RichText text={c.fleet.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 6. Top destinations: a bento grid with one large feature tile. */}
      <section className="section section--tint" id="destinations" aria-labelledby="naples-dest-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.destinations.eyebrow} />
            <h2 id="naples-dest-heading">
              <Marked text={c.destinations.heading} />
            </h2>
            <p>{c.destinations.lead}</p>
          </div>
          <ul className="np-bento">
            {naplesDestinations.map((d, i) => {
              altFor(d.altKey, lang); // the row must exist before the photo does
              const cls = ['np-tile', i === 0 ? 'np-tile--feature' : '', WIDE_TILES.has(d.id) ? 'np-tile--wide' : '']
                .filter(Boolean)
                .join(' ');
              return (
                <li className={cls} key={d.id} data-reveal="">
                  {/* TODO: link attraction page when created (listed in TODO-LINKS.md) */}
                  <a className="np-tile__link" href="#">
                    <div className="np-tile__media">
                      {/* PLACEHOLDER(IMG:loc-naples-dest-{id}) */}
                      <ImagePlaceholder id={`${NAPLES_ID}-dest-${d.id}`} note={`${d.altKey}.webp`} />
                    </div>
                    <div className="np-tile__body">
                      <span className="np-tile__area">
                        <Icon name="map-pin" />
                        {d.area[lang]}
                      </span>
                      <h3 className="np-tile__name">{d.name[lang]}</h3>
                      <span className="np-tile__line">{d.line[lang]}</span>
                      <span className="np-tile__chips">
                        <span className={`np-chip np-chip--${d.ticket}`}>
                          <Icon name={d.ticket === 'free' ? 'check' : 'ticket'} />
                          {d.ticketLabel[lang]}
                        </span>
                        <span className="np-chip">
                          <Icon name="car" />
                          {`${c.destinations.dropoff}: ${d.dropoff[lang]}`}
                        </span>
                      </span>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="note np-note">
            <RichText text={c.destinations.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 7. Bay day trips: a horizontal stepper with distance rings, then one-way rides. */}
      <section className="section" id="day-trips" aria-labelledby="naples-trips-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.trips.eyebrow} />
            <h2 className="accent-title" id="naples-trips-heading">
              {c.trips.heading}
            </h2>
            <p>{c.trips.lead}</p>
          </div>
          <ol className="np-stepper">
            {naplesTrips.map((t) => (
              <li className="np-step" key={t.id}>
                <span className="np-step__ring" aria-hidden="true">
                  <span className="np-step__km">{t.km}</span>
                  <span className="np-step__unit">km</span>
                </span>
                <p className="np-step__time">
                  <span className="visually-hidden">{`${t.km} km, `}</span>
                  {t.time[lang]}
                </p>
                <p className={`np-badge np-badge--${t.length}`}>{t.length === 'half' ? c.trips.half : c.trips.full}</p>
                <h3 className="np-step__name">{t.name[lang]}</h3>
                <p className="np-step__line">{t.line[lang]}</p>
                <a
                  className="btn btn--outline np-step__book"
                  href={bookHref({ pickup: origin, dropoff: t.dropoff[lang] })}
                  data-prefill=""
                  data-pickup={origin}
                  data-dropoff={t.dropoff[lang]}
                  aria-label={`${c.trips.book}: ${t.name[lang]}`}
                >
                  {c.trips.book}
                </a>
                {t.amalfi && (
                  <a className="text-link np-link np-step__more" href={amalfiPath}>
                    {c.trips.amalfi}
                    <Icon name="arrow-right" />
                  </a>
                )}
              </li>
            ))}
          </ol>

          <div className="np-oneway">
            <h3 className="title-sm">{c.trips.oneWayHeading}</h3>
            <ul className="np-oneway__list">
              {naplesOneWay.map((r) => (
                <li key={r.id}>
                  <span className="np-oneway__name">
                    {r.cityLink ? <a href={cityPath(cityById(r.cityLink), lang)}>{r.name[lang]}</a> : r.name[lang]}
                  </span>
                  <span className="np-oneway__facts">
                    <span className="visually-hidden">{`${c.trips.distance}: `}</span>
                    {`${r.km} km`}
                    {' · '}
                    <span className="visually-hidden">{`${c.trips.time}: `}</span>
                    {r.time[lang]}
                  </span>
                  <a
                    className="text-link np-link"
                    href={bookHref({ pickup: origin, dropoff: r.name[lang] })}
                    data-prefill=""
                    data-pickup={origin}
                    data-dropoff={r.name[lang]}
                    aria-label={`${c.trips.book}: ${r.name[lang]}`}
                  >
                    <Icon name="arrow-right" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="note np-note">
            <RichText text={c.trips.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 8. Pompeii + Vesuvius in one day: a feature card with a timeline. */}
      <section className="section section--tint" id="pompeii-vesuvius" aria-labelledby="naples-pompeii-heading">
        <div className="wrap">
          <div className="np-day" data-reveal="">
            <div className="np-day__head">
              <Eyebrow text={c.pompeii.eyebrow} onDark />
              <h2 id="naples-pompeii-heading">{c.pompeii.heading}</h2>
              <p>{c.pompeii.lead}</p>
              <a
                className="btn btn--primary btn--lg"
                href={bookHref({ pickup: origin, dropoff: c.pompeii.dropoff, notes: c.pompeii.notes })}
                data-prefill=""
                data-pickup={origin}
                data-dropoff={c.pompeii.dropoff}
                data-notes={c.pompeii.notes}
              >
                <Icon name="tag" />
                {c.pompeii.book}
              </a>
            </div>
            <ol className="np-day__plan">
              {c.pompeii.steps.map((s) => (
                <li key={s.time}>
                  <span className="np-day__icon" aria-hidden="true">
                    <Icon name={s.icon} />
                  </span>
                  <p className="np-day__time">{s.time}</p>
                  <p className="np-day__text">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="np-day__note">
              <RichText text={c.pompeii.note} lang={lang} />
            </p>
          </div>
        </div>
      </section>

      {/* 9. Weather: air high vs sea temperature, a hidden table for screen readers. */}
      <section className="section" id="weather" aria-labelledby="naples-weather-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.weather.eyebrow} />
            <h2 className="accent-title" id="naples-weather-heading">
              {c.weather.heading}
            </h2>
            <p>{c.weather.lead}</p>
          </div>
          <figure className="np-chart" data-months="">
            <figcaption className="np-chart__legend">
              <span>
                <i className="np-chart__key np-chart__key--air" aria-hidden="true" />
                {c.weather.air}
              </span>
              <span>
                <i className="np-chart__key np-chart__key--sea" aria-hidden="true" />
                {c.weather.sea}
              </span>
              <span className="note">
                <RichText text={c.weather.note} lang={lang} />
              </span>
            </figcaption>
            <div className="np-chart__scroll" data-month-scroller="">
              <WeatherChart lang={lang} />
            </div>
            {/* A table ignores width and clip, so the wrapper is what hides it. */}
            <div className="visually-hidden">
            <table>
              <caption>{c.weather.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{c.weather.month}</th>
                  <th scope="col">{c.weather.air}</th>
                  <th scope="col">{c.weather.low}</th>
                  <th scope="col">{c.weather.sea}</th>
                </tr>
              </thead>
              <tbody>
                {naplesClimate.map((m, i) => (
                  <tr key={i}>
                    <th scope="row">{c.weather.monthsLong[i]}</th>
                    <td>{`${m.high} °C`}</td>
                    <td>{`${m.low} °C`}</td>
                    <td>{`${m.sea} °C`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </figure>
          <ul className="np-flags">
            {naplesSeasons.map((s) => (
              <li key={s.id}>
                <span className="icon-badge">
                  <Icon name={s.icon} />
                </span>
                <span>{c.weather.flags[s.id]}</span>
              </li>
            ))}
          </ul>
          <p className="np-tip">
            <Icon name="car" />
            <span>
              <strong>{`${c.weather.tipLabel} `}</strong>
              {c.weather.tip}
            </span>
          </p>
        </div>
      </section>

      {/* 10. Why us: four numbered points left, a tall 4:5 video right. */}
      <section className="section section--tint" id="why" aria-labelledby="naples-why-heading">
        <div className="wrap np-why">
          <div className="np-why__text">
            <Eyebrow text={c.why.eyebrow} />
            <h2 className="accent-title" id="naples-why-heading">
              {c.why.heading}
            </h2>
            <ol className="np-why__list">
              {c.why.points.map((p, i) => (
                <li key={p.title} data-reveal="">
                  <span className="np-why__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="np-why__video">
            {/* PLACEHOLDER(IMG:loc-naples-video-poster) + PLACEHOLDER(IMG:loc-naples-video): lazy, no autoplay. */}
            <div className="video-slot np-why__slot" title={c.why.videoTitle}>
              <ImagePlaceholder id={`${NAPLES_ID}-video-poster`} note={c.why.videoNote} className="img-placeholder--dark" />
              <span className="video-slot__play" aria-hidden="true">
                <Icon name="play" />
              </span>
            </div>
            <figcaption className="visually-hidden">{c.why.videoTitle}</figcaption>
          </figure>
        </div>
      </section>

      {/* 11. Top hotels, grouped by area: column headings, compact rows. */}
      <section className="section" id="hotels" aria-labelledby="naples-hotels-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.hotels.eyebrow} />
            <h2 id="naples-hotels-heading">
              <Marked text={c.hotels.heading} />
            </h2>
            <p>{c.hotels.lead}</p>
          </div>
          <div className="np-areas">
            {naplesHotelAreas.map((a) => (
              <div className="np-area" key={a.id} data-reveal="">
                <h3 className="np-area__name">
                  <Icon name="map-pin" />
                  {a.name[lang]}
                </h3>
                <ul className="np-area__list">
                  {a.hotels.map((h) => {
                    altFor(h.altKey, lang); // the row must exist before the photo does
                    return (
                      <li className="np-hotel" key={h.id}>
                        <div className="np-hotel__thumb">
                          {/* PLACEHOLDER(IMG:loc-naples-hotel-{id}) */}
                          <ImagePlaceholder id={`${NAPLES_ID}-hotel-${h.id}`} note={h.name} />
                        </div>
                        <div className="np-hotel__body">
                          <h4 className="np-hotel__name">{h.name}</h4>
                          <p className="np-hotel__line">{h.line[lang]}</p>
                          <a
                            className="text-link np-link"
                            href={bookHref({ dropoff: `${h.name}, ${origin}` })}
                            data-prefill=""
                            data-dropoff={`${h.name}, ${origin}`}
                            aria-label={`${c.hotels.book}: ${h.name}`}
                          >
                            {c.hotels.book}
                            <Icon name="arrow-right" />
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <p className="note np-note">
            <Icon name="star" /> <RichText text={c.hotels.stars} lang={lang} />
            {' · '}
            {c.hotels.listNote}
          </p>
        </div>
      </section>

      {/* 12. Nearby: chips. Amalfi Coast and Rome are live; the rest are href="#". */}
      <section className="section section--tint" id="nearby" aria-labelledby="naples-nearby-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.nearby.eyebrow} />
            <h2 className="accent-title" id="naples-nearby-heading">
              {c.nearby.heading}
            </h2>
          </div>
          <ul className="np-nearby">
            {naplesNearby.map((n) => {
              // TODO: link city page when created (listed in TODO-LINKS.md)
              const href = n.cityLink ? cityPath(cityById(n.cityLink), lang) : '#';
              return (
                <li key={n.id}>
                  <a href={href} className={n.cityLink ? 'is-live' : undefined}>
                    <Icon name="map-pin" />
                    <span>{n.name[lang]}</span>
                    {!n.cityLink && <span className="np-nearby__soon">{c.nearby.soon}</span>}
                    {n.cityLink && <Icon name="arrow-right" />}
                  </a>
                </li>
              );
            })}
          </ul>
          <p>
            <a className="text-link np-link" href={routes.locations[lang]}>
              {c.nearby.hub}
              <Icon name="arrow-right" />
            </a>
          </p>
        </div>
      </section>

      {/* 13. Blog preview: the first three planned Naples guides. */}
      <section className="section" id="blog" aria-labelledby="naples-blog-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.blog.eyebrow} />
            <h2 className="accent-title" id="naples-blog-heading">
              {c.blog.heading}
            </h2>
          </div>
          <ul className="np-guides">
            {naplesGuides.map((g, i) => (
              <li className="np-guide" key={g.id}>
                <span className="np-guide__n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="np-guide__soon">{c.blog.soon}</span>
                <h3 className="np-guide__title">
                  {/* TODO: link the guide when written (listed in TODO-LINKS.md) */}
                  <a href="#">{g.title[lang]}</a>
                </h3>
                <Icon name="book-open" className="np-guide__icon" />
              </li>
            ))}
          </ul>
          <p className="np-more">
            {/* TODO: Naples guides hub (listed in TODO-LINKS.md) */}
            <a className="btn btn--outline" href="#">
              {c.blog.all}
            </a>
          </p>
        </div>
      </section>

      {/* 14. FAQ: two columns of four on desktop. Matches the FAQPage JSON-LD. */}
      <section className="section section--tint" id="faq" aria-labelledby="naples-faq-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.faq.eyebrow} />
            <h2 className="accent-title" id="naples-faq-heading">
              {c.faq.heading}
            </h2>
          </div>
          <div className="np-faq">
            {[c.faq.items.slice(0, 4), c.faq.items.slice(4)].map((col, k) => (
              <div className="np-faq__col" key={k}>
                {col.map((item) => (
                  <details className="np-qa" key={item.q}>
                    <summary>
                      <h3 className="np-qa__q">{item.q}</h3>
                      <Icon name="chevron-down" className="np-qa__icon" />
                    </summary>
                    <div className="np-qa__a">
                      <p>
                        <RichText text={item.a} lang={lang} />
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Route map: Naples as the hub, the Bay as water, ferry-only islands. */}
      <section className="section rm-section" id="naples-routes" aria-labelledby="naples-routes-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow text={c.routeMap.eyebrow} />
            <h2 id="naples-routes-heading">{c.routeMap.heading}</h2>
            <p>{c.routeMap.summary}</p>
          </div>
          <div className="rm-grid">
            <RouteMapFigure map={naplesRouteMap} lang={lang} />
            <RouteMapList map={naplesRouteMap} lang={lang} />
          </div>
          <p className="note rm-foot">
            {`${c.routeMap.islands} `}
            {c.routeMap.footnote}
          </p>
          <a className="btn btn--primary btn--lg rm-cta" href="#quote-form">
            <Icon name="tag" />
            {c.routeMap.cta}
          </a>
        </div>
      </section>

      {/* 16. Meeting you at the port: a lazy Leaflet map of the waterfront. */}
      <section className="section section--tint np-meet" id="port-meeting-point" aria-labelledby="naples-meet-heading">
        <div className="wrap np-meet__grid">
          <div className="np-meet__text">
            <Eyebrow text={c.meet.eyebrow} />
            <h2 className="accent-title" id="naples-meet-heading">
              {c.meet.heading}
            </h2>
            <p>{c.meet.lead}</p>
            <h3 className="meet-map__list-heading">{c.meet.listHeading}</h3>
            <ul className="meet-map__places">
              {naplesPortMap.places.map((p) => (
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
              id="naples-port-map"
              role="region"
              aria-label={c.meet.mapLabel}
              data-config={JSON.stringify(meetConfig)}
            />
            {/* Static placeholder until Leaflet has drawn the map. PLACEHOLDER(IMG:loc-naples-port-map-static) */}
            <div className="meet-map__ph" aria-hidden="true">
              <Icon name="anchor" />
              <p className="meet-map__loading">{c.meet.loading}</p>
              <p className="meet-map__failed">{c.meet.failed}</p>
            </div>
            <noscript dangerouslySetInnerHTML={{ __html: NOSCRIPT_MAP_CSS }} />
          </div>
          <MeetMapScript id="naples-port-map" />
        </div>
      </section>

      {/* 17. Final booking band with a small Vesuvius line on top. Email goes to booking@. */}
      <div className="np-cta-line" aria-hidden="true">
        <VesuviusLine className="np-cta-line__svg" />
      </div>
      <CtaBand
        lang={lang}
        heading={c.cta.heading}
        body={c.cta.body}
        quote={{ href: '#quote-form', label: c.cta.book }}
        email={{ address: site.emailBooking, label: c.cta.email }}
      />

      <TabsScript />
      <CityPageScript />
    </div>
  );
}
