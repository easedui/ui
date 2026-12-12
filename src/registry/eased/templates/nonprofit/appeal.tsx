"use client";

import { motion } from "motion/react";
import { instant, smooth, useSafeReducedMotion } from "../../lib/motion";
import { appeal, giving } from "./content";
import { printDay, useDaysLeft } from "./gift";
import { appealAfter } from "./giving";

/**
 * The appeal, as the template draws it everywhere: a bar that fills to what is raised, with a
 * sun-coloured stretch for the gift being shown, and the words for it. Everything derives from
 * `appeal` and `giving.unit` in content.ts: the money target is the families target times the
 * unit cost, and the families funded are whole units of what is raised.
 */

export const target = appeal.target * giving.unit.cost;

/** The appeal's state with a gift of `added` pounds a year in the pot. */
export function appealWith(added: number) {
  const { before, after } = appealAfter(appeal.raised, added, giving.unit, appeal.target);
  return {
    before,
    after,
    /** Fractions of the money target, for the bar. */
    raised: Math.min(1, appeal.raised / target),
    withGift: Math.min(1, (appeal.raised + added) / target),
  };
}

/**
 * Days left as words: before the client knows today, the fixed closing date (or, in demo mode,
 * no date at all), then the count, then closed. `closed` drops the gift's stretch and the appeal's
 * framing wherever the appeal is shown.
 */
export function useAppealTime() {
  const days = useDaysLeft();
  if (days === null) return { closed: false, text: appeal.rolling === null ? appeal.closesLabel(printDay(appeal.closes)) : appeal.open };
  if (days < 0) return { closed: true, text: appeal.closed };
  return { closed: false, text: appeal.left(days) };
}

/**
 * The bar. The raised part and the gift's stretch are two layers scaled from the left edge, so
 * they move on transforms only (rule 75); the gift's stretch is never shorter than 0.4% of the
 * bar while it adds anything, so the smallest gift still shows. `instant` follows a drag exactly.
 */
export function AppealBar({
  added,
  instant: jump = false,
  className = "h-1",
  trackClassName = "bg-line-subtle",
  raisedClassName = "bg-(--nf-sea)",
}: {
  added: number;
  instant?: boolean;
  className?: string;
  trackClassName?: string;
  /** The raised part's colour: the sea on paper, paper on the sea. */
  raisedClassName?: string;
}) {
  const reduced = useSafeReducedMotion();
  const { raised, withGift } = appealWith(added);
  const transition = jump || reduced ? instant : smooth;
  return (
    <span aria-hidden className={`relative block w-full overflow-hidden ${trackClassName} ${className}`}>
      <motion.span
        className="absolute inset-y-0 left-0 w-full origin-left bg-(--nf-sun)"
        initial={false}
        animate={{ scaleX: added > 0 ? Math.max(withGift, raised + 0.004) : raised }}
        transition={transition}
      />
      <motion.span className={`absolute inset-y-0 left-0 w-full origin-left ${raisedClassName}`} initial={false} animate={{ scaleX: raised }} transition={transition} />
    </span>
  );
}
