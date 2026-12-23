/**
 * The two decorative motifs of the homepage (styles: src/styles/home.css).
 *
 * - Swoosh: the soft green, white and red ribbon from the hero illustration.
 *   Used twice at most: the hero corner and the final call-to-action band.
 * - RouteMotif: a pin, a dashed line and a car or plane, like the route card
 *   in the illustration. Used by the quote form, the steps band and the
 *   route cards.
 *
 * Both are decorative (aria-hidden): the text beside them carries the meaning.
 */
import Icon from './Icon';

export function Swoosh({ className }: { className?: string }) {
  return (
    <svg
      className={['hp-swoosh', className].filter(Boolean).join(' ')}
      viewBox="0 0 420 320"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMinYMin slice"
    >
      <path className="hp-swoosh__green" d="M0 0 H268 C196 58 112 150 0 296 Z" />
      <path className="hp-swoosh__white" d="M282 -6 C206 56 120 152 -8 318" />
      <path className="hp-swoosh__red" d="M306 -8 C228 58 142 158 6 330" />
    </svg>
  );
}

export function RouteMotif({ end = 'car', className }: { end?: 'car' | 'plane'; className?: string }) {
  return (
    <span className={['hp-motif', className].filter(Boolean).join(' ')} aria-hidden="true">
      <Icon name="map-pin" className="hp-motif__pin" />
      <span className="hp-motif__line" />
      <Icon name={end} className="hp-motif__end" />
    </span>
  );
}
