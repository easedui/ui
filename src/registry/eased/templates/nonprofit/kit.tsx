"use client";

import { motion } from "motion/react";
import { useId, type ReactNode } from "react";
import { enter, reducedFade, stagger, useSafeReducedMotion } from "../../lib/motion";
import { BaseProvider } from "../_shared/base";
import { brand } from "./content";
import { RESTORE_SCRIPT } from "./gift";

/**
 * The pieces every section of the nonprofit shares: the token set and the page root, the
 * column, the label and heading styles, the entrances, the mark and the page opening.
 */

/* ---------- Tokens -------------------------------------------------------------------- */

const LIGHT = `
  --eased-bg: oklch(98.2% 0.012 90);
  --eased-surface: oklch(100% 0 0);
  --eased-surface-raised: oklch(100% 0 0);
  --eased-surface-sunken: oklch(95.6% 0.014 88);
  --eased-surface-hover: oklch(94.4% 0.016 88);
  --eased-surface-active: oklch(91.8% 0.02 88);
  --eased-line-subtle: oklch(90.6% 0.014 88);
  --eased-line: oklch(85.5% 0.018 85);
  --eased-line-strong: oklch(70% 0.024 80);
  --eased-text: oklch(22% 0.05 258);
  --eased-text-secondary: oklch(37% 0.045 258);
  --eased-text-muted: oklch(47% 0.04 258);
  --eased-brand: oklch(86% 0.165 92);
  --eased-brand-hover: oklch(82.5% 0.17 89);
  --eased-brand-active: oklch(79% 0.17 86);
  --eased-brand-subtle: oklch(49% 0.19 256 / 0.1);
  --eased-brand-line: oklch(49% 0.19 256 / 0.45);
  --eased-brand-text: oklch(46% 0.19 257);
  --eased-text-on-brand: oklch(22% 0.05 258);
  --eased-danger: oklch(52% 0.2 25);
  --eased-danger-text: oklch(47% 0.19 25);
  --eased-danger-subtle: oklch(52% 0.2 25 / 0.1);
  --eased-success-text: oklch(44% 0.12 160);
  --eased-success-subtle: oklch(62% 0.14 160 / 0.14);
  --eased-ring: oklch(49% 0.19 256 / 0.6);
  --eased-ring-soft: oklch(49% 0.19 256 / 0.18);
  --eased-shadow-tint: 25% 0.06 258;
  --nf-sea: oklch(49% 0.19 256);
  --nf-sea-deep: oklch(41% 0.16 258);
  --nf-sun: oklch(86% 0.165 92);
  --nf-jar: oklch(98.5% 0.01 90);
  --nf-water: oklch(60% 0.17 240);
  --nf-ink: oklch(22% 0.05 258);
`;

const DARK = `
  --eased-bg: oklch(17.5% 0.035 258);
  --eased-surface: oklch(21% 0.04 258);
  --eased-surface-raised: oklch(24% 0.042 258);
  --eased-surface-sunken: oklch(14.5% 0.03 258);
  --eased-surface-hover: oklch(26% 0.044 258);
  --eased-surface-active: oklch(30% 0.046 258);
  --eased-line-subtle: oklch(27% 0.04 258);
  --eased-line: oklch(33% 0.042 258);
  --eased-line-strong: oklch(45% 0.045 258);
  --eased-text: oklch(96.5% 0.012 90);
  --eased-text-secondary: oklch(83% 0.025 250);
  --eased-text-muted: oklch(72% 0.03 250);
  --eased-brand: oklch(85% 0.155 92);
  --eased-brand-hover: oklch(88% 0.14 94);
  --eased-brand-active: oklch(80% 0.155 88);
  --eased-brand-subtle: oklch(72% 0.13 248 / 0.16);
  --eased-brand-line: oklch(77% 0.12 245 / 0.5);
  --eased-brand-text: oklch(78% 0.12 245);
  --eased-text-on-brand: oklch(20% 0.05 258);
  --eased-danger: oklch(66% 0.18 25);
  --eased-danger-text: oklch(76% 0.13 25);
  --eased-danger-subtle: oklch(66% 0.18 25 / 0.16);
  --eased-success-text: oklch(80% 0.12 160);
  --eased-success-subtle: oklch(72% 0.14 160 / 0.16);
  --eased-ring: oklch(78% 0.12 245 / 0.65);
  --eased-ring-soft: oklch(78% 0.12 245 / 0.2);
  --eased-shadow-tint: 4% 0.03 258;
  --nf-sea: oklch(40% 0.155 257);
  --nf-sea-deep: oklch(31% 0.12 258);
  --nf-sun: oklch(84% 0.155 90);
  --nf-jar: oklch(93% 0.018 90);
  --nf-water: oklch(66% 0.15 236);
  --nf-ink: oklch(20% 0.05 258);
`;

