'use client';

/**
 * Starts a "where your driver meets you" map (Venice: Piazzale Roma; Naples:
 * the port) once it comes within 300px of the viewport: only then are
 * Leaflet, its stylesheet and the OpenStreetMap tiles fetched. Until then the
 * box shows its static placeholder; if loading fails, a text fallback.
 * Same loader and tiles as the contact page's coverage map. The map node is
 * found by its `id` and carries its places as JSON in data-config.
 */
import { useEffect } from 'react';
import type * as Leaflet from 'leaflet';
import { TILE_URL, ATTRIBUTION, LEAFLET_CSS, loadCss } from './CoverageMapScript';

interface MeetPlace {
  name: string;
  lat: number;
  lng: number;
  main?: boolean;
}
interface MeetConfig {
  center: { lat: number; lng: number };
  zoom: { phone: number; wide: number };
  places: MeetPlace[];
}

async function start(node: HTMLElement) {
  const [{ default: L }] = await Promise.all([
    import('leaflet') as Promise<{ default: typeof Leaflet }>,
    loadCss(LEAFLET_CSS),
  ]);
  const cfg: MeetConfig = JSON.parse(node.dataset.config ?? '{}');
  const wide = window.matchMedia('(min-width: 48rem)').matches;

  const map = L.map(node, {
    center: [cfg.center.lat, cfg.center.lng],
    zoom: wide ? cfg.zoom.wide : cfg.zoom.phone,
    zoomSnap: 1,
    minZoom: 12,
    maxZoom: 18,
    scrollWheelZoom: false, // the page scrolls past the map, not into it
    dragging: !L.Browser.mobile, // one finger scrolls the page on phones
    zoomControl: false,
    fadeAnimation: false,
  });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(map);

  // Frame every place, whatever the box's shape.
  map.fitBounds(L.latLngBounds(cfg.places.map((p) => [p.lat, p.lng] as [number, number])), {
    padding: wide ? [48, 48] : [28, 28],
    maxZoom: 16,
  });

  for (const p of cfg.places) {
    L.marker([p.lat, p.lng], {
      title: p.name,
      keyboard: true,
      zIndexOffset: p.main ? 2000 : 1000,
      icon: L.divIcon({
        className: `cov-pin${p.main ? ' cov-pin--main' : ''}`,
        html: '<span></span>',
        iconSize: p.main ? [22, 22] : [16, 16],
      }),
    })
      .bindTooltip(p.name, { direction: 'top', offset: [0, -10], permanent: !!p.main, className: 'cov-tip' })
      .addTo(map);
  }

  node.classList.add('is-ready');
  return map;
}

export default function MeetMapScript({ id }: { id: string }) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    let map: Leaflet.Map | undefined;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start(el)
            .then((m) => {
              if (cancelled) m.remove();
              else map = m;
            })
            .catch(() => el.classList.add('is-failed'));
        }
      },
      { rootMargin: '300px' }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, [id]);

  return null;
}
