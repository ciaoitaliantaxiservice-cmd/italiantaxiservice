/**
 * The homepage (/en/ and /it/), redesigned 23 Dec 2026: a light illustrated
 * hero, the instant-quote card floating over its foot, then card-based
 * sections with one dark band (How a booking goes) and a closing CTA band.
 * Styles: src/styles/home.css, all scoped under .hp so no other page changes.
 *
 * Section grounds, top to bottom: sky→white hero, white "We're growing"
 * badges and feature cards, white trust strip, Bianco
 * attractions, white services, Notte steps band, Bianco routes, white
 * "Where we serve", Bianco fleet, white FAQ, green CTA band.
 *
 * The copy, headings and FAQ (mirrored in the FAQPage JSON-LD) are
 * unchanged; new labels live in content/en.ts and it.ts (home.instant,
 * home.links, home.growing, home.features).
 *
 * v2 polish (25 Dec 2026): "We're growing" badges and feature cards under the
 * quote card (they replace the hero's check pills), no prices anywhere
 * (owner decision), Email Us pills, the "What's Included" lists and the
 * capacity table in the fleet section.
 */
import Icon from '../Icon';
import Picture from '../Picture';
import Tricolore from '../Tricolore';
import EmailButton from '../EmailButton';
import InstantQuote from '../InstantQuote';
import HomeScript from '../HomeScript';
import { RouteMotif, Swoosh } from '../HomeMotifs';
import ServiceAreas from './ServiceAreas';
import TopAttractions from './TopAttractions';
import Fleet from './Fleet';
import { altFor } from '../../data/image-alt';
import { t } from '../../data/content';
import { meta } from '../../data/seo';
import { routes, ui, type Lang } from '../../data/i18n';

const HERO_PHOTO = 'private-chauffeur-rome-airport-transfer';

/** Stagger index for [data-reveal] blocks (see HomeScript). */
const stagger = (i: number) => ({ ['--i' as string]: i });

