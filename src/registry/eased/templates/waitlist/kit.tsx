"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { enter, reducedFade, stagger, useSafeReducedMotion } from "../../lib/motion";
import { BaseProvider } from "../_shared/base";
import { brand } from "./content";
import { LineProvider, RESTORE_SCRIPT } from "./line";

/**
 * The pieces every section of the waitlist shares: the token set and the page root, the
 * column, the label, the entrances, the mark and the page opening.
 */

/* ---------- Tokens -------------------------------------------------------------------- */

const LIGHT = `
  --eased-bg: oklch(98.4% 0.008 60);
  --eased-surface: oklch(100% 0 0);
  --eased-surface-raised: oklch(100% 0 0);
  --eased-surface-sunken: oklch(95.8% 0.012 55);
  --eased-surface-hover: oklch(94.6% 0.014 55);
  --eased-surface-active: oklch(91.8% 0.018 50);
  --eased-line-subtle: oklch(91% 0.012 55);
  --eased-line: oklch(86% 0.016 50);
  --eased-line-strong: oklch(72% 0.02 45);
  --eased-text: oklch(20% 0.035 35);
  --eased-text-secondary: oklch(38% 0.03 35);
  --eased-text-muted: oklch(48% 0.025 38);
  --eased-brand: oklch(55% 0.205 33);
  --eased-brand-hover: oklch(51% 0.2 32);
  --eased-brand-active: oklch(47% 0.19 31);
  --eased-brand-subtle: oklch(55% 0.205 33 / 0.1);
  --eased-brand-line: oklch(55% 0.205 33 / 0.5);
  --eased-brand-text: oklch(50% 0.19 33);
  --eased-text-on-brand: oklch(99% 0.005 60);
  --eased-danger: oklch(50% 0.2 15);
  --eased-danger-text: oklch(46% 0.19 15);
  --eased-danger-subtle: oklch(50% 0.2 15 / 0.1);
  --eased-success-text: oklch(45% 0.12 155);
  --eased-success-subtle: oklch(62% 0.15 155 / 0.14);
  --eased-ring: oklch(55% 0.205 33 / 0.6);
  --eased-ring-soft: oklch(55% 0.205 33 / 0.18);
  --eased-shadow-tint: 25% 0.05 35;
`;

const DARK = `
  --eased-bg: oklch(16% 0.018 40);
  --eased-surface: oklch(19.5% 0.02 40);
  --eased-surface-raised: oklch(22.5% 0.022 40);
  --eased-surface-sunken: oklch(13.5% 0.016 40);
  --eased-surface-hover: oklch(24% 0.024 40);
  --eased-surface-active: oklch(27.5% 0.026 40);
  --eased-line-subtle: oklch(26% 0.022 40);
  --eased-line: oklch(32% 0.024 40);
  --eased-line-strong: oklch(43% 0.026 40);
  --eased-text: oklch(96.5% 0.012 70);
  --eased-text-secondary: oklch(80% 0.02 60);
  --eased-text-muted: oklch(68% 0.025 55);
  --eased-brand: oklch(70% 0.17 38);
  --eased-brand-hover: oklch(74% 0.15 42);
  --eased-brand-active: oklch(66% 0.17 36);
  --eased-brand-subtle: oklch(70% 0.17 38 / 0.14);
  --eased-brand-line: oklch(70% 0.17 38 / 0.55);
  --eased-brand-text: oklch(76% 0.14 42);
  --eased-text-on-brand: oklch(18% 0.04 35);
  --eased-danger: oklch(66% 0.18 15);
  --eased-danger-text: oklch(75% 0.14 15);
  --eased-danger-subtle: oklch(66% 0.18 15 / 0.16);
  --eased-success-text: oklch(80% 0.13 155);
  --eased-success-subtle: oklch(72% 0.15 155 / 0.16);
  --eased-ring: oklch(70% 0.17 38 / 0.6);
  --eased-ring-soft: oklch(70% 0.17 38 / 0.2);
  --eased-shadow-tint: 5% 0.02 40;
`;

