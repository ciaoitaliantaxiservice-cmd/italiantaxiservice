import Icon from './Icon';
import { ui, type Lang } from '../data/i18n';
import { emailQuoteHref } from '../data/site.mjs';

/**
 * The secondary "Email Us" / "Scriveteci" pill, set beside the red primary
 * CTA on every page (owner brief, 25 Dec 2026). Opens a mailto: with the quote
 * subject prefilled. `tone="dark"` is the variant for Notte Verde bands.
 * Styles: .btn-email in components.css.
 */
export default function EmailButton({
  lang,
  tone = 'light',
  address,
  label,
  className,
}: {
  lang: Lang;
  tone?: 'light' | 'dark';
  /** Defaults to info@ (see emailQuoteHref). */
  address?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={['btn-email', tone === 'dark' && 'btn-email--dark', className].filter(Boolean).join(' ')}
      href={emailQuoteHref(lang, address)}
    >
      <Icon name="mail" />
      <span>{label ?? ui[lang].emailUs}</span>
    </a>
  );
}
