/**
 * An illustrated route map (data: src/data/route-maps.ts). View-only: an
 * inline SVG with dotted routes that flow (CSS) and small cars that drive
 * along them (SVG animateMotion), plus the same rides as a server-rendered
 * <ol> so search engines and screen readers get every name, distance and
 * time. No tiles, no clicks, no libraries.
 *
 * - The car groups start at opacity 0, so nothing flashes at the SVG origin
 *   before their animation begins.
 * - prefers-reduced-motion: the CSS animations stop, and RouteMapScript
 *   pauses the SVG animations part-way so the cars stay visible on the routes.
 * - Phones (< 40rem): the map is wider than the screen inside its own
 *   horizontal scroller, starts scrolled to the hub, shows a swipe hint and
 *   hides the distance lines. The page itself never scrolls sideways.
 *
 * Colours come from the site's tokens (components.css, "Route map").
 */
import RouteMapScript from '../RouteMapScript';
import { routeMapUi, type RouteMapData } from '../../data/route-maps';
import type { Lang } from '../../data/i18n';

/** Florence: the Tyrrhenian coast, the Apennine ridge, the Arno, Chianti and the Val d'Orcia. */
function FlorenceBackdrop({ lang }: { lang: Lang }) {
  const coast =
    'M118 0 C123 12 141 47 150 70 C159 93 170 113 172 140 C174 167 164 200 160 230 C156 260 151 292 150 320 C149 348 150 377 152 400 C154 423 157 441 160 460 C163 479 164 495 168 515 C172 535 176 558 182 580 C188 602 197 628 205 650 C213 672 222 692 232 710 C242 728 257 752 262 760';
  const peaks = [
    [286, 213], [331, 203], [376, 208], [426, 196], [471, 203], [586, 200],
    [631, 208], [676, 218], [721, 230], [766, 244], [811, 258], [241, 230],
  ];
  const cypresses = [
    [612, 730], [624, 740], [636, 732], [780, 690], [792, 700], [470, 640], [482, 628], [300, 560], [312, 548],
  ];
  return (
    <g className="rm-backdrop" aria-hidden="true">
      <path d={`${coast} L0 760 L0 0 Z`} className="rm-sea" />
      <path d={coast} className="rm-coast" />
      <path d={coast} className="rm-coast2" transform="translate(-10 0)" />
      <text x="78" y="720" className="rm-sea-lbl" transform="rotate(-78 78 720)">
        {lang === 'en' ? 'Tyrrhenian Sea' : 'Mar Tirreno'}
      </text>
      <path className="rm-ridge" d="M230 232 C 380 190, 560 180, 870 262" />
      {peaks.map(([x, y]) => (
        <path key={`${x}-${y}`} className="rm-mt" d={`M${x} ${y} L${x + 14} ${y - 18} L${x + 28} ${y}`} />
      ))}
      <text x="610" y="240" className="rm-region-it">
        {lang === 'en' ? 'Apennines' : 'Appennino'}
      </text>
      <text x="700" y="120" className="rm-region">
        EMILIA-ROMAGNA
      </text>
      <text x="820" y="330" className="rm-region">
        {lang === 'en' ? 'TUSCANY' : 'TOSCANA'}
      </text>
      <ellipse className="rm-contour" cx="585" cy="545" rx="120" ry="62" />
      <ellipse className="rm-contour" cx="585" cy="545" rx="80" ry="40" />
      <ellipse className="rm-contour" cx="585" cy="545" rx="40" ry="18" />
      <text x="640" y="598" className="rm-region-it">
        Chianti
      </text>
      <text x="690" y="745" className="rm-region-it">
        Val d’Orcia
      </text>
      {cypresses.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} className="rm-cy" cx={x} cy={y} rx="3.2" ry="9" />
      ))}
      <path
        d="M880 600 C873 593 853 576 840 560 C827 544 816 523 800 505 C784 487 765 467 745 452 C725 437 704 424 680 415 C656 406 627 402 600 398 C573 394 545 392 520 392 C495 392 473 395 450 398 C427 401 405 406 380 408 C355 410 323 409 300 410 C277 411 263 411 240 412 C217 413 173 417 160 418"
        className="rm-arno"
      />
      <text x="330" y="398" className="rm-river-lbl">
        Arno
      </text>
    </g>
  );
}

