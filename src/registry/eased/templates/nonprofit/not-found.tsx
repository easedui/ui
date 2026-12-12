import { BaseLink } from "../_shared/base";
import { NotFoundPage } from "../_shared/not-found";
import { EmptyJar } from "./art";
import { notFound } from "./content";
import { COLUMN, LINK } from "./kit";

/** The 404: an empty jar on its side, and the pages people look for. */
export function NotFound() {
  return (
    <NotFoundPage
      art={<EmptyJar className="w-full max-w-md" />}
      title={notFound.title}
      body={notFound.body}
      linksLabel={notFound.linksLabel}
      links={
        <ul className="flex flex-wrap gap-x-pad-lg gap-y-in">
          {notFound.links.map((l) => (
            <li key={l.href}>
              <BaseLink href={l.href} className={`inline-flex min-h-11 items-center text-ui-md ${LINK}`}>
                {l.label}
              </BaseLink>
            </li>
          ))}
        </ul>
      }
      className={`${COLUMN} gap-pad-lg pt-group pb-section lg:grid-cols-2 lg:items-center lg:gap-group-lg`}
      titleClassName="font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance"
    />
  );
}
