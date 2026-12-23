/**
 * The homepage's instant-quote card, floating over the bottom of the hero.
 *
 * Step 1 (route, date, passengers) sits in one row on desktop; "Get instant
 * quote" checks it and opens step 2 (name, email, phone, optional details)
 * in place. Without script both steps show as one form and the "Get instant
 * quote" button stays hidden.
 *
 * Same pipeline as every other quote form on the site: a row in Supabase
 * `quote_requests` (validated again, rate-limited and honeypot-checked by
 * the database), which the notify-quote function emails to the bookings
 * inbox. The table has no "source" column, so the first line of the notes
 * says "Source: home-instant-quote" and the trip type; the page path is
 * sent as usual. Behaviour: InstantQuoteScript.tsx.
 *
 * Suggestions for From/To come from a local list (a <datalist>): airports,
 * main stations and city centres. Any other text is still allowed.
 */
import Icon from './Icon';
import InstantQuoteScript from './InstantQuoteScript';
import { RouteMotif } from './HomeMotifs';
import { t } from '../data/content';
import type { Lang } from '../data/i18n';
import { coverageAirports } from '../data/coverage';
import { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_TABLE } from '../data/site.mjs';

const PLACES: Record<Lang, string[]> = {
  en: [
    'Rome city centre',
    'Roma Termini station',
    'Civitavecchia cruise port',
    'Milan city centre',
    'Milano Centrale station',
    'Florence city centre',
    'Florence Santa Maria Novella station (SMN)',
    'Venice, Piazzale Roma',
    'Venezia Santa Lucia station',
    'Naples city centre',
    'Napoli Centrale station',
    'Naples port (Molo Beverello)',
    'Positano',
    'Amalfi',
    'Ravello',
    'Sorrento',
  ],
  it: [
    'Roma centro',
    'Roma Termini',
    'Porto di Civitavecchia',
    'Milano centro',
    'Milano Centrale',
    'Firenze centro',
    'Firenze Santa Maria Novella (SMN)',
    'Venezia, Piazzale Roma',
    'Venezia Santa Lucia',
    'Napoli centro',
    'Napoli Centrale',
    'Porto di Napoli (Molo Beverello)',
    'Positano',
    'Amalfi',
    'Ravello',
    'Sorrento',
  ],
};

/** Country codes for the phone field. `regions` (ISO 3166) lets the script
 *  pick the visitor's own from the browser language; +39 otherwise. */