/**
 * The sea: the saturated blue the big surfaces are made of (the hero's panel, the projects
 * band, the phone menu). Paper type on it at 4.5:1 or better in both themes; controls are glass
 * over it; the brand stays the sun, so the one filled action still reads.
 */
const SEA = `
  --eased-bg: var(--nf-sea);
  --eased-surface: oklch(100% 0 0 / 0.12);
  --eased-surface-raised: oklch(100% 0 0 / 0.18);
  --eased-surface-sunken: oklch(0% 0 0 / 0.14);
  --eased-surface-hover: oklch(100% 0 0 / 0.18);
  --eased-surface-active: oklch(100% 0 0 / 0.26);
  --eased-line-subtle: oklch(100% 0 0 / 0.18);
  --eased-line: oklch(100% 0 0 / 0.3);
  --eased-line-strong: oklch(100% 0 0 / 0.5);
  --eased-text: oklch(98.5% 0.01 90);
  --eased-text-secondary: oklch(94% 0.025 250);
  --eased-text-muted: oklch(90% 0.035 250);
  --eased-brand-text: oklch(98.5% 0.01 90);
  --eased-brand-line: oklch(100% 0 0 / 0.55);
  --eased-brand-subtle: oklch(100% 0 0 / 0.14);
  --eased-ring: oklch(100% 0 0 / 0.8);
  --eased-ring-soft: oklch(100% 0 0 / 0.22);
`;

/** The sun: the close's band. Ink type on it; its one action is ink with paper type. */
const SUN = `
  --eased-bg: var(--nf-sun);
  --eased-text: oklch(20% 0.05 258);
  --eased-text-secondary: oklch(26% 0.05 258);
  --eased-text-muted: oklch(30% 0.05 258);
  --eased-line-subtle: oklch(20% 0.05 258 / 0.16);
  --eased-line: oklch(20% 0.05 258 / 0.26);
  --eased-brand: oklch(20% 0.05 258);
  --eased-brand-hover: oklch(27% 0.06 258);
  --eased-brand-active: oklch(32% 0.07 258);
  --eased-text-on-brand: oklch(98% 0.012 90);
  --eased-ring: oklch(20% 0.05 258 / 0.75);
  --eased-ring-soft: oklch(20% 0.05 258 / 0.2);
`;

/**
 * Brimwell's tokens, on its root in both themes, with the sea and the sun restated on
 * `[data-nf-sea]` and `[data-nf-sun]`, and `[data-nf-paper]` putting the page's own back for a
 * card that sits on one of them. `.nf-rise` is the first screen's entrance: CSS, so it
 * plays before hydration and never plays at all under reduced motion.
 */
const THEME = `
[data-brimwell] {${LIGHT}
  --eased-radius-panel: 16px;
  --eased-radius-surface: 28px;
  --eased-radius-control: 12px;
  --eased-radius-control-sm: 10px;
  --eased-radius-control-xs: 7px;
  --nf-bar: 4px;
  --nf-header: calc(4rem + var(--nf-bar));
}
[data-theme="dark"] [data-brimwell] {${DARK}}
[data-brimwell] [data-nf-sea] {${SEA}}
[data-brimwell] [data-nf-sun] {${SUN}}
[data-brimwell] [data-nf-paper] {${LIGHT}}
[data-theme="dark"] [data-brimwell] [data-nf-paper] {${DARK}}
@keyframes nf-rise { from { opacity: 0; transform: translateY(10px); } }
.nf-rise { animation: nf-rise 0.5s var(--eased-ease-enter) both; animation-delay: calc(var(--i, 0) * ${stagger.line}s); }
@media (prefers-reduced-motion: reduce) { .nf-rise { animation: none; } }
`;

