'use client';

/**
 * Behaviour for the route maps (sections/RouteMap.tsx). Both are progressive
 * enhancements: without this script the map is still complete.
 *
 * - On phones the map is wider than its scroller: start scrolled so the hub
 *   city is in view (data-scroll-start, a share of the overflow).
 * - prefers-reduced-motion: pause the SVG animations part-way, so the cars
 *   stay visible on their routes instead of moving (CSS stops the rest).
 */
import { useEffect } from 'react';

export default function RouteMapScript() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.querySelectorAll<HTMLElement>('[data-route-map]').forEach((figure) => {
      const scroller = figure.querySelector<HTMLElement>('[data-route-map-scroller]');
      const start = Number(figure.dataset.scrollStart ?? '0.5');
      if (scroller && scroller.scrollWidth > scroller.clientWidth && scroller.scrollLeft === 0) {
        scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) * start;
      }
      const svg = figure.querySelector<SVGSVGElement>('svg');
      if (svg && reduce.matches && typeof svg.pauseAnimations === 'function') {
        svg.setCurrentTime(3.2);
        svg.pauseAnimations();
      }
    });
  }, []);

  return null;
}
