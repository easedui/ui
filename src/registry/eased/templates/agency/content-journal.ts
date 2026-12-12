/**
 * The journal: the index at /journal and one post per entry, /journal/<slug>, newest first.
 * The home page's latest strip links the same posts. A post's body is a list of blocks: a
 * paragraph, a subheading, a pull quote or a list. `art` picks its drawn cover in covers.tsx.
 */

import type { NoteArt } from "./covers";

export const journal = {
  title: "Journal",
  lead: "Notes on what we made, what we learned making it and the occasional piece of news.",
  back: { href: "/journal", label: "Journal" },
  by: "By",
  read: "min read",
  more: "More from the journal",
};

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; by?: string }
  | { type: "list"; items: readonly string[] };

export type Post = {
  slug: string;
  kind: "Press" | "Article";
  date: string;
  title: string;
  dek: string;
  author: string;
  minutes: number;
  art: NoteArt;
  body: readonly PostBlock[];
};

export const posts: readonly Post[] = [
  {
    slug: "studio-of-the-year",
    kind: "Press",
    date: "2026-10-02",
    title: "Studio of the year at the Lisbon Design Awards",
    dek: "The jury named Tessera studio of the year, and gave the Atlas Rail booking flow the award for digital product.",
    author: "Joana Pires",
    minutes: 2,
    art: "award",
    body: [
      { type: "p", text: "On Thursday night at the Teatro da Ribeirinha, the Lisbon Design Awards named Tessera studio of the year. It is the first time the award has gone to a studio of fewer than fifty people, and the first time it has gone to us." },
      { type: "p", text: "The jury looked at everything we launched between September 2025 and August 2026. They singled out three projects: the Atlas Rail booking flow, the Halden Coffee shop and the Mono Records sleeve system. Atlas also won the award for digital product." },
      { type: "quote", text: "The work is quiet in the best sense. Nothing is there to impress the jury; everything is there for the person using it.", by: "From the jury's citation" },
      { type: "h2", text: "Who made it" },
      { type: "p", text: "An award like this goes to a studio, but it is earned by people. Twenty-four of them, and the clients who trusted us with work that mattered to them. Thank you to Atlas Rail, Halden, Mono, Kite, Fenna and Ostra for letting us show what we made together." },
      { type: "p", text: "The trophy is on the shelf by the door. Come and see it; we are taking new projects from February." },
    ],
  },
  {
    slug: "motion-before-screens",
    kind: "Article",
    date: "2026-09-18",
    title: "How we design motion before we design screens",
    dek: "We used to animate a product once it was finished. Now we decide how it moves first, and the screens follow.",
    author: "Leah Whitfield",
    minutes: 6,
    art: "motion",
    body: [
      { type: "p", text: "For years our process ended with motion. The screens were designed, approved and built, and then someone was asked to make them feel nice. By then every decision that shapes how a product moves had already been made by accident." },
      { type: "p", text: "On Kite we tried the opposite. Before we drew a single screen, we spent a week deciding how one shape should breathe: four seconds out, six seconds back, no bounce. Everything else in the app was then designed to stay out of that shape's way." },
      { type: "h2", text: "Start with one moment" },
      { type: "p", text: "Every product has one moment people remember. For Kite it was the breath; for Atlas Rail it was the berth you choose before you pay. We find that moment in the first workshop and prototype it in code in the first fortnight." },
      { type: "list", items: ["Name the one moment the product is about.", "Prototype it in the browser, not in a video.", "Write its timing down as numbers the engineers can use.", "Design the screens around it, never on top of it."] },
      { type: "h2", text: "Then take motion away" },
      { type: "p", text: "Once the one moment is right, most of our work is removing motion. Menus open at once. Lists do not stagger when you type. A button presses down in a tenth of a second and that is all it does." },
      { type: "quote", text: "If everything moves, nothing does. The one moment only works because the rest of the product is still." },
      { type: "p", text: "It also makes the products kinder. People who turn on reduced motion get the same product, with every move replaced by a short fade, because we planned for it on day one instead of patching it at the end." },
    ],
  },
  {
    slug: "kite-one-year-on",
    kind: "Article",
    date: "2026-08-21",
    title: "Kite, one year on: what slow design measured",
    dek: "A year after Kite's first beta, we looked at what people actually did with an app that refuses to hurry them.",
    author: "Daniel Okoro",
    minutes: 5,
    art: "rings",
    body: [
      { type: "p", text: "Kite went into beta in August 2025 and launched publicly in January. We designed it around a bet: that a breathing app with no streaks, no badges and no reminders would keep people longer than one that nagged them. A year later, Kite's team shared the numbers with us." },
      { type: "h2", text: "What we measured" },
      { type: "list", items: ["The average session is four minutes. In the prototype it was forty seconds.", "61% of people who breathe on their first day are still breathing daily a month later.", "Fewer than 2% of people turned on the optional reminder."] },
      { type: "p", text: "That last number surprised us most. We had argued for weeks about whether to include a reminder at all. In the end we hid it in settings, and almost nobody went looking for it." },
      { type: "h2", text: "What we would change" },
      { type: "p", text: "Not everything worked. The evening session, which slows the shape further, is used by only one person in ten. People told us it felt too slow to follow, which is a lesson we will take into the next version: slow is a choice, not a virtue on its own." },
      { type: "quote", text: "We were told calm does not sell. A year in, it is the reason people stay.", by: "Mira Haas, Kite's co-founder" },
      { type: "p", text: "We are working with Kite again this winter, on a version for children. It will breathe at the same pace." },
    ],
  },
  {
    slug: "mono-sleeve-system",
    kind: "Article",
    date: "2026-07-16",
    title: "Twelve sleeves, one grid: the Mono Records system",
    dek: "How we gave a Porto record label an identity without taking the sleeves away from its artists.",
    author: "Hugo Matos",
    minutes: 4,
    art: "sleeves",
    body: [
      { type: "p", text: "Mono Records has twelve artists, and before last year it had twelve ways of designing a sleeve. Every record was beautiful. None of them looked like Mono." },
      { type: "h2", text: "Split the sleeve in two" },
      { type: "p", text: "The system is one rule. The artist owns the top half of every sleeve and can put anything there: a photograph, a painting, nothing at all. The label owns the bottom half, where the name is set in lower case, as large as the format allows, and cropped differently every time." },
      { type: "list", items: ["One grid for LPs, singles, cassettes and streaming covers.", "Two colours, black and yellow, that print cheaply on any stock.", "A release number on every sleeve, so the shelf reads in order."] },
      { type: "quote", text: "The artists stopped asking for exceptions once they saw the shelf. Twelve records side by side make a better poster than any one of them.", by: "Inês Carvalho" },
      { type: "p", text: "Twelve releases in, the system has not needed a single change. The next one, Lumen's Tidal Hours, is out on vinyl on 14 November." },
    ],
  },
];
