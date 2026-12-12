"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { enter, instant, stagger, useSafeReducedMotion } from "../../lib/motion";
import { NumberRoll } from "../../number-roll/number-roll";
import { impactPage, locale, sampleNote } from "./content";
import { COLUMN, LABEL, NOTE, PageHead, Reveal, SECTION } from "./kit";
import { Spend } from "./spend";

/** Filters fitted in the year: the months added up, so the headline and the chart never disagree. */
export const fittedInYear = impactPage.months.values.reduce((a, b) => a + b, 0);

/**
 * Impact, set like a short annual report: the year's one big number, four more in cards (the
 * year, what it counts, a small chart or count drawn from it, the number and what it means),
 * the filters fitted each month as a bar chart drawn in code, where the money went (the home
 * page's split, from the same lines), what we promise and where the accounts are. Numbers roll
 * up once on first sight; the bars rise 35ms apart. Every figure is a sample, said once.
 */
export function Impact() {
  const numbers = [{ id: "fitted", value: fittedInYear, label: impactPage.fitted, means: impactPage.fittedMeans }, ...impactPage.numbers];
  return (
    <>
      <div className={`${COLUMN} flex flex-col gap-group pt-pad-xl pb-group`}>
        <PageHead label={`${impactPage.label} · ${impactPage.year}`} title={impactPage.title} lead={impactPage.lead} />
        <div className="nf-rise flex flex-col gap-1 border-t-4 border-(--nf-sea) pt-pad-md [--i:3]">
          <Rolling value={impactPage.headline.value} className="font-display text-[clamp(4.5rem,15vw,13rem)] leading-[1.05] font-bold tracking-[-0.06em] text-text" />
          <p className="font-display text-display-2xl font-semibold tracking-display text-text-secondary sm:text-display-3xl">{impactPage.headline.label}</p>
        </div>
        <dl className="grid gap-tiles sm:grid-cols-2 lg:grid-cols-4">
          {numbers.map((n) => (
            <div key={n.label} className="flex flex-col gap-pad-sm rounded-panel border border-line-subtle bg-surface p-pad-md">
              <dt className="flex flex-col gap-0.5">
                <span className={LABEL}>{impactPage.year}</span>
                <span className="text-ui-md font-medium text-pretty text-text">{n.label}</span>
              </dt>
              <dd aria-hidden className="py-pad-xs">
                <Mini id={n.id} value={n.value} />
              </dd>
              <dd>
                <Rolling value={"percent" in n && n.percent ? n.value / 100 : n.value} percent={"percent" in n && n.percent} className="font-display text-display-5xl font-bold tracking-[-0.05em] text-text" />
              </dd>
              <dd className="text-ui-sm text-pretty text-text-secondary">{n.means}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Months />
      <Spend className="border-t border-line-subtle" />
      <div className={`${COLUMN} ${SECTION} grid gap-group border-t border-line-subtle lg:grid-cols-[5fr_7fr] lg:gap-group-lg`}>
        <Reveal className="flex flex-col gap-pad-md">
          <h2 className="font-display text-display-4xl font-semibold tracking-display text-text">{impactPage.promise.title}</h2>
          <ol className="flex flex-col gap-pad-sm">
            {impactPage.promise.items.map((item, i) => (
              <li key={item} className="grid grid-cols-[2rem_1fr] text-ui-lg text-pretty text-text">
                <span className="font-medium text-brand-text tabular-nums">{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal index={1} className="flex flex-col gap-pad-sm self-end rounded-surface bg-surface-sunken p-pad-md">
          <p className={LABEL}>{impactPage.accounts.label}</p>
          <p className="text-ui-md text-text-secondary">{impactPage.accounts.body}</p>
          <p className={NOTE}>{sampleNote}</p>
        </Reveal>
      </div>
    </>
  );
}

/**
 * Each tile's small picture of its number, drawn from the same figures: the year's months as
 * bars, one mark per well or school, and a ring for the share still working.
 */
function Mini({ id, value }: { id: string; value: number }) {
  if (id === "fitted") {
    const top = Math.max(...impactPage.months.values);
    return (
      <span className="flex h-12 items-end gap-1">
        {impactPage.months.values.map((v, i) => (
          <span key={i} className="flex-1 rounded-t-[2px] bg-(--nf-sea)" style={{ height: `${(v / top) * 100}%` }} />
        ))}
      </span>
    );
  }
  if (id === "working") {
    const r = 20;
    const c = 2 * Math.PI * r;
    return (
      <svg viewBox="0 0 48 48" className="size-12 -rotate-90">
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--eased-surface-active)" strokeWidth="7" />
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--nf-sea)" strokeWidth="7" strokeDasharray={`${(c * value) / 100} ${c}`} />
      </svg>
    );
  }
  return (
    <span className="flex h-12 flex-wrap content-end gap-1.5">
      {Array.from({ length: value }, (_, i) => (
        <span key={i} className={id === "wells" ? "h-5 w-2.5 rounded-t-pill bg-(--nf-sun)" : "h-4 w-6 rounded-[3px] bg-(--nf-water)"} />
      ))}
    </span>
  );
}

/** A number that rolls up from 0 the first time it is half in view; at its value from the start under reduced motion. */
function Rolling({ value, percent = false, className = "" }: { value: number; percent?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useSafeReducedMotion();
  const label = percent ? new Intl.NumberFormat(locale, { style: "percent" }).format(value) : value.toLocaleString(locale);
  return (
    <span ref={ref} className="block">
      <NumberRoll value={seen || reduced ? value : 0} format={percent ? { style: "percent" } : undefined} locale={locale} aria-hidden className={`tabular-nums ${className}`} />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** The filters fitted each month, drawn as twelve bars that rise 35ms apart on first sight. */
function Months() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useSafeReducedMotion();
  const { values, names, label } = impactPage.months;
  const top = Math.max(...values);
  return (
    <section aria-labelledby="months-title" className={`${COLUMN} pb-section`}>
      <div className="flex flex-col gap-pad-md">
        <h2 id="months-title" className="font-display text-display-2xl font-semibold tracking-display text-text">
          {label}
        </h2>
        <div ref={ref} className="grid h-64 grid-cols-12 items-end gap-1.5 sm:gap-3">
          {values.map((v, i) => (
            <div key={names[i]} className="flex h-full flex-col justify-end gap-2">
              <span className="text-center text-ui-xs text-text-muted tabular-nums max-sm:hidden">{v}</span>
              <span className="relative block w-full overflow-hidden rounded-t-control-xs" style={{ height: `${(v / top) * 100}%` }}>
                <motion.span
                  className="absolute inset-0 origin-bottom bg-(--nf-sea)"
                  initial={false}
                  animate={{ scaleY: seen || reduced ? 1 : 0 }}
                  transition={reduced ? instant : { ...enter, duration: 0.5, delay: i * stagger.item }}
                />
              </span>
            </div>
          ))}
        </div>
        <div aria-hidden className="grid grid-cols-12 gap-1.5 border-t border-line pt-2 text-center text-ui-xs text-text-muted sm:gap-3">
          {names.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <table className="sr-only">
          <caption>{label}</caption>
          <tbody>
            {values.map((v, i) => (
              <tr key={names[i]}>
                <th scope="row">{names[i]}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={NOTE}>
          {impactPage.year}. {sampleNote}
        </p>
      </div>
    </section>
  );
}
