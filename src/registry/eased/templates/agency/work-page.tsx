"use client";

import { ClientCover } from "./client-art";
import { projects, workPage } from "./content";
import { COLUMN, LABEL, Reveal, useHref } from "./kit";

/**
 * The full index of work: the page's title and a line, then every project as a row of one
 * shared grid (rule 103): a small cover, the client, the project, its disciplines and its year,
 * each column starting on one line. Below sm a row stacks to cover and text. Each row is one
 * link to its case study.
 */
export function WorkPage() {
  const to = useHref();
  return (
    <section aria-labelledby="work-title" className={`${COLUMN} pt-section-sm pb-group`}>
      <Reveal className="flex flex-col gap-pad-base">
        <h1 id="work-title" className="font-display text-display-5xl font-medium tracking-display text-text sm:text-display-6xl">
          {workPage.title}
        </h1>
        <p className="max-w-xl text-ui-md text-pretty text-text-secondary">{workPage.lead}</p>
      </Reveal>
      <div className="mt-group grid grid-cols-[7rem_minmax(0,1fr)] gap-x-pad-md md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)_auto]">
        {/* Column names for sighted readers; each row says what it is on its own. */}
        <div aria-hidden className={`col-span-full grid grid-cols-subgrid border-b border-line-subtle pb-in ${LABEL} max-md:hidden`}>
          <span />
          <span>{workPage.columns.client}</span>
          <span>{workPage.columns.project}</span>
          <span>{workPage.columns.disciplines}</span>
          <span className="text-right">{workPage.columns.year}</span>
        </div>
        <ol className="col-span-full grid grid-cols-subgrid">
          {projects.map((p, i) => (
            <li key={p.id} id={p.id} className="col-span-full grid scroll-mt-4 grid-cols-subgrid">
              <Reveal index={Math.min(i, 4)} className="group relative col-span-full grid grid-cols-subgrid items-center border-b border-line-subtle py-pad-sm">
                <span aria-hidden className="image-ring relative aspect-[4/3] overflow-hidden rounded-control-sm [--art-min:0]">
                  <span className="absolute inset-0">
                    <ClientCover id={p.id} />
                  </span>
                </span>
                <span className="flex min-w-0 flex-col gap-1 md:contents">
                  <a
                    href={to(`/work/${p.id}`)}
                    className="focus-ring self-start rounded-control-xs text-ui-lg font-medium text-text transition-colors duration-(--eased-duration-fast) ease-standard group-hover-fine:text-text-secondary after:absolute after:inset-0 md:self-center md:text-display-xl"
                  >
                    {p.client}
                  </a>
                  <span className="text-ui text-pretty text-text-secondary">{p.title}</span>
                  <span className="text-ui-sm text-text-muted md:text-ui">{p.disciplines.join(", ")}</span>
                  <span className="text-ui-sm text-text-muted tabular-nums md:text-right md:text-ui">{p.year}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
