import { BaseLink } from "../_shared/base";
import { NotFoundPage } from "../_shared/not-found";
import { notFound } from "./content";
import { COLUMN, LABEL, Mark } from "./kit";

/** The 404: a place in line that doesn't exist, drawn as a ticket, and the pages people look for. */
export function NotFound() {
  return (
    <NotFoundPage
      art={
        <div className="flex w-full max-w-sm flex-col gap-pad-base rounded-surface border border-dashed border-line-strong p-pad-md text-text-muted">
          <span className="flex items-center justify-between">
            <Mark className="size-5" />
            <span className={LABEL}>{notFound.ticket}</span>
          </span>
          <span className="font-display text-[min(8rem,28vw)] leading-none font-semibold tracking-[-0.05em] tabular-nums">#{notFound.art}</span>
        </div>
      }
      title={notFound.title}
      body={notFound.body}
      linksLabel={notFound.linksLabel}
      links={
        <ul className="flex flex-wrap gap-x-pad-lg gap-y-in">
          {notFound.links.map((l) => (
            <li key={l.href}>
              <BaseLink
                href={l.href}
                className="focus-ring inline-flex min-h-11 items-center rounded-control-xs text-ui-md font-medium text-brand-text underline decoration-brand-line underline-offset-4"
              >
                {l.label}
              </BaseLink>
            </li>
          ))}
        </ul>
      }
      className={`${COLUMN} gap-pad-lg pt-group pb-section lg:grid-cols-2 lg:items-center lg:gap-group-lg`}
      titleClassName="font-display text-display-5xl font-semibold tracking-display text-balance sm:text-display-6xl"
    />
  );
}