/**
 * The field, in one hue: ink type on vermilion in light, paper type on a red-black in dark.
 * Controls on it are glass over the field, and the brand turns to the type's colour so the one
 * filled action reads. `--wl-bar` and `--wl-yours` are the week's bars and your place.
 */
const FIELD_LIGHT = `
  --wl-base: oklch(68% 0.2 37);
  --wl-bar: oklch(74% 0.16 42);
  --wl-yours: oklch(90% 0.06 70);
  --eased-bg: var(--wl-base);
  --eased-surface: oklch(100% 0 0 / 0.22);
  --eased-surface-raised: oklch(100% 0 0 / 0.3);
  --eased-surface-sunken: oklch(20% 0.05 30 / 0.08);
  --eased-surface-hover: oklch(100% 0 0 / 0.3);
  --eased-surface-active: oklch(100% 0 0 / 0.42);
  --eased-line-subtle: oklch(20% 0.05 30 / 0.16);
  --eased-line: oklch(20% 0.05 30 / 0.26);
  --eased-line-strong: oklch(20% 0.05 30 / 0.42);
  --eased-text: oklch(19% 0.05 30);
  --eased-text-secondary: oklch(19% 0.05 30 / 0.94);
  --eased-text-muted: oklch(19% 0.05 30 / 0.9);
  --eased-brand: oklch(19% 0.05 30);
  --eased-brand-hover: oklch(26% 0.06 30);
  --eased-brand-active: oklch(31% 0.07 30);
  --eased-brand-text: oklch(19% 0.05 30);
  --eased-brand-line: oklch(19% 0.05 30 / 0.5);
  --eased-brand-subtle: oklch(19% 0.05 30 / 0.1);
  --eased-text-on-brand: oklch(97% 0.012 70);
  --eased-ring: oklch(19% 0.05 30 / 0.75);
  --eased-ring-soft: oklch(19% 0.05 30 / 0.22);
`;

const FIELD_DARK = `
  --wl-base: oklch(19% 0.04 30);
  --wl-bar: oklch(25% 0.07 32);
  --wl-yours: oklch(49% 0.185 32);
  --eased-surface: oklch(100% 0 0 / 0.08);
  --eased-surface-raised: oklch(100% 0 0 / 0.12);
  --eased-surface-sunken: oklch(0% 0 0 / 0.2);
  --eased-surface-hover: oklch(100% 0 0 / 0.14);
  --eased-surface-active: oklch(100% 0 0 / 0.2);
  --eased-line-subtle: oklch(100% 0 0 / 0.16);
  --eased-line: oklch(100% 0 0 / 0.26);
  --eased-line-strong: oklch(100% 0 0 / 0.42);
  --eased-text: oklch(97% 0.012 70);
  --eased-text-secondary: oklch(97% 0.012 70 / 0.92);
  --eased-text-muted: oklch(97% 0.012 70 / 0.88);
  --eased-brand: oklch(97% 0.012 70);
  --eased-brand-hover: oklch(92% 0.025 60);
  --eased-brand-active: oklch(87% 0.035 55);
  --eased-brand-text: oklch(97% 0.012 70);
  --eased-brand-line: oklch(100% 0 0 / 0.55);
  --eased-brand-subtle: oklch(100% 0 0 / 0.12);
  --eased-text-on-brand: oklch(25% 0.08 30);
  --eased-ring: oklch(100% 0 0 / 0.8);
  --eased-ring-soft: oklch(100% 0 0 / 0.22);
`;

/**
 * Wendle's tokens, on its root in both themes. `[data-wl-field]` is the colour field (home and
 * the referral page open on it); `[data-wl-paper]` puts the page's own tokens back inside it,
 * for the email form, so the field and the error under it read as they do anywhere else.
 * `.wl-rise` is the first screen's entrance: CSS, so it plays before hydration and never
 * plays at all under reduced motion.
 */
