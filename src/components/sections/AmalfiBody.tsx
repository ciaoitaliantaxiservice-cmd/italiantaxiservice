/**
 * The Amalfi Coast region page, built around one idea: one road, many towns,
 * no stress (owner plan, 15 Dec 2026). Same theme as the city pages, its own
 * layouts, and Amalfi-only motifs (CoastMotifs.tsx, amalfi.css): a winding
 * coast road down the left margin that draws itself as you scroll, with the
 * section numbers as km stones; terrace contour-line dividers; a horizontal
 * town strip; and a 12-segment season wheel.
 *
 *  1 hero: copy and a two-step form left, a tall portrait photo right ·
 *  2 town strip (west to east, tabs) · 3 "which town, from where" matrix ·
 *  4 driving the SS163 · 5 which car (three situations) · 6 top
 *  destinations (horizontal accordion) + beyond the coast · 7 day-trip
 *  postcards · 8 season wheel · 9 why us + 21:9 video · 10 hotels by town
 *  (tabs) · 11 nearby · 12 blog · 13 FAQ · 14 route map · 15 CTA band.
 *
 * Copy and facts: src/data/amalfi.ts. Route map: src/data/route-maps.ts.
 * Placeholders: docs/PLACEHOLDERS.md. Links not built yet (href="#"):
 * TODO-LINKS.md. This page is the future parent of the Positano, Amalfi and
 * Ravello town pages.
 *
 * Everything is in the server HTML. TabsScript (rendered once) turns the
 * town strip and the hotel towns into tabs (and opens #positano etc. from a
 * link); CityPageScript adds the reveal, the current month and the two-step
 * form. "Book" links prefill the form (QuoteFormScript).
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
import { CoastRoad, KmStone, ContourDivider, SeasonWheel } from '../CoastMotifs';
import { ImagePlaceholder, PricePlaceholder } from '../Placeholders';
import { RouteMapFigure, RouteMapList } from './RouteMap';
import { altFor } from '../../data/image-alt';
import { routes, type Lang } from '../../data/i18n';
import { bookingHref } from '../../data/site.mjs';
import { cityById, cityPath } from '../../data/cities';
import { fleet, type Vehicle } from '../../data/fleet';
import { amalfiRouteMap } from '../../data/route-maps';
import type { Crumb } from '../../data/schema';
import {
  amalfiCopy,
  amalfiDropoffTowns,
  amalfiTowns,
  amalfiMatrix,
  amalfiMatrixTowns,
  amalfiDestinations,
  amalfiTrips,
  amalfiClimate,
  amalfiSeasons,
  amalfiHotelTowns,
  amalfiNearby,
  amalfiGuides,
  AMALFI_ID,
  AMALFI_HERO_PHOTO,
} from '../../data/amalfi';

/** href for a same-page "Book" link: real query string + the form anchor. */
function bookHref(params: Record<string, string>): string {
  return `?${new URLSearchParams(params).toString()}#quote-form`;
}

