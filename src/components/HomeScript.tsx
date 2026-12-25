'use client';

/**
 * Progressive enhancement for the homepage (root: [data-home]). Everything
 * it touches is complete in the server HTML, so the page reads the same
 * without it.
 *
 * - Reveal: [data-reveal] blocks fade up 16px once as they enter the view;
 *   a block's --i (set in the markup) staggers it by 60ms. Armed only when
 *   motion is allowed (the root gets data-motion="on"), so without script
 *   or under prefers-reduced-motion nothing is ever hidden. The same .is-in
 *   class starts the steps band's route line and the map's pins.
 * - Count-up: a [data-count] number counts up from 0 when it comes into
 *   view (over data-ms, default 1200ms). Only real numbers are marked.
 */
import { useEffect } from 'react';

export default function HomeScript() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-home]');
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    root.dataset.motion = 'on';
    const count = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const ms = Number(el.dataset.ms) || 1200;
      if (!Number.isFinite(target)) return;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / ms);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add('is-in');
          el.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
