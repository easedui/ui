"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { enter, exit, reducedFade, smooth, useSafeReducedMotion } from "../../lib/motion";
import { Segmented } from "../../segmented/segmented";
import { ClientCover } from "./client-art";
import { projects, work, type Discipline, type Project } from "./content";
import { ArrowLink, Section, useHref } from "./kit";

type Filter = "All" | Discipline;

/**
 * Where a cover sits in the grid from lg, by its place in the filtered list, as a studio's work
 * grid runs: rows of a wide cover and a narrow one on twelve columns (7 and 5), the wide one
 * swapping sides each row, and a last cover on its own across the page. The narrow cover takes
 * its row's height from the wide one.
 */
function span(i: number, count: number) {
  if (i === count - 1 && count % 2 === 1) return { li: "lg:col-span-12", cover: "lg:aspect-[2/1]" };
  return i % 4 === 0 || i % 4 === 3 ? { li: "lg:col-span-7", cover: "lg:aspect-[16/9]" } : { li: "lg:col-span-5", cover: "lg:aspect-auto lg:min-h-0 lg:flex-1" };
}

/**
 * Selected work: a filter by discipline over a grid of covers in two sizes, each cover the
 * client's work as its case study opens. Filtering fades the leavers out and slides the rest to
 * their new places on the smooth spring; a cover whose size changes is a new item, so it
 * cross-fades instead and the drawings never stretch. The count shown is announced politely.
 * Under reduced motion the grid changes at once with a fade.
 */
export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const reduced = useSafeReducedMotion();
  const shown = filter === "All" ? projects : projects.filter((p) => p.disciplines.includes(filter));
  const options = [work.all, ...work.filters].map((value) => ({ value: value as Filter, label: value }));

  return (
    <Section id="work" label={work.label} className="flex flex-col gap-pad-lg">
      <div className="flex flex-wrap items-center justify-between gap-in">
        <div className="max-w-full overflow-x-auto [scrollbar-width:none]">
          <Segmented options={options} value={filter} onValueChange={setFilter} aria-label="Filter by discipline" />
        </div>
        <ArrowLink href={work.more.href}>{work.more.label}</ArrowLink>
      </div>
      <p aria-live="polite" className="sr-only">
        {shown.length === 1 ? work.results.one : work.results.other.replace("{count}", String(shown.length))}
      </p>
      <ul className="grid gap-x-tiles gap-y-pad-lg overflow-x-clip sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-group">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p, i) => {
            const place = span(i, shown.length);
            return (
              <motion.li
                key={`${p.id}-${place.li}`}
                layout={reduced ? false : "position"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: reduced ? reducedFade : exit }}
                transition={reduced ? reducedFade : { layout: smooth, opacity: enter }}
                className={`flex min-w-0 flex-col ${place.li}`}
              >
                <WorkCard project={p} coverClassName={place.cover} />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </Section>
  );
}

/**
 * A cover and its caption; the whole card is one link (rule 59), its cover lifting a shade on
 * hover. `coverClassName` sizes the cover (4:3 unless it says otherwise).
 */
export function WorkCard({ project, coverClassName = "" }: { project: Project; coverClassName?: string }) {
  const to = useHref();
  return (
    <article className="group relative flex flex-1 flex-col gap-in">
      <div className={`image-ring relative aspect-[4/3] overflow-hidden rounded-panel ${coverClassName}`}>
        <div aria-hidden className="absolute inset-0 transition-transform duration-(--eased-duration-fast) ease-enter group-hover-fine:scale-[1.02] reduced:transition-none">
          <ClientCover id={project.id} />
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-in">
          <h3 className="text-ui-md font-medium text-text">
            <a href={to(`/work/${project.id}`)} className="focus-ring rounded-control-xs after:absolute after:inset-0 after:rounded-panel">
              {project.client}
            </a>
          </h3>
          <span className="text-ui text-text-muted tabular-nums">{project.year}</span>
        </div>
        <p className="text-ui text-pretty text-text-secondary">{project.title}</p>
        <p className="text-ui-sm text-text-muted">{project.disciplines.join(", ")}</p>
      </div>
    </article>
  );
}
