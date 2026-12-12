"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ease, instant, useSafeReducedMotion } from "../../lib/motion";
import { Station } from "./art";
import { chain } from "./content";
import { COLUMN, LABEL, NOTE, Reveal, SECTION, TITLE } from "./kit";

/** How long the water takes to cross one tile, in seconds. */
const LEG = 0.55;

/**
 * What a gift does: the heading, then the four steps from a gift to a full glass as tiles in a
 * row. Each tile holds its drawing on the sea with the pipe running through it, then its number
 * and title, a line on what happens and one concrete detail. From lg the pipe carries on across
 * the gaps, so it runs through all four. The first time the row is in view, water runs along the
 * pipe tile by tile and each drawing comes up to full strength as it arrives. Under reduced
 * motion it is drawn full.
 */
export function Chain() {
  const ref = useRef<HTMLOListElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useSafeReducedMotion();
  const done = seen || reduced;
  const run = (i: number, span = 1) => (reduced ? instant : { duration: LEG * span, ease: ease.inOut, delay: i * LEG });
  return (
    <section aria-labelledby="chain-title" className={`${COLUMN} ${SECTION} flex flex-col gap-group`}>
      <Reveal className="flex max-w-3xl flex-col items-start gap-pad-sm">
        <p className={`${LABEL} rounded-pill border border-line-subtle bg-surface px-3 py-1`}>{chain.label}</p>
        <h2 id="chain-title" className={TITLE}>
          {chain.title}
        </h2>
      </Reveal>
      <ol ref={ref} className="relative isolate grid gap-tiles-lg sm:grid-cols-2 lg:grid-cols-4">
        {/* The pipe across the gaps between tiles: the tiles paint over it. */}
        <span aria-hidden className="absolute inset-x-0 top-[6.125rem] hidden h-3 overflow-hidden bg-(--nf-sea-deep) lg:block">
          <motion.span className="absolute inset-0 origin-left bg-(--nf-water)" initial={false} animate={{ scaleX: done ? 1 : 0 }} transition={run(0, chain.steps.length)} />
        </span>
        {chain.steps.map((step, i) => (
          <li key={step.id} className="relative flex flex-col gap-pad-sm">
            <div aria-hidden data-nf-sea="" className="relative flex h-52 items-center justify-center overflow-hidden rounded-surface bg-bg">
              <span className="absolute inset-x-0 top-[6.125rem] h-3 overflow-hidden bg-(--nf-sea-deep)">
                <motion.span className="absolute inset-0 origin-left bg-(--nf-water)" initial={false} animate={{ scaleX: done ? 1 : 0 }} transition={run(i)} />
              </span>
              <span className="absolute top-pad-sm left-pad-sm flex size-8 items-center justify-center rounded-full bg-surface-raised text-ui-sm font-semibold text-text tabular-nums">
                {i + 1}
              </span>
              <motion.span
                className="relative block size-32"
                initial={false}
                animate={{ opacity: done ? 1 : 0.4, scale: done ? 1 : 0.94 }}
                transition={reduced ? instant : { duration: 0.3, ease: ease.enter, delay: (i + 0.6) * LEG }}
              >
                <Station id={step.id} className="size-full" />
              </motion.span>
            </div>
            <div className="flex flex-col gap-1.5 px-1">
              <h3 className="text-ui-lg font-semibold text-text">
                <span className="sr-only">{i + 1}. </span>
                {step.title}
              </h3>
              <p className="text-ui-md text-pretty text-text-secondary">{step.body}</p>
              <p className="mt-1 self-start rounded-pill bg-brand-subtle px-2.5 py-1 text-ui-sm font-medium text-brand-text">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={NOTE}>{chain.note}</p>
    </section>
  );
}
