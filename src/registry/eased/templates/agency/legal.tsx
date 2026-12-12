"use client";

import { legal, legalNote, legalUpdated } from "./content-legal";
import { COLUMN, PageHead, Reveal, formatDay } from "./kit";

/**
 * A legal page, /privacy or /imprint: the note that the text is a sample, the title and when it
 * changed, then each part as a row of one grid, its heading on the left and its text on the
 * right, so every heading and paragraph starts on one x.
 */
export function LegalPage({ doc }: { doc: keyof typeof legal }) {
  const page = legal[doc];
  return (
    <article aria-labelledby="page-title" className={`${COLUMN} pt-section-sm pb-group`}>
      <p role="note" className="mb-pad-lg flex items-center gap-2 rounded-panel bg-surface-sunken px-pad-base py-in text-ui text-text-secondary">
        <span aria-hidden className="size-2 shrink-0 rounded-[2px] bg-(--tessera-tile)" />
        {legalNote}
      </p>
      <PageHead title={page.title} lead={page.intro}>
        <p className="text-ui-sm text-text-muted">
          {legalUpdated} <time dateTime={page.updated}>{formatDay(page.updated)}</time>
        </p>
      </PageHead>
      <div className="mt-group border-t border-line-subtle">
        {page.sections.map((s, i) => (
          <Reveal key={s.title} index={Math.min(i, 4)}>
            <section className="grid gap-x-pad-lg gap-y-in border-b border-line-subtle py-pad-md md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <h2 className="text-ui-md font-medium text-text">{s.title}</h2>
              <div className="flex max-w-2xl flex-col gap-2">
                {s.body.map((line) => (
                  <p key={line} className="text-ui-md text-pretty text-text-secondary">
                    {line}
                  </p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </article>
  );
}
