import type { IconName } from './icons';

export type Lang = 'en' | 'it';
export const LANGS: Lang[] = ['en', 'it'];

/** The language whose URL is advertised as hreflang="x-default". */
export const X_DEFAULT_LANG: Lang = 'en';

/** Stable page identity -> localised path, per language. */
export const routes = {
  home: { en: '/en/', it: '/it/' },
  locations: { en: '/en/locations/', it: '/it/localita/' },
  blog: { en: '/en/blog/', it: '/it/blog/' },
  about: { en: '/en/about/', it: '/it/chi-siamo/' },
  contact: { en: '/en/contact/', it: '/it/contatti/' },
  /** The quote form's own page (moved off the contact page, 25 Nov 2026). */
  quote: { en: '/en/get-a-quote/', it: '/it/preventivo/' },
  notFound: { en: '/en/404/', it: '/it/404/' },
} as const;

export type RouteKey = keyof typeof routes;

/** html lang + og:locale values. */
export const htmlLang: Record<Lang, string> = { en: 'en', it: 'it' };
export const ogLocale: Record<Lang, string> = { en: 'en_GB', it: 'it_IT' };

export const langNames: Record<Lang, string> = { en: 'English', it: 'Italiano' };

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'it' : 'en';
}

/** UI chrome strings. Page copy lives in src/data/content.ts, not here. */
export const ui = {
  en: {
    skipToContent: 'Skip to main content',
    mainNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    locations: 'Locations',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
    getQuote: 'Get a quote',
    /** Short email action: utility bar, hero, CTA band, sticky bar. */
    emailUs: 'Email us',
    menu: 'Menu',
    closeMenu: 'Close',
    quote: 'Get a quote',
    switchLanguage: 'Switch language',
    viewInItalian: 'Leggete in italiano',
    footerLegal: 'All rights reserved.',
    /** Labels for the two addresses (footer, contact page). */
    generalEnquiries: 'General enquiries',
    bookings: 'Bookings',
    quickLinks: 'Quick links',
    getInTouch: 'Get in touch',
    mobileActions: 'Quick actions',
    /**
     * Lockup tagline under the wordmark. The concept reads
     * "Taxi · NCC · Transfers", but NCC is a licence category and the brief
     * rules out licence claims, so this is the neutral equivalent.
     */
    lockupTag: 'Private transfers · Italia',
    /** Utility bar, on every page. The service runs 24/7. */
    utilityNote: '24/7 airport, city and coast transfers across Italy',
  },
  it: {
    skipToContent: 'Vai al contenuto principale',
    mainNav: 'Navigazione principale',
    breadcrumb: 'Percorso di navigazione',
    home: 'Home',
    locations: 'Località',
    blog: 'Blog',
    about: 'Chi siamo',
    contact: 'Contatti',
    getQuote: 'Richiedete un preventivo',
    emailUs: 'Scriveteci',
    menu: 'Menu',
    closeMenu: 'Chiudi',
    quote: 'Preventivo',
    switchLanguage: 'Cambia lingua',
    viewInItalian: 'Read in English',
    footerLegal: 'Tutti i diritti riservati.',
    generalEnquiries: 'Informazioni generali',
    bookings: 'Prenotazioni',
    quickLinks: 'Link utili',
    getInTouch: 'Scriveteci',
    mobileActions: 'Azioni rapide',
    lockupTag: 'Transfer privati · Italia',
    utilityNote: 'Transfer 24 ore su 24 per aeroporti, città e costa in tutta Italia',
  },
} as const;

/**
 * Keys that appear in the header/footer nav. Narrower than RouteKey on
 * purpose: `notFound` is a real route but has no nav label, and typing this as
 * RouteKey[] would let a label-less key reach `ui[lang][key]`.
 */
export type NavKey = Extract<RouteKey, 'home' | 'locations' | 'blog' | 'about' | 'contact'>;

export const navOrder: NavKey[] = ['home', 'locations', 'blog', 'about', 'contact'];

/** The icon beside each label in the header's pill nav. */
export const navIcons: Record<NavKey, IconName> = {
  home: 'home',
  locations: 'map-pin',
  blog: 'book-open',
  about: 'users',
  contact: 'mail',
};
