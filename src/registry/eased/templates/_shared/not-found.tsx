import { useId, type ReactNode } from "react";

/**
 * The bones of a not-found page: the template's artwork, the headline as the page's h1, a line
 * on what happened and the pages people usually want. Everything you see is the template's:
 * this only orders it, names it and keeps the artwork out of the accessibility tree.
 */

export type NotFoundPageProps = {
  /** The template's own artwork: a drawing, its mark with a piece missing, the code set large. Hidden from screen readers. */
  art?: ReactNode;
  /** The headline, the page's h1: "This page has moved on." */
  title: ReactNode;
  /** One line on what happened and what to do. */
  body?: ReactNode;
  /** The way out: the template's own links, in a `<nav>` named by `linksLabel`. */
  links?: ReactNode;
  /** The links' accessible name: "Pages people look for". */
  linksLabel: string;
  /** On the root, a one-column grid with the art first: your column and padding, or columns that put the art beside the text. */
  className?: string;
  /** On the h1: the template's face and size. Default: display 4xl, 5xl from sm. */
  titleClassName?: string;
};

export function NotFoundPage({ art, title, body, links, linksLabel, className = "", titleClassName = "" }: NotFoundPageProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={`grid [:where(&)]:gap-pad-lg ${className}`}>
      {art && <div aria-hidden>{art}</div>}
      <div className="flex min-w-0 flex-col items-start gap-pad-lg">
        <div className="flex max-w-2xl flex-col gap-pad-base">
          <h1
            id={id}
            className={`text-balance text-text [:where(&)]:font-display [:where(&)]:text-display-4xl [:where(&)]:font-medium [:where(&)]:tracking-display sm:[:where(&)]:text-display-5xl ${titleClassName}`}
          >
            {title}
          </h1>
          {body && <p className="text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{body}</p>}
        </div>
        {links && <nav aria-label={linksLabel}>{links}</nav>}
      </div>
    </section>
  );
}
