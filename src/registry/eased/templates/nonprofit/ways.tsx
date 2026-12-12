import { BaseLink } from "../_shared/base";
import { giving, ways } from "./content";
import { WayArt } from "./drawings";
import { countOf, unitsFor } from "./giving";
import { COLUMN, LABEL, Reveal, SECTION, TITLE } from "./kit";

/** A way's worked figure: the families its example gift reaches in a year, counted from the unit cost (a matched gift counts twice). */
function figureOf(figure: (typeof ways.items)[number]["figure"]) {
  if (!figure) return ways.noFigure;
  const amount = figure.matched ? figure.amount * 2 : figure.amount;
  return figure.say(countOf(unitsFor(amount, figure.frequency, giving.unit), giving.unit));
}

/**
 * Other ways to give: the heading and a line on the left; on the right the four ways as cards two
 * by two, each with its own drawing, a line on what it involves, a worked figure for what it does
 * (from the same unit cost as every other figure) and the way in. The whole card is its link
 * (rule 59).
 */
export function Ways() {
  return (
    <section aria-labelledby="ways-title" className={`${COLUMN} ${SECTION} grid gap-group lg:grid-cols-[4fr_8fr] lg:gap-group-lg`}>
      <Reveal className="flex flex-col gap-pad-sm lg:sticky lg:top-[calc(var(--nf-header)+2rem)] lg:self-start">
        <p className={LABEL}>{ways.label}</p>
        <h2 id="ways-title" className={TITLE}>
          {ways.title}
        </h2>
        <p className="max-w-sm text-ui-md text-pretty text-text-secondary">{ways.body}</p>
      </Reveal>
      <ul className="grid gap-tiles-lg sm:grid-cols-2">
        {ways.items.map((w, i) => (
          <li key={w.id}>
            <Reveal index={i % 2} className="h-full">
              <article className="group relative flex h-full flex-col gap-pad-sm rounded-surface border border-line-subtle bg-surface p-pad-md transition-[border-color,box-shadow] duration-(--eased-duration-standard) ease-standard hover-fine:border-line-strong hover-fine:shadow-raised">
                <WayArt id={w.id} className="h-24 w-32" />
                <h3 className="mt-pad-xs text-display-xl font-semibold tracking-display text-text">{w.title}</h3>
                <p className="text-ui-md text-pretty text-text-secondary">{w.body}</p>
                <p className="rounded-control-sm bg-surface-sunken px-pad-sm py-2 text-ui text-pretty text-text">{figureOf(w.figure)}</p>
                <BaseLink
                  href={w.href}
                  className="focus-ring mt-auto inline-flex min-h-11 items-center gap-1.5 self-start rounded-control-xs text-ui font-medium text-brand-text after:absolute after:inset-0 after:rounded-surface"
                >
                  {w.cta}
                  <svg viewBox="0 0 16 16" className="size-4 shrink-0 transition-transform duration-(--eased-duration-fast) ease-standard group-hover-fine:translate-x-0.5" fill="none" aria-hidden>
                    <path d="M3.5 8h9m-3.5-3.75L12.75 8 9 11.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </BaseLink>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