/**
 * Venice: the Adriatic to the east, the lagoon as a soft water shape with the
 * city, Giudecca, Murano, Burano, Torcello and the Lido drawn as outlines
 * (Torcello unlabelled, to keep the airport label clear),
 * the road causeway to Mestre, the Piave and the Dolomites to the north.
 */
function VeniceBackdrop({ lang }: { lang: Lang }) {
  const coast =
    'M1000 228 C952 246 900 276 858 306 C818 334 784 366 756 402 C726 442 702 488 684 534 C664 584 646 642 632 700 C627 722 624 742 622 760';
  const lagoon =
    'M556 612 C522 590 506 552 512 510 C518 470 540 432 572 402 C606 370 650 344 700 332 C736 324 764 334 760 366 C756 398 734 430 716 466 C696 508 680 552 662 590 C640 626 596 634 556 612 Z';
  const peaks = [
    [470, 116], [512, 98], [556, 86], [600, 96], [690, 92], [734, 104], [778, 118], [822, 136],
  ];
  return (
    <g className="rm-backdrop" aria-hidden="true">
      <path d={`${coast} L1000 760 Z`} className="rm-sea" />
      <path d={coast} className="rm-coast" />
      <path d={coast} className="rm-coast2" transform="translate(10 0)" />
      <text x="900" y="640" className="rm-sea-lbl" transform="rotate(-62 900 640)">
        {lang === 'en' ? 'Adriatic Sea' : 'Mare Adriatico'}
      </text>

      <path d={lagoon} className="rm-lagoon" />
      <text x="578" y="588" className="rm-river-lbl rm-lagoon-lbl">
        {lang === 'en' ? 'Lagoon' : 'Laguna'}
      </text>
      {/* The Lido and Pellestrina: the long barrier islands along the sea. */}
      <path className="rm-island rm-island--strip" d="M748 404 C728 436 710 474 694 512 C682 542 672 570 662 600" />
      {/* The historic city (the "fish"), Giudecca below it. */}
      <path
        className="rm-island"
        d="M560 458 C584 446 618 446 644 456 C664 464 668 484 652 494 C628 506 590 504 562 494 C548 488 546 466 560 458 Z"
      />
      <path className="rm-island" d="M566 506 C590 500 626 500 648 506 C632 512 590 513 566 506 Z" />
      <ellipse className="rm-island" cx="616" cy="424" rx="13" ry="7" />
      <ellipse className="rm-island" cx="684" cy="388" rx="9" ry="6" />
      <ellipse className="rm-island" cx="704" cy="368" rx="8" ry="5" />
      <text x="636" y="444" className="rm-island-lbl">
        Murano
      </text>
      <text x="698" y="402" className="rm-island-lbl">
        Burano
      </text>
      <text x="716" y="560" className="rm-island-lbl">
        Lido
      </text>
      {/* The road and rail causeway from Mestre to Piazzale Roma. */}
      <path className="rm-causeway" d="M470 428 L540 470" />

      <path className="rm-ridge" d="M430 130 C 540 80, 700 70, 860 150" />
      {peaks.map(([x, y]) => (
        <path key={`${x}-${y}`} className="rm-mt" d={`M${x} ${y} L${x + 14} ${y - 18} L${x + 28} ${y}`} />
      ))}
      <text x="720" y="160" className="rm-region-it">
        {lang === 'en' ? 'Dolomites' : 'Dolomiti'}
      </text>
      <text x="150" y="300" className="rm-region">
        VENETO
      </text>
      <path
        className="rm-arno"
        d="M616 40 C626 110 650 170 690 222 C724 266 760 296 812 320"
      />
      <text x="696" y="252" className="rm-river-lbl">
        Piave
      </text>
    </g>
  );
}