const THEME = `
[data-wendle], [data-wendle] [data-wl-paper] {${LIGHT}
  --eased-radius-panel: 14px;
  --eased-radius-surface: 24px;
  --eased-radius-control: 10px;
  --eased-radius-control-sm: 8px;
  --eased-radius-control-xs: 6px;
  --wl-header: 4rem;
}
[data-theme="dark"] [data-wendle], [data-theme="dark"] [data-wendle] [data-wl-paper] {${DARK}}
[data-wendle] [data-wl-field] {${FIELD_LIGHT}}
[data-theme="dark"] [data-wendle] [data-wl-field] {${FIELD_DARK}}
@keyframes wl-rise { from { opacity: 0; transform: translateY(8px); } }
.wl-rise { animation: wl-rise 0.5s var(--eased-ease-enter) both; animation-delay: calc(var(--i, 0) * ${stagger.line}s); }
@media (prefers-reduced-motion: reduce) { .wl-rise { animation: none; } }
`;

/** The page root: the token set, the canvas and type, the mount for links and overlays, and the line. */
export function Root({ base, children }: { base: string; children: ReactNode }) {
  return (
    <div data-wendle="" className="flex min-h-dvh flex-col bg-bg font-sans text-ui text-text">
      <style href="eased-wendle-theme" precedence="default">
        {THEME}
      </style>
      <script dangerouslySetInnerHTML={{ __html: RESTORE_SCRIPT }} />
      <BaseProvider base={base}>
        <LineProvider>{children}</LineProvider>
      </BaseProvider>
    </div>
  );
}

/* ---------- Layout -------------------------------------------------------------------- */

/** The page column: the full 1440px canvas less a 16px gutter (24px from sm, 40px from xl). */
export const COLUMN = "mx-auto w-full max-w-[90rem] px-4 sm:px-6 xl:px-10";

/** Small labels over sections, in the mono, set in caps at 12px (rule 48). */
export const LABEL = "font-mono text-ui-xs uppercase tracking-caps text-text-muted";

/** Section headings: the sans at 600, tight. */
export const TITLE = "font-display text-display-4xl font-semibold tracking-display text-balance text-text sm:text-display-5xl";

/** Places as the template writes them: "#2,481". */
const PLACE = new Intl.NumberFormat("en-US");
export const formatCount = (n: number) => PLACE.format(n);
export const formatPlace = (n: number) => `#${PLACE.format(n)}`;

/**
 * Rises 8px and fades in the first time it scrolls into view, `index` lines after the first
 * (rule 89). Reduced motion only changes the start and the timing, and remounts so it never
 * keeps a start pose read before the setting was known. Below the first screen only: the
 * first screen rises with `.wl-rise`, which needs no script.
 */
export function Reveal({ index = 0, className = "", children }: { index?: number; className?: string; children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.div
      key={reduced ? "reduced" : "full"}
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduced ? reducedFade : { ...enter, duration: 0.4, delay: index * stagger.line }}
    >
      {children}
    </motion.div>
  );
}

/** A page's opening, past the home page: the label, the h1 (`#page-title`) and a lead, rising in as the first screen does. */
export function PageHead({ label, title, lead, children }: { label: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-pad-base">
      <p className={`wl-rise ${LABEL}`}>{label}</p>
      <h1 id="page-title" className="wl-rise max-w-4xl font-display text-display-5xl font-semibold tracking-display text-balance text-text [--i:1] sm:text-display-6xl">
        {title}
      </h1>
      {lead && <p className="wl-rise max-w-2xl text-ui-md text-pretty text-text-secondary [--i:2] sm:text-ui-lg">{lead}</p>}
      {children}
    </div>
  );
}

/* ---------- Mark ---------------------------------------------------------------------- */

/** Wendle's mark: a week seen side on, seven days with the fifth lifted, the one it kept free. */
export function Mark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} aria-hidden>
      {[0, 1, 2, 3, 4, 5, 6].map((d) => (
        <rect key={d} x={1 + d * 2.6} y={d === 4 ? 2.5 : 7.5} width="2" height="10" rx="1" fill="currentColor" opacity={d === 4 ? 1 : 0.62} />
      ))}
    </svg>
  );
}

/** The mark and the name, the home link's content. */
export function Wordmark({ className = "", markClassName = "size-5" }: { className?: string; markClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark className={markClassName} />
      <span className="font-semibold tracking-display">{brand.name}</span>
    </span>
  );
}
