'use client';

/**
 * Progressive enhancement shared by the Naples and Amalfi Coast pages (any
 * root marked [data-city-page]). Everything it touches is complete in the
 * server HTML, so the pages read the same without it.
 *
 * - Reveal: [data-reveal] blocks fade and rise once as they enter the view.
 *   Armed only when motion is allowed (the root gets data-motion="on"), so
 *   without script or under prefers-reduced-motion nothing is ever hidden.
 * - This month: inside [data-months], every element with data-month="<0-11>"
 *   for the current month (Italy's time zone) gets .is-now; HTML items also
 *   get aria-current="date", and their [data-now] badge is shown. Elements
 *   marked data-month-now="<0-11>" (hidden in the HTML) are shown for the
 *   current month only. A horizontal scroller brings the month into view.
 * - Two-step form ([data-steps], the Amalfi Coast booking form): step 2
 *   ([data-step-panel="2"]) is hidden and a "Next" button
 *   ([data-step-next], hidden in the HTML) appears. "Next" checks the
 *   step-1 required fields, shows their errors the way QuoteFormScript does,
 *   and only then opens step 2. Without script both steps show as one form.
 */
import { useEffect } from 'react';

function currentMonth(): number {
  try {
    return Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', month: 'numeric' }).format(new Date())) - 1;
  } catch {
    return new Date().getMonth();
  }
}

export default function CityPageScript() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-city-page]');
    if (!root) return;
    const cleanups: (() => void)[] = [];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- Reveal ---------------------------------------------------------
    if (!reduce && 'IntersectionObserver' in window) {
      root.dataset.motion = 'on';
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
      );
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // ---- This month -----------------------------------------------------
    const month = currentMonth();
    root.querySelectorAll<HTMLElement>('[data-months]').forEach((box) => {
      box.querySelectorAll<Element>(`[data-month="${month}"]`).forEach((el) => {
        el.classList.add('is-now');
        if (el instanceof HTMLElement) {
          el.setAttribute('aria-current', 'date');
          el.querySelector<HTMLElement>('[data-now]')?.removeAttribute('hidden');
        }
      });
      box.querySelectorAll<HTMLElement>(`[data-month-now="${month}"]`).forEach((el) => el.removeAttribute('hidden'));
      box.querySelectorAll<HTMLElement>('[data-month-default]').forEach((el) => (el.hidden = true));
      // Bring the month into view inside a horizontal scroller, never the page.
      const scroller = box.querySelector<HTMLElement>('[data-month-scroller]');
      const item = scroller?.querySelector<HTMLElement>(`[data-month="${month}"]`);
      if (scroller && item) {
        scroller.scrollLeft = Math.max(0, item.offsetLeft - (scroller.clientWidth - item.offsetWidth) / 2);
      }
    });

    // ---- Two-step form --------------------------------------------------
    root.querySelectorAll<HTMLElement>('[data-steps]').forEach((box) => {
      const form = box.closest('form') ?? box;
      const step1 = box.querySelector<HTMLElement>('[data-step-panel="1"]');
      const step2 = box.querySelector<HTMLElement>('[data-step-panel="2"]');
      const next = box.querySelector<HTMLButtonElement>('[data-step-next]');
      if (!step1 || !step2 || !next) return;
      step2.hidden = true;
      next.hidden = false;
      box.dataset.steps = 'on';
      box.querySelectorAll<HTMLElement>('[data-step-dot]').forEach((d) =>
        d.classList.toggle('is-on', d.dataset.stepDot === '1')
      );

      const onNext = () => {
        const controls = Array.from(
          step1.querySelectorAll<HTMLInputElement>('input[required], select[required], textarea[required]')
        );
        const invalid = controls.filter((el) => !el.checkValidity());
        controls.forEach((el) => {
          const bad = invalid.includes(el);
          el.setAttribute('aria-invalid', bad ? 'true' : 'false');
          const msg = form.querySelector<HTMLElement>(`[data-error-for="${el.id}"]`);
          if (msg) msg.dataset.visible = bad ? 'true' : 'false';
        });
        if (invalid.length > 0) {
          invalid[0].focus();
          return;
        }
        step2.hidden = false;
        next.hidden = true;
        box.querySelectorAll<HTMLElement>('[data-step-dot]').forEach((d) => d.classList.add('is-on'));
        step2.querySelector<HTMLElement>('[data-step-title]')?.focus();
      };
      next.addEventListener('click', onNext);
      cleanups.push(() => next.removeEventListener('click', onNext));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
