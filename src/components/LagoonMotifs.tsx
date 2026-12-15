/**
 * Small decorative pieces drawn for the Venice page, reusable elsewhere later
 * (owner plan, 15 Dec 2026: build them as components, use them on Venice
 * only for now). Styles: components.css, "Venice page", motifs.
 *
 * - WaveEdge: a soft wave instead of a straight cut between two sections.
 *   Its colour is the section it belongs to (currentColor, set by a class).
 * - TideEyebrow: the eyebrow label with a thin dotted "tide line" under it
 *   that drifts slowly (static under prefers-reduced-motion). The tricolore
 *   rule stays once per page, in the hero.
 * - GlassPanel: a translucent Bianco panel with a backdrop blur, for text
 *   laid over a photo.
 * The ticket cards with perforated edges are CSS only (.ticket).
 */
import type { ReactNode } from 'react';

export function WaveEdge({ className }: { className?: string }) {
  return (
    <svg
      className={['wave-edge', className].filter(Boolean).join(' ')}
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 30 C 180 6 360 6 540 26 C 720 46 900 50 1080 30 C 1230 14 1340 12 1440 22 V56 H0 Z" />
    </svg>
  );
}

export function TideEyebrow({ text }: { text: string }) {
  return (
    <p className="eyebrow tide">
      <span className="label">{text}</span>
      <span className="tide__line" aria-hidden="true" />
    </p>
  );
}

export function GlassPanel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={['glass', className].filter(Boolean).join(' ')}>{children}</div>;
}
