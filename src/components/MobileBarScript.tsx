'use client';

/**
 * Phones only (below 48rem), on the homepage and the location pages: the
 * sticky action bar stays out of the way until the hero has scrolled past,
 * and steps aside again while the footer or a quote form is on screen
 * (owner brief, 25 Dec 2026). It sets data-bar="hidden" on .mobile-bar; CSS
 * slides it. Without script, or on wider screens, the bar simply stays.
 */
import { useEffect } from 'react';

export default function MobileBarScript() {
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.mobile-bar');
    if (!bar || !('IntersectionObserver' in window)) return;
    const phone = window.matchMedia('(max-width: 47.99rem)');

    // The hero is the first section of the page; then the forms and footer.
    const hero = document.querySelector('main section');
    const blockers = [hero, ...document.querySelectorAll('#instant-quote, #quote-form, .site-footer, footer')].filter(
      (el, i, all): el is Element => !!el && all.indexOf(el) === i
    );
    const onScreen = new Set<Element>();

    const update = () => {
      if (phone.matches && onScreen.size > 0) bar.dataset.bar = 'hidden';
      else delete bar.dataset.bar;
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
        update();
      },
      { threshold: 0 }
    );
    blockers.forEach((el) => io.observe(el));
    phone.addEventListener('change', update);
    return () => {
      io.disconnect();
      phone.removeEventListener('change', update);
      delete bar.dataset.bar;
    };
  }, []);

  return null;
}
