/**
 * Decorative pieces drawn for the Amalfi Coast page, reusable elsewhere later
 * (owner plan, 15 Dec 2026: build them as components, use them on the Amalfi
 * Coast page only for now). Styles: src/styles/amalfi.css.
 *
 * - CoastRoad: one long, winding dotted road down the page's left margin on
 *   wide screens (88rem+), drawn as you scroll with a CSS scroll-driven
 *   animation (no scroll listeners). Where that isn't supported, or under
 *   prefers-reduced-motion, it is simply drawn in full.
 * - KmStone: a section's number as a small road marker. On wide screens it
 *   sits on the road in the margin; below that, inline before the eyebrow.
 * - ContourDivider: thin stacked contour lines, like lemon terraces, used as
 *   a section divider (and the mobile stand-in for the road).
 * - SeasonWheel: a 12-segment ring of months (average high / low), with the
 *   season bands drawn as arcs around it. View-only: the same data is in a
 *   visually hidden table next to it.
 */
import type { ReactNode } from 'react';

export function CoastRoad() {
  // A long sine-like road in a tall, narrow box stretched to the page height.
  const d =
    'M40 0 C70 40 70 80 40 120 C10 160 10 200 40 240 C70 280 70 320 40 360 C10 400 10 440 40 480 C70 520 70 560 40 600 C10 640 10 680 40 720 C70 760 70 800 40 840 C10 880 10 920 40 960 C70 1000 70 1040 40 1080 C10 1120 10 1160 40 1200';
  return (
    <svg className="coast-road" viewBox="0 0 80 1200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <mask id="coast-road-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="1200">
          <path className="coast-road__reveal" d={d} pathLength={1} />
        </mask>
      </defs>
      <path className="coast-road__edge" d={d} />
      <path className="coast-road__line" d={d} mask="url(#coast-road-mask)" />
    </svg>
  );
}

export function KmStone({ n, label }: { n: number; label: string }) {
  return (
    <span className="km-stone" aria-label={`${label} ${n}`} role="img">
      <span className="km-stone__km" aria-hidden="true">
        km
      </span>
      <span className="km-stone__n" aria-hidden="true">
        {n}
      </span>
    </span>
  );
}

export function ContourDivider({ className }: { className?: string }) {
  return (
    <svg
      className={['contour', className].filter(Boolean).join(' ')}
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 10 C240 2 420 18 720 10 C1020 2 1200 16 1440 8" />
      <path d="M0 20 C260 12 440 28 720 20 C1000 12 1180 26 1440 18" />
      <path d="M0 30 C280 22 460 38 720 30 C980 22 1160 36 1440 28" />
      <path d="M0 40 C300 32 480 46 720 40 C960 34 1140 46 1440 38" />
    </svg>
  );
}

/** Point on a circle, 0 = top, clockwise. */
function polar(cx: number, cy: number, r: number, a: number) {
  const rad = ((a - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function ringSegment(cx: number, cy: number, r1: number, r2: number, a1: number, a2: number) {
  const [x1, y1] = polar(cx, cy, r2, a1);
  const [x2, y2] = polar(cx, cy, r2, a2);
  const [x3, y3] = polar(cx, cy, r1, a2);
  const [x4, y4] = polar(cx, cy, r1, a1);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r2} ${r2} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L${x3.toFixed(1)} ${y3.toFixed(1)} A${r1} ${r1} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

function arc(cx: number, cy: number, r: number, a1: number, a2: number) {
  const [x1, y1] = polar(cx, cy, r, a1);
  const [x2, y2] = polar(cx, cy, r, a2);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/**
 * Months as contiguous runs, for the bands: [first, end) as month indexes,
 * where a run over New Year goes past 12 (November to March is [10, 15)).
 */
function runs(months: number[]): [number, number][] {
  const on = (m: number) => months.includes(((m % 12) + 12) % 12);
  if (months.length >= 12) return [[0, 12]];
  const off = [...Array(12).keys()].find((m) => !on(m))!;
  const out: [number, number][] = [];
  let start = -1;
  for (let k = off + 1; k <= off + 12; k++) {
    if (on(k) && start < 0) start = k;
    if (!on(k) && start >= 0) {
      out.push([start, k]);
      start = -1;
    }
  }
  return out;
}

export interface WheelBand {
  id: string;
  months: number[];
}

export function SeasonWheel({
  months,
  temps,
  bands,
  children,
}: {
  months: string[];
  temps: { high: number; low: number }[];
  bands: WheelBand[];
  /** The centre (HTML laid over the hole): legend and the current month. */
  children?: ReactNode;
}) {
  const C = 220;
  const r1 = 110;
  const r2 = 166;
  const maxHigh = Math.max(...temps.map((t) => t.high));
  const minHigh = Math.min(...temps.map((t) => t.high));
  return (
    <div className="wheel">
      <svg className="wheel__svg" viewBox="0 0 440 440" aria-hidden="true" focusable="false">
        {temps.map((t, i) => {
          const a1 = i * 30 + 1;
          const a2 = (i + 1) * 30 - 1;
          const warmth = (t.high - minHigh) / (maxHigh - minHigh);
          // Month and temperatures stacked at the middle of the segment.
          const [mx, my] = polar(C, C, 139, i * 30 + 15);
          return (
            <g className="wheel__seg" data-month={i} key={i} style={{ ['--w' as string]: warmth.toFixed(2) }}>
              <path d={ringSegment(C, C, r1, r2, a1, a2)} className="wheel__cell" />
              <text x={mx} y={my - 3} textAnchor="middle" className="wheel__month">
                {months[i]}
              </text>
              <text x={mx} y={my + 13} textAnchor="middle" className="wheel__temp">
                {`${t.high}°/${t.low}°`}
              </text>
            </g>
          );
        })}
        {bands.map((b, k) => {
          const r = r2 + 10 + k * 9;
          return (
            <g className={`wheel__band wheel__band--${b.id}`} key={b.id}>
              <circle cx={C} cy={C} r={r} className="wheel__track" />
              {runs(b.months).map(([s, e]) => (
                <path key={s} d={e - s >= 12 ? arc(C, C, r, 0.5, 359.5) : arc(C, C, r, s * 30 + 2, e * 30 - 2)} />
              ))}
            </g>
          );
        })}
      </svg>
      <div className="wheel__centre">{children}</div>
    </div>
  );
}
