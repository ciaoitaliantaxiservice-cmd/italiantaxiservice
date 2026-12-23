'use client';

/**
 * Behaviour for the homepage's instant-quote card (InstantQuote.tsx).
 *
 * - Trip type: "By the hour" swaps the destination for an hours select;
 *   "Return" shows the return date field under "Add details".
 * - Step 1 → step 2: "Get instant quote" checks the route fields, then opens
 *   step 2 in place (height animation), writes a one-line recap with an
 *   "Edit" button, and moves focus to the first new field.
 * - Validation: native constraints do the checking; this adds the per-field
 *   messages, an error summary and focus management.
 * - Sending: one row into Supabase quote_requests with the public key, the
 *   same insert the other quote forms make (see QuoteFormScript.tsx).
 * - Prefill: any a[data-iq-prefill] on the page (route cards, service
 *   cards, fleet "Book" buttons) fills the form and scrolls to it instead of
 *   following its link. A link to #instant-quote focuses the first field.
 * - The phone action bar is hidden while the card is on screen
 *   (body[data-iq-visible]).
 */
import { useEffect } from 'react';

type Field = HTMLInputElement | HTMLSelectElement;

const SERVICE: Record<string, string> = {
  oneway: 'One-way transfer',
  return: 'Return transfer',
  hourly: 'Private driver by the hour',
};

