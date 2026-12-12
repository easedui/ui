import { faq } from "./content";
import { COLUMN, LABEL, Reveal, TITLE } from "./kit";

/**
 * The questions, answered in the open: the heading with where else to ask beside it, then two
 * columns of ruled answers from md, read down the first and then the second. Short enough to
 * leave open, so nothing hides behind a toggle.
 */
export function Questions() {
  const half = Math.ceil(faq.items.length / 2);
  const columns = [faq.items.slice(0, half), faq.items.slice(half)];
  return (
    <section aria-labelledby="faq-title" className="border-t border-line-subtle">
      <div className={`${COLUMN} flex flex-col gap-pad-xl py-section-sm sm:gap-group`}>
        <Reveal className="flex flex-col gap-pad-base sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-pad-sm">
            <p className={LABEL}>{faq.label}</p>
            <h2 id="faq-title" className={TITLE}>
              {faq.title}
            </h2>
          </div>
          <p className="text-ui-md text-text-secondary">
            {faq.more.lead}{" "}
            <a href={faq.more.href} className="focus-ring inline-flex min-h-11 items-center rounded-control-xs font-medium text-text underline underline-offset-4 sm:min-h-0">
              {faq.more.label}
            </a>
          </p>
        </Reveal>
        <div className="grid gap-x-group-lg md:grid-cols-2">
          {columns.map((items, c) => (
            <Reveal key={c} index={c + 1} className="min-w-0">
              <dl className="flex flex-col">
                {items.map((item) => (
                  <div key={item.question} className="flex flex-col gap-1.5 border-t border-line py-pad-md">
                    <dt className="text-ui-lg font-medium text-text">{item.question}</dt>
                    <dd className="max-w-xl text-ui-md text-pretty text-text-secondary">{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
