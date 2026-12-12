"use client";

import { Button } from "../../button/button";
import { BaseLink } from "../_shared/base";
import { ProjectMap } from "./art";
import { formatMoney, projects, projectsPage, sampleNote, type Project } from "./content";
import { ProjectArt } from "./drawings";
import { useGift } from "./gift";
import { COLUMN, LABEL, LINK, NOTE, PageHead, Reveal } from "./kit";
import { NotFound } from "./not-found";
import { fundedOf } from "./projects";

const PINS = projects.map((p) => ({ slug: p.slug, ...p.pin }));

/** A project's funding bar on a sunken track, drawn to its whole percentage. */
function Funded({ project, className = "h-2" }: { project: Project; className?: string }) {
  return (
    <span aria-hidden className={`relative block w-full overflow-hidden rounded-pill bg-surface-sunken ${className}`}>
      <span className="absolute inset-y-0 left-0 w-full origin-left rounded-pill bg-(--nf-sea)" style={{ transform: `scaleX(${fundedOf(project) / 100})` }} />
    </span>
  );
}

/** The map with one project's pin lifted, as the picture at the head of its card or page. */
function Picture({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <div aria-hidden data-nf-sea="" className={`overflow-hidden bg-bg ${className}`}>
      <ProjectMap pins={PINS} active={slug} className="h-full w-full object-cover" />
    </div>
  );
}

/** One project as a card: its picture, area, name (the card's link, rule 59), summary on the large one, and its funding. */
function ProjectCard({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-surface border border-line-subtle bg-surface transition-[border-color,box-shadow] duration-(--eased-duration-standard) ease-standard hover-fine:border-line-strong hover-fine:shadow-raised">
      <ProjectArt slug={p.slug} className={`block w-full ${large ? "aspect-[16/11]" : "aspect-[16/8]"}`} />
      <div className="flex flex-1 flex-col gap-pad-sm p-pad-md">
        <p className={LABEL}>
          {p.area} · {p.kind}
        </p>
        <h2 className={`font-display font-semibold tracking-display text-balance text-text ${large ? "text-display-3xl" : "text-display-xl"}`}>
          <BaseLink href={`/projects/${p.slug}`} className="focus-ring rounded-control-xs after:absolute after:inset-0 after:rounded-surface">
            {p.name}
          </BaseLink>
        </h2>
        {large && <p className="text-ui-md text-pretty text-text-secondary">{p.summary}</p>}
        <div className="mt-auto flex flex-col gap-2 pt-pad-xs">
          <p className="flex items-baseline justify-between gap-pad-base text-ui-sm text-text-secondary tabular-nums">
            <span>{projectsPage.raised(formatMoney(p.raised), formatMoney(p.target))}</span>
            <span className="font-medium text-text">{fundedOf(p)}%</span>
          </p>
          <Funded project={p} />
        </div>
      </div>
    </article>
  );
}

/**
 * The projects index: the head and a line, then the projects in one grid, the first as a large
 * card down the left and the other four two by two beside it, each with its own drawn scene (a
 * home's filter, a school's tank, tap stands, the clinic tank, a hand pump).
 */
