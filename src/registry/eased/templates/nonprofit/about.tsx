import { aboutPage } from "./content";
import { Figure } from "./drawings";
import { COLUMN, NOTE, PageHead, Reveal, SECTION } from "./kit";

/**
 * About: what the charity does and how, the team drawn as figures (invented people), and the
 * governance lines, every one a bracketed placeholder until you write your own.
 */
export function About() {
  return (
    <>
      <div className={`${COLUMN} pt-pad-xl pb-group`}>
        <PageHead label={aboutPage.label} title={aboutPage.title} lead={aboutPage.lead} />
      </div>
      <div className={`${COLUMN} ${SECTION} grid gap-group border-t border-line-subtle lg:grid-cols-[4fr_8fr] lg:gap-group-lg`}>
        <Reveal>
          <h2 className="font-display text-display-4xl font-semibold tracking-display text-text">{aboutPage.story.title}</h2>
        </Reveal>
        <Reveal index={1} className="flex max-w-2xl flex-col gap-pad-md">
          {aboutPage.story.body.map((p) => (
            <p key={p} className="text-ui-lg text-pretty text-text">
              {p}
            </p>
          ))}
        </Reveal>
      </div>
      <div className={`${COLUMN} ${SECTION} flex flex-col gap-group border-t border-line-subtle`}>
        <Reveal>
          <h2 className="font-display text-display-4xl font-semibold tracking-display text-text">{aboutPage.people.title}</h2>
        </Reveal>
        <ul className="grid grid-cols-2 gap-tiles-lg lg:grid-cols-4">
          {aboutPage.people.list.map((person, i) => (
            <li key={person.name}>
              <Reveal index={i} className="flex flex-col gap-pad-sm">
                <Figure index={i} className="aspect-square w-full" />
                <span className="flex flex-col">
                  <span className="text-ui-md font-medium text-text">{person.name}</span>
                  <span className="text-ui text-text-secondary">{person.role}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className={NOTE}>{aboutPage.people.note}</p>
      </div>
      <div className={`${COLUMN} ${SECTION} grid gap-group border-t border-line-subtle lg:grid-cols-[4fr_8fr] lg:gap-group-lg`}>
        <Reveal>
          <h2 className="font-display text-display-4xl font-semibold tracking-display text-text">{aboutPage.governance.title}</h2>
        </Reveal>
        <Reveal index={1}>
          <ul className="flex flex-col border-t border-line">
            {aboutPage.governance.items.map((item) => (
              <li key={item} className="border-b border-line py-pad-sm text-ui-md text-text-secondary">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </>
  );
}