export default function HomeBody({ lang }: { lang: Lang }) {
  const all = t(lang);
  const c = all.home;
  const k = c.links;
  const l = ui[lang];
  const h1 = meta.home[lang].h1;

  const labels =
    lang === 'en'
      ? {
          to: 'to',
          time: 'Typical time',
          coverage: 'Across Italy',
          services: 'Services',
          how: 'How it works',
          routes: 'Routes',
          why: 'Why us',
          faq: 'FAQ',
          features: 'What every booking includes',
        }
      : {
          to: 'a',
          time: 'Tempo indicativo',
          coverage: 'In tutta Italia',
          services: 'Servizi',
          how: 'Come funziona',
          routes: 'Tratte',
          why: 'Perché noi',
          faq: 'Domande',
          features: 'Cosa comprende ogni prenotazione',
        };

  // The accent words of the H1 in green italics (the H1 text itself is unchanged).
  const accentAt = h1.indexOf(c.heroAccent);
  const heading =
    accentAt < 0 ? (
      h1
    ) : (
      <>
        {h1.slice(0, accentAt)}
        <em className="hp-hero__accent">{c.heroAccent}</em>
        {h1.slice(accentAt + c.heroAccent.length)}
      </>
    );

  // Phones show only the first sentence of the lead; the rest is hidden there.
  const cut = c.heroLead.indexOf('. ');
  const leadFirst = cut < 0 ? c.heroLead : c.heroLead.slice(0, cut + 1);
  const leadRest = cut < 0 ? '' : c.heroLead.slice(cut + 1);

  const quoteHref = `${routes.quote[lang]}#quote-form`;

  return (
    <div className="hp" data-home="">
      {/* 1. Hero: sky to white, the illustration bleeding off the right edge. */}
      <section className="hp-hero">
        <Swoosh className="hp-hero__swoosh" />
        <div className="wrap hp-hero__grid">
          <div className="hp-hero__copy">
            <p className="eyebrow">
              <Tricolore />
              <span className="label">{labels.coverage}</span>
            </p>
            <h1>{heading}</h1>
            <p className="hp-hero__lead">
              {leadFirst}
              {leadRest && <span className="hp-hero__lead-rest">{leadRest}</span>}
            </p>
            <div className="btn-row hp-hero__actions">
              <a className="btn btn--primary" href="#instant-quote">
                <Icon name="tag" />
                {l.getQuote}
              </a>
              <EmailButton lang={lang} />
            </div>
          </div>
        </div>
        <figure className="hp-hero__media">
          {/* The LCP image: eager and high priority. The route card is part of
              the illustration itself (English on both languages until a clean
              version arrives; see docs/PLACEHOLDERS.md). */}
          <Picture
            name={HERO_PHOTO}
            alt={altFor(HERO_PHOTO, lang)}
            title={c.heroImageTitle}
            sizes="(min-width: 64rem) 58vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="hp-hero__picture"
          />
        </figure>
      </section>

      {/* 2. Instant quote, floating over the hero's foot. */}
      <InstantQuote lang={lang} />

      {/* 2b. "We're growing": the owner's three figures, a light signal
          rather than a stats band. Numbers count up once (HomeScript). */}
      <div className="wrap hp-grow" data-reveal="">
        <p className="hp-grow__lead">
          <Icon name="trending-up" />
          <span>{c.growing.lead}</span>
        </p>
        <ul className="hp-grow__list">
          {c.growing.items.map((item) => (
            <li className="hp-grow__badge" key={item.label}>
              <span className="hp-grow__icon">
                <Icon name={item.icon} />
              </span>
              <span className="hp-grow__num">
                <span data-count={item.value} data-ms="800">
                  {item.value}
                </span>
                {item.suffix}
              </span>
              <span className="hp-grow__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2c. Feature cards: icon tile, title, one line. Swipeable on phones. */}
      <ul className="wrap hp-feat" aria-label={labels.features}>
        {c.features.map((f, i) => (
          <li className={`hp-feat__card${i === 1 ? ' hp-feat__card--red' : ''}`} key={f.title}>
            <span className="hp-feat__tile">
              <Icon name={f.icon} />
            </span>
            <h3 className="hp-feat__title">{f.title}</h3>
            <p className="hp-feat__body">{f.body}</p>
          </li>
        ))}
      </ul>

      {/* 3. Trust strip. The eyebrow and h2 are kept for the outline and
          screen readers but hidden visually. */}
      <section className="hp-trust" aria-labelledby="why-heading">
        <div className="visually-hidden">
          <p>{labels.why}</p>
          <h2 id="why-heading">{c.whyHeading}</h2>
        </div>
        <ul className="wrap hp-trust__list">
          {c.why.map((item, i) => (
            <li key={item.title} data-reveal="" style={stagger(i)}>
              <span className="hp-icon">
                <Icon name={item.icon} />
              </span>
              <div>
                <h3 className="hp-trust__title">{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Top attractions (Bianco). */}
      <TopAttractions lang={lang} />

      {/* 5. Three ways people use us: three cards. */}
      <section className="section hp-services" aria-labelledby="services-heading">
        <div className="wrap">
          <div className="section__head">
            <p className="eyebrow">
              <span className="label">{labels.services}</span>
            </p>
            <h2 id="services-heading">{c.servicesHeading}</h2>
          </div>

          <div className="hp-services__grid">
            {c.services.map((service, i) => (
              <article
                className={`hp-service${i === 1 ? ' hp-service--red' : ''}`}
                key={service.title}
                data-reveal=""
                style={stagger(i)}
              >
                <span className="hp-icon hp-icon--lg">
                  <Icon name={service.icon} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <div className="hp-incl">
                  <p className="hp-incl__label" id={`incl-${i}`}>
                    {k.included}
                  </p>
                  <ul className="hp-checks" aria-labelledby={`incl-${i}`}>
                    {service.points.map((point, j) => (
                      <li key={point} style={{ ['--j' as string]: j }}>
                        <span className="hp-checks__tick">
                          <Icon name="check" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a className="hp-link" href={quoteHref} data-iq-prefill="" data-trip={i === 2 ? 'hourly' : 'oneway'}>
                  {k.quoteFor}
                  <span className="visually-hidden">{`: ${service.title}`}</span>
                  <Icon name="arrow-right" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How a booking goes: the page's one dark band. */}
      <section className="hp-how" aria-labelledby="how-heading">
        <div className="wrap">
          <div className="section__head hp-how__head">
            <p className="eyebrow">
              <span className="label">{labels.how}</span>
            </p>
            <h2 id="how-heading">{c.howHeading}</h2>
          </div>

          <div className="hp-how__track" data-reveal="">
            <div className="hp-how__line" aria-hidden="true">
              <Icon name="map-pin" />
              <span className="hp-how__dash" />
              <Icon name="car" />
            </div>
            <ol className="hp-how__steps">
              {c.how.map((step, i) => (
                <li key={step.title}>
                  <span className="hp-how__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="hp-how__cta">
            <a className="btn btn--primary btn--lg" href="#instant-quote">
              {k.stickyQuote}
              <Icon name="arrow-right" />
            </a>
            <span className="hp-or">{k.or}</span>
            <EmailButton lang={lang} tone="dark" />
          </div>
        </div>
      </section>

      {/* 7. Frequently requested routes: cards (a list, so the structure
          still reads as one) instead of the old table. */}
      <section className="section section--tint hp-routes" aria-labelledby="routes-heading">
        <div className="wrap">
          <div className="section__head">
            <p className="eyebrow">
              <span className="label">{labels.routes}</span>
            </p>
            <h2 id="routes-heading">{c.routesHeading}</h2>
            <p>{c.routesLead}</p>
          </div>

          <ul className="hp-routes__grid">
            {c.routes.map((route, i) => {
              const air = /airport|aeroporto/i.test(route.from);
              const href = `${routes.quote[lang]}?pickup=${encodeURIComponent(route.from)}&dropoff=${encodeURIComponent(route.to)}#quote-form`;
              return (
                // TODO: link route page when created (listed in TODO-LINKS.md).
                <li className="hp-route" key={`${route.from}-${route.to}`} data-reveal="" style={stagger(i % 3)}>
                  <h3 className="hp-route__title">
                    <span className="hp-route__end">{route.from}</span>
                    <RouteMotif end={air ? 'plane' : 'car'} className="hp-route__motif" />
                    <span className="visually-hidden">{` ${labels.to} `}</span>
                    <span className="hp-route__end hp-route__end--to">{route.to}</span>
                  </h3>
                  <p className="hp-chip">
                    <Icon name="clock" />
                    <span className="visually-hidden">{`${labels.time}: `}</span>
                    {route.time}
                  </p>
                  <div className="hp-route__foot">
                    <a
                      className="btn btn--outline hp-route__btn"
                      href={href}
                      data-iq-prefill=""
                      data-from={route.from}
                      data-to={route.to}
                      data-trip="oneway"
                    >
                      {k.quoteThis}
                      <span className="visually-hidden">{`: ${route.from} – ${route.to}`}</span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="note hp-routes__note">{c.routesNote}</p>
        </div>
      </section>

      {/* 8. Where we serve (white) and 9. the fleet (Bianco). */}
      <ServiceAreas lang={lang} />
      <Fleet lang={lang} />

      {/* 10. FAQ. Matches the FAQPage JSON-LD emitted by the page that renders this. */}
      <section className="section hp-faq" aria-labelledby="faq-heading">
        <div className="wrap hp-faq__grid">
          <div className="hp-faq__aside">
            <p className="eyebrow">
              <span className="label">{labels.faq}</span>
            </p>
            <h2 id="faq-heading">{c.faqHeading}</h2>
            <div className="hp-faq__card">
              <h3>{k.stillHeading}</h3>
              <p>{k.stillBody}</p>
              <EmailButton lang={lang} />
            </div>
          </div>

          <div className="hp-faq__list">
            {c.faq.map((item) => (
              <details key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <span className="hp-faq__chevron" aria-hidden="true">
                    <Icon name="chevron-down" />
                  </span>
                </summary>
                <div>
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Closing call to action. */}
      <section className="hp-cta" aria-labelledby="cta-heading">
        <Swoosh className="hp-cta__swoosh" />
        <div className="wrap hp-cta__inner">
          <div className="hp-cta__copy">
            <h2 id="cta-heading">{k.ctaHeading}</h2>
            <p>{all.cta.note}</p>
          </div>
          <div className="btn-row">
            <a className="btn btn--primary btn--lg" href="#instant-quote">
              <Icon name="tag" />
              {k.stickyQuote}
            </a>
            <EmailButton lang={lang} tone="dark" />
          </div>
        </div>
      </section>

      <HomeScript />
    </div>
  );
}
