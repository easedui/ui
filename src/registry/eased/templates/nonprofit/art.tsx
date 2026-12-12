"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { bouncy, exitFast, instant, reducedFade, smooth, useSafeReducedMotion } from "../../lib/motion";

/**
 * Brimwell's drawings, all in code: bold flat shapes in the sea, the sun and paper, no outlines
 * thinner than the type's stems. The jar is the template's unit (one family's filter for a
 * year); the stations draw the chain from a gift to a glass; the map draws the five invented
 * project areas. Everything here is decoration and hidden from screen readers; the words beside
 * each drawing say what it shows.
 */

/** A jar's body in its 60 × 80 box: the vessel the water fills. */
const BODY = "M10 22c0-5 3-8 8-8h24c5 0 8 3 8 8v46c0 6-4 10-10 10H20c-6 0-10-4-10-10Z";
/** The water's top edge, one long shallow wave, so moving it up never shows a flat cut. */
const WATER = "M0 4c10-4 20 4 30 0s20-4 30 0 20 4 30 0v120H0Z";

/**
 * One jar. `fill` is 0 to 1; the water rides up on the smooth spring, or jumps there when
 * `instant` (a drag, a restore, reduced motion). A full jar takes its sun-coloured lid, popping
 * on the bouncy spring (a playful reveal, rule 79); under reduced motion it fades.
 */
export function Jar({ fill, instant: jump = false, lid = "var(--nf-sun)", className = "w-full" }: { fill: number; instant?: boolean; lid?: string; className?: string }) {
  const id = useId();
  const reduced = useSafeReducedMotion();
  const full = fill >= 1;
  const still = jump || reduced;
  return (
    <svg viewBox="0 0 60 80" className={`block aspect-[3/4] h-auto overflow-visible ${className}`} aria-hidden>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <rect x="16" y="2" width="28" height="9" rx="3" fill="var(--nf-jar)" opacity="0.55" />
      <motion.rect
        x="16"
        y="2"
        width="28"
        height="9"
        rx="3"
        fill={lid}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
        initial={false}
        animate={full ? { opacity: 1, scale: 1 } : { opacity: 0, scale: still ? 1 : 0.8 }}
        transition={still ? (reduced && !jump ? reducedFade : instant) : full ? { ...bouncy, opacity: { duration: 0.12 } } : exitFast}
      />
      <path d={BODY} fill="var(--nf-jar)" />
      <g clipPath={`url(#${id}-body)`}>
        <motion.path
          d={WATER}
          fill="var(--nf-water)"
          initial={false}
          animate={{ y: 12 + 68 * (1 - fill) }}
          transition={still ? instant : smooth}
        />
      </g>
      <path d="M16 26v28" stroke="var(--nf-jar)" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/** The sun, a disc with eight short rays, for the hero's panel. */
export function Sun({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="58" fill="var(--nf-sun)" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x="94" y="6" width="12" height="26" rx="6" fill="var(--nf-sun)" transform={`rotate(${i * 45} 100 100)`} />
      ))}
    </svg>
  );
}

/** The pipe and tap that feed the jars, across the top of the hero's panel. */
export function Pipe({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className} preserveAspectRatio="xMinYMid meet" aria-hidden>
      <path d="M-200 40h470c22 0 34 12 34 34v14" fill="none" stroke="var(--nf-sea-deep)" strokeWidth="26" strokeLinejoin="round" />
      <rect x="276" y="22" width="22" height="36" rx="6" fill="var(--nf-sun)" />
      <rect x="262" y="14" width="50" height="12" rx="6" fill="var(--nf-sun)" />
      <path d="M304 104c0 0-8 9-8 14a8 8 0 0 0 16 0c0-5-8-14-8-14Z" fill="var(--nf-jar)" />
    </svg>
  );
}

/* ---------- The chain's stations ------------------------------------------------------ */

