/**
 * The services pages: the index at /services and one page per service, /services/<slug>. Each
 * service's title, line and deliverables come from `services` in content.ts; this file holds
 * the longer copy and the projects each page points to.
 */

import type { Project, ServiceId } from "./content";

export const servicesPage = {
  title: "Services",
  lead: "Four things we do, usually together. Most clients start with one and stay for the next.",
  back: { href: "/services", label: "Services" },
  labels: { includes: "What you get", process: "How it runs", engagement: "A typical project", work: "Recent work" },
  facts: { duration: "Duration", team: "Team", start: "Next start" },
};

export type ServicePage = {
  lead: string;
  body: readonly string[];
  /** One line per deliverable, in the order of the service's badges. */
  includes: readonly { title: string; body: string }[];
  process: readonly { title: string; weeks: string; body: string }[];
  engagement: { duration: string; team: string; start: string };
  work: readonly Project["id"][];
};

export const servicePages: Record<ServiceId, ServicePage> = {
  brand: {
    lead: "A name, a mark and a way of speaking that still feel right in five years, with the guidelines that keep them that way after we leave.",
    body: [
      "We start with what the company believes and who it is for, written down in one page you can disagree with. Everything after, from the logo to the motion, is checked against that page.",
      "We design for the places a brand is actually seen: a phone screen, a shop shelf, a two-second clip. A logo that only works on a presentation slide is not finished.",
    ],
    includes: [
      { title: "Strategy", body: "Workshops, interviews with your customers and a one-page position the whole team can repeat." },
      { title: "Identity", body: "Logo, type, colour, layout and voice, drawn and tested on real material." },
      { title: "Motion", body: "How the brand moves: a logo animation, transitions and a set of timing rules." },
      { title: "Guidelines", body: "A living site, not a PDF, with every file your team and suppliers need." },
    ],
    process: [
      { title: "Listen", weeks: "Weeks 1 to 2", body: "Workshops with your team and calls with your customers. We share what we heard before we design anything." },
      { title: "Explore", weeks: "Weeks 3 to 6", body: "Three routes, each shown on real material, then one chosen together." },
      { title: "Refine", weeks: "Weeks 7 to 10", body: "The chosen route drawn properly, tested in print and on screens." },
      { title: "Hand over", weeks: "Weeks 11 to 12", body: "Guidelines, files and a session with whoever looks after the brand next." },
    ],
    engagement: { duration: "10 to 14 weeks", team: "Three to four people", start: "February 2027" },
    work: ["halden", "mono", "kite"],
  },
  product: {
    lead: "Apps and tools designed with your engineers in the room, prototyped in the first fortnight and tested with the people who will use them.",
    body: [
      "We work in your tools and your sprints. A designer from our side joins your stand-ups, and our design engineers write the front-end code alongside your team when that is faster than a handover.",
      "We test early and often. Every project has real users on a real prototype by week three, so the arguments are about what people did, not what we think they will do.",
    ],
    includes: [
      { title: "Research", body: "Interviews, analytics and a map of what people are trying to get done." },
      { title: "Prototyping", body: "Working prototypes in code or Figma, tested with your users every fortnight." },
      { title: "Interface", body: "Every screen and state, including the empty, slow and broken ones." },
      { title: "Design systems", body: "Components and tokens your engineers can build with, documented in their repository." },
    ],
    process: [
      { title: "Frame", weeks: "Weeks 1 to 2", body: "Research, a map of the product and a list of the decisions that matter most." },
      { title: "Prototype", weeks: "Weeks 3 to 6", body: "The riskiest flows built first and put in front of users." },
      { title: "Design", weeks: "Weeks 7 to 16", body: "The full product, screen by screen, in your sprints with your engineers." },
      { title: "Ship", weeks: "From week 16", body: "Launch support, then a design system your team can grow on its own." },
    ],
    engagement: { duration: "4 to 12 months", team: "Four to eight people", start: "March 2027" },
    work: ["atlas", "ostra", "kite"],
  },
  websites: {
    lead: "Marketing sites and shops that load fast, read well and are easy for your team to change, built in React and handed over with the source.",
    body: [
      "We write the words with you before we design the pages, because most websites are slow to make for the same reason: nobody agreed what they should say.",
      "We build what we design. The site you approve in the browser is the site that launches, and the code is yours, in your repository, from day one.",
    ],
    includes: [
      { title: "Content design", body: "A site map, the copy for every page and a plan for what changes after launch." },
      { title: "Art direction", body: "Photography, illustration or drawn work, briefed and directed by us." },
      { title: "Development", body: "Next.js and React, fast on a mid-range phone, accessible to WCAG 2.2 AA." },
      { title: "CMS", body: "An editor your team can use without us, set up with the fields each page needs." },
    ],
    process: [
      { title: "Write", weeks: "Weeks 1 to 3", body: "The site map and the words, agreed before any page is designed." },
      { title: "Design", weeks: "Weeks 4 to 7", body: "Pages designed in the browser, reviewed on your own phone." },
      { title: "Build", weeks: "Weeks 6 to 10", body: "Development alongside design, with a preview link that updates every day." },
      { title: "Launch", weeks: "Weeks 11 to 12", body: "Redirects, analytics, a training session and two weeks of fixes." },
    ],
    engagement: { duration: "8 to 12 weeks", team: "Three to five people", start: "February 2027" },
    work: ["halden", "fenna", "atlas"],
  },
  campaigns: {
    lead: "Launch films, social and print for the day a product ships, made from the same system as the brand so the launch looks like the company.",
    body: [
      "A launch is the first time most people meet a brand. We plan it as one idea in many sizes: the film, the posts, the poster in the station and the email that goes out at nine.",
      "We keep crews small and shoots short. Most of our films are made in a day, in one place, with the product as the only star.",
    ],
    includes: [
      { title: "Concept", body: "One idea for the launch, written as a sentence before it is drawn." },
      { title: "Film", body: "Launch films from six seconds to two minutes, shot and edited by our team." },
      { title: "Social", body: "Posts and stories for every channel, with templates for the weeks after." },
      { title: "Print", body: "Posters, packaging inserts and anything else that needs paper." },
    ],
    process: [
      { title: "Idea", weeks: "Weeks 1 to 2", body: "Three concepts as sentences and sketches, one chosen." },
      { title: "Make", weeks: "Weeks 3 to 5", body: "Shoot, edit and design every format from one plan." },
      { title: "Launch", weeks: "Week 6", body: "Everything scheduled, with someone from our team on call on the day." },
    ],
    engagement: { duration: "4 to 8 weeks", team: "Three to six people", start: "February 2027" },
    work: ["mono", "fenna"],
  },
};
