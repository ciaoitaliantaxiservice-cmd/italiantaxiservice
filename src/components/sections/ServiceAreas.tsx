import Icon from '../Icon';
import Picture from '../Picture';
import { ImagePlaceholder, Marker } from '../Placeholders';
import CarouselScript from '../CarouselScript';
import ItalyMap from '../ItalyMap';
import { altFor } from '../../data/image-alt';
import { t } from '../../data/content';
import { routes, type Lang } from '../../data/i18n';
import { serviceAreas, areaPath } from '../../data/service-areas';

// Card widths match .hp .areas__track's grid-auto-columns in home.css: 296px
// at 80rem+, a quarter of the row at 64rem+, 1/2.6 at 40rem+, 72vw on phones.
// The photos are 16:9 and cover a 3:4 card, so the image drawn is about 2.4x
// the card's width: ask for that, or the crop looks soft.
const coverSizes =
  '(min-width: 80rem) 702px, (min-width: 64rem) calc((100vw - 6rem) / 4 * 2.37), (min-width: 40rem) calc((100vw - 5rem) / 2.6 * 2.37), 171vw';

/**
 * Homepage: "Where We Serve" / "Dove operiamo". Heading, copy and the three
 * stats on the left, an illustrated map of Italy on the right, and the
 * service-area cards as a carousel below. A stat that is a plain number
 * counts up when it comes into view (HomeScript, data-count).
 */
export default function ServiceAreas({ lang }: { lang: Lang }) {
  const all = t(lang).home;
  const c = all.areas;

  return (
    <section className="section areas" aria-labelledby="areas-heading">
      <div className="wrap">
        <div className="areas__top">
          <div className="areas__intro">
            <div className="section__head">
              <p className="eyebrow">
                <span className="label">{lang === 'en' ? 'Coverage' : 'Copertura'}</span>
              </p>
              <h2 id="areas-heading" className="accent-title">
                {c.heading}
              </h2>
              <p>{c.lead}</p>
            </div>

            <ul className="stats" data-reveal="">
              {c.stats.map((stat) => (
                <li className="stat" key={stat.id}>
                  <span className="stat__value">
                    {stat.value == null ? (
                      <Marker type="TEXT" id={stat.id} note={stat.label} />
                    ) : /^\d+\+?$/.test(stat.value) ? (
                      <>
                        <span data-count={parseInt(stat.value, 10)}>{parseInt(stat.value, 10)}</span>
                        {stat.value.endsWith('+') && '+'}
                      </>
                    ) : (
                      stat.value
                    )}
                  </span>
                  <span className="stat__label">{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="areas__map" data-reveal="">
            <ItalyMap lang={lang} label={all.links.mapLabel} />
          </div>
        </div>

        <div className="carousel" data-carousel="">
          <div className="carousel__bar">
            <h3 className="carousel__title">{c.browseHeading}</h3>
            <div className="carousel__nav">
              <button type="button" className="round-btn" data-carousel-prev="" aria-label={c.prev} disabled>
                <Icon name="chevron-left" />
              </button>
              <button type="button" className="round-btn" data-carousel-next="" aria-label={c.next}>
                <Icon name="chevron-right" />
              </button>
            </div>
          </div>

          <ul className="areas__track" data-carousel-track="" aria-label={c.carouselLabel}>
            {serviceAreas.map((area) => {
              const name = area.name[lang];
              // Alt text is checked at build time even before the photo
              // exists, so it cannot ship without it.
              const alt = altFor(area.altKey, lang);
              return (
                <li className="area-card" key={area.id}>
                  <a className="area-card__link" href={areaPath(area, lang)}>
                    {area.photo ? (
                      <Picture
                        name={area.photo}
                        alt={alt}
                        title={name}
                        sizes={coverSizes}
                        loading="lazy"
                        fetchPriority="auto"
                        className="area-card__media"
                        style={area.focus ? { objectPosition: area.focus } : undefined}
                      />
                    ) : (
                      <ImagePlaceholder id={`city-${area.id}`} note={name} className="area-card__media" />
                    )}
                    <span className="area-card__text">
                      <span className="area-card__name">{name}</span>
                      <span className="area-card__more" aria-hidden="true">
                        {all.links.viewTransfers}
                        <Icon name="arrow-right" />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="areas__more">
          <a className="btn btn--outline" href={routes.locations[lang]}>
            {c.viewAll}
          </a>
        </div>
      </div>
      <CarouselScript />
    </section>
  );
}