export default function AmalfiBody({ lang, crumbs }: { lang: Lang; crumbs: Crumb[] }) {
  const c = amalfiCopy[lang];
  const origin = 'Amalfi';
  const naplesPath = cityPath(cityById('naples'), lang);
  const car = (id: string) => fleet.find((v) => v.id === id) as Vehicle;

  /** Eyebrow with the section's km stone. */
  const Eyebrow = ({ n, text, onDark }: { n: number; text: string; onDark?: boolean }) => (
    <p className={onDark ? 'eyebrow ac-eyebrow ac-eyebrow--dark' : 'eyebrow ac-eyebrow'}>
      <KmStone n={n} label={c.sectionLabel} />
      <span className="label">{text}</span>
    </p>
  );

  return (
    <div className="ac" data-city-page="amalfi">
      <CoastRoad />

      {/* 1. Hero: copy and the two-step form left, a tall portrait photo right. */}
      <section className="ac-hero" aria-labelledby="amalfi-h1">
        <div className="wrap ac-hero__grid">
          <div className="ac-hero__text">
            <Breadcrumbs lang={lang} crumbs={crumbs} className="ac-hero__crumbs" />
            <p className="eyebrow">
              <Tricolore />
              <span className="label">{c.hero.eyebrow}</span>
            </p>
            <h1 id="amalfi-h1">{c.hero.h1}</h1>
            <p className="ac-hero__lead">{c.hero.lead}</p>
            <ul className="ac-hero__trust">
              {c.hero.trust.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="ac-hero__form">
              <BookingForm lang={lang} copy={c.form} layout="steps" dropoffOptions={amalfiDropoffTowns} />
            </div>
          </div>
          <figure className="ac-hero__media">
            <Picture
              name={AMALFI_HERO_PHOTO}
              alt={altFor(AMALFI_HERO_PHOTO, lang)}
              sizes="(min-width: 64rem) 40vw, 100vw"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <ContourDivider className="ac-divider" />

      {/* 2. Town strip: a line of dots from Positano to Vietri; one town card at a time. */}
      <section className="section" id="towns" aria-labelledby="amalfi-towns-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={2} text={c.towns.eyebrow} />
            <h2 id="amalfi-towns-heading">{c.towns.heading}</h2>
            <p>{c.towns.lead}</p>
          </div>
          <div className="ac-strip" data-tabs="">
            <div className="ac-strip__bar">
              <span className="ac-strip__end" aria-hidden="true">
                {c.towns.west}
              </span>
              <div className="ac-strip__dots" role="tablist" aria-label={c.towns.tabsLabel}>
                {amalfiTowns.map((t, i) => (
                  <button
                    type="button"
                    role="tab"
                    className="ac-strip__tab"
                    id={`ac-town-tab-${t.id}`}
                    aria-selected={i === 0 ? 'true' : 'false'}
                    aria-controls={t.id}
                    tabIndex={i === 0 ? undefined : -1}
                    key={t.id}
                  >
                    <span className="ac-strip__dot" aria-hidden="true" />
                    <span className="ac-strip__name">{t.name}</span>
                  </button>
                ))}
              </div>
              <span className="ac-strip__end" aria-hidden="true">
                {c.towns.east}
              </span>
            </div>
            <div className="ac-towns">
              {amalfiTowns.map((t) => {
                const altKey = `amalfi-coast-town-${t.id}`;
                altFor(altKey, lang); // the row must exist before the photo does
                const book = c.towns.book.replace('{town}', t.name);
                return (
                  <article className="ac-town" id={t.id} role="tabpanel" aria-labelledby={`ac-town-tab-${t.id}`} key={t.id}>
                    <div className="ac-town__media">
                      {/* PLACEHOLDER(IMG:loc-amalfi-town-{id}) */}
                      <ImagePlaceholder id={`${AMALFI_ID}-town-${t.id}`} note={`${altKey}.webp`} />
                    </div>
                    <div className="ac-town__body">
                      <h3 className="ac-town__name">{t.name}</h3>
                      <p className="ac-town__line">{t.line[lang]}</p>
                      <p className="ac-town__stop">
                        <Icon name="signpost" />
                        <span>
                          <strong>{`${c.towns.stop}: `}</strong>
                          {t.stop[lang]}
                        </span>
                      </p>
                      <dl className="ac-town__facts">
                        <div>
                          <dt>{c.towns.fromNaples}</dt>
                          <dd>{t.fromNaples[lang]}</dd>
                        </div>
                        <div>
                          <dt>{c.towns.fromSalerno}</dt>
                          <dd>{t.fromSalerno[lang]}</dd>
                        </div>
                      </dl>
                      <a
                        className="btn btn--outline"
                        href={bookHref({ dropoff: t.name })}
                        data-prefill=""
                        data-dropoff={t.name}
                      >
                        {book}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <p className="note ac-note">
            <RichText text={c.towns.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 3. Which town, from where: origins as rows, three towns as columns. */}
      <section className="section section--tint" id="matrix" aria-labelledby="amalfi-matrix-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={3} text={c.matrix.eyebrow} />
            <h2 className="accent-title" id="amalfi-matrix-heading">
              {c.matrix.heading}
            </h2>
            <p>{c.matrix.lead}</p>
          </div>
          <table className="ac-matrix">
            <caption>{c.matrix.caption}</caption>
            <thead>
              <tr>
                <th scope="col">{c.matrix.from}</th>
                {amalfiMatrixTowns.map((t) => (
                  <th scope="col" key={t}>
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {amalfiMatrix.map((row) => (
                <tr key={row.id}>
                  <th scope="row">{row.from[lang]}</th>
                  {row.cells.map((cell, k) => {
                    const [km, time] = cell.split(' · ');
                    const town = amalfiMatrixTowns[k];
                    return (
                      <td key={town} data-label={town}>
                        <span className="ac-matrix__km">{km}</span>
                        <span className="ac-matrix__time">{time}</span>
                        <a
                          className="ac-matrix__book"
                          href={bookHref({ pickup: row.pickup[lang], dropoff: town })}
                          data-prefill=""
                          data-pickup={row.pickup[lang]}
                          data-dropoff={town}
                          aria-label={`${c.matrix.book}: ${row.from[lang]} → ${town}`}
                        >
                          {c.matrix.book}
                          <Icon name="arrow-right" />
                        </a>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ac-under">
            <Icon name="clock" />
            <span>{c.matrix.under}</span>
          </p>
          <p className="note ac-note">
            <RichText text={c.matrix.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 4. Driving the coast road: three cards on a contour background. */}
      <section className="section ac-road" id="coast-road" aria-labelledby="amalfi-road-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={4} text={c.road.eyebrow} />
            <h2 className="accent-title" id="amalfi-road-heading">
              {c.road.heading}
            </h2>
            <p>{c.road.lead}</p>
          </div>
          <ul className="ac-road__cards">
            {c.road.cards.map((card) => (
              <li key={card.title} data-reveal="">
                <span className="icon-badge">
                  <Icon name={card.icon} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </li>
            ))}
          </ul>
          <p className="ac-road__line">{c.road.line}</p>
        </div>
      </section>

      {/* 5. Which car: three situations, cars from the shared fleet data. */}
      <section className="section section--tint" id="cars" aria-labelledby="amalfi-cars-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={5} text={c.cars.eyebrow} />
            <h2 className="accent-title" id="amalfi-cars-heading">
              {c.cars.heading}
            </h2>
            <p>{c.cars.lead}</p>
          </div>
          <ul className="ac-cars">
            {c.cars.items.map((item) => {
              const cars = item.cars.map(car);
              return (
                <li className="ac-car" key={item.id} data-reveal="">
                  <div className="ac-car__media">
                    {cars.map((v) => {
                      altFor(v.altKey, lang); // the row must exist before the photo does
                      return (
                        <div className="ac-car__img" key={v.id}>
                          {/* PLACEHOLDER(IMG:vehicle-{id}) until the photo is in src/assets/ */}
                          {v.photo ? (
                            <Picture name={v.photo} alt={altFor(v.altKey, lang)} sizes="240px" loading="lazy" />
                          ) : (
                            <ImagePlaceholder id={`vehicle-${v.id}`} note={v.name.en} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="ac-car__who">{item.title}</p>
                  <h3 className="ac-car__names">{cars.map((v) => v.name[lang]).join(' · ')}</h3>
                  <p className="ac-car__body">{item.body}</p>
                  <p className="ac-car__note">
                    <Icon name="route" />
                    <span>
                      <strong>{`${c.cars.noteLabel} `}</strong>
                      {item.note}
                    </span>
                  </p>
                  <a
                    className="text-link ac-link"
                    href={bookHref({ vehicle: cars[0].id })}
                    data-prefill=""
                    data-vehicle={cars[0].id}
                    aria-label={`${c.cars.book}: ${cars[0].name[lang]}`}
                  >
                    {c.cars.book}
                    <Icon name="arrow-right" />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="note ac-note">
            <RichText text={c.cars.capacity} lang={lang} />
          </p>
        </div>
      </section>

      {/* 6. Top destinations: a horizontal accordion of ten tall panels. */}
      <section className="section" id="destinations" aria-labelledby="amalfi-dest-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={6} text={c.destinations.eyebrow} />
            <h2 id="amalfi-dest-heading">
              <Marked text={c.destinations.heading} />
            </h2>
            <p>{c.destinations.lead}</p>
          </div>
          <ul className="ac-acc">
            {amalfiDestinations.map((d, i) => {
              altFor(d.altKey, lang); // the row must exist before the photo does
              return (
                <li className="ac-acc__item" key={d.id}>
                  {/* TODO: link attraction page when created (listed in TODO-LINKS.md) */}
                  <a className="ac-acc__link" href="#">
                    <div className="ac-acc__media">
                      {/* PLACEHOLDER(IMG:loc-amalfi-dest-{id}) */}
                      <ImagePlaceholder id={`${AMALFI_ID}-dest-${d.id}`} note={`${d.altKey}.webp`} />
                    </div>
                    <span className="ac-acc__n" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="ac-acc__body">
                      <h3 className="ac-acc__name">{d.name[lang]}</h3>
                      <div className="ac-acc__more">
                        <p className="ac-acc__line">{d.line[lang]}</p>
                        <ul className="ac-acc__chips">
                          <li>
                            <Icon name="map-pin" />
                            {d.town[lang]}
                          </li>
                          <li>
                            <Icon name={d.ticket === 'free' ? 'check' : 'ticket'} />
                            {d.ticketLabel[lang]}
                          </li>
                          <li>
                            <Icon name="car" />
                            {`${c.destinations.stop}: ${d.stop[lang]}`}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="ac-beyond">
            <h3 className="ac-beyond__title">{c.destinations.beyond}</h3>
            <ul className="chips chips--soft">
              {c.destinations.beyondItems.map((b) => (
                <li key={b}>
                  {/* TODO: Sorrento, Capri and Pompeii pages (listed in TODO-LINKS.md) */}
                  <Icon name="map-pin" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <p className="note ac-note">
            <RichText text={c.destinations.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 7. Day trips: a 2 x 3 grid of postcards with a stamp-corner km badge. */}
      <section className="section section--tint" id="day-trips" aria-labelledby="amalfi-trips-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={7} text={c.trips.eyebrow} />
            <h2 className="accent-title" id="amalfi-trips-heading">
              {c.trips.heading}
            </h2>
            <p>{c.trips.lead}</p>
          </div>
          <ul className="ac-cards">
            {amalfiTrips.map((t) => (
              <li className="ac-card" key={t.id} data-reveal="">
                <span className="ac-card__stamp" aria-hidden="true">
                  <span className="ac-card__km">{t.km}</span>
                  <span>km</span>
                </span>
                <h3 className="ac-card__name">{t.name[lang]}</h3>
                <p className="ac-card__time">
                  <Icon name="clock" />
                  {`${t.km} km · ${t.time[lang]} ${c.trips.fromAmalfi}`}
                </p>
                <p className="ac-card__line">{t.line[lang]}</p>
                <div className="ac-card__foot">
                  <p className="price">
                    <span>{c.trips.from}</span>{' '}
                    {/* PLACEHOLDER(PRICE:loc-amalfi-trip-{id}) */}
                    <PricePlaceholder id={`${AMALFI_ID}-trip-${t.id}`} note={`${t.name.en}, day trip from Amalfi`} />
                  </p>
                  <a
                    className="btn btn--outline"
                    href={bookHref({ pickup: origin, dropoff: t.dropoff[lang] })}
                    data-prefill=""
                    data-pickup={origin}
                    data-dropoff={t.dropoff[lang]}
                    aria-label={`${c.trips.book}: ${t.name[lang]}`}
                  >
                    {c.trips.book}
                  </a>
                </div>
                {t.naplesLink && (
                  <a className="text-link ac-link" href={naplesPath}>
                    {c.trips.naples}
                    <Icon name="arrow-right" />
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className="note ac-note">
            <RichText text={c.trips.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 8. Seasons: a 12-segment wheel; the same data in a hidden table. */}
      <section className="section" id="seasons" aria-labelledby="amalfi-seasons-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={8} text={c.seasons.eyebrow} />
            <h2 className="accent-title" id="amalfi-seasons-heading">
              {c.seasons.heading}
            </h2>
            <p>{c.seasons.lead}</p>
          </div>
          <div className="ac-seasons" data-months="">
            <SeasonWheel months={c.seasons.months} temps={amalfiClimate} bands={amalfiSeasons}>
              <p className="wheel__label" data-month-default="">
                {c.seasons.centre}
              </p>
              {amalfiClimate.map((m, i) => (
                <p className="wheel__now" data-month-now={i} hidden key={i}>
                  <span className="wheel__now-tag">{c.seasons.now}</span>
                  <span className="wheel__now-month">{c.seasons.monthsLong[i]}</span>
                  <span className="wheel__now-temp">{`${m.high}° / ${m.low}°`}</span>
                </p>
              ))}
            </SeasonWheel>
            <div className="ac-seasons__side">
              <h3 className="ac-seasons__title">{c.seasons.notes}</h3>
              <ul className="ac-bands">
                {amalfiSeasons.map((s) => (
                  <li key={s.id} className={`ac-bands__item ac-bands__item--${s.id}`}>
                    <span className="ac-bands__swatch" aria-hidden="true" />
                    <Icon name={s.icon} />
                    <span>
                      <RichText text={c.seasons.flags[s.id]} lang={lang} />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="ac-tip">
                <Icon name="car" />
                <span>
                  <strong>{`${c.seasons.tipLabel} `}</strong>
                  {c.seasons.tip}
                </span>
              </p>
              <p className="note">
                <RichText text={c.seasons.note} lang={lang} />
              </p>
            </div>
            {/* A table ignores width and clip, so the wrapper is what hides it. */}
            <div className="visually-hidden">
              <table>
                <caption>{c.seasons.caption}</caption>
                <thead>
                  <tr>
                    <th scope="col">{c.seasons.month}</th>
                    <th scope="col">{c.seasons.high}</th>
                    <th scope="col">{c.seasons.low}</th>
                    <th scope="col">{c.seasons.notes}</th>
                  </tr>
                </thead>
                <tbody>
                  {amalfiClimate.map((m, i) => (
                    <tr key={i}>
                      <th scope="row">{c.seasons.monthsLong[i]}</th>
                      <td>{`${m.high} °C`}</td>
                      <td>{`${m.low} °C`}</td>
                      <td>
                        {amalfiSeasons
                          .filter((s) => s.months.includes(i))
                          .map((s) => c.seasons.flags[s.id].replace(/\s*\[\[[^\]]+\]\]/g, ''))
                          .join('; ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why us: a 21:9 letterbox video between two contour dividers, four icons under it. */}
      <section className="section section--tint" id="why" aria-labelledby="amalfi-why-heading">
        <div className="wrap">
          <div className="section__head ac-why__head">
            <Eyebrow n={9} text={c.why.eyebrow} />
            <h2 className="accent-title" id="amalfi-why-heading">
              {c.why.heading}
            </h2>
          </div>
          <ContourDivider className="ac-why__contour" />
          <figure className="ac-why__film">
            {/* PLACEHOLDER(IMG:loc-amalfi-video-poster): lazy, no autoplay. */}
            <div className="video-slot ac-why__slot" title={c.why.videoTitle}>
              <ImagePlaceholder id={`${AMALFI_ID}-video-poster`} note={c.why.videoNote} className="img-placeholder--dark" />
              <span className="video-slot__play" aria-hidden="true">
                <Icon name="play" />
              </span>
            </div>
            <figcaption className="visually-hidden">{c.why.videoTitle}</figcaption>
            <ul className="ac-why__bar">
              {c.why.items.map((w) => (
                <li key={w.title}>
                  <Icon name={w.icon} />
                  <div>
                    <h3>{w.title}</h3>
                    <p>
                      <RichText text={w.body} lang={lang} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </figure>
          <ContourDivider className="ac-why__contour" />
        </div>
      </section>

      {/* 10. Top hotels: town tabs styled like the town strip, compact rows. */}
      <section className="section" id="hotels" aria-labelledby="amalfi-hotels-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={10} text={c.hotels.eyebrow} />
            <h2 id="amalfi-hotels-heading">
              <Marked text={c.hotels.heading} />
            </h2>
            <p>{c.hotels.lead}</p>
          </div>
          <div className="ac-hotels" data-tabs="">
            <div className="ac-strip__bar ac-hotels__bar">
              <div className="ac-strip__dots ac-hotels__tabs" role="tablist" aria-label={c.hotels.tabsLabel}>
                {amalfiHotelTowns.map((t, i) => (
                  <button
                    type="button"
                    role="tab"
                    className="ac-strip__tab"
                    id={`ac-hotel-tab-${t.id}`}
                    aria-selected={i === 0 ? 'true' : 'false'}
                    aria-controls={`ac-hotels-${t.id}`}
                    tabIndex={i === 0 ? undefined : -1}
                    key={t.id}
                  >
                    <span className="ac-strip__dot" aria-hidden="true" />
                    <span className="ac-strip__name">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>
            {amalfiHotelTowns.map((t) => (
              <div className="ac-hotels__panel" id={`ac-hotels-${t.id}`} role="tabpanel" aria-labelledby={`ac-hotel-tab-${t.id}`} key={t.id}>
                <h3 className="ac-hotels__town">{t.name}</h3>
                <ul className="ac-hotels__list">
                  {t.hotels.map((h) => {
                    altFor(h.altKey, lang); // the row must exist before the photo does
                    const dropoff = `${h.name}, ${t.name}`;
                    return (
                      <li className="ac-hotel" key={h.id} data-reveal="">
                        <div className="ac-hotel__thumb">
                          {/* PLACEHOLDER(IMG:loc-amalfi-hotel-{id}) */}
                          <ImagePlaceholder id={`${AMALFI_ID}-hotel-${h.id}`} note={h.name} />
                        </div>
                        <div className="ac-hotel__body">
                          <h4 className="ac-hotel__name">{h.name}</h4>
                          <p className="ac-hotel__line">
                            {h.line[lang]}
                            {h.marker && (
                              <>
                                {' '}
                                <RichText text={h.marker} lang={lang} />
                              </>
                            )}
                          </p>
                          <p className="ac-hotel__stop">
                            <Icon name="signpost" />
                            <span>
                              <strong>{`${c.hotels.stop}: `}</strong>
                              {h.stop[lang]}
                            </span>
                          </p>
                        </div>
                        <a
                          className="btn btn--outline ac-hotel__book"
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
              </div>
            ))}
          </div>
          <p className="note ac-note">
            <Icon name="star" /> <RichText text={c.hotels.stars} lang={lang} />
            {' · '}
            <RichText text={c.hotels.note} lang={lang} />
          </p>
        </div>
      </section>

      {/* 11. Nearby: Naples and Rome are live; the rest are href="#". */}
      <section className="section section--tint" id="nearby" aria-labelledby="amalfi-nearby-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={11} text={c.nearby.eyebrow} />
            <h2 className="accent-title" id="amalfi-nearby-heading">
              {c.nearby.heading}
            </h2>
          </div>
          <ul className="ac-nearby">
            {amalfiNearby.map((n) => {
              // TODO: link city page when created (listed in TODO-LINKS.md)
              const href = n.cityLink ? cityPath(cityById(n.cityLink), lang) : '#';
              return (
                <li key={n.id}>
                  <a href={href} className={n.cityLink ? 'is-live' : undefined}>
                    <Icon name="map-pin" />
                    <span>{n.name[lang]}</span>
                    {n.cityLink ? <Icon name="arrow-right" /> : <span className="ac-nearby__soon">{c.nearby.soon}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
          <p>
            <a className="text-link ac-link" href={routes.locations[lang]}>
              {c.nearby.hub}
              <Icon name="arrow-right" />
            </a>
          </p>
        </div>
      </section>

      {/* 12. Blog preview: the first three planned Amalfi Coast guides. */}
      <section className="section" id="blog" aria-labelledby="amalfi-blog-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={12} text={c.blog.eyebrow} />
            <h2 className="accent-title" id="amalfi-blog-heading">
              {c.blog.heading}
            </h2>
          </div>
          <ul className="ac-guides">
            {amalfiGuides.map((g) => (
              <li className="ac-guide" key={g.id}>
                <Icon name="book-open" />
                <span className="ac-guide__soon">{c.blog.soon}</span>
                <h3 className="ac-guide__title">
                  {/* TODO: link the guide when written (listed in TODO-LINKS.md) */}
                  <a href="#">{g.title[lang]}</a>
                </h3>
              </li>
            ))}
          </ul>
          <p className="ac-more">
            {/* TODO: Amalfi Coast guides hub (listed in TODO-LINKS.md) */}
            <a className="btn btn--outline" href="#">
              {c.blog.all}
            </a>
          </p>
        </div>
      </section>

      {/* 13. FAQ accordion. Matches the FAQPage JSON-LD. */}
      <section className="section section--tint" id="faq" aria-labelledby="amalfi-faq-heading">
        <div className="wrap wrap--narrow">
          <div className="section__head">
            <Eyebrow n={13} text={c.faq.eyebrow} />
            <h2 className="accent-title" id="amalfi-faq-heading">
              {c.faq.heading}
            </h2>
          </div>
          <div className="ac-faq">
            {c.faq.items.map((item) => (
              <details className="ac-qa" key={item.q}>
                <summary>
                  <h3 className="ac-qa__q">{item.q}</h3>
                  <Icon name="plus" className="ac-qa__icon" />
                </summary>
                <div className="ac-qa__a">
                  <p>
                    <RichText text={item.a} lang={lang} />
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Route map: Amalfi as the hub, the peninsula as land, Capri by ferry only. */}
      <section className="section rm-section" id="amalfi-routes" aria-labelledby="amalfi-routes-heading">
        <div className="wrap">
          <div className="section__head">
            <Eyebrow n={14} text={c.routeMap.eyebrow} />
            <h2 id="amalfi-routes-heading">{c.routeMap.heading}</h2>
            <p>{c.routeMap.summary}</p>
          </div>
          <div className="rm-grid">
            <RouteMapFigure map={amalfiRouteMap} lang={lang} />
            <RouteMapList map={amalfiRouteMap} lang={lang} />
          </div>
          <p className="note rm-foot">
            {`${c.routeMap.capri} `}
            {c.routeMap.footnote}
          </p>
          <a className="btn btn--primary btn--lg rm-cta" href="#quote-form">
            <Icon name="tag" />
            {c.routeMap.cta}
          </a>
        </div>
      </section>

      {/* 15. Final booking band on Notte Verde with contour lines. Email goes to booking@. */}
      <div className="ac-cta">
        <ContourDivider className="ac-cta__contour" />
        <CtaBand
          lang={lang}
          heading={c.cta.heading}
          body={c.cta.body}
          quote={{ href: '#quote-form', label: c.cta.book }}
          email={{ href: bookingHref, label: c.cta.email }}
        />
      </div>

      <TabsScript />
      <CityPageScript />
    </div>
  );
}
