"use client";

import { intro } from "./content";
import { ArrowLink, COLUMN, Reveal } from "./kit";

/**
 * Under the reel, what the studio is in one sentence: the page's h1, centred and set large in the
 * serif, with one way into the work. The reel already showed the work; this names it.
 */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className={`${COLUMN} flex flex-col items-center gap-pad-md pt-section-sm pb-group text-center`}>
      <Reveal>
        <h1 id="intro-title" className="max-w-4xl font-serif text-display-4xl font-normal tracking-display text-balance text-text sm:text-display-5xl">
          {intro.title}
        </h1>
      </Reveal>
      <Reveal index={1}>
        <ArrowLink href={intro.link.href}>{intro.link.label}</ArrowLink>
      </Reveal>
    </section>
  );
}