const CODES: { code: string; name: Record<Lang, string>; regions: string }[] = [
  { code: '+39', name: { en: 'Italy', it: 'Italia' }, regions: 'IT SM VA' },
  {
    code: '+44',
    name: { en: 'United Kingdom', it: 'Regno Unito' },
    regions: 'GB',
  },
  {
    code: '+1',
    name: { en: 'USA / Canada', it: 'USA / Canada' },
    regions: 'US CA',
  },
  { code: '+353', name: { en: 'Ireland', it: 'Irlanda' }, regions: 'IE' },
  { code: '+61', name: { en: 'Australia', it: 'Australia' }, regions: 'AU' },
  {
    code: '+64',
    name: { en: 'New Zealand', it: 'Nuova Zelanda' },
    regions: 'NZ',
  },
  { code: '+49', name: { en: 'Germany', it: 'Germania' }, regions: 'DE' },
  { code: '+33', name: { en: 'France', it: 'Francia' }, regions: 'FR' },
  { code: '+34', name: { en: 'Spain', it: 'Spagna' }, regions: 'ES' },
  { code: '+41', name: { en: 'Switzerland', it: 'Svizzera' }, regions: 'CH' },
  { code: '+43', name: { en: 'Austria', it: 'Austria' }, regions: 'AT' },
  {
    code: '+31',
    name: { en: 'Netherlands', it: 'Paesi Bassi' },
    regions: 'NL',
  },
  { code: '+32', name: { en: 'Belgium', it: 'Belgio' }, regions: 'BE' },
  { code: '+351', name: { en: 'Portugal', it: 'Portogallo' }, regions: 'PT' },
  { code: '+45', name: { en: 'Denmark', it: 'Danimarca' }, regions: 'DK' },
  { code: '+46', name: { en: 'Sweden', it: 'Svezia' }, regions: 'SE' },
  { code: '+47', name: { en: 'Norway', it: 'Norvegia' }, regions: 'NO' },
  { code: '+358', name: { en: 'Finland', it: 'Finlandia' }, regions: 'FI' },
  { code: '+48', name: { en: 'Poland', it: 'Polonia' }, regions: 'PL' },
  { code: '+30', name: { en: 'Greece', it: 'Grecia' }, regions: 'GR' },
  { code: '+90', name: { en: 'Türkiye', it: 'Turchia' }, regions: 'TR' },
  { code: '+972', name: { en: 'Israel', it: 'Israele' }, regions: 'IL' },
  {
    code: '+971',
    name: { en: 'United Arab Emirates', it: 'Emirati Arabi Uniti' },
    regions: 'AE',
  },
  {
    code: '+966',
    name: { en: 'Saudi Arabia', it: 'Arabia Saudita' },
    regions: 'SA',
  },
  { code: '+91', name: { en: 'India', it: 'India' }, regions: 'IN' },
  { code: '+65', name: { en: 'Singapore', it: 'Singapore' }, regions: 'SG' },
  { code: '+81', name: { en: 'Japan', it: 'Giappone' }, regions: 'JP' },
  {
    code: '+82',
    name: { en: 'South Korea', it: 'Corea del Sud' },
    regions: 'KR',
  },
  { code: '+86', name: { en: 'China', it: 'Cina' }, regions: 'CN' },
  { code: '+55', name: { en: 'Brazil', it: 'Brasile' }, regions: 'BR' },
  { code: '+52', name: { en: 'Mexico', it: 'Messico' }, regions: 'MX' },
  { code: '+54', name: { en: 'Argentina', it: 'Argentina' }, regions: 'AR' },
  { code: '+27', name: { en: 'South Africa', it: 'Sudafrica' }, regions: 'ZA' },
];

/** Run before the script is ready: a submit pressed early is held, then sent. */
const EARLY_GUARD = `(function () {
  var form = document.getElementById('iq-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    if (!window.__iqReady) { e.preventDefault(); window.__iqQueued = true; }
  });
})();`;

