/**
 * Small decorative pieces drawn for the Naples page, reusable elsewhere later
 * (owner plan, 15 Dec 2026: build them as components, use them on Naples
 * only for now). Styles: src/styles/naples.css.
 *
 * - VesuviusLine: one thin line drawing of the Bay skyline, Posillipo on the
 *   left, the flat city, the twin humps of Somma and Vesuvius, then the
 *   Sorrento peninsula. Drawn once with a stroke animation (CSS; static under
 *   prefers-reduced-motion).
 * - The majolica tile background is CSS only (.majolica).
 * - PortIllustration: a small, view-only drawing of the three piers with the
 *   dotted walks between them (the "which pier?" section).
 */

export function VesuviusLine({ className }: { className?: string }) {
  return (
    <svg
      className={['vesuvius-line', className].filter(Boolean).join(' ')}
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        pathLength={1}
        d="M0 70 C40 68 70 56 110 50 C150 45 190 52 230 60 C270 66 330 66 400 66 L560 66 C610 66 650 62 690 56 L770 26 C780 22 788 22 796 27 L812 36 C822 24 834 16 850 18 C858 19 864 24 870 30 L930 52 C990 62 1060 64 1130 62 C1200 60 1250 52 1300 54 C1350 56 1400 64 1440 68"
      />
    </svg>
  );
}

interface PortLabels {
  city: string;
  castle: string;
  marittima: string;
  beverello: string;
  massa: string;
  walk: string;
  sea: string;
}

export function PortIllustration({ title, labels }: { title: string; labels: PortLabels }) {
  return (
    <svg className="np-port__svg" viewBox="0 0 560 360" role="img" aria-labelledby="np-port-title">
      <title id="np-port-title">{title}</title>
      {/* The city above the waterfront, the sea below, three piers reaching out. */}
      <rect width="560" height="360" className="np-port__sea" />
      <path
        className="np-port__land"
        d="M0 0 H560 V182 H480 V262 H420 V182 H300 V318 H230 V182 H150 V250 H90 V182 H0 Z"
      />
      {/* The terminal building on the Molo Angioino. */}
      <rect x="242" y="204" width="46" height="40" className="np-port__block" />
      {/* Castel Nuovo and Piazza Municipio. */}
      <rect x="96" y="96" width="52" height="44" className="np-port__block" />
      {[
        [96, 96],
        [148, 96],
        [96, 140],
        [148, 140],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" className="np-port__tower" />
      ))}
      <text x="122" y="76" textAnchor="middle" className="np-port__lbl np-port__lbl--soft">
        {labels.castle}
      </text>
      <rect x="222" y="62" width="96" height="64" className="np-port__square" />
      <text x="270" y="48" textAnchor="middle" className="np-port__lbl np-port__lbl--soft">
        {labels.city}
      </text>
      {/* Walks along the waterfront. */}
      <path className="np-port__walk" d="M120 236 V168 H265 V296" />
      <path className="np-port__walk" d="M265 168 H450 V242" />
      <text x="192" y="160" textAnchor="middle" className="np-port__walk-lbl">
        {`~5 min ${labels.walk}`}
      </text>
      <text x="372" y="160" textAnchor="middle" className="np-port__walk-lbl">
        {`~10–15 min ${labels.walk}`}
      </text>
      {/* Pins at the pier ends, names in the water below. */}
      <circle cx="120" cy="236" r="9" className="np-port__pin" />
      <circle cx="265" cy="296" r="9" className="np-port__pin np-port__pin--cruise" />
      <circle cx="450" cy="242" r="9" className="np-port__pin" />
      <text x="120" y="276" textAnchor="middle" className="np-port__lbl">
        {labels.beverello}
      </text>
      <text x="265" y="340" textAnchor="middle" className="np-port__lbl">
        {labels.marittima}
      </text>
      <text x="450" y="286" textAnchor="middle" className="np-port__lbl">
        {labels.massa}
      </text>
      <text x="540" y="340" textAnchor="end" className="np-port__sea-lbl">
        {labels.sea}
      </text>
    </svg>
  );
}
