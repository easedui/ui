import { useId, type ReactNode } from "react";

/**
 * A legal page (privacy, terms, imprint) from one typed document: the title, when it last
 * changed and an intro, then a contents list beside the sections, which stays in view from lg.
 * Plain prose that nothing animates: people read these to find one answer. It is a whole page,
 * so its title is the h1 and its sections are h2s.
 */

/** A paragraph, or a list of short items (`ordered` numbers them). */
export type LegalBlock = string | { list: readonly string[]; ordered?: boolean };

export type LegalSection = {
  /** The anchor the contents list links to. Default: the title as a slug ("Your rights" → "your-rights"). */
  id?: string;
  title: string;
  body: readonly LegalBlock[];
};

export type LegalDoc = {
  title: string;
  /** The day it last changed, as an ISO date: "2026-10-01". */
  updated: string;
  intro?: string;
  sections: readonly LegalSection[];
};

export type LegalPageProps = {
  doc: LegalDoc;
  /** The words around the document: "Last updated", "On this page". */
  labels: { updated: string; contents: string };
  /** Above the title: the note that the text is a sample to replace, in the template's own dress. */
  note?: ReactNode;
  /** The locale `updated` is written in. Default "en-US" ("Oct 1, 2026"). */
  locale?: string;
  /** On the `<article>`: its column and padding. */
  className?: string;
  /** On the h1: the template's face and size. Default: display 4xl, medium. */
  titleClassName?: string;
  /** On the grid of contents and sections: contents beside the text from lg. `lg:grid-cols-1` stacks them in one column. */
  bodyClassName?: string;
  /** On the contents list's `<nav>`: hide it (`hidden`) for a short document, or unstick it (`lg:static`). */
  contentsClassName?: string;
};

const slug = (title: string) =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Each section's anchor: its own id, its title's slug, or its place when the title has no letters to slug. */
const anchors = (sections: readonly LegalSection[]) => sections.map((s, i) => s.id ?? (slug(s.title) || `section-${i + 1}`));

export function LegalPage({ doc, labels, note, locale = "en-US", className = "", titleClassName = "", bodyClassName = "", contentsClassName = "" }: LegalPageProps) {
  const id = useId();
  const ids = anchors(doc.sections);
  // Read as a UTC day, so the server and every visitor print the same date.
  const updated = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${doc.updated}T00:00:00Z`));
  return (
    <article aria-labelledby={`${id}-title`} className={`flex flex-col [:where(&)]:gap-group ${className}`}>
      <header className="flex max-w-2xl flex-col items-start gap-pad-base">
        {note}
        <h1
          id={`${id}-title`}
          className={`text-balance text-text [:where(&)]:font-display [:where(&)]:text-display-4xl [:where(&)]:font-medium [:where(&)]:tracking-display ${titleClassName}`}
        >
          {doc.title}
        </h1>
        {doc.intro && <p className="text-ui-md text-pretty text-text-secondary">{doc.intro}</p>}
        <p className="text-ui-sm text-text-muted">
          {labels.updated} <time dateTime={doc.updated}>{updated}</time>
        </p>
      </header>
      <div className={`grid [:where(&)]:gap-group lg:[:where(&)]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:[:where(&)]:gap-group-lg ${bodyClassName}`}>
        <nav aria-labelledby={`${id}-contents`} className={`flex flex-col gap-in lg:self-start lg:[:where(&)]:sticky lg:[:where(&)]:top-pad-lg ${contentsClassName}`}>
          <h2 id={`${id}-contents`} className="text-ui-sm font-medium text-text-muted">
            {labels.contents}
          </h2>
          <ol className="flex flex-col gap-1.5 text-ui text-text-secondary">
            {doc.sections.map((s, i) => (
              <li key={ids[i]}>
                <a href={`#${ids[i]}`} className="focus-ring rounded-control-xs transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:text-text">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex min-w-0 max-w-2xl flex-col gap-group">
          {doc.sections.map((s, i) => (
            <section key={ids[i]} id={ids[i]} aria-labelledby={`${ids[i]}-title`} className="flex flex-col gap-pad-sm">
              <h2 id={`${ids[i]}-title`} className="text-ui-lg font-medium text-balance text-text">
                {s.title}
              </h2>
              {s.body.map((block, j) => (
                <Block key={j} block={block} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p className="text-ui-md/relaxed text-pretty text-text-secondary">{block}</p>;
  const List = block.ordered ? "ol" : "ul";
  return (
    <List className={`flex flex-col gap-2 ps-5 text-ui-md/relaxed text-pretty text-text-secondary marker:text-text-muted ${block.ordered ? "list-decimal marker:tabular-nums" : "list-disc"}`}>
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
}