/** The page root: the token set, the canvas and type, and the mount for links and overlays. */
export function Root({ base, children }: { base: string; children: ReactNode }) {
  return (
    <div data-brimwell="" className="flex min-h-dvh flex-col bg-bg font-sans text-ui text-text">
      <style href="eased-brimwell-theme" precedence="default">
        {THEME}
      </style>
      <script dangerouslySetInnerHTML={{ __html: RESTORE_SCRIPT }} />
      <BaseProvider base={base}>{children}</BaseProvider>
    </div>
  );
}

/* ---------- Layout -------------------------------------------------------------------- */

/** The page column: the full 1440px canvas less a 16px gutter (24px from sm, 40px from xl). */
export const COLUMN = "mx-auto w-full max-w-[90rem] px-4 sm:px-6 xl:px-10";

/** Small labels over sections: the sans at 500 in caps, 12px (rule 48). */
export const LABEL = "text-ui-xs font-medium uppercase tracking-caps text-text-muted";

/** Section headings: the sans at 600, tight. */
export const TITLE = "font-display text-display-4xl font-semibold tracking-display text-balance text-text sm:text-display-5xl";

/** The quiet line under sample figures. */
export const NOTE = "text-ui-sm text-text-muted";

/** A section's vertical rhythm. */
export const SECTION = "py-section-sm sm:py-section";

/** On a template-core form: its fields, select and button at 44px on phones. */
export const FORM_TARGETS = "max-sm:[&_input]:min-h-11 max-sm:[&_button]:min-h-11";

/** Plain link, in the sea, underlined. */
export const LINK = "focus-ring rounded-control-xs font-medium text-brand-text underline decoration-brand-line underline-offset-4 transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:decoration-current";

/**
 * Rises 10px and fades in the first time it scrolls into view, `index` lines after the first
 * (rule 89). Reduced motion only changes the start and the timing, and remounts so it never
 * keeps a start pose read before the setting was known. Below the first screen only: the first
 * screen rises with `.nf-rise`, which needs no script.
 */
export function Reveal({ index = 0, className = "", children }: { index?: number; className?: string; children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.div
      key={reduced ? "reduced" : "full"}
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduced ? reducedFade : { ...enter, duration: 0.45, delay: index * stagger.line }}
    >
      {children}
    </motion.div>
  );
}

/** A page's opening, past the home page: the label, the h1 and a lead, rising in as the first screen does. */
export function PageHead({ label, title, lead, children }: { label: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-pad-base">
      <p className={`nf-rise ${LABEL}`}>{label}</p>
      <h1 className="nf-rise max-w-4xl font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance text-text [--i:1]">
        {title}
      </h1>
      {lead && <p className="nf-rise max-w-2xl text-ui-md text-pretty text-text-secondary [--i:2] sm:text-ui-lg">{lead}</p>}
      {children}
    </div>
  );
}

/* ---------- Mark ---------------------------------------------------------------------- */

/** Brimwell's mark: a drop filled to the brim, the water line a third of the way down. */
export function Mark({ className = "size-6" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden>
      <defs>
        <clipPath id={`${id}-water`}>
          <rect x="0" y="10" width="24" height="14" />
        </clipPath>
      </defs>
      <path d="M12 2.5C12 2.5 4.5 10.6 4.5 15a7.5 7.5 0 0 0 15 0c0-4.4-7.5-12.5-7.5-12.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 2.5C12 2.5 4.5 10.6 4.5 15a7.5 7.5 0 0 0 15 0c0-4.4-7.5-12.5-7.5-12.5Z" fill="currentColor" clipPath={`url(#${id}-water)`} />
    </svg>
  );
}

/** The mark and the name, the home link's content. */
export function Wordmark({ className = "", markClassName = "size-6 text-brand-text" }: { className?: string; markClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Mark className={markClassName} />
      <span className="text-ui-lg font-semibold tracking-[-0.03em]">{brand.name}</span>
    </span>
  );
}
