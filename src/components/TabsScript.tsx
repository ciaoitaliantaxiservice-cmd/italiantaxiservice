'use client';

/**
 * Tabs for any server-rendered [data-tabs] block (WAI-ARIA tabs pattern,
 * automatic activation, arrow keys / Home / End).
 *
 * Without this script every panel is visible, one under the other, each with
 * its own heading, so no content depends on JavaScript (playbook §6.3). The
 * script switches the block to tab mode (data-tabs="on"): the tab list shows
 * and only the selected panel stays visible.
 */
import { useEffect } from 'react';

export default function TabsScript() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
      const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
      const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') ?? ''));
      if (tabs.length === 0 || panels.some((p) => !p)) return;

      const select = (i: number, focus: boolean) => {
        tabs.forEach((t, k) => {
          const on = k === i;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          panels[k]!.hidden = !on;
        });
        if (focus) tabs[i].focus();
      };

      const onClick = (e: Event) => select(tabs.indexOf(e.currentTarget as HTMLButtonElement), false);
      const onKey = (e: KeyboardEvent) => {
        const i = tabs.indexOf(e.currentTarget as HTMLButtonElement);
        let to = -1;
        if (e.key === 'ArrowRight') to = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') to = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') to = 0;
        else if (e.key === 'End') to = tabs.length - 1;
        if (to < 0) return;
        e.preventDefault();
        select(to, true);
      };

      tabs.forEach((t) => {
        t.addEventListener('click', onClick);
        t.addEventListener('keydown', onKey);
      });
      root.dataset.tabs = 'on';
      select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')), false);

      // A link to a panel (or to something inside one), e.g. #positano on
      // the Amalfi Coast town strip, selects that panel's tab first.
      const fromHash = () => {
        const id = decodeURIComponent(location.hash.slice(1));
        const target = id ? document.getElementById(id) : null;
        const i = target ? panels.findIndex((p) => p!.contains(target)) : -1;
        if (i >= 0) {
          select(i, false);
          target!.scrollIntoView();
        }
      };
      fromHash();
      window.addEventListener('hashchange', fromHash);

      cleanups.push(() => {
        window.removeEventListener('hashchange', fromHash);
        tabs.forEach((t) => {
          t.removeEventListener('click', onClick);
          t.removeEventListener('keydown', onKey);
        });
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
