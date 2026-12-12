import type { ReactNode } from "react";
import { BaseLink } from "./base";
import type { HeadingLevel } from "./heading";

/**
 * A site footer from typed content: the template's brand lockup and newsletter field on one
 * side, the link columns on the other, then a ruled line with the legal line, the legal links
 * and the social links. Page links go through `BaseLink`, so they follow the mount.
 */

export type FooterLink = { label: string; href: string };

/** A social profile. With an `icon`, the label is read out but not shown. */
export type SocialLink = FooterLink & { icon?: ReactNode };

/** Every word and link of a footer, for a template's content file. */
export type FooterContent = {
  /** Each column is a `<nav>` named by its title. */
  columns: readonly { title: string; links: readonly FooterLink[] }[];
  /** The bottom line ("© 2026 Larch, Inc."), and the legal pages beside it in a nav named by `label` ("Legal"). */
  legal: { line: ReactNode; label: string; links?: readonly FooterLink[] };
  /** The profiles, in a nav named by `label` ("Elsewhere"). */
  social?: { label: string; links: readonly SocialLink[] };
};

export type FooterProps = FooterContent & {
  /** The template's wordmark or lockup, top of the leading side. */
  brand?: ReactNode;
  /** The template's newsletter field (`EmailCapture`, with its own line above it), under the brand. */
  newsletter?: ReactNode;
  /** The column titles' level. Default 2. */
  headingLevel?: HeadingLevel;
  /** On the `<footer>`: its column, padding and gaps. */
  className?: string;
  /** On the columns' grid: two columns, then as many as fit 9rem from sm. Yours win: "sm:grid-cols-3". */
  columnsClassName?: string;
  /** On every link: the template's type and hover. */
  linkClassName?: string;
};

const LINK = "focus-ring rounded-control-xs transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:text-text";

/** Links are keyed by label and href together: two columns may share an href, never both. */
const key = (l: FooterLink) => `${l.label} ${l.href}`;

export function Footer({ columns, legal, social, brand, newsletter, headingLevel = 2, className = "", columnsClassName = "", linkClassName = "" }: FooterProps) {
  const link = `${LINK} ${linkClassName}`;
  const lead = brand || newsletter;
  const H = `h${headingLevel}` as const;
  return (
    <footer className={`flex flex-col [:where(&)]:gap-group ${className}`}>
      <div className={`grid gap-group ${lead ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-group-lg" : ""}`}>
        {lead && (
          <div className="flex min-w-0 flex-col items-start gap-pad-lg">
            {brand}
            {newsletter}
          </div>
        )}
        <div
          className={`grid [:where(&)]:grid-cols-2 [:where(&)]:gap-pad-lg sm:[:where(&)]:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] ${columnsClassName}`}
        >
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex min-w-0 flex-col gap-in">
              <H className="text-ui-sm font-medium text-text-muted">{column.title}</H>
              <ul className="flex flex-col gap-2 text-ui text-text-secondary">
                {column.links.map((l) => (
                  <li key={key(l)}>
                    <BaseLink href={l.href} className={link}>
                      {l.label}
                    </BaseLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-pad-md gap-y-in border-t border-line-subtle pt-pad-md text-ui-sm text-text-muted">
        <p className="tabular-nums">{legal.line}</p>
        <div className="flex flex-wrap items-center gap-x-pad-md gap-y-in">
          {legal.links && legal.links.length > 0 && (
            <nav aria-label={legal.label}>
              <ul className="flex flex-wrap gap-x-pad-md gap-y-in">
                {legal.links.map((l) => (
                  <li key={key(l)}>
                    <BaseLink href={l.href} className={link}>
                      {l.label}
                    </BaseLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {social && <Social {...social} className={link} />}
        </div>
      </div>
    </footer>
  );
}

function Social({ label, links, className }: NonNullable<FooterContent["social"]> & { className: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap items-center gap-x-pad-sm gap-y-in">
        {links.map((l) => (
          <li key={key(l)} className="flex">
            <BaseLink href={l.href} className={`${className} ${l.icon ? "inline-flex size-6 items-center justify-center [&_svg]:size-4 [&_svg]:shrink-0" : ""}`}>
              {l.icon ? (
                <>
                  <span aria-hidden className="contents">
                    {l.icon}
                  </span>
                  <span className="sr-only">{l.label}</span>
                </>
              ) : (
                l.label
              )}
            </BaseLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
