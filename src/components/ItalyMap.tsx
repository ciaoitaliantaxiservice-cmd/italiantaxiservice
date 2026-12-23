/**
 * A flat, illustrated map of Italy for the homepage's "Where we serve"
 * section. View-only: an inline SVG drawn at build time from rough coastline
 * points (WGS84, simplified by hand to a few dozen per shape), with a pin on
 * each city that has its own location page. No tiles, no script, no clicks.
 *
 * Projection: plain equirectangular with the longitude scaled by cos(42°),
 * which is close enough at this size. Colours: src/styles/home.css (.hp-map).
 */
import { coverageCities } from '../data/coverage';
import type { Lang } from '../data/i18n';

type LatLng = [number, number];

// Mainland, clockwise from Ventimiglia along the Alps, then down the
// Adriatic, round the heel and the toe, and back up the Tyrrhenian coast.
const MAINLAND: LatLng[] = [
  [43.79, 7.53],
  [44.06, 7.71],
  [44.42, 6.9],
  [44.85, 6.75],
  [45.2, 6.95],
  [45.5, 7.1],
  [45.83, 6.95],
  [45.93, 7.5],
  [45.95, 7.87],
  [46.35, 8.1],
  [46.45, 8.45],
  [46.1, 8.6],
  [45.92, 8.85],
  [45.82, 9.02],
  [46.2, 9.25],
  [46.5, 9.45],
  [46.3, 9.95],
  [46.62, 10.2],
  [46.85, 10.47],
  [46.75, 10.95],
  [47.0, 11.5],
  [47.08, 12.1],
  [46.65, 12.7],
  [46.6, 13.4],
  [46.52, 13.72],
  [46.22, 13.65],
  [46.0, 13.55],
  [45.75, 13.75],
  [45.6, 13.85],
  [45.63, 13.72],
  [45.73, 13.55],
  [45.67, 13.1],
  [45.5, 12.6],
  [45.44, 12.4],
  [45.2, 12.29],
  [44.95, 12.5],
  [44.45, 12.28],
  [44.06, 12.57],
  [43.84, 12.95],
  [43.62, 13.5],
  [43.3, 13.75],
  [42.85, 13.92],
  [42.46, 14.22],
  [42.1, 14.75],
  [42.0, 15.15],
  [41.9, 15.6],
  [41.93, 16.05],
  [41.88, 16.18],
  [41.62, 15.92],
  [41.32, 16.28],
  [41.13, 16.87],
  [40.9, 17.35],
  [40.64, 17.95],
  [40.35, 18.2],
  [40.15, 18.49],
  [39.8, 18.37],
  [40.05, 17.99],
  [40.26, 17.9],
  [40.47, 17.24],
  [40.37, 16.82],
  [40.2, 16.68],
  [39.75, 16.5],
  [39.5, 16.96],
  [39.08, 17.13],
  [38.9, 17.1],
  [38.68, 16.55],
  [38.32, 16.4],
  [37.93, 16.06],
  [38.11, 15.64],
  [38.25, 15.72],
  [38.36, 15.85],
  [38.62, 15.83],
  [38.73, 16.16],
  [39.13, 16.07],
  [39.36, 16.03],
  [39.81, 15.79],
  [40.07, 15.63],
  [40.03, 15.28],
  [40.35, 14.99],
  [40.68, 14.77],
  [40.63, 14.6],
  [40.57, 14.33],
  [40.63, 14.37],
  [40.7, 14.48],
  [40.84, 14.25],
  [40.82, 14.12],
  [41.02, 13.93],
  [41.21, 13.57],
  [41.28, 13.25],
  [41.22, 13.05],
  [41.45, 12.62],
  [41.77, 12.22],
  [42.09, 11.79],
  [42.4, 11.15],
  [42.7, 10.98],
  [42.93, 10.5],
  [43.3, 10.49],
  [43.55, 10.3],
  [43.87, 10.25],
  [44.1, 9.83],
  [44.27, 9.4],
  [44.41, 8.93],
  [44.3, 8.48],
  [44.0, 8.17],
  [43.88, 8.03],
  [43.82, 7.78],
];

const SICILY: LatLng[] = [
  [38.27, 15.6],
  [38.22, 15.24],
  [38.04, 14.02],
  [38.12, 13.36],
  [38.18, 12.73],
  [38.02, 12.5],
  [37.8, 12.43],
  [37.65, 12.6],
  [37.5, 13.08],
  [37.27, 13.58],
  [37.06, 14.25],
  [36.72, 14.85],
  [36.69, 15.13],
  [37.07, 15.29],
  [37.5, 15.09],
  [37.85, 15.29],
];

const SARDINIA: LatLng[] = [
  [41.24, 9.19],
  [40.92, 9.5],
  [40.38, 9.7],
  [39.93, 9.7],
  [39.14, 9.52],
  [39.2, 9.12],
  [38.87, 8.64],
  [39.05, 8.4],
  [39.9, 8.5],
  [40.3, 8.48],
  [40.56, 8.3],
  [40.95, 8.22],
  [40.84, 8.4],
  [40.91, 8.71],
];

const LNG0 = 6.4;
const LAT0 = 47.4;
const SCALE = 40;
const COS = Math.cos((42 * Math.PI) / 180);
const PAD = 8;

const project = ([lat, lng]: LatLng): [number, number] => [
  +(PAD + (lng - LNG0) * SCALE * COS).toFixed(1),
  +(PAD + (LAT0 - lat) * SCALE).toFixed(1),
];

const pathOf = (points: LatLng[]) => `M${points.map((p) => project(p).join(' ')).join(' L')} Z`;

/** The pinned cities, with the side their label sits on. */
const PINS: { id: string; side: 'left' | 'right'; dy?: number }[] = [
  { id: 'milan', side: 'right' },
  { id: 'venice', side: 'right' },
  { id: 'florence', side: 'right' },
  { id: 'rome', side: 'left' },
  { id: 'naples', side: 'left' },
  { id: 'amalfi-coast', side: 'right', dy: 8 },
];

export default function ItalyMap({ lang, label }: { lang: Lang; label: string }) {
  const width = Math.ceil(PAD * 2 + (18.6 - LNG0) * SCALE * COS);
  const height = Math.ceil(PAD * 2 + (LAT0 - 36.6) * SCALE);
  return (
    <figure className="hp-map">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="hp-map__svg">
        <path className="hp-map__land" d={pathOf(MAINLAND)} />
        <path className="hp-map__land" d={pathOf(SICILY)} />
        <path className="hp-map__land" d={pathOf(SARDINIA)} />
        {PINS.map(({ id, side, dy = 0 }, i) => {
          const city = coverageCities.find((c) => c.id === id);
          if (!city) return null;
          const [x, y] = project([city.lat, city.lng]);
          return (
            <g key={id} className="hp-map__pin" style={{ ['--i' as string]: i }}>
              <circle className="hp-map__pulse" cx={x} cy={y} r="5" />
              <circle className="hp-map__dot" cx={x} cy={y} r="4.5" />
              <text
                x={side === 'right' ? x + 9 : x - 9}
                y={y + 4 + dy}
                textAnchor={side === 'right' ? 'start' : 'end'}
                className="hp-map__label"
              >
                {city.name[lang]}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
