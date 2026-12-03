'use client';

/**
 * Prev/next buttons (and optional dots) for every [data-carousel] on the page.
 *
 * The track itself is a native horizontal scroller with scroll snapping, so
 * swiping, trackpads and keyboard (Tab moves card to card and scrolls each
 * into view) work with no JavaScript at all. This adds the two buttons: each
 * pages by the number of whole cards in view, and is disabled at its end.
 *
 * Dots: if the carousel holds a [data-carousel-dots] element, it gets one
 * button per page of cards (rebuilt when the number in view changes). The
 * attribute's value is the dot's label, with {n} and {total}.
 *
 * Several sections on one page may each render this component; a carousel
 * already set up is skipped, so buttons never page twice per click.
 */
import { useEffect } from 'react';

export default function CarouselScript() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cleanups: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
      if (root.dataset.carouselReady) return;
      const track = root.querySelector<HTMLElement>('[data-carousel-track]');
      const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
      const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
      if (!track || !prev || !next) return;
      root.dataset.carouselReady = 'true';
      const dotsBox = root.querySelector<HTMLElement>('[data-carousel-dots]');
      const behavior = (): ScrollBehavior => (reduce.matches ? 'auto' : 'smooth');

      const metrics = () => {
        const first = track.firstElementChild as HTMLElement | null;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        if (!first) return { step: track.clientWidth, perView: 1 };
        const card = first.getBoundingClientRect().width + gap;
        const perView = Math.max(1, Math.floor((track.clientWidth + gap) / card));
        return { step: card * perView, perView };
      };

      let dots: HTMLButtonElement[] = [];
      const buildDots = () => {
        if (!dotsBox) return;
        const { perView } = metrics();
        const total = Math.ceil(track.children.length / perView);
        if (dots.length === total) return;
        dotsBox.replaceChildren();
        dots = [];
        if (total < 2) return;
        const label = dotsBox.dataset.carouselDots || '{n} / {total}';
        for (let i = 0; i < total; i++) {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'carousel__dot';
          dot.setAttribute('aria-label', label.replace('{n}', String(i + 1)).replace('{total}', String(total)));
          dot.addEventListener('click', () => {
            const max = track.scrollWidth - track.clientWidth;
            track.scrollTo({ left: Math.min(i * metrics().step, max), behavior: behavior() });
          });
          dotsBox.appendChild(dot);
          dots.push(dot);
        }
      };

      const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        prev.disabled = track.scrollLeft <= 1;
        next.disabled = track.scrollLeft >= max - 1;
        if (dots.length) {
          const { step } = metrics();
          const at = track.scrollLeft >= max - 1 ? dots.length - 1 : Math.round(track.scrollLeft / step);
          dots.forEach((d, i) => d.setAttribute('aria-current', i === at ? 'true' : 'false'));
        }
      };

      const go = (dir: 1 | -1) => () => track.scrollBy({ left: dir * metrics().step, behavior: behavior() });
      const onPrev = go(-1);
      const onNext = go(1);
      const onResize = () => {
        buildDots();
        update();
      };
      prev.addEventListener('click', onPrev);
      next.addEventListener('click', onNext);
      track.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', onResize);
      // The cards' widths settle after styles and fonts load: recount then too.
      const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(onResize) : null;
      observer?.observe(track);
      onResize();

      cleanups.push(() => {
        prev.removeEventListener('click', onPrev);
        next.removeEventListener('click', onNext);
        track.removeEventListener('scroll', update);
        window.removeEventListener('resize', onResize);
        observer?.disconnect();
        delete root.dataset.carouselReady;
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
