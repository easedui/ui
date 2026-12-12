/**
 * The case studies: one page per project, /work/<id>, in the order of `projects` in content.ts
 * (the last one's next project is the first). The client, title, year and disciplines come from
 * the project; this file holds the longer story. Credits name the people on content-studio.ts.
 */

import type { Project } from "./content";

export type CaseStudy = {
  /** How long it took and who worked on it, for the facts beside the title. */
  duration: string;
  team: string;
  challenge: readonly string[];
  /** What the studio made, one line each. */
  made: readonly { title: string; body: string }[];
  /** Three numbers measured after launch; `value` is set as written. */
  outcomes: readonly { value: string; label: string }[];
  credits: readonly { role: string; names: readonly string[] }[];
};

export const caseStudyPage = {
  back: { href: "/work", label: "Work" },
  facts: { client: "Client", year: "Year", disciplines: "Disciplines", duration: "Duration", team: "Team" },
  challenge: "The challenge",
  made: "What we made",
  outcomes: "Outcomes",
  credits: "Credits",
  next: "Next project",
};

export const caseStudies: Record<Project["id"], CaseStudy> = {
  kite: {
    duration: "16 weeks",
    team: "Five people",
    challenge: [
      "Kite came to us with a working prototype and a problem: people opened it, breathed for thirty seconds and left. Every competing app counted streaks and minutes, and Kite's founders worried that a calm app had to shout to be noticed.",
      "We wanted to prove the opposite. If the app slowed down first, people would follow it. The whole brief became one question: what does four minutes of breathing look like, if nothing on the screen is in a hurry?",
    ],
    made: [
      { title: "One slow shape", body: "A single ring that expands for four seconds and settles for six. It is the logo, the loading state, the timer and the launch film." },
      { title: "The app", body: "Three screens instead of eleven. No streaks, no badges; a short line after each session about how your breath changed." },
      { title: "The brand", body: "A green that fades to blue over the day, a rounded sans and a voice that never uses an exclamation mark." },
      { title: "Launch site", body: "One page that breathes with you before it asks you to download anything." },
    ],
    outcomes: [
      { value: "4 min", label: "Average session, up from 40 seconds in the prototype" },
      { value: "61%", label: "Still breathing daily after 30 days" },
      { value: "4.8", label: "App Store rating from 12,000 reviews" },
    ],
    credits: [
      { role: "Creative direction", names: ["Inês Carvalho"] },
      { role: "Product design", names: ["Daniel Okoro", "Aiko Tanaka"] },
      { role: "Motion", names: ["Leah Whitfield"] },
      { role: "Engineering", names: ["Rui Antunes"] },
    ],
  },
  halden: {
    duration: "12 weeks",
    team: "Four people",
    challenge: [
      "Halden roasts every Tuesday in a converted boat shed in Ericeira. Their coffee was sold in three cafés and through a shop that looked like every other shop: a grid of identical bags on white.",
      "The owners wanted to sell more online without losing what made the cafés work, which is talking to the person who roasted your beans. The bag was the one thing every customer held, so we started there.",
    ],
    made: [
      { title: "A new bag", body: "One colour per origin, a hand-set serif name and the roast date printed large, so the bag tells you when it was made before it tells you anything else." },
      { title: "The identity", body: "A low terracotta sun from the view out of the roastery door, used as the mark and as the shop's one illustration." },
      { title: "The shop", body: "Built around the three bags on the shelf this week, with a subscription that ships the day after roasting." },
      { title: "Tasting notes", body: "Short notes written by the roasters themselves, edited by us into one consistent voice." },
    ],
    outcomes: [
      { value: "2.3×", label: "Online orders in the first quarter after launch" },
      { value: "38%", label: "Of orders are now subscriptions" },
      { value: "1.4 s", label: "Largest paint on a mid-range phone" },
    ],
    credits: [
      { role: "Design direction", names: ["Marta Lopes"] },
      { role: "Brand design", names: ["Hugo Matos"] },
      { role: "Development", names: ["Rui Antunes"] },
      { role: "Production", names: ["Sofia Brandão"] },
    ],
  },
  atlas: {
    duration: "9 months",
    team: "Eight people",
    challenge: [
      "Atlas Rail runs sleeper trains between 41 cities. Booking one meant seven steps, three of them about berths, and most people gave up on their phone and finished on a laptop, if they finished at all.",
      "Night trains are sold as a feeling, but bought as a timetable. The product had to make a 22:40 departure from Lisbon feel simple without hiding the connections, the cabins and the border rules underneath.",
    ],
    made: [
      { title: "Journey planner", body: "Search by city, not by station, with overnight legs and day connections shown on one line." },
      { title: "Berth picker", body: "A drawn carriage you tap to choose a berth, replacing three forms. It shows who you share with before you pay." },
      { title: "Design system", body: "Sixty components shared by the app, the site and the ticket machines, documented with Atlas's engineers." },
      { title: "Marketing site", body: "Route pages for every city pair, written to answer the questions people searched for before they booked." },
    ],
    outcomes: [
      { value: "3", label: "Steps from search to berth, down from seven" },
      { value: "27%", label: "More bookings completed on phones" },
      { value: "41", label: "Cities bookable in one journey" },
    ],
    credits: [
      { role: "Partner", names: ["Tomás Reis"] },
      { role: "Product design", names: ["Daniel Okoro", "Aiko Tanaka"] },
      { role: "Design engineering", names: ["Rui Antunes"] },
      { role: "Production", names: ["Sofia Brandão"] },
    ],
  },
  mono: {
    duration: "Ongoing since 2025",
    team: "Three people",
    challenge: [
      "Mono Records is a Porto label with twelve artists and no two of them sound alike. Every sleeve had been designed from scratch by a different friend, which made each record beautiful and the label invisible.",
      "They asked for an identity loud enough to be recognised from across a record shop, and loose enough that the artists would still want their name on it.",
    ],
    made: [
      { title: "The name as the logo", body: "Set in lower case, as large as the format allows, cropped differently on every release." },
      { title: "Sleeve system", body: "One grid for LPs, singles, cassettes and streaming covers. The artist owns the top half; the label owns the bottom." },
      { title: "Release campaigns", body: "Posters, short films and a social kit for each record, built from the sleeve in a day rather than a month." },
      { title: "Black and yellow", body: "Two colours that print cheaply on any stock and stay readable on a phone screen in a dark club." },
    ],
    outcomes: [
      { value: "12", label: "Releases on the sleeve system so far" },
      { value: "3", label: "Pressings sold out in their first week" },
      { value: "1 day", label: "From finished sleeve to full campaign" },
    ],
    credits: [
      { role: "Creative direction", names: ["Inês Carvalho"] },
      { role: "Brand design", names: ["Hugo Matos"] },
      { role: "Motion", names: ["Leah Whitfield"] },
    ],
  },
  fenna: {
    duration: "20 weeks",
    team: "Six people",
    challenge: [
      "Fenna started with three products and a promise that a routine should take two minutes. The category it was entering sells ten-step routines with photographs of dewy skin.",
      "The founders had already chosen their formulas. They needed the packaging, the site and the launch to say less, and to make saying less look like a choice rather than a budget.",
    ],
    made: [
      { title: "Packaging", body: "Three soft bottles in three heights, so the routine reads left to right on any shelf." },
      { title: "The site", body: "A shop with three products and one page that explains the whole routine in two minutes, timed." },
      { title: "Launch films", body: "Two films shot in one bathroom over one morning, with nothing on screen but hands and the bottles." },
      { title: "Voice", body: "Short, warm sentences and an italic serif for the one line on each bottle." },
    ],
    outcomes: [
      { value: "18,000", label: "Visitors in the first week" },
      { value: "2 min", label: "Routine, timed on the site" },
      { value: "54%", label: "Of first orders were the full set of three" },
    ],
    credits: [
      { role: "Design direction", names: ["Marta Lopes"] },
      { role: "Packaging", names: ["Hugo Matos"] },
      { role: "Film", names: ["Leah Whitfield"] },
      { role: "Development", names: ["Rui Antunes"] },
      { role: "Production", names: ["Sofia Brandão"] },
    ],
  },
  ostra: {
    duration: "11 months",
    team: "Seven people",
    challenge: [
      "Ostra is a bank for freelancers: illustrators, developers, photographers, people who invoice. Its founders had a banking licence, a team of engineers and nothing yet that a customer could see.",
      "Most banks for freelancers look like accounting software. Ostra wanted the opposite: an account that feels like it belongs to someone who makes things, and that still does the taxes properly.",
    ],
    made: [
      { title: "The brand", body: "A deep green and a mint card, a name in lower case, and a voice that explains money without jargon." },
      { title: "Mobile banking", body: "Accounts, invoices and a tax pot that sets money aside from every payment, designed and tested over eleven months." },
      { title: "Onboarding", body: "Account opening in two minutes, with the identity check moved to after you have seen the app." },
      { title: "Design system", body: "A component library shared with Ostra's team, who have shipped forty releases on it since." },
    ],
    outcomes: [
      { value: "40,000", label: "Accounts opened in the first year" },
      { value: "2 min", label: "To open an account, from download" },
      { value: "4.7", label: "App Store rating" },
    ],
    credits: [
      { role: "Partner", names: ["Tomás Reis"] },
      { role: "Creative direction", names: ["Inês Carvalho"] },
      { role: "Product design", names: ["Daniel Okoro"] },
      { role: "Design engineering", names: ["Rui Antunes"] },
    ],
  },
};
