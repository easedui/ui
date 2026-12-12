"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { enter, instant, stagger, useSafeReducedMotion } from "../../lib/motion";
import { NumberRoll } from "../../number-roll/number-roll";
import { formatMoney, locale, sampleNote, spend } from "./content";
import { largestRemainder } from "./giving";
import { COLUMN, LABEL, NOTE, Reveal, SECTION } from "./kit";

/** Each line's colour in the bar and its key: the three that reach a home in the sea's shades, the rest quiet. */
const TONE: Record<string, string> = {
  filters: "bg-(--nf-sea)",
  fitting: "bg-(--nf-sea-deep)",
  testing: "bg-(--nf-water)",
  fundraising: "bg-(--nf-sun)",
  running: "bg-line-strong",
};

/** The split, worked out once from content: whole percentages that sum to 100, and the share that reaches a home. */
export const shares = largestRemainder(spend.lines.map((l) => l.amount));
export const spent = spend.lines.reduce((sum, l) => sum + l.amount, 0);
export const reaches = spend.lines.reduce((sum, l, i) => sum + (spend.reach.includes(l.id) ? shares[i] : 0), 0);

/**
 * Where the money goes: a large heading and a short line on the left, the share that reaches a
 * home as the section's one big number in a raised card on the right, then a single bar split by
 * spending line across the column and the lines themselves with pounds and percentages. The
 * percentages are whole and sum to 100 by largest remainder, so the bar and the list always
 * agree. The first time it is in view the bar's parts fill from the left, 80ms apart, and the big
 * number rolls up; under reduced motion both are there at once.
 */
export function Spend({ className = "" }: { className?: string }) {
  const section = useRef<HTMLElement>(null);
  const seen = useInView(section, { once: true, amount: 0.3 });
  const reduced = useSafeReducedMotion();
  const on = seen || reduced;
  return (
    <section ref={section} aria-labelledby="spend-title" className={`${COLUMN} ${SECTION} flex flex-col gap-group ${className}`}>
      <div className="grid gap-group lg:grid-cols-[7fr_5fr] lg:items-stretch lg:gap-group-lg">
        <Reveal className="flex flex-col justify-between gap-group">
          <div className="flex flex-col gap-pad-sm">
            <p className={LABEL}>{spend.label}</p>
            <h2 id="spend-title" className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-text">
              {spend.title}
            </h2>
          </div>
          <p className="max-w-sm text-ui-md text-pretty text-text-secondary">{spend.body}</p>
        </Reveal>
        <Reveal index={1} className="flex min-h-72 flex-col justify-end gap-pad-xs rounded-surface border border-line-subtle bg-surface p-pad-lg shadow-raised">
          <NumberRoll
            value={on ? reaches / 100 : 0}
            format={{ style: "percent" }}
            locale={locale}
            className="font-display text-[clamp(4.5rem,10vw,8.5rem)] leading-[1.1] font-bold tracking-[-0.055em] text-brand-text tabular-nums"
            aria-hidden
          />
          <p className="text-ui-lg text-text-secondary">{spend.reachLabel}</p>
          <span className="sr-only">{`${reaches}% ${spend.reachLabel}`}</span>
        </Reveal>
      </div>
      <div className="flex flex-col gap-pad-md">
        <div aria-hidden className="flex h-16 w-full gap-1 overflow-hidden rounded-panel sm:h-20">
          {spend.lines.map((l, i) => (
            <span key={l.id} className="relative h-full overflow-hidden rounded-control-xs" style={{ width: `${shares[i]}%` }}>
              <motion.span
                className={`absolute inset-0 origin-left ${TONE[l.id]}`}
                initial={false}
                animate={{ scaleX: on ? 1 : 0 }}
                transition={reduced ? instant : { ...enter, duration: 0.5, delay: i * stagger.line }}
              />
            </span>
          ))}
        </div>
        <table className="w-full text-ui-md">
          <caption className="sr-only">
            {spend.label}, {spend.year}
          </caption>
          <thead className="sr-only">
            <tr>
              {spend.columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {spend.lines.map((l, i) => (
              <tr key={l.id} className="border-b border-line-subtle">
                <th scope="row" className="py-3 pe-pad-sm text-left font-normal text-text">
                  <span className="flex items-center gap-2.5">
                    <span aria-hidden className={`size-3 shrink-0 rounded-[3px] ${TONE[l.id]}`} />
                    {l.label}
                  </span>
                </th>
                <td className="py-3 pe-pad-sm text-right whitespace-nowrap text-text-secondary tabular-nums max-sm:hidden">{formatMoney(l.amount)}</td>
                <td className="w-14 py-3 text-right font-medium text-text tabular-nums">{shares[i]}%</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="pt-3 text-left font-medium text-text">
                {spend.total}
              </th>
              <td className="pt-3 pe-pad-sm text-right font-medium whitespace-nowrap text-text tabular-nums max-sm:hidden">{formatMoney(spent)}</td>
              <td className="pt-3 text-right font-medium text-text tabular-nums">100%</td>
            </tr>
          </tfoot>
        </table>
        <p className={NOTE}>
          {spend.year}. {sampleNote}
        </p>
      </div>
    </section>
  );
}
