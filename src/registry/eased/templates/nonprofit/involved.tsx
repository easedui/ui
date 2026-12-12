"use client";

import { ContactForm, type ContactValues } from "../_shared/contact-form";
import type { SubmitHandler } from "../_shared/send";
import { appeal, involvedPage } from "./content";
import { WayArt } from "./drawings";
import { printDay, useNow } from "./gift";
import { nextMonthly } from "./giving";
import { COLUMN, FORM_TARGETS, PageHead, Reveal } from "./kit";

/** Each way in's own drawing. */
const ART: Record<string, string> = { volunteer: "volunteer", fundraise: "medal", workplace: "workplace" };

/**
 * Get involved: three ways to give time as numbered columns, each with its own drawing in a
 * tinted circle, a line on what it is, and what it takes, what you get and when it next happens
 * (worked out on the visitor's device from its monthly rule, so it is never stale; the rule shows
 * until then). Then one enquiry form (template-core's ContactForm) that asks which. It sends
 * nothing until you pass `onSubmit` (README, "Before you ship").
 */
export function Involved({ onSubmit }: { onSubmit?: SubmitHandler<ContactValues> }) {
  const now = useNow();
  return (
    <div className={`${COLUMN} flex flex-col gap-group-lg pt-pad-xl pb-section`}>
      <PageHead label={involvedPage.label} title={involvedPage.title} lead={involvedPage.lead} />
      <ol className="grid gap-group md:grid-cols-3 md:gap-tiles-lg">
        {involvedPage.options.map((o, i) => {
          const next = now ? printDay(nextMonthly(o.next.nth, o.next.weekday, appeal.timeZone, now), "short") : null;
          return (
            <li key={o.id}>
              <Reveal index={i} className="flex h-full flex-col gap-pad-sm">
                <div aria-hidden className="relative mx-auto flex size-48 items-center justify-center rounded-full bg-brand-subtle">
                  <span className="absolute top-2 left-2 flex size-9 items-center justify-center rounded-full bg-surface text-ui font-semibold text-text tabular-nums shadow-resting">
                    {i + 1}
                  </span>
                  <WayArt id={ART[o.id]} className="w-32" />
                </div>
                <h2 className="mt-pad-xs text-center font-display text-display-2xl font-semibold tracking-display text-text">{o.title}</h2>
                <p className="text-center text-ui-md text-pretty text-text-secondary">{o.body}</p>
                <dl className="mt-auto flex flex-col border-t border-line-subtle text-ui">
                  {[
                    { k: involvedPage.labels.time, v: o.time },
                    { k: involvedPage.labels.get, v: o.get },
                    { k: involvedPage.labels.next, v: `${o.next.name}, ${next ?? o.next.rule}` },
                  ].map((row) => (
                    <div key={row.k} className="grid grid-cols-[5rem_1fr] gap-pad-xs border-b border-line-subtle py-2">
                      <dt className="text-text-muted">{row.k}</dt>
                      <dd className="text-text">{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </li>
          );
        })}
      </ol>
      <Reveal className="grid gap-group rounded-surface bg-surface-sunken p-pad-md sm:p-pad-xl lg:grid-cols-[4fr_8fr]">
        <h2 className="font-display text-display-4xl font-semibold tracking-display text-balance text-text">{involvedPage.form.label}</h2>
        <ContactForm {...involvedPage.form} onSubmit={onSubmit} className={`sm:grid-cols-2 ${FORM_TARGETS}`} sentClassName="rounded-panel bg-surface p-pad-lg" />
      </Reveal>
    </div>
  );
}
