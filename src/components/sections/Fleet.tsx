import Icon from '../Icon';
import Picture from '../Picture';
import { ImagePlaceholder, Marker } from '../Placeholders';
import FleetScript from '../FleetScript';
import CapacityTable from '../CapacityTable';
import { altFor } from '../../data/image-alt';
import { t } from '../../data/content';
import { routes, type Lang } from '../../data/i18n';
import { fleet, fleetCategories, vehiclePlaceholderIds, capacitySpecs } from '../../data/fleet';

// The slide is ~84% of the media column (the next car peeks in beside it).
const slideSizes = '(min-width: 80rem) 600px, (min-width: 64rem) 48vw, 84vw';

/**
 * Without JavaScript there are no tabs or arrows: every vehicle's details are
 * listed one after another and the photos stay a swipeable strip.
 */
const NO_JS_CSS =
  '.fleet__tabs,.fleet__nav,.fleet__thumbs{display:none}.fleet__copy{display:flex;flex-direction:column;gap:var(--s-10)}.fleet__item{visibility:visible;opacity:1;transform:none}';

/**
 * Homepage: "Vehicle types" / "La nostra flotta". The spec badges and the
 * capacity table under the viewer both read src/data/fleet.ts (capacity).
 */
export default function Fleet({ lang }: { lang: Lang }) {
  const c = t(lang).home.fleet;
  const tabs = fleetCategories.filter((cat) => fleet.some((v) => v.categories.includes(cat.id)));
  const first = tabs[0].id;
  const inFirst = fleet.filter((v) => v.categories.includes(first));
  const activeId = inFirst[0].id;

  return (
    <section className="section fleet" aria-labelledby="fleet-heading" data-fleet="">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">
            <span className="label">{c.eyebrow}</span>
          </p>
          <h2 id="fleet-heading" className="accent-title">
            {c.heading}
          </h2>
          <p>{c.lead}</p>
        </div>

        <div className="fleet__tabs" role="tablist" aria-label={c.tabsLabel}>
          {tabs.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              className="fleet__tab"
              id={`fleet-tab-${cat.id}`}
              aria-selected={cat.id === first}
              aria-controls="fleet-panel"
              tabIndex={cat.id === first ? 0 : -1}
              data-category={cat.id}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        <div className="fleet__panel" id="fleet-panel" role="tabpanel" aria-labelledby={`fleet-tab-${first}`}>
          {/* Every vehicle's copy shares one grid cell, so the column is as
              tall as the longest and switching never moves the page. */}
          <div className="fleet__copy">
            {fleet.map((v) => {
              const ids = vehiclePlaceholderIds(v);
              const specs = capacitySpecs(v, lang);
              return (
                <article
                  key={v.id}
                  className="fleet__item"
                  data-vehicle={v.id}
                  data-categories={v.categories.join(' ')}
                  data-state={v.id === activeId ? 'active' : 'after'}
                >
                  <ul className="fleet__badges">
                    {specs ? (
                      specs.map((spec) => (
                        <li key={spec.icon}>
                          <Icon name={spec.icon} />
                          <span>
                            <span className="visually-hidden">{`${spec.label}: `}</span>
                            {spec.placeholder ? (
                              <Marker type="VEHICLE" id={spec.placeholder} note={v.name.en} />
                            ) : (
                              spec.value
                            )}
                          </span>
                        </li>
                      ))
                    ) : (
                      <li>
                        <Icon name="users" />
                        {/* PLACEHOLDER(VEHICLE:{id}-capacity) until the figures are supplied */}
                        <Marker type="VEHICLE" id={ids.capacity} note={v.name.en} />
                      </li>
                    )}
                  </ul>

                  <h3>{v.name[lang]}</h3>
                  <p className="fleet__desc">{v.description[lang]}</p>
                  <p className="fleet__best">
                    <strong>{`${c.bestFor} `}</strong>
                    {v.bestFor[lang]}
                  </p>
                  <div>
                    {/* Fills the homepage instant-quote card (InstantQuoteScript);
                        the href is the fallback without script or in a new tab. */}
                    <a
                      className="btn btn--primary"
                      href={`${routes.quote[lang]}?vehicle=${v.id}#quote-form`}
                      data-iq-prefill=""
                      data-vehicle={v.formValue}
                      data-pax={v.passengers ?? undefined}
                    >
                      <Icon name="car" />
                      {v.cta[lang]}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="fleet__media">
            <ul className="fleet__track" data-fleet-track="">
              {fleet.map((v) => {
                // Checked at build time even before the photo exists.
                const alt = altFor(v.altKey, lang);
                return (
                  <li
                    key={v.id}
                    className="fleet__slide"
                    data-vehicle={v.id}
                    data-categories={v.categories.join(' ')}
                    data-state={v.id === activeId ? 'active' : undefined}
                    hidden={!v.categories.includes(first)}
                  >
                    {v.photo ? (
                      <Picture
                        name={v.photo}
                        alt={alt}
                        sizes={slideSizes}
                        loading="lazy"
                        fetchPriority="auto"
                        className="fleet__photo"
                      />
                    ) : (
                      <ImagePlaceholder
                        id={vehiclePlaceholderIds(v).img}
                        note={v.name[lang]}
                        className="fleet__photo"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="fleet__nav">
              <button
                type="button"
                className="round-btn"
                data-fleet-prev=""
                aria-label={c.prev}
                aria-controls="fleet-panel"
                disabled
              >
                <Icon name="chevron-left" />
              </button>
              <span className="fleet__count" data-fleet-count="" aria-live="polite">
                {c.position.replace('{i}', '1').replace('{n}', String(inFirst.length))}
              </span>
              <button
                type="button"
                className="round-btn"
                data-fleet-next=""
                aria-label={c.next}
                aria-controls="fleet-panel"
              >
                <Icon name="chevron-right" />
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnails of the vehicles in the current tab; a click shows that
            vehicle above (FleetScript). Hidden without script, like the tabs. */}
        <ul className="fleet__thumbs" aria-label={c.tabsLabel}>
          {fleet.map((v) => (
            <li
              key={v.id}
              data-vehicle={v.id}
              data-categories={v.categories.join(' ')}
              hidden={!v.categories.includes(first)}
            >
              <button
                type="button"
                className="fleet__thumb"
                data-fleet-thumb={v.id}
                aria-controls="fleet-panel"
                aria-pressed={v.id === activeId}
              >
                <span className="fleet__thumb-media" aria-hidden="true">
                  {v.photo ? (
                    <Picture name={v.photo} alt="" sizes="160px" loading="lazy" fetchPriority="auto" />
                  ) : (
                    <Icon name="car" />
                  )}
                </span>
                <span className="fleet__thumb-name">{v.name[lang]}</span>
              </button>
            </li>
          ))}
        </ul>

        <CapacityTable lang={lang} className="fleet__capacity" />
      </div>

      <noscript dangerouslySetInnerHTML={{ __html: `<style>${NO_JS_CSS}</style>` }} />
      <FleetScript position={c.position} />
    </section>
  );
}
