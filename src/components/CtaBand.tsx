import Icon from './Icon';
import { routes, ui, type Lang } from '../data/i18n';
import { t } from '../data/content';
import { emailHref } from '../data/site.mjs';

interface Props {
  lang: Lang;
  /** Override the default heading/body when a page needs its own wording. */
  heading?: string;
  body?: string;
  /** The red action: defaults to the Get a quote page's form. */
  quote?: { href: string; label: string };
  /** The email action: defaults to info@ with the usual label. */
  email?: { href: string; label: string };
}

export default function CtaBand({ lang, heading, body, quote, email }: Props) {
  const l = ui[lang];
  const c = t(lang).cta;
  return (
    <section className="cta-band">
      <div className="wrap cta-band__inner">
        <div className="cta-band__copy">
          <h2>{heading ?? c.heading}</h2>
          <p>{body ?? c.body}</p>
          <p className="note">{c.note}</p>
        </div>
        <div className="cta-band__actions">
          <a className="btn btn--primary btn--lg" href={quote?.href ?? `${routes.quote[lang]}#quote-form`}>
            <Icon name="tag" />
            {quote?.label ?? l.getQuote}
          </a>
          <a className="btn btn--on-dark btn--lg" href={email?.href ?? emailHref}>
            <Icon name="mail" />
            {email?.label ?? l.emailUs}
          </a>
        </div>
      </div>
    </section>
  );
}
