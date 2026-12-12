"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { NumberRoll } from "../../number-roll/number-roll";
import { clients } from "./content";
import { Arrow, LABEL, Reveal, Section, useHref } from "./kit";

const TYPE = {
  sans: "font-sans font-semibold tracking-[-0.03em]",
  serif: "font-serif",
  mono: "font-mono",
} as const;

/** The record's columns on twelve tracks, shared by the head and every row so each column starts on one x (rule 103). */
const ROW = "grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-in md:grid-cols-12 md:gap-x-tiles";

/**
 * Who the studio has worked for, as a studio's client record: the line and three numbers that
 * roll up once, the first time they are seen (rule 115), then one ruled row per client with its
 * sector, what was made and the years, newest first. The numbers start on the sector column.
 * Each name is set in its brand's kind of type; a row with a case study is one link to it.
 * Below md a row is two lines: the name and years over the work and the sector.
 */
export function Clients() {
  const ref = useRef<HTMLDListElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const to = useHref();
  return (
    <Section id="clients" label={clients.label} className="flex flex-col gap-group">
      <div className="grid gap-x-tiles gap-y-pad-lg lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-6">
          <p className="max-w-2xl font-display text-display-3xl font-medium tracking-display text-balance text-text">{clients.title}</p>
        </Reveal>
        <dl ref={ref} className="grid grid-cols-3 gap-x-pad-md lg:col-span-6 lg:gap-x-tiles">
          {clients.numbers.map((n, i) => (
            <Reveal key={n.label} index={i} className="flex min-w-0 flex-col gap-1">
              <dt className="text-ui-sm text-pretty text-text-secondary sm:text-ui">{n.label}</dt>
              {/* The number reads first; the term stays first in the markup, as a dl needs. */}
              <dd className="order-first font-display text-display-4xl font-medium tracking-display text-text tabular-nums sm:text-display-5xl">
                <NumberRoll value={seen ? n.value : 0} locale="en-US" />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
      <div>
        {/* Column names for sighted readers; each row says what it is on its own. */}
        <div aria-hidden className={`${ROW} border-b border-line-subtle pb-in ${LABEL} max-md:hidden`}>
          <span className="md:col-span-5 lg:col-span-6">{clients.columns.client}</span>
          <span className="md:col-span-2">{clients.columns.sector}</span>
          <span className="md:col-span-3">{clients.columns.made}</span>
          <span className="text-right md:col-span-2 lg:col-span-1">{clients.columns.years}</span>
        </div>
        <ul className="max-md:border-t max-md:border-line-subtle">
          {clients.names.map((c, i) => {
            const [from, until] = c.years;
            const project = "project" in c ? c.project : undefined;
            return (
              <li key={c.name}>
                <Reveal index={Math.min(i, 4)} className={`group relative ${ROW} gap-y-1 border-b border-line-subtle py-pad-sm`}>
                  <span className="min-w-0 md:col-span-5 lg:col-span-6">
                    {project ? (
                      <a
                        href={to(`/work/${project}`)}
                        className={`focus-ring inline-flex items-center gap-2 rounded-control-xs text-display-xl text-text transition-colors duration-(--eased-duration-fast) ease-standard group-hover-fine:text-text-secondary after:absolute after:inset-0 ${TYPE[c.style]}`}
                      >
                        {c.name}
                        <span className="sr-only">, {clients.caseStudy}</span>
                        <Arrow className="text-text-muted" />
                      </a>
                    ) : (
                      <span className={`text-display-xl text-text ${TYPE[c.style]}`}>{c.name}</span>
                    )}
                  </span>
                  {/* Read in the columns' order, each value after its column's name; below md the years move up beside the name. */}
                  <span className="text-right text-ui text-text-muted max-md:col-start-2 max-md:row-start-2 md:col-span-2 md:text-left md:text-ui-md md:text-text-secondary">
                    <span className="sr-only">{clients.columns.sector}, </span>
                    {c.sector}
                  </span>
                  <span className="text-ui text-pretty text-text-secondary max-md:col-start-1 max-md:row-start-2 md:col-span-3 md:text-ui-md">
                    <span className="sr-only">{clients.columns.made}, </span>
                    {c.made}
                  </span>
                  <span className="text-right text-ui text-text-muted tabular-nums max-md:col-start-2 max-md:row-start-1 md:col-span-2 md:text-ui-md lg:col-span-1">
                    <span className="sr-only">{clients.columns.years}, </span>
                    {from === until ? from : `${from}–${until}`}
                  </span>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