/** One station of the chain, drawn at 96px: the gift, the batch of filters, the home, the glass. */
export function Station({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden>
      <circle cx="48" cy="48" r="46" fill="var(--nf-sea)" />
      {id === "gift" && (
        <>
          <circle cx="48" cy="48" r="24" fill="var(--nf-sun)" />
          <path d="M53 37.5c-1.6-2-4-2.8-6.4-2.3-3.4.7-4.8 3.6-4.4 7.1l.8 13.2M38 47h12M38 59h19" fill="none" stroke="var(--nf-ink)" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {id === "filter" && (
        <>
          <rect x="20" y="44" width="56" height="30" rx="5" fill="var(--nf-sun)" />
          {[26, 42, 58].map((x) => (
            <g key={x}>
              <rect x={x + 2} y="22" width="8" height="5" rx="2" fill="var(--nf-jar)" />
              <rect x={x} y="28" width="12" height="20" rx="4" fill="var(--nf-jar)" />
            </g>
          ))}
          <rect x="20" y="44" width="56" height="7" fill="var(--nf-ink)" opacity="0.14" />
        </>
      )}
      {id === "fitted" && (
        <>
          <path d="M20 46 48 24l28 22v28a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4Z" fill="var(--nf-jar)" />
          <rect x="40" y="46" width="16" height="24" rx="5" fill="var(--nf-water)" />
          <rect x="43" y="41" width="10" height="5" rx="2" fill="var(--nf-sun)" />
        </>
      )}
      {id === "glass" && (
        <>
          <path d="M31 22h34l-5 52a6 6 0 0 1-6 5H42a6 6 0 0 1-6-5Z" fill="var(--nf-jar)" />
          <path d="M33.6 46c5-2.4 10 2.4 15 0s10-2.4 13.8 0l-2.6 28a6 6 0 0 1-6 5H42a6 6 0 0 1-6-5Z" fill="var(--nf-water)" />
          <circle cx="70" cy="26" r="9" fill="var(--nf-sun)" />
        </>
      )}
    </svg>
  );
}

/* ---------- The map ------------------------------------------------------------------- */

/**
 * The five project areas, drawn: two landmasses as glass over the sea, the river that runs
 * between them into the lake, and a sun-coloured drop for each project. `active` lifts one pin.
 * The places are invented; nothing here is a real coastline.
 */
export function ProjectMap({ pins, active, className = "" }: { pins: readonly { slug: string; x: number; y: number }[]; active: string | null; className?: string }) {
  const reduced = useSafeReducedMotion();
  return (
    <svg viewBox="0 0 1000 560" className={className} aria-hidden>
      <path
        d="M40 70c90-40 230-60 360-40 70 11 110 60 160 70 80 16 150-20 250-8 90 11 140 60 150 120 10 70-30 120-20 190 9 60 40 90 10 120-40 40-150 30-260 26-120-4-210 10-320 4-110-6-230-20-290-70-55-46-30-130-60-200C40 200 0 110 40 70Z"
        fill="oklch(100% 0 0 / 0.14)"
      />
      <path d="M700 150c40-30 120-26 150 10 26 31 10 80-30 96-44 18-110 8-130-26-14-24-14-58 10-80Z" fill="var(--nf-sea-deep)" />
      <path d="M380 40c20 60-30 100-10 160 16 48 90 60 140 100 40 32 60 90 140 120" fill="none" stroke="var(--nf-sea-deep)" strokeWidth="22" strokeLinecap="round" />
      <path d="M510 300c60-30 120-40 200-90" fill="none" stroke="var(--nf-sea-deep)" strokeWidth="14" strokeLinecap="round" />
      {[
        [150, 260],
        [420, 470],
        [860, 420],
        [250, 90],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 26} ${y}l26-30 26 30Z`} fill="oklch(100% 0 0 / 0.16)" />
      ))}
      {pins.map((p) => {
        const on = p.slug === active;
        return (
          <motion.g
            key={p.slug}
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            initial={false}
            animate={{ scale: on && !reduced ? 1.25 : 1 }}
            transition={reduced ? instant : bouncy}
          >
            <path d={`M${p.x} ${p.y}c0 0-20-22-20-36a20 20 0 0 1 40 0c0 14-20 36-20 36Z`} fill="var(--nf-sun)" />
            <circle cx={p.x} cy={p.y - 36} r="7" fill={on ? "var(--nf-ink)" : "var(--nf-sea)"} />
          </motion.g>
        );
      })}
    </svg>
  );
}

/** An empty jar on its side, for the 404. */
export function EmptyJar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden>
      <ellipse cx="120" cy="164" rx="100" ry="10" fill="var(--nf-sea)" opacity="0.18" />
      <g transform="rotate(-78 120 100)">
        <rect x="88" y="18" width="64" height="18" rx="6" fill="var(--nf-sun)" />
        <path d="M70 64c0-14 8-22 22-22h56c14 0 22 8 22 22v96c0 14-8 22-22 22H92c-14 0-22-8-22-22Z" fill="var(--nf-sea)" />
        <path d="M86 70v60" stroke="var(--nf-jar)" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
      </g>
      <path d="M196 120c0 0-8 9-8 14a8 8 0 0 0 16 0c0-5-8-14-8-14Z" fill="var(--nf-water)" />
    </svg>
  );
}
