"use client";

import { motion } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";
import { enter, reducedFade, stagger, useSafeReducedMotion } from "../../lib/motion";

/**
 * The pieces every section of the agency template shares: the page column, a section with its
 * small label, the one entrance (rise 8px, 80ms a line, once), the studio's palette and tile mark, the arrow link and the links
 * between the template's pages.
 */

/** The page column: the full 1440px canvas less a 16px gutter (24px from sm), as a studio site runs edge to edge. */
export const COLUMN = "mx-auto w-full max-w-[90rem] px-4 sm:px-6";

/** Small labels over sections ("Selected work", "Services"): 13px, muted, never caps above 12px (rule 48). */
export const LABEL = "text-ui-sm font-medium text-text-muted";

const Base = createContext("");

/** Where the template is mounted: "" in your app, the preview's path on eased.dev. */
export function BaseProvider({ base, children }: { base: string; children: ReactNode }) {
  return <Base.Provider value={base}>{children}</Base.Provider>;
}

/** A content link with the base in front when it names a page ("/work", "/#services"). */
export function useHref() {
  const base = useContext(Base);
  return (href: string) => {
    if (!base || !href.startsWith("/")) return href;
    if (href === "/") return base;
    // "/#services" is the home page's section: base#services, with no slash before the hash.
    return href.startsWith("/#") ? `${base}${href.slice(1)}` : `${base}${href}`;
  };
}

/**
 * Rises 8px and fades in the first time it scrolls into view, `index` lines after the first
 * (rule 89). Under reduced motion it only fades.
 */
export function Reveal({ index = 0, className = "", children }: { index?: number; className?: string; children: ReactNode }) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduced ? reducedFade : { ...enter, duration: 0.4, delay: index * stagger.line }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A section: an anchor for the nav, a small label on a rule, and the content. Sections are
 * 96px apart (64px on phones); the label sits on a hairline, as on a studio's index.
 */
export function Section({ id, label, children, className = "" }: { id: string; label: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className={`${COLUMN} scroll-mt-4 py-group sm:py-group-lg`}>
      <h2 id={`${id}-label`} className={`${LABEL} border-t border-line-subtle pt-in`}>
        {label}
      </h2>
      <div className={`mt-pad-lg ${className}`}>{children}</div>
    </section>
  );
}

/**
 * The studio's palette, set once on the page root: a deep ink blue for the showcase panel and
 * a vermilion tile for its marks (the wordmark's tile, the reel's progress and load lines). They
 * are the studio's brand, not UI states, so they hold in both themes; change them here. The
 * canvas is the theme's own, cooled 3% toward the ink so the page and the panel belong together.
 */
export const PALETTE = [
  "[--tessera-ink:oklch(27%_0.075_262)]",
  "[--tessera-tile:oklch(65%_0.19_36)]",
  "bg-[color-mix(in_oklab,var(--eased-bg),var(--tessera-ink)_3%)]",
].join(" ");

/**
 * The studio's mark: four tiles, one set in vermilion, as a tessera is one tile of a mosaic. It
 * sits in the wordmark and by the panel's label; it never moves.
 */
export function Tiles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" className={`shrink-0 ${className}`} aria-hidden>
      <rect x="0" y="0" width="4.5" height="4.5" rx="0.6" fill="currentColor" fillOpacity=".35" />
      <rect x="5.5" y="0" width="4.5" height="4.5" rx="0.6" fill="var(--tessera-tile)" />
      <rect x="0" y="5.5" width="4.5" height="4.5" rx="0.6" fill="currentColor" fillOpacity=".35" />
      <rect x="5.5" y="5.5" width="4.5" height="4.5" rx="0.6" fill="currentColor" fillOpacity=".35" />
    </svg>
  );
}

/** A trailing arrow that nudges 2px on its link's hover: the template's one link glyph. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`size-4 shrink-0 transition-transform duration-(--eased-duration-fast) ease-standard group-hover-fine:translate-x-0.5 reduced:transition-none ${className}`}
      fill="none"
      aria-hidden
    >
      <path d="M3.5 8h9M8.75 4.25 12.5 8l-3.75 3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A text link with the trailing arrow, underlined, for links inside prose and captions. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const to = useHref();
  return (
    <a
      href={to(href)}
      className={`group focus-ring inline-flex items-center gap-1.5 rounded-control-xs text-ui font-medium text-text underline decoration-line-strong underline-offset-4 transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:decoration-text ${className}`}
    >
      {children}
      <Arrow />
    </a>
  );
}

/**
 * A page's opening, past the home page: on a detail page a small link up to its index, then the
 * page's h1 (`#page-title`, for the page's own aria-labelledby) and a lead line, rising in as
 * one. `size` "lg" is an index ("Services", "Journal"); "md" a detail page whose title is a sentence.
 */
export function PageHead({
  back,
  title,
  lead,
  size = "lg",
  children,
}: {
  back?: { href: string; label: string };
  title: ReactNode;
  lead?: ReactNode;
  size?: "lg" | "md";
  children?: ReactNode;
}) {
  const to = useHref();
  return (
    <Reveal className="flex flex-col gap-pad-base">
      {back && (
        <a
          href={to(back.href)}
          className={`${LABEL} focus-ring self-start rounded-control-xs transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:text-text`}
        >
          {back.label}
        </a>
      )}
      <h1
        id="page-title"
        className={`max-w-5xl font-display font-medium tracking-display text-balance text-text ${
          size === "lg" ? "text-display-5xl sm:text-display-6xl" : "text-display-4xl sm:text-display-5xl"
        }`}
      >
        {title}
      </h1>
      {lead && <p className="max-w-2xl text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{lead}</p>}
      {children}
    </Reveal>
  );
}

/** Dates as the template writes them, "2 Oct 2026", from an ISO day read as UTC so the server and the visitor agree. */
const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const formatDay = (day: string) => DATE.format(new Date(`${day}T00:00:00Z`));
