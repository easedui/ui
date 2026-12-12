"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { BaseLink } from "../_shared/base";
import { ProjectMap } from "./art";
import { projects, projectsBand, type Project } from "./content";
import { COLUMN, LABEL, LINK, Reveal, SECTION } from "./kit";

/** A project's progress as a whole percentage, rounded down so it never reads as done before it is. */
export const fundedOf = (p: Project) => Math.min(100, Math.floor((p.raised / p.target) * 100));

/**
 * The projects, on a full-bleed band of the sea: a centred heading, then the drawn map of the
 * five invented areas beside the five projects as a list. One project is open at a time, with a
 * line over it filled to how far it is funded, its summary and a link to its page; the others
 * show their names. Choosing one (a click, a tap, focus, or a resting mouse after 120ms) opens it
 * and lifts its pin on the map, which is decoration: the list says it all.
 */
export function ProjectsBand() {
  const [open, setOpen] = useState(projects[0].slug);
  const reduced = useSafeReducedMotion();
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const choose = (slug: string, delay = 0) => {
    window.clearTimeout(timer.current);
    if (delay) timer.current = window.setTimeout(() => setOpen(slug), delay);
    else setOpen(slug);
  };
  return (
    <section aria-labelledby="projects-title" data-nf-sea="" className="bg-bg text-text">
      <div className={`${COLUMN} ${SECTION} flex flex-col gap-group`}>
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-pad-sm text-center">
          <p className={LABEL}>{projectsBand.label}</p>
          <h2 id="projects-title" className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            {projectsBand.title}
          </h2>
          <p className="text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{projectsBand.body}</p>
        </Reveal>
        <div className="grid gap-group lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-group-lg">
          <Reveal>
            <figure className="relative rounded-surface border border-line-subtle bg-surface-sunken p-pad-base sm:p-pad-md">
              <ProjectMap pins={projects.map((p) => ({ slug: p.slug, ...p.pin }))} active={open} className="w-full" />
              <figcaption className="sr-only">{projectsBand.mapLabel}</figcaption>
            </figure>
          </Reveal>
          <ul className="flex flex-col" onPointerLeave={() => window.clearTimeout(timer.current)}>
            {projects.map((p) => {
              const on = p.slug === open;
              return (
                <li key={p.slug} className="relative border-t border-line-subtle pt-pad-sm pb-pad-xs">
                  {on && (
                    <span aria-hidden className="absolute -top-px left-0 h-0.5 w-full origin-left bg-(--nf-sun)" style={{ transform: `scaleX(${fundedOf(p) / 100})` }} />
                  )}
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`project-${p.slug}`}
                    onClick={() => choose(p.slug)}
                    onFocus={() => choose(p.slug)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && choose(p.slug, 120)}
                    className={`focus-ring flex min-h-11 w-full items-baseline justify-between gap-pad-base rounded-control-sm text-left transition-colors duration-(--eased-duration-fast) ease-standard ${
                      on ? "text-text" : "text-text-secondary hover-fine:text-text"
                    }`}
                  >
                    <span className="font-display text-display-xl font-semibold tracking-display">{p.name}</span>
                    <span className="shrink-0 text-ui-sm tabular-nums">{projectsBand.funded(`${fundedOf(p)}%`)}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        key={p.slug}
                        id={`project-${p.slug}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: reduced ? reducedFade : enter }}
                        exit={{ opacity: 0, transition: exitFast }}
                        className="flex flex-col items-start gap-pad-xs pb-pad-sm"
                      >
                        <p className="text-ui-sm text-text-muted">{p.area}</p>
                        <p className="max-w-md text-ui-md text-pretty text-text-secondary">{p.summary}</p>
                        <BaseLink href={`/projects/${p.slug}`} className={`inline-flex min-h-11 items-center text-ui ${LINK}`}>
                          {projectsBand.read(p.name)}
                        </BaseLink>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
            <li className="border-t border-line-subtle pt-pad-sm">
              <BaseLink href={projectsBand.all.href} className={`inline-flex min-h-11 items-center text-ui-md ${LINK}`}>
                {projectsBand.all.label}
              </BaseLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