export default function InstantQuote({ lang }: { lang: Lang }) {
  const all = t(lang);
  const c = all.home.instant;
  const f = all.form;

  const endpoint =
    SUPABASE_URL && SUPABASE_ANON_KEY ? `${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/${SUPABASE_TABLE}` : '';

  const places = [...coverageAirports.map((a) => a.name[lang]), ...PLACES[lang]];

  const error = (id: string, text: string) => (
    <p className="field__error" id={`${id}-error`} data-error-for={id}>
      {text}
    </p>
  );

  return (
    <section className="hp-iq" id="instant-quote" aria-labelledby="iq-heading">
      <div className="wrap">
        <form
          className="hp-iq__card"
          id="iq-form"
          method="post"
          noValidate
          data-iq=""
          data-endpoint={endpoint}
          data-key={endpoint ? SUPABASE_ANON_KEY : ''}
          data-success={c.success}
          data-place-short={c.placeShort}
          data-passengers={c.summaryPassengers}
          data-passenger={c.summaryPassenger}
          data-hours={c.summaryHours}
          data-return={c.summaryReturn}
          data-lang={lang}
          aria-labelledby="iq-heading"
        >
          <h2 id="iq-heading" className="visually-hidden">
            {c.heading}
          </h2>

          <div className="hp-iq__top">
            <fieldset className="hp-seg">
              <legend className="visually-hidden">{c.tripLabel}</legend>
              {(['oneway', 'return', 'hourly'] as const).map((trip) => (
                <span className="hp-seg__item" key={trip}>
                  <input
                    type="radio"
                    name="trip"
                    value={trip}
                    id={`iq-trip-${trip}`}
                    defaultChecked={trip === 'oneway'}
                  />
                  <label htmlFor={`iq-trip-${trip}`}>{c.trips[trip]}</label>
                </span>
              ))}
            </fieldset>
            <RouteMotif className="hp-iq__motif" />
          </div>

          <div
            className="form__status form__status--error hp-iq__summary"
            role="alert"
            tabIndex={-1}
            data-iq-errors=""
            hidden
          >
            <strong>{f.errors.summary}</strong>
            <ul></ul>
          </div>

          <div className="hp-iq__step1" data-iq-step1="">
            <div className="hp-iq__row">
              <div className="field hp-iq__place">
                <label htmlFor="iq-from">{c.from}</label>
                <span className="hp-iq__input">
                  <Icon name="map-pin" />
                  <input
                    type="text"
                    id="iq-from"
                    name="pickup"
                    placeholder={c.placePh}
                    list="iq-places"
                    autoComplete="off"
                    required
                    maxLength={300}
                    aria-describedby="iq-from-error"
                  />
                </span>
                {error('iq-from', f.errors.pickup)}
              </div>

              <button type="button" className="hp-iq__swap" data-iq-swap="" aria-label={c.swap} title={c.swap}>
                <Icon name="arrow-up-down" />
              </button>

              <div className="field hp-iq__place" data-iq-to="">
                <label htmlFor="iq-to">{c.to}</label>
                <span className="hp-iq__input">
                  <Icon name="flag" />
                  <input
                    type="text"
                    id="iq-to"
                    name="dropoff"
                    placeholder={c.placePh}
                    list="iq-places"
                    autoComplete="off"
                    required
                    maxLength={300}
                    aria-describedby="iq-to-error"
                  />
                </span>
                {error('iq-to', f.errors.dropoff)}
              </div>

              <div className="field hp-iq__place" data-iq-hours="" hidden>
                <label htmlFor="iq-hours">{c.hours}</label>
                <span className="hp-iq__input">
                  <Icon name="clock" />
                  <select id="iq-hours" name="hours" defaultValue="4">
                    {Array.from({ length: 11 }, (_, i) => i + 2).map((n) => (
                      <option value={n} key={n}>
                        {c.hoursOption.replace('{n}', String(n))}
                      </option>
                    ))}
                  </select>
                </span>
              </div>

              <div className="field hp-iq__when">
                <label htmlFor="iq-when">{c.when}</label>
                <span className="hp-iq__input">
                  <Icon name="calendar" />
                  <input type="datetime-local" id="iq-when" name="when" required aria-describedby="iq-when-error" />
                </span>
                {error('iq-when', c.errors.when)}
              </div>

              <div className="field hp-iq__pax">
                <label htmlFor="iq-pax">{c.passengers}</label>
                <span className="hp-stepper">
                  <button type="button" data-iq-step="-1" aria-label={c.fewer} aria-controls="iq-pax">
                    <Icon name="minus" />
                  </button>
                  <input
                    type="number"
                    id="iq-pax"
                    name="passengers"
                    min="1"
                    max="16"
                    defaultValue="2"
                    inputMode="numeric"
                  />
                  <button type="button" data-iq-step="1" aria-label={c.more} aria-controls="iq-pax">
                    <Icon name="plus" />
                  </button>
                </span>
              </div>

              <button type="button" className="btn btn--primary hp-iq__go" data-iq-next="" hidden>
                {c.next}
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>

          <fieldset className="hp-iq__step2" data-iq-step2="">
            <legend className="visually-hidden" tabIndex={-1} data-iq-step2-title="">
              {c.step2}
            </legend>
            <p className="hp-iq__recap" data-iq-recap-box="" hidden>
              <Icon name="route" />
              <span data-iq-recap="" aria-live="polite"></span>
              <button type="button" className="hp-iq__edit" data-iq-edit="">
                {c.edit}
              </button>
            </p>

            <div className="hp-iq__grid">
              <div className="field">
                <label htmlFor="iq-name">{c.name}</label>
                <input
                  type="text"
                  id="iq-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={200}
                  aria-describedby="iq-name-error"
                />
                {error('iq-name', f.errors.name)}
              </div>
              <div className="field">
                <label htmlFor="iq-email">{c.email}</label>
                <input
                  type="email"
                  id="iq-email"
                  name="email"
                  autoComplete="email"
                  required
                  maxLength={320}
                  aria-describedby="iq-email-error"
                />
                {error('iq-email', f.errors.email)}
              </div>
              <div className="field">
                <label htmlFor="iq-phone">{c.phone}</label>
                <span className="hp-iq__tel">
                  <select
                    id="iq-code"
                    name="code"
                    aria-label={c.code}
                    defaultValue="+39"
                    autoComplete="tel-country-code"
                  >
                    {CODES.map((o) => (
                      <option value={o.code} key={o.code} data-regions={o.regions}>
                        {`${o.code} ${o.name[lang]}`}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    id="iq-phone"
                    name="phone"
                    autoComplete="tel-national"
                    required
                    pattern="[0-9 ().\-]{6,30}"
                    aria-describedby="iq-phone-error"
                  />
                </span>
                {error('iq-phone', c.errors.phone)}
              </div>
            </div>

            <details className="hp-iq__more">
              <summary>
                <Icon name="plus" />
                {c.addDetails}
              </summary>
              <div className="hp-iq__grid">
                <div className="field">
                  <label htmlFor="iq-flight">{c.flight}</label>
                  <input type="text" id="iq-flight" name="flight" maxLength={40} autoComplete="off" />
                </div>
                <div className="field">
                  <label htmlFor="iq-luggage">{c.luggage}</label>
                  <input type="number" id="iq-luggage" name="luggage" min="0" max="20" inputMode="numeric" />
                </div>
                <div className="field" data-iq-return-field="">
                  <label htmlFor="iq-return-when">{c.returnWhen}</label>
                  <input type="datetime-local" id="iq-return-when" name="return_when" />
                </div>
              </div>
            </details>

            <div className="field field--check hp-iq__consent">
              <input
                type="checkbox"
                id="iq-consent"
                name="consent"
                value="yes"
                required
                aria-describedby="iq-consent-error"
              />
              <label htmlFor="iq-consent">{f.consent}</label>
              {error('iq-consent', f.errors.consent)}
            </div>

            <div className="hp-iq__send">
              <button type="submit" className="btn btn--primary btn--lg">
                <Icon name="send" />
                {c.submit}
              </button>
              <p className="hp-iq__micro">{c.micro}</p>
            </div>
          </fieldset>

          {/* Honeypot: bots fill it, people never see it. */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="iq-company">Company</label>
            <input type="text" id="iq-company" name="_company" tabIndex={-1} autoComplete="off" />
          </div>
          {/* Set by the fleet cards' "Book" buttons. */}
          <input type="hidden" name="vehicle" data-iq-vehicle="" />
          <input type="hidden" name="language" value={lang} />

          <div className="form__status form__status--info" data-iq-unconfigured="" role="status" hidden>
            {f.unconfigured}
          </div>
          <div className="form__status form__status--error" data-iq-failed="" role="alert" hidden>
            {f.failed}
          </div>

          <div className="hp-iq__done" data-iq-done="" role="status" tabIndex={-1} hidden>
            <svg className="hp-iq__tick" viewBox="0 0 52 52" aria-hidden="true" focusable="false">
              <circle cx="26" cy="26" r="24" pathLength={1} />
              <path d="M15 27 l7 7 l15 -16" pathLength={1} />
            </svg>
            <p data-iq-done-text=""></p>
          </div>

          <datalist id="iq-places">
            {places.map((p) => (
              <option value={p} key={p} />
            ))}
          </datalist>
        </form>
        <script dangerouslySetInnerHTML={{ __html: EARLY_GUARD }} />
      </div>
      <InstantQuoteScript />
    </section>
  );
}
