"use client";

import { Badge } from "../../badge/badge";
import { projects, services, type ServiceId } from "./content";
import { servicePages, servicesPage } from "./content-services";
import { Arrow, COLUMN, PageHead, Reveal, Section, useHref } from "./kit";
import { WorkCard } from "./work";

/**
 * The services index, /services: the four services as a ruled list, each row its number, name,
 * line and deliverables, and the whole row one link to its page.
 */
export function ServicesIndex() {
  const to = useHref();
  return (
    <section aria-labelledby="page-title" className={`${COLUMN} pt-section-sm pb-group`}>
      <PageHead title={servicesPage.title} lead={servicesPage.lead} />
      <ol className="mt-group border-t border-line-subtle">
        {services.items.map((s, i) => (
          <li key={s.id}>
            <Reveal
              index={i}
              className="group relative grid gap-x-pad-md gap-y-in border-b border-line-subtle py-pad-lg md:grid-cols-[3rem_minmax(0,5fr)_minmax(0,7fr)_auto] md:items-baseline"
            >
              <span className="text-ui-sm text-text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-display-3xl font-medium tracking-display text-text">
                <a
                  href={to(`/services/${s.slug}`)}
                  className="focus-ring rounded-control-xs transition-colors duration-(--eased-duration-fast) ease-standard group-hover-fine:text-text-secondary after:absolute after:inset-0"
                >
                  {s.title}
                </a>
              </h2>
              <div className="flex flex-col gap-in">
                <p className="max-w-xl text-ui-md text-pretty text-text-secondary">{s.body}</p>
                <ul aria-label={`${s.title} includes`} className="flex flex-wrap gap-1.5">
                  {s.deliverables.map((d) => (
                    <li key={d}>
                      <Badge size="md">{d}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
              <Arrow className="text-text-muted max-md:hidden" />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * One service, /services/<slug>: its name and promise, the longer case beside a typical
 * project's facts, what it delivers, how it runs week by week and recent work that used it.
 */
export function ServicePage({ id }: { id: ServiceId }) {
  const service = services.items.find((s) => s.id === id) ?? services.items[0];
  const page = servicePages[id];
  const work = page.work.flatMap((w) => projects.filter((p) => p.id === w));
  const facts = [
    { term: servicesPage.facts.duration, value: page.engagement.duration },
    { term: servicesPage.facts.team, value: page.engagement.team },
    { term: servicesPage.facts.start, value: page.engagement.start },
  ];

  return (
    <>
      <div className={`${COLUMN} pt-section-sm`}>
        <PageHead back={servicesPage.back} title={service.title} lead={page.lead} />
      </div>

      <Section id="engagement" label={servicesPage.labels.engagement} className="grid gap-group lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-group-lg">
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
          {page.body.map((p) => (
            <p key={p.slice(0, 24)} className="text-ui-md text-pretty text-text-secondary sm:text-ui-lg">
              {p}
            </p>
          ))}
        </Reveal>
      </Section>

      <Section id="includes" label={servicesPage.labels.includes}>
        <ul className="grid gap-x-tiles gap-y-pad-lg sm:grid-cols-2 lg:grid-cols-4">
          {page.includes.map((d, i) => (
            <li key={d.title}>
              <Reveal index={i} className="flex flex-col gap-1.5 border-t border-line-subtle pt-in">
                <h3 className="text-display-xl font-medium text-text">{d.title}</h3>
                <p className="text-ui-md text-pretty text-text-secondary">{d.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="process" label={servicesPage.labels.process}>
        {/* One grid for every step, so the weeks, names and lines each start on one x (rule 103). */}
        <ol className="grid grid-cols-1 border-t border-line-subtle md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)]">
          {page.process.map((step, i) => (
            <li key={step.title} className="col-span-full grid md:grid-cols-subgrid">
              <Reveal index={i} className="col-span-full grid gap-x-pad-md gap-y-1 border-b border-line-subtle py-pad-md md:grid-cols-subgrid md:items-baseline">
                <span className="text-ui text-text-muted tabular-nums">{step.weeks}</span>
                <h3 className="text-display-xl font-medium text-text">{step.title}</h3>
                <p className="max-w-xl text-ui-md text-pretty text-text-secondary">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="work" label={servicesPage.labels.work}>
        <ul className="grid gap-x-tiles gap-y-pad-lg sm:grid-cols-2 lg:grid-cols-3">
          {work.map((p, i) => (
            <li key={p.id}>
              <Reveal index={i}>
                <WorkCard project={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
