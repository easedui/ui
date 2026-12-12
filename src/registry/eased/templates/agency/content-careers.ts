/**
 * The careers pages: the index at /careers and one post per open role, /careers/<slug>. The
 * roles' titles and places are `latest.roles` in content.ts, so the home page lists the same
 * three; this file holds each post and what every role shares.
 */

import type { RoleSlug } from "./content";

export const careers = {
  title: "Careers",
  lead: "We hire slowly and keep people for a long time: the average designer here has been with us for five years. If one of these roles reads like you, write to us.",
  roles: { label: "Open roles", apply: "Apply" },
  benefits: {
    label: "What everyone gets",
    items: [
      { title: "Four-day weeks in August", body: "The studio runs Monday to Thursday all summer, on full pay." },
      { title: "€1,500 a year to learn", body: "Spend it on courses, books or conferences, without asking." },
      { title: "Health insurance", body: "Private cover for you and your family from your first day." },
      { title: "Lunch on Thursdays", body: "The whole studio eats together after the weekly show and tell." },
    ],
  },
  process: {
    label: "How we hire",
    items: [
      { title: "Your work", body: "Send three projects and a few lines about you. We reply to everyone within two weeks." },
      { title: "A conversation", body: "An hour with two of us about your work, on a call or in the studio." },
      { title: "A paid day", body: "One day working on a real brief with the team, paid at the role's day rate." },
      { title: "An answer", body: "Within a week of your day with us, whichever way it goes." },
    ],
  },
  back: { href: "/careers", label: "Careers" },
  post: {
    facts: { team: "Team", place: "Where", type: "Type", salary: "Salary" },
    labels: { role: "The role", doing: "What you will do", bring: "What you bring", bonus: "Good to have" },
    apply: {
      title: "Apply for this role",
      body: "Write to us with three projects you are proud of and a few lines about why this role. No cover letter, no CV required.",
      email: "jobs@tessera.example",
    },
  },
};

export type JobPost = {
  team: string;
  type: string;
  salary: string;
  intro: readonly string[];
  doing: readonly string[];
  bring: readonly string[];
  bonus: readonly string[];
};

export const jobPosts: Record<RoleSlug, JobPost> = {
  "senior-product-designer": {
    team: "Product, with Daniel Okoro",
    type: "Full time, permanent",
    salary: "€58,000 to €72,000",
    intro: [
      "Our product team designs apps and tools that people use every day: a bank, a sleeper-train booking system, a breathing app. We are looking for a senior designer to lead projects like these from the first research call to launch.",
      "You will work closely with our design engineers and with the client's own team, and you will be the person they trust to make the call when a decision needs making.",
    ],
    doing: [
      "Lead one or two product projects at a time, with a team of two to four.",
      "Run research and usability sessions, and turn what you hear into decisions.",
      "Design flows, interfaces and the design systems behind them.",
      "Present work every week to clients, in the browser rather than in decks.",
      "Help hire and mentor the designers who join after you.",
    ],
    bring: [
      "Six or more years designing digital products that shipped.",
      "A portfolio that shows how you reasoned, not only how it looked.",
      "Comfort with prototyping in code or in Figma, whichever is faster.",
      "Clear writing in English. Portuguese is welcome but not needed.",
    ],
    bonus: ["Experience in finance, travel or health products.", "Some front-end code, enough to read a pull request."],
  },
  "design-engineer": {
    team: "Engineering, with Rui Antunes",
    type: "Full time, permanent",
    salary: "€52,000 to €66,000",
    intro: [
      "A third of the studio writes code. Our design engineers build the websites we launch and the prototypes we test, and they sit with the designers, not in another room.",
      "We are looking for an engineer who cares about the last ten percent: the easing on a menu, the focus ring, the page that still loads on a slow train.",
    ],
    doing: [
      "Build marketing sites and shops in Next.js, React and Tailwind.",
      "Prototype product ideas quickly enough to test them the same week.",
      "Write the motion: transitions, reveals and the moments clients remember.",
      "Keep our sites fast and accessible to WCAG 2.2 AA.",
      "Hand over clean code and train client teams to work in it.",
    ],
    bring: [
      "Four or more years of front-end work in React and TypeScript.",
      "A good eye: you notice when a margin is two pixels off.",
      "Experience with animation on the web, in CSS or Motion.",
      "A habit of testing on real phones, not only in the browser's device mode.",
    ],
    bonus: ["Experience with a headless CMS.", "Some design work of your own."],
  },
  producer: {
    team: "Production, with Sofia Brandão",
    type: "Full time, permanent",
    salary: "€42,000 to €52,000",
    intro: [
      "Producers keep our projects calm. You will plan the work, look after the budget and make sure the client always knows what happens next.",
      "It is a role for someone organised and kind, who enjoys being the person everyone checks with before they say yes.",
    ],
    doing: [
      "Run three to five projects at once, from the proposal to the final invoice.",
      "Plan each week with the team and share it with the client every Monday.",
      "Look after budgets and scope, and say so early when either is at risk.",
      "Organise shoots, workshops and launches, including the ones abroad.",
    ],
    bring: [
      "Three or more years producing projects in a studio or agency.",
      "Calm, clear writing and a talent for the short, useful email.",
      "Comfort with numbers: estimates, timesheets and forecasts.",
      "Fluent English and Portuguese.",
    ],
    bonus: ["Experience producing film or photography shoots.", "A driving licence, for the shoots."],
  },
};
