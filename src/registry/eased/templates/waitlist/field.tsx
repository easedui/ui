"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { instant, smooth, useSafeReducedMotion } from "../../lib/motion";
import { ProgressiveBlur } from "../../progressive-blur/progressive-blur";
import { hero } from "./content";
import { useLine } from "./line";

/**
 * The field is Wendle's mark at the size of the page: seven hard-edged bars, a week and a line
 * of people, with the fifth lifted in a colour of its own. That one is your place: it steps up
 * when you join and again when a friend's credit lands (`step`). The others breathe up and down
 * on long, uneven loops, transform only, and a progressive blur softens them toward the foot.
 * Everything holds still under reduced motion, while paused and off screen, which leaves the
 * same week as a still composition.
 */

const CSS = `
@keyframes wl-breathe { from { transform: translateY(var(--wl-from)); } to { transform: translateY(var(--wl-to)); } }
[data-wl-art] [data-bar] { animation: wl-breathe var(--wl-loop) ease-in-out infinite alternate; }
[data-wl-art][data-still] [data-bar] { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { [data-wl-art] [data-bar] { animation: none; } }
`;

/** Each day's top edge (share of the field's height from the top) and its loop. The fifth is yours. */
const DAYS = [
  { top: "34%", loop: "37s", from: "0%", to: "-4%" },
  { top: "25%", loop: "43s", from: "-2%", to: "3%" },
  { top: "41%", loop: "31s", from: "1%", to: "-3%" },
  { top: "29%", loop: "47s", from: "-3%", to: "2%" },
  { top: "17%", loop: "53s", from: "0%", to: "-2%" },
  { top: "38%", loop: "41s", from: "2%", to: "-2%" },
  { top: "47%", loop: "35s", from: "-1%", to: "3%" },
];
const YOURS = 4;

/** How far your bar rises per step: joined, then credited. */
const STEP = ["0svh", "-7svh", "-13svh"] as const;

export function FieldArt({ step = 0, blur = true }: { step?: 0 | 1 | 2; blur?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0 });
  const reduced = useSafeReducedMotion();
  const { paused, live } = useLine();
  const stopped = paused || !seen;
  return (
    <div ref={ref} aria-hidden data-wl-art="" data-still={stopped ? "" : undefined} className="pointer-events-none absolute inset-0 overflow-hidden bg-bg">
      <style href="eased-wendle-field" precedence="default">
        {CSS}
      </style>
      <div className="absolute inset-0 flex gap-[1.6%] px-[1.6%]">
        {DAYS.map((d, i) => (
          <motion.div
            key={d.top}
            className="relative flex-1"
            initial={false}
            animate={{ y: i === YOURS ? STEP[step] : "0svh" }}
            transition={reduced || !live ? instant : smooth}
          >
            <span
              data-bar=""
              className={`absolute inset-x-0 -bottom-[45%] rounded-t-full ${i === YOURS ? "bg-(--wl-yours)" : "bg-(--wl-bar)"}`}
              style={{ top: d.top, ["--wl-loop" as string]: d.loop, ["--wl-from" as string]: d.from, ["--wl-to" as string]: d.to }}
            />
          </motion.div>
        ))}
      </div>
      {blur && <ProgressiveBlur side="bottom" size={280} maxBlur={24} layers={6} tint={false} />}
    </div>
  );
}

/** Pause motion: stops the field and the count, and remembers it across pages. */
export function MotionToggle({ className = "" }: { className?: string }) {
  const { paused, setPaused } = useLine();
  return (
    <button
      type="button"
      onClick={() => setPaused(!paused)}
      className={`focus-ring inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-control px-3 text-ui-sm text-text-secondary transition-colors duration-(--eased-duration-fast) hover-fine:bg-surface-hover hover-fine:text-text active:bg-surface-active ${className}`}
    >
      <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden>
        {paused ? (
          <path d="M5.5 3.8v8.4a.6.6 0 0 0 .9.5l6.6-4.2a.6.6 0 0 0 0-1L6.4 3.3a.6.6 0 0 0-.9.5Z" fill="currentColor" />
        ) : (
          <>
            <rect x="4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor" />
            <rect x="9.4" y="3.5" width="2.6" height="9" rx="0.8" fill="currentColor" />
          </>
        )}
      </svg>
      {paused ? hero.play : hero.pause}
    </button>
  );
}
