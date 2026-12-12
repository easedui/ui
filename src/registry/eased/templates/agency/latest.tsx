"use client";

import { Badge } from "../../badge/badge";
import { latest } from "./content";
import { NoteCover } from "./covers";
import { Arrow, Reveal, Section, useHref } from "./kit";

const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/**
 * The careers and latest strip, laid out as a studio's news list: the heading holds the first of
 * four columns while the notes (press, writing, a role) run down the other three, each a ruled
 * row with its drawn cover (a piece of the story it heads: the poster, the talk slide, the job
 * card, the report) beside the kind, date, title and a line, the whole row one link to its
 * journal or job post. The open roles follow as a ruled list on the same four columns, so the
 * covers, roles and arrows all start on one x (rule 103).
 */
export function Latest() {
  const to = useHref();
  return (
    <Section id="latest" label={latest.label} className="flex flex-col gap-group">
      <div className="grid gap-x-tiles gap-y-pad-lg lg:grid-cols-4">
        <Reveal className="lg:sticky lg:top-20 lg:self-start">
          <p className="max-w-2xl font-display text-display-3xl font-medium tracking-display text-balance text-text">{latest.title}</p>
        </Reveal>
        <ol className="border-t border-line-subtle lg:col-span-3 lg:grid lg:grid-cols-subgrid">
          {latest.items.map((item, i) => (
            <li key={item.title} className="lg:col-span-3 lg:grid lg:grid-cols-subgrid">
              <Reveal
                index={i}
                className="group relative grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-x-pad-md border-b border-line-subtle py-pad-md sm:grid-cols-[12rem_minmax(0,1fr)] lg:col-span-3 lg:grid-cols-subgrid lg:gap-x-tiles"
              >
                <div className="image-ring relative aspect-square overflow-hidden rounded-panel bg-surface-sunken text-text sm:aspect-[3/2]">
                  <NoteCover art={item.art} />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5 sm:gap-in lg:col-span-2">
                  <p className="flex items-center gap-2 text-ui-sm text-text-muted">
                    <Badge tone={item.kind === "Careers" ? "brand" : "neutral"}>{item.kind}</Badge>
                    <time dateTime={item.date} className="tabular-nums">
                      {DATE.format(new Date(`${item.date}T00:00:00Z`))}
                    </time>
                  </p>
                  <h3 className="max-w-2xl text-ui-lg font-medium text-pretty text-text sm:text-display-xl">
                    <a
                      href={to(item.href)}
                      className="focus-ring rounded-control-xs transition-colors duration-(--eased-duration-fast) ease-standard group-hover-fine:text-text-secondary after:absolute after:inset-0"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className="max-w-xl text-ui-md text-pretty text-text-secondary max-sm:hidden">{item.line}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      {/* The news list's four columns, so the roles start on the covers' edge (rule 101). */}
      <Reveal className="grid gap-x-tiles gap-y-in lg:grid-cols-4">
        <h3 id="roles" className="scroll-mt-4 text-ui-md font-medium text-text">
          {latest.roles.title}
        </h3>
        <div className="flex flex-col gap-pad-base lg:col-span-3">
          <ul className="grid grid-cols-[minmax(0,1fr)_auto] border-t border-line-subtle sm:grid-cols-[minmax(0,1fr)_auto_auto]">
            {latest.roles.items.map((role) => (
              <li key={role.title} className="group relative col-span-full grid grid-cols-subgrid items-center gap-x-pad-md border-b border-line-subtle py-pad-sm">
                <a
                  href={to(`/careers/${role.slug}`)}
                  className="focus-ring rounded-control-xs text-ui-md text-text after:absolute after:inset-0"
                >
                  {role.title}
                </a>
                <span className="text-ui text-text-muted max-sm:hidden">{role.place}</span>
                <Arrow className="text-text-muted" />
              </li>
            ))}
          </ul>
          <p className="text-ui text-text-secondary">
            Write to{" "}
            <a href={latest.roles.link.href} className="focus-ring rounded-control-xs font-medium text-text underline decoration-line-strong underline-offset-4 hover-fine:decoration-text">
              {latest.roles.link.label}
            </a>{" "}
            with your work and a few lines about you.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
