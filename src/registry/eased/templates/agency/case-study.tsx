"use client";

import { ClientCover } from "./client-art";
import { projects, type Project } from "./content";
import { caseStudies, caseStudyPage } from "./content-work";
import { Arrow, COLUMN, LABEL, PageHead, Reveal, Section, useHref } from "./kit";

/**
 * A case study, /work/<id>: the project's title over its cover (the client's work, drawn) as wide as the
 * page, then the challenge beside the facts, what the studio made, three outcomes, the credits,
 * and the next project as one large link. Everything rises in once as it is reached.
 */
export function CaseStudy({ id }: { id: Project["id"] }) {
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const study = caseStudies[id];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    { term: caseStudyPage.facts.client, value: project.client },
    { term: caseStudyPage.facts.year, value: String(project.year) },
    { term: caseStudyPage.facts.disciplines, value: project.disciplines.join(", ") },
    { term: caseStudyPage.facts.duration, value: study.duration },
    { term: caseStudyPage.facts.team, value: study.team },
  ];

  return (
    <>
      <header className={`${COLUMN} pt-section-sm`}>
        <PageHead back={caseStudyPage.back} title={project.title} lead={project.line} size="md" />
        {/* The project's cover: the page's one image, as wide as the column. */}
        <Reveal index={1} className="mt-group">
          <div className="image-ring relative aspect-[4/3] overflow-hidden rounded-surface sm:aspect-[16/9]">
            <div aria-hidden className="absolute inset-0">
              <ClientCover id={id} />
            </div>
          </div>
        </Reveal>
      </header>

      <Section id="challenge" label={caseStudyPage.challenge} className="grid gap-group lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-group-lg">
        <Reveal>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-pad-md border-t border-line-subtle text-ui">
            {facts.map((f) => (
              <div key={f.term} className="col-span-full grid grid-cols-subgrid border-b border-line-subtle py-in">
                <dt className="text-text-muted">{f.term}</dt>
                <dd className="text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal index={1} className="flex max-w-2xl flex-col gap-pad-base">
          {study.challenge.map((p, i) => (
            <p key={p.slice(0, 24)} className={i === 0 ? "text-display-xl text-pretty text-text" : "text-ui-md text-pretty text-text-secondary sm:text-ui-lg"}>
              {p}
            </p>
          ))}
        </Reveal>
      </Section>

      <Section id="made" label={caseStudyPage.made}>
        <ol className="grid gap-x-tiles gap-y-pad-lg sm:grid-cols-2">
          {study.made.map((m, i) => (
            <li key={m.title}>
              <Reveal index={i} className="flex flex-col gap-1.5 border-t border-line-subtle pt-in">
                <span className="text-ui-sm text-text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-display-xl font-medium text-text">{m.title}</h3>
                <p className="max-w-lg text-ui-md text-pretty text-text-secondary">{m.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="outcomes" label={caseStudyPage.outcomes}>
        <dl className="grid gap-pad-lg sm:grid-cols-3">
          {study.outcomes.map((o, i) => (
            <Reveal key={o.label} index={i} className="flex flex-col gap-1">
              <dt className="max-w-xs text-ui text-pretty text-text-secondary">{o.label}</dt>
              <dd className="order-first font-display text-display-5xl font-medium tracking-display text-text tabular-nums">{o.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section id="credits" label={caseStudyPage.credits}>
        <Reveal>
          <dl className="grid gap-x-tiles gap-y-pad-md sm:grid-cols-2 lg:grid-cols-4">
            {study.credits.map((c) => (
              <div key={c.role} className="flex flex-col gap-1">
                <dt className={LABEL}>{c.role}</dt>
                {c.names.map((n) => (
                  <dd key={n} className="text-ui-md text-text">
                    {n}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <Section id="next" label={caseStudyPage.next}>
        <NextProject project={next} />
      </Section>
    </>
  );
}

/** The next project: its client's name large beside its cover, the whole card one link (rule 59). */
function NextProject({ project }: { project: Project }) {
  const to = useHref();
  return (
    <Reveal className="group relative grid items-center gap-pad-lg md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-group-lg">
      <div className="flex flex-col items-start gap-in">
        <h3 className="font-display text-display-5xl font-medium tracking-display text-text sm:text-display-6xl">
          <a href={to(`/work/${project.id}`)} className="focus-ring rounded-control-sm after:absolute after:inset-0 after:rounded-surface">
            {project.client}
          </a>
        </h3>
        <p className="max-w-md text-ui-md text-pretty text-text-secondary">{project.title}</p>
        <Arrow className="text-text-muted" />
      </div>
      <div className="image-ring relative aspect-[16/10] overflow-hidden rounded-panel">
        <div aria-hidden className="absolute inset-0 transition-transform duration-(--eased-duration-fast) ease-enter group-hover-fine:scale-[1.02] reduced:transition-none">
          <ClientCover id={project.id} />
        </div>
      </div>
    </Reveal>
  );
}
