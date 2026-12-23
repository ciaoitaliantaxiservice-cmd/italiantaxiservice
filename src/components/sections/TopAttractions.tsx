/**
 * Homepage: "Browse Italy's top attractions" (data: src/data/attractions.ts).
 *
 * A [data-carousel] like the Rome page's: a native scroll-snap row (swipe,
 * trackpad and Tab work without script), with prev/next buttons and dot
 * pagination from CarouselScript. Three cards in view on desktop, two on
 * tablets, one on phones. No prices on these cards.
 *
 * Links: each card goes to its attraction page once that page is in the
 * registry, and to the closest existing page until then (see attractionHref).
 */
import Icon from '../Icon';
import Marked from '../Marked';
import Picture from '../Picture';
import CarouselScript from '../CarouselScript';
import { ImagePlaceholder, Marker } from '../Placeholders';
import { altFor } from '../../data/image-alt';
import { attractions, attractionBase, attractionsCopy, type Attraction } from '../../data/attractions';
import { pages } from '../../data/pages';
import { cityById, cityPath } from '../../data/cities';
import { postById, postPath } from '../../data/blog';
import type { Lang } from '../../data/i18n';

/** The attraction's own page if it exists yet, otherwise its fallback. */
export function attractionHref(a: Attraction, lang: Lang): string {
  const final = `${attractionBase[lang]}${a.slug[lang]}/`;
  if (pages.some((p) => p.path === final)) return final;
  return 'city' in a.fallback
    ? cityPath(cityById(a.fallback.city), lang)
    : postPath(postById(a.fallback.post), lang);
}

function formatCount(n: number, lang: Lang): string {
  return lang === 'en'
    ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
    : new Intl.NumberFormat('it-IT').format(n);
}

function Rating({ a, lang }: { a: Attraction; lang: Lang }) {
  const c = attractionsCopy[lang];
  if (a.rating === undefined || a.reviews === undefined) {
    return (
      <p className="attr-card__rating">
        <Marker type="VERIFY" id={`home-attr-${a.id}-rating`} note="Google Maps rating of the place itself" />
      </p>
    );
  }
  const r = a.rating.toLocaleString(lang === 'en' ? 'en-GB' : 'it-IT', { minimumFractionDigits: 1 });
  const n = formatCount(a.reviews, lang);
  const stars = Array.from({ length: 5 }, (_, i) => <Icon name="star" key={i} />);
  return (
    <p className="attr-card__rating">
      <span
        className="attr-stars"
        role="img"
        aria-label={c.ratingLabel.replace('{r}', r).replace('{n}', n)}
      >
        <span className="attr-stars__base">{stars}</span>
        <span className="attr-stars__fill" style={{ width: `${(a.rating / 5) * 100}%` }}>
          {stars}
        </span>
      </span>
      <strong aria-hidden="true">{r}</strong>
      <span aria-hidden="true">{c.reviews.replace('{n}', n)}</span>
    </p>
  );
}

export default function TopAttractions({ lang }: { lang: Lang }) {
  const c = attractionsCopy[lang];
  return (
    <section className="section section--tint attr" aria-labelledby="attractions-heading">
      <div className="wrap" data-carousel="">
        <div className="carousel__bar carousel__bar--head">
          <div className="section__head">
            <p className="eyebrow">
              <span className="label">{c.eyebrow}</span>
            </p>
            <h2 className="accent-title" id="attractions-heading">
              <Marked text={c.heading} />
            </h2>
            <p>{c.lead}</p>
          </div>
          <div className="carousel__nav">
            <button className="round-btn" type="button" data-carousel-prev="" aria-label={c.prev} disabled>
              <Icon name="chevron-left" />
            </button>
            <button className="round-btn" type="button" data-carousel-next="" aria-label={c.next}>
              <Icon name="chevron-right" />
            </button>
          </div>
        </div>

        <ul className="attr__track" data-carousel-track="" aria-label={c.label}>
          {attractions.map((a) => {
            // TODO: link attraction page when created (listed in TODO-LINKS.md).
            // attractionHref switches to it by itself once the page is in the registry.
            const href = attractionHref(a, lang);
            return (
              <li className="attr-card" key={a.id}>
                <div className="attr-card__media">
                  {a.photo ? (
                    <Picture
                      name={a.photo}
                      alt={altFor(a.photo, lang)}
                      title={a.name[lang]}
                      // 16:9 photos cover a 4:3 card: the drawn width is ~1.33x the card.
                      sizes="(min-width: 64rem) 506px, (min-width: 40rem) 62vw, 120vw"
                      loading="lazy"
                      style={a.focus ? { objectPosition: a.focus } : undefined}
                    />
                  ) : (
                    // PLACEHOLDER(IMG:home-attr-{id})
                    <ImagePlaceholder id={`home-attr-${a.id}`} note={a.name.en} />
                  )}
                  <span className="attr-card__place">
                    <Icon name="map-pin" />
                    {a.place[lang]}
                  </span>
                </div>
                <div className="attr-card__body">
                  <h3 className="attr-card__name">{a.name[lang]}</h3>
                  <p className="attr-card__line">{a.line[lang]}</p>
                  <Rating a={a} lang={lang} />
                  <p className="attr-card__foot">
                    <a className="attr-card__link" href={href}>
                      {c.explore}
                      <span className="visually-hidden">{`: ${a.name[lang]}`}</span>
                      <Icon name="arrow-right" />
                    </a>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Filled by CarouselScript: one dot per page of cards. */}
        <div className="carousel__dots" data-carousel-dots={c.page} />

        <p className="attr__source">{c.source}</p>
      </div>
      <CarouselScript />
    </section>
  );
}