function Pin({ kind, x, y }: { kind: string; x: number; y: number }) {
  return (
    <g className={`rm-pin rm-pin--${kind}`}>
      <circle className="rm-pin-ring" cx={x} cy={y} r="13" />
      {kind === 'airport' && (
        <path
          className="rm-glyph"
          d="M-6 1 L6 -5 L7 -3 L1 1 L2 6 L0 7 L-2 2 L-6 3 Z"
          transform={`translate(${x} ${y}) rotate(-35)`}
        />
      )}
      {kind === 'port' && <path className="rm-glyph-s" d="M0 -6 V6 M-5 1 Q0 9 5 1 M-3 -3 H3" transform={`translate(${x} ${y})`} />}
      {kind === 'town' && <circle className="rm-dot" cx={x} cy={y} r="3.5" />}
      {kind === 'wine' && <circle className="rm-grape" cx={x} cy={y} r="4" />}
    </g>
  );
}

/** The framed map, its swipe hint and legend. */
export function RouteMapFigure({ map, lang }: { map: RouteMapData; lang: Lang }) {
  const ui = routeMapUi[lang];
  const p = map.idPrefix;
  const { hub } = map;
  return (
    <figure className="rm-frame" data-route-map="" data-scroll-start={map.scrollStart}>
      <div className="rm-scroller" data-route-map-scroller="">
        <svg
          className="rm-svg"
          viewBox={`0 0 ${map.viewBox.w} ${map.viewBox.h}`}
          width={map.viewBox.w}
          height={map.viewBox.h}
          role="img"
          aria-labelledby={`${p}-map-title ${p}-map-desc`}
        >
          <title id={`${p}-map-title`}>{map.title[lang]}</title>
          <desc id={`${p}-map-desc`}>{map.desc[lang]}</desc>
          <defs>
            <symbol id={`${p}-car`} viewBox="-13 -8 26 16" width="26" height="16" x="-13" y="-8" overflow="visible">
              <rect x="-12" y="-6.5" width="24" height="13" rx="4.5" className="rm-car-body" />
              <rect x="2" y="-5" width="5" height="10" rx="1.6" className="rm-car-glass" />
              <rect x="-9" y="-5" width="4" height="10" rx="1.4" className="rm-car-glass" />
              <rect x="10.2" y="-5" width="1.6" height="2.4" rx=".6" className="rm-car-light" />
              <rect x="10.2" y="2.6" width="1.6" height="2.4" rx=".6" className="rm-car-light" />
            </symbol>
            <pattern id={`${p}-grain`} width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r=".7" className="rm-grain" />
            </pattern>
          </defs>
          <rect width={map.viewBox.w} height={map.viewBox.h} className="rm-land" />
          <rect width={map.viewBox.w} height={map.viewBox.h} fill={`url(#${p}-grain)`} />
          {map.backdrop === 'florence' && <FlorenceBackdrop lang={lang} />}
          {map.backdrop === 'venice' && <VeniceBackdrop lang={lang} />}

          <g className="rm-routes">
            {map.destinations.map((d) => (
              <path
                key={d.id}
                id={`${p}-r-${d.id}`}
                className="rm-route"
                d={`M${hub.x} ${hub.y} Q${d.ctrl.x} ${d.ctrl.y} ${d.pin.x} ${d.pin.y}`}
              />
            ))}
          </g>

          <g className="rm-cars" aria-hidden="true">
            {map.destinations
              .filter((d) => d.car)
              .map((d) => (
                <g className="rm-car" opacity="0" key={d.id}>
                  <use href={`#${p}-car`} />
                  <animateMotion
                    dur={`${d.car!.dur}s`}
                    begin={`${d.car!.begin}s`}
                    repeatCount="indefinite"
                    rotate="auto"
                    keyPoints="0;1;1"
                    keyTimes="0;0.82;1"
                    calcMode="linear"
                  >
                    <mpath href={`#${p}-r-${d.id}`} />
                  </animateMotion>
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0;0"
                    keyTimes="0;0.06;0.78;0.86;1"
                    dur={`${d.car!.dur}s`}
                    begin={`${d.car!.begin}s`}
                    repeatCount="indefinite"
                  />
                </g>
              ))}
          </g>

          <g className="rm-pins">
            {map.destinations.map((d) => (
              <Pin key={d.id} kind={d.kind} x={d.pin.x} y={d.pin.y} />
            ))}
          </g>

          <g className="rm-labels">
            {map.destinations.map((d) => (
              <g key={d.id}>
                <text x={d.label.x} y={d.label.y} textAnchor={d.label.anchor} className="rm-name">
                  {d.name[lang]}
                </text>
                <text x={d.label.x} y={d.label.y + 20} textAnchor={d.label.anchor} className="rm-sub">
                  {`${d.km} km · ${d.time[lang]}`}
                </text>
              </g>
            ))}
          </g>

          <g className="rm-hub" transform={`translate(${hub.x} ${hub.y})`} aria-hidden="true">
            <circle r="30" className="rm-hub-halo" />
            <circle r="21" className="rm-hub-core" />
            {map.backdrop === 'venice' ? (
              // An arched bridge: Venice's hub is where the road meets the bridges.
              <path className="rm-dome" d="M-14 7 V3 C-9 -7 9 -7 14 3 V7 H9 V5 C6 -1 -6 -1 -9 5 V7 Z" />
            ) : (
              <path className="rm-dome" d="M-11 7 H11 V4 H9 C9 -4 4 -9 0 -10 C-4 -9 -9 -4 -9 4 H-11 Z M-2 -10 H2 V-14 H-2 Z" />
            )}
          </g>
          <text x={hub.x} y={hub.y + 62} textAnchor="middle" className="rm-hub-lbl">
            {hub.name[lang]}
          </text>

          <g className="rm-compass" transform={`translate(${map.viewBox.w - 70} 70)`} aria-hidden="true">
            <circle r="26" className="rm-cmp-ring" />
            <path d="M0 -20 L6 0 L0 -4 L-6 0 Z" className="rm-cmp-n" />
            <path d="M0 20 L6 0 L0 4 L-6 0 Z" className="rm-cmp-s" />
            <text y="-30" textAnchor="middle" className="rm-cmp-t">
              N
            </text>
          </g>
        </svg>
      </div>
      <p className="rm-swipe" aria-hidden="true">
        {`${ui.swipe} ↔`}
      </p>
      <figcaption className="rm-legend">
        <span>
          <i className="rm-lg-route" aria-hidden="true" />
          {ui.legendRoute}
        </span>
        <span>
          <i className="rm-lg-car" aria-hidden="true" />
          {ui.legendCar}
        </span>
        <span>
          <i className="rm-lg-pin" aria-hidden="true" />
          {ui.legendPin}
        </span>
      </figcaption>
      <RouteMapScript />
    </figure>
  );
}

/** The rides as a list, shortest first. */
export function RouteMapList({ map, lang }: { map: RouteMapData; lang: Lang }) {
  const ui = routeMapUi[lang];
  const headingId = `${map.idPrefix}-routes-list`;
  const sorted = [...map.destinations].sort((a, b) => a.km - b.km);
  return (
    <aside className="rm-list" aria-labelledby={headingId}>
      <h3 id={headingId}>{ui.listHeading.replace('{hub}', map.hub.name[lang])}</h3>
      <ol>
        {sorted.map((d) => (
          <li key={d.id}>
            <i className={`rm-k rm-k--${d.kind}`} aria-hidden="true" />
            <div>
              <p className="rm-rn">{d.name[lang]}</p>
              <p className="rm-rt">{ui.tags[d.kind]}</p>
            </div>
            <p className="rm-rm">
              {`${d.km} km`}
              <br />
              {d.time[lang]}
            </p>
          </li>
        ))}
      </ol>
    </aside>
  );
}
