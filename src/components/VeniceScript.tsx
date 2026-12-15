'use client';

/**
 * Progressive enhancement for the Venice page (VeniceBody.tsx). Everything it
 * touches is complete in the server HTML, so the page reads the same without
 * it; this only adds motion and the two interactive filters.
 *
 * - Reveal: [data-reveal] blocks fade and rise once as they enter the view.
 *   Armed only when motion is allowed (the root gets data-motion="on"), so
 *   without script or under prefers-reduced-motion nothing is ever hidden.
 * - Count-up: [data-count] figures run from 0 to their value once, on enter.
 *   The final figure is in the HTML, and screen readers get it from a
 *   visually-hidden copy, so the animation is visual only.
 * - Weather: the visitor's current month (in Italy's time zone) is marked and
 *   scrolled into view inside the strip. Without script, no month is marked.
 * - Sights filter: the district chips ([data-filter]) are hidden in the HTML
 *   and shown here; each one shows only the cards ([data-areas]) in that
 *   district, and a polite live region says how many are shown.
 */
import { useEffect } from 'react';

export default function VeniceScript() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-venice]');
    if (!root) return;
    const cleanups: (() => void)[] = [];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- Reveal and count-up -------------------------------------------
    const counters = Array.from(root.querySelectorAll<HTMLElement>('[data-count]'));
    const runCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count ?? '0');
      const suffix = el.dataset.suffix ?? '';
      if (!target) return;
      const start = performance.now();
      const dur = 1200;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      el.textContent = `0${suffix}`;
      requestAnimationFrame(step);
    };

    if (!reduce && 'IntersectionObserver' in window) {
      root.dataset.motion = 'on';
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            el.classList.add('is-in');
            el.querySelectorAll<HTMLElement>('[data-count]').forEach(runCount);
            io.unobserve(el);
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
      );
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      counters.forEach((el) => el.closest('[data-reveal]')?.classList.add('is-in'));
    }

    // ---- Weather: mark this month --------------------------------------
    const strip = root.querySelector<HTMLElement>('[data-months]');
    if (strip) {
      let month = new Date().getMonth();
      try {
        month = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', month: 'numeric' }).format(new Date())) - 1;
      } catch {
        // keep the browser's own month
      }
      const item = strip.querySelector<HTMLElement>(`[data-month="${month}"]`);
      if (item) {
        item.classList.add('is-now');
        item.setAttribute('aria-current', 'date');
        item.querySelector<HTMLElement>('[data-now]')?.removeAttribute('hidden');
        // Bring it into view inside the strip only (never scroll the page).
        const left = item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2;
        strip.scrollLeft = Math.max(0, left);
      }
    }

    // ---- Sights filter ---------------------------------------------------
    const filterBar = root.querySelector<HTMLElement>('[data-filters]');
    if (filterBar) {
      const chips = Array.from(filterBar.querySelectorAll<HTMLButtonElement>('[data-filter]'));
      const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-areas]'));
      const status = root.querySelector<HTMLElement>('[data-filter-status]');
      const template = status?.dataset.template ?? '{n} / {total}';
      const apply = (area: string) => {
        let shown = 0;
        cards.forEach((card) => {
          const on = area === 'all' || (card.dataset.areas ?? '').split(' ').includes(area);
          card.hidden = !on;
          if (on) shown++;
        });
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === area)));
        if (status) status.textContent = template.replace('{n}', String(shown)).replace('{total}', String(cards.length));
      };
      const onClick = (e: Event) => apply((e.currentTarget as HTMLButtonElement).dataset.filter ?? 'all');
      chips.forEach((c) => c.addEventListener('click', onClick));
      filterBar.hidden = false;
      cleanups.push(() => chips.forEach((c) => c.removeEventListener('click', onClick)));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
