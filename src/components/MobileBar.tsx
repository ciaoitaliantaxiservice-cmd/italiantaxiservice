import Icon from './Icon';
import MobileBarScript from './MobileBarScript';
import { routes, ui, type Lang } from '../data/i18n';
import { emailQuoteHref } from '../data/site.mjs';

/**
 * Hidden at >=68rem by CSS, where the header shows its own quote button.
 * body has bottom padding so nothing sits under it. Two actions only, the
 * two ways to send a request: email, and the quote form (in the red, as the
 * one primary action). A page with its own booking form (the Rome page)
 * passes `book`, so the red action scrolls to that form instead.
 *
 * `autoHide` (homepage and location pages): on phones the bar slides in
 * after the hero and steps aside near the footer and the quote forms
 * (MobileBarScript). The email action opens with the quote subject filled.
 */
export default function MobileBar({
  lang,
  book,
  autoHide = false,
}: {
  lang: Lang;
  book?: { href: string; label: string };
  autoHide?: boolean;
}) {
  const l = ui[lang];
  return (
    <nav className="mobile-bar" aria-label={l.mobileActions}>
      <a className="mobile-bar__item" href={emailQuoteHref(lang)}>
        <Icon name="mail" />
        <span>{l.emailUs}</span>
      </a>
      <a
        className="mobile-bar__item mobile-bar__item--cta"
        href={book?.href ?? `${routes.quote[lang]}#quote-form`}
      >
        {book?.label ?? l.getQuote}
      </a>
      {autoHide && <MobileBarScript />}
    </nav>
  );
}