export function ProjectsIndex() {
  const [first, ...rest] = projects;
  return (
    <div className={`${COLUMN} flex flex-col gap-group pt-pad-xl pb-section`}>
      <PageHead label={projectsPage.label} title={projectsPage.title} lead={projectsPage.lead} />
      <div className="grid gap-tiles-lg lg:grid-cols-2">
        <Reveal className="h-full">
          <ProjectCard p={first} large />
        </Reveal>
        <ul className="grid gap-tiles-lg sm:grid-cols-2">
          {rest.map((p, i) => (
            <li key={p.slug}>
              <Reveal index={i % 2} className="h-full">
                <ProjectCard p={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <p className={NOTE}>
        {projectsPage.areaNote} {sampleNote}
      </p>
    </div>
  );
}

/**
 * One project: its name over two columns. On the left, its picture and its story (the summary,
 * what the money buys as counts, and a line from the people who run it). On the right, a card
 * that stays in view below the header: how far it is funded as a ring and in pounds, the way to
 * give (which carries the project through to the donate page), and where it is up to. An unknown
 * slug renders the 404.
 */
export function ProjectPage({ slug }: { slug: string }) {
  const { choose } = useGift();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  return (
    <div className={`${COLUMN} flex flex-col gap-pad-lg pt-pad-xl pb-section`}>
      <BaseLink href="/projects" className={`nf-rise inline-flex min-h-11 items-center self-start text-ui ${LINK}`}>
        {projectsPage.back}
      </BaseLink>
      <PageHead label={`${p.area} · ${p.kind}`} title={p.name} />
      <div className="grid gap-group lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-group-lg">
        <div className="flex min-w-0 flex-col gap-group">
          <Picture slug={p.slug} className="nf-rise aspect-[16/10] rounded-surface [--i:2]" />
          <Reveal className="flex flex-col gap-pad-md">
            <p className="max-w-2xl text-ui-lg text-pretty text-text">{p.summary}</p>
            <h2 className="font-display text-display-2xl font-semibold tracking-display text-text">{projectsPage.builds}</h2>
            <dl className="grid grid-cols-2 gap-tiles-lg sm:grid-cols-3">
              {p.builds.map((b) => (
                <div key={b.label} className="flex flex-col-reverse justify-end gap-1 border-t border-line pt-pad-base">
                  <dt className="text-ui-md text-text-secondary">{b.label}</dt>
                  <dd className="font-display text-display-5xl font-bold tracking-[-0.05em] text-text tabular-nums">{b.count}</dd>
                </div>
              ))}
            </dl>
            <p className="max-w-2xl text-ui-md text-pretty text-text-secondary">{p.story}</p>
            <p className={NOTE}>
              {projectsPage.areaNote} {sampleNote}
            </p>
          </Reveal>
        </div>
        <aside aria-label={projectsPage.progress} className="lg:sticky lg:top-[calc(var(--nf-header)+1.5rem)] lg:self-start">
          <div className="flex flex-col gap-pad-md rounded-surface border border-line-subtle bg-surface p-pad-md shadow-raised">
            <div className="flex items-center gap-pad-base">
              <Ring pct={fundedOf(p)} />
              <p className="flex flex-col">
                <span className="font-display text-display-2xl font-semibold tracking-display text-text tabular-nums">{formatMoney(p.raised)}</span>
                <span className="text-ui text-text-secondary">{projectsPage.of(formatMoney(p.target))}</span>
              </p>
            </div>
            <Button variant="primary" size="lg" nativeButton={false} render={<BaseLink href="/donate" onClick={() => choose({ project: p.slug })} />} className="h-12! w-full">
              {projectsPage.give(p.name)}
            </Button>
            <h2 className="text-ui-md font-semibold text-text">{projectsPage.progress}</h2>
            <ol className="flex flex-col">
              {p.steps.map((s) => (
                <li key={s.label} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-in border-t border-line-subtle py-2.5">
                  <span aria-hidden className={`size-3 rounded-full ${s.done ? "bg-(--nf-sea)" : "border-2 border-line-strong"}`} />
                  <span className="text-ui text-text">{s.label}</span>
                  <span className={`text-ui-sm ${s.done ? "text-text-secondary" : "font-medium text-brand-text"}`}>{s.done ? projectsPage.done : projectsPage.next}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** How far a project is funded, as a ring with the percentage in it. Drawn once, still. */
function Ring({ pct }: { pct: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative flex size-16 shrink-0 items-center justify-center">
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--eased-surface-active)" strokeWidth="7" />
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--nf-sea)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} />
      </svg>
      <span className="relative text-ui-sm font-semibold text-text tabular-nums">{pct}%</span>
    </span>
  );
}
