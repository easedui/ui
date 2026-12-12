import { stories } from "./content";
import { Figure } from "./drawings";
import { COLUMN, LABEL, NOTE, Reveal, SECTION } from "./kit";

/**
 * Stories, in the words of the people in them: a centred heading and line, one quiet note that
 * they are invented samples, then three equal cards, each with the quote set large at the top and
 * the person, drawn as a figure, at the foot.
 */
export function Stories() {
  return (
    <section aria-labelledby="stories-title" className={`${COLUMN} ${SECTION} flex flex-col gap-group`}>
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-pad-sm text-center">
        <p className={LABEL}>{stories.label}</p>
        <h2 id="stories-title" className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance text-text">
          {stories.title}
        </h2>
        <p className="text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{stories.body}</p>
        <p className={NOTE}>{stories.sample}</p>
      </Reveal>
      <ul className="grid gap-tiles-lg md:grid-cols-3">
        {stories.items.map((s, i) => (
          <li key={s.id}>
            <Reveal index={i} className="h-full">
              <figure className="flex h-full min-h-80 flex-col gap-pad-md rounded-surface border border-line-subtle bg-surface p-pad-md shadow-resting sm:p-pad-lg">
                <blockquote className="text-display-xl font-semibold tracking-display text-pretty text-text">
                  <p>“{s.quote}”</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-in">
                  <Figure index={i} className="size-12 shrink-0" />
                  <span className="flex flex-col">
                    <span className="text-ui-md font-medium text-text">{s.name}</span>
                    <span className="text-ui-sm text-text-secondary">{s.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