export default function InstantQuoteScript() {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('[data-iq]');
    if (!form) return;
    const $ = <T extends Element>(sel: string) => form.querySelector<T>(sel);

    const step1 = $<HTMLElement>('[data-iq-step1]')!;
    const step2 = $<HTMLElement>('[data-iq-step2]')!;
    const next = $<HTMLButtonElement>('[data-iq-next]')!;
    const recapBox = $<HTMLElement>('[data-iq-recap-box]')!;
    const recap = $<HTMLElement>('[data-iq-recap]')!;
    const toField = $<HTMLElement>('[data-iq-to]')!;
    const hoursField = $<HTMLElement>('[data-iq-hours]')!;
    const returnField = $<HTMLElement>('[data-iq-return-field]')!;
    const errors = $<HTMLElement>('[data-iq-errors]')!;
    const done = $<HTMLElement>('[data-iq-done]')!;
    const failed = $<HTMLElement>('[data-iq-failed]')!;
    const unconfigured = $<HTMLElement>('[data-iq-unconfigured]')!;
    const from = $<HTMLInputElement>('#iq-from')!;
    const to = $<HTMLInputElement>('#iq-to')!;
    const when = $<HTMLInputElement>('#iq-when')!;
    const pax = $<HTMLInputElement>('#iq-pax')!;
    const hours = $<HTMLSelectElement>('#iq-hours')!;
    const code = $<HTMLSelectElement>('#iq-code')!;
    const vehicle = $<HTMLInputElement>('[data-iq-vehicle]')!;
    const submit = $<HTMLButtonElement>('button[type="submit"]')!;
    const d = form.dataset;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(
      el: EventTarget,
      type: K | string,
      fn: (e: HTMLElementEventMap[K]) => void,
      opts?: AddEventListenerOptions
    ) => {
      el.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => el.removeEventListener(type, fn as EventListener, opts));
    };

    // ---- Date and time: local "YYYY-MM-DDTHH:MM" ---------------------------
    const pad = (n: number) => String(n).padStart(2, '0');
    const local = (t: Date) =>
      `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}T${pad(t.getHours())}:${pad(t.getMinutes())}`;
    const setLimits = () => {
      const now = new Date();
      const max = new Date(now.getTime() + 730 * 86_400_000);
      when.min = local(now);
      when.max = local(max);
    };
    setLimits();
    if (!when.value) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(10, 0, 0, 0);
      when.value = local(tomorrow);
    }

    // ---- Shorter placeholders where From/To are narrow (the desktop row) ----
    const longPh = from.placeholder;
    const fitPlaceholders = () => {
      const ph = from.clientWidth > 0 && from.clientWidth < 300 && d.placeShort ? d.placeShort : longPh;
      from.placeholder = ph;
      to.placeholder = ph;
    };
    fitPlaceholders();
    on(window, 'resize', fitPlaceholders, { passive: true });

    // ---- Phone country code from the browser language ----------------------
    try {
      const region = (navigator.languages?.[0] || navigator.language || '').split('-')[1]?.toUpperCase();
      const match = region
        ? Array.from(code.options).find((o) => (o.dataset.regions ?? '').split(' ').includes(region))
        : undefined;
      if (match) code.value = match.value;
    } catch {
      /* keep +39 */
    }

    // ---- Trip type ----------------------------------------------------------
    const trip = () => (form.elements.namedItem('trip') as RadioNodeList).value || 'oneway';
    const applyTrip = () => {
      const hourly = trip() === 'hourly';
      form.dataset.trip = trip();
      toField.hidden = hourly;
      hoursField.hidden = !hourly;
      to.required = !hourly;
      returnField.hidden = trip() !== 'return';
      if (hourly) showError(to, false);
      if (!recapBox.hidden) writeRecap();
    };
    form.querySelectorAll<HTMLInputElement>('input[name="trip"]').forEach((r) => on(r, 'change', applyTrip));

    // ---- Errors ---------------------------------------------------------------
    const messageFor = (el: Element) => form.querySelector<HTMLElement>(`[data-error-for="${el.id}"]`);
    function showError(el: Field, show: boolean) {
      el.setAttribute('aria-invalid', show ? 'true' : 'false');
      const msg = messageFor(el);
      if (msg) msg.dataset.visible = show ? 'true' : 'false';
    }
    const check = (fields: Field[]) => {
      setLimits();
      // A field that does not apply to the trip type is not `required`
      // (applyTrip), so it always passes.
      const bad = fields.filter((el) => !el.checkValidity());
      fields.forEach((el) => showError(el, bad.includes(el)));
      return bad;
    };
    const listErrors = (bad: Field[]) => {
      const list = errors.querySelector('ul')!;
      list.replaceChildren();
      bad.forEach((el) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${el.id}`;
        a.textContent = messageFor(el)?.textContent ?? el.id;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          el.focus();
        });
        li.appendChild(a);
        list.appendChild(li);
      });
      errors.hidden = bad.length === 0;
    };
    const required = (box: HTMLElement) => Array.from(box.querySelectorAll<Field>('input[required], select[required]'));
    form.querySelectorAll<Field>('input[required], select[required]').forEach((el) => {
      const clear = () => {
        if (el.getAttribute('aria-invalid') === 'true' && el.checkValidity()) showError(el, false);
      };
      on(el, 'input', clear);
      on(el, 'change', clear);
    });

    // ---- Steps ------------------------------------------------------------------
    const fmtWhen = () => {
      if (!when.value) return '';
      const t = new Date(when.value);
      try {
        return new Intl.DateTimeFormat(d.lang === 'it' ? 'it-IT' : 'en-GB', {
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }).format(t);
      } catch {
        return when.value.replace('T', ' ');
      }
    };
    const routeText = () =>
      trip() === 'hourly'
        ? `${from.value.trim()} · ${(d.hours ?? '{n}').replace('{n}', hours.value)}`
        : `${from.value.trim()} → ${to.value.trim()}`;
    function writeRecap() {
      const n = Number(pax.value) || 1;
      const people = n === 1 ? d.passenger : (d.passengers ?? '{n}').replace('{n}', String(n));
      recap.textContent = [routeText(), trip() === 'return' ? d.return : '', fmtWhen(), people]
        .filter(Boolean)
        .join(' · ');
    }

    const animateHeight = (el: HTMLElement, open: boolean) => {
      if (reduce.matches || !el.animate) return;
      const h = el.scrollHeight;
      el.animate(
        open
          ? [
              { height: '0px', opacity: 0 },
              { height: `${h}px`, opacity: 1 },
            ]
          : [
              { height: `${h}px`, opacity: 1 },
              { height: '0px', opacity: 0 },
            ],
        { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
      );
    };

    const openStep2 = (focus: boolean) => {
      writeRecap();
      recapBox.hidden = false;
      step1.hidden = true;
      next.hidden = true;
      step2.hidden = false;
      form.dataset.step = '2';
      animateHeight(step2, true);
      if (focus) $<HTMLInputElement>('#iq-name')?.focus();
    };
    const openStep1 = () => {
      step1.hidden = false;
      next.hidden = false;
      step2.hidden = true;
      recapBox.hidden = true;
      form.dataset.step = '1';
      animateHeight(step1, true);
      from.focus();
    };

    // Script is running: the card becomes two steps.
    next.hidden = false;
    step2.hidden = true;
    form.dataset.step = '1';
    applyTrip();

    on(next, 'click', () => {
      const bad = check(required(step1));
      listErrors([]);
      if (bad.length) {
        bad[0].focus();
        return;
      }
      openStep2(true);
    });
    on($<HTMLButtonElement>('[data-iq-edit]')!, 'click', openStep1);

    // Enter in a step-1 field means "next", not "send".
    on(step1, 'keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') {
        e.preventDefault();
        next.click();
      }
    });

    // ---- Swap and passenger stepper --------------------------------------------
    on($<HTMLButtonElement>('[data-iq-swap]')!, 'click', () => {
      if (trip() === 'hourly') return;
      [from.value, to.value] = [to.value, from.value];
    });
    form.querySelectorAll<HTMLButtonElement>('[data-iq-step]').forEach((b) =>
      on(b, 'click', () => {
        const n = Math.min(16, Math.max(1, (Number(pax.value) || 1) + Number(b.dataset.iqStep)));
        pax.value = String(n);
      })
    );

    // ---- Prefill from links elsewhere on the page ---------------------------------
    const goToForm = (focusEl: HTMLElement | null) => {
      form.scrollIntoView({
        behavior: reduce.matches ? 'auto' : 'smooth',
        block: 'center',
      });
      focusEl?.focus({ preventScroll: true });
    };
    on(document, 'click', (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[data-iq-prefill], a[href="#instant-quote"]'
      );
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const p = link.dataset;
      if (p.trip) {
        const radio = form.querySelector<HTMLInputElement>(`input[name="trip"][value="${p.trip}"]`);
        if (radio) radio.checked = true;
        applyTrip();
      }
      if (p.from) from.value = p.from;
      if (p.to && trip() !== 'hourly') to.value = p.to;
      if (p.vehicle !== undefined) vehicle.value = p.vehicle;
      if (p.pax) pax.value = p.pax;
      if (!done.hidden) return goToForm(null);
      if (form.dataset.step === '2' && (p.from || p.to)) openStep1();
      const first = !from.value
        ? from
        : trip() !== 'hourly' && !to.value
          ? to
          : form.dataset.step === '2'
            ? $<HTMLInputElement>('#iq-name')
            : next;
      goToForm(first);
    });

    // ---- Phone bar: hidden while the card is on screen -----------------------------
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) document.body.dataset.iqVisible = '';
        else delete document.body.dataset.iqVisible;
      });
      io.observe(form);
      cleanups.push(() => {
        io.disconnect();
        delete document.body.dataset.iqVisible;
      });
    }

    // ---- Send -----------------------------------------------------------------------
    const payload = () => {
      const data = new FormData(form);
      const text = (name: string) => String(data.get(name) ?? '').trim();
      const opt = (name: string) => text(name) || null;
      const int = (name: string) => {
        const n = Number.parseInt(text(name), 10);
        return Number.isFinite(n) ? n : null;
      };
      const kind = trip();
      const [date, time] = text('when').split('T');
      const back = text('return_when');
      return {
        name: text('name'),
        email: text('email'),
        phone: `${text('code')} ${text('phone')}`.trim(),
        service: SERVICE[kind],
        pickup: text('pickup'),
        dropoff:
          kind === 'hourly' ? `By the hour: ${text('hours')} hours (route agreed with the driver)` : text('dropoff'),
        travel_date: date,
        travel_time: time || null,
        passengers: int('passengers'),
        luggage: int('luggage'),
        ...(opt('vehicle') ? { vehicle: opt('vehicle') } : {}),
        ...(kind === 'return' ? { return_trip: true } : {}),
        flight: opt('flight'),
        notes: [
          `Source: home-instant-quote (${kind})`,
          kind === 'return' && back ? `Return: ${back.replace('T', ' ')}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
        consent: data.get('consent') === 'yes',
        language: text('language'),
        form_type: 'booking',
        honeypot: opt('_company'),
        page: location.pathname,
      };
    };

    let sending = false;
    const onSubmit = async (e: SubmitEvent) => {
      e.preventDefault();
      if (sending) return;
      const bad1 = check(required(step1));
      if (bad1.length) {
        if (form.dataset.step === '2') openStep1();
        listErrors(bad1);
        bad1[0].focus();
        return;
      }
      const bad2 = check(required(step2));
      if (bad2.length) {
        listErrors(bad2);
        errors.focus();
        return;
      }
      listErrors([]);
      failed.hidden = true;
      if (!d.endpoint || !d.key) {
        unconfigured.hidden = false;
        return;
      }
      sending = true;
      form.setAttribute('aria-busy', 'true');
      submit.disabled = true;
      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          apikey: d.key,
          Prefer: 'return=minimal',
        };
        if (d.key.startsWith('eyJ')) headers.Authorization = `Bearer ${d.key}`;
        const body = payload();
        const res = await fetch(d.endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error(`Supabase ${res.status}`);
        const first = body.name.split(/\s+/)[0] || body.name;
        const text = (d.success ?? '').replace('{name}', first).replace('{route}', routeText());
        done.querySelector('[data-iq-done-text]')!.textContent = text;
        form.dataset.step = 'done';
        step1.hidden = true;
        step2.hidden = true;
        next.hidden = true;
        form.querySelector<HTMLElement>('.hp-seg')!.hidden = true;
        done.hidden = false;
        done.focus();
      } catch {
        failed.hidden = false;
      } finally {
        sending = false;
        form.removeAttribute('aria-busy');
        submit.disabled = false;
      }
    };
    on(form, 'submit', onSubmit);

    // Hand-over from the inline guard: a submit pressed before now is sent now.
    const w = window as Window & { __iqReady?: boolean; __iqQueued?: boolean };
    w.__iqReady = true;
    if (w.__iqQueued) {
      w.__iqQueued = false;
      form.requestSubmit();
    }

    return () => {
      w.__iqReady = false;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
