/**
 * Every word and number on the agency template, in one place. Rename the studio, rewrite the
 * copy and swap the projects here; the sections only lay it out. Tessera is a made-up
 * independent design studio in Lisbon, and its clients are made up too, so the reel, the work,
 * the services and the latest notes tell one consistent story.
 *
 * Links starting with "/" are pages of the template (the site prefixes them in a preview);
 * "/#" links are sections of the home page. Point the rest at your own pages.
 *
 * The pages past the home page keep their longer copy in files of their own, beside this one:
 * content-work.ts (the case studies), content-services.ts, content-studio.ts,
 * content-careers.ts, content-journal.ts, content-contact.ts and content-legal.ts.
 */

export const brand = {
  name: "Tessera",
  /** The wordmark across the top of every page, set bold in the sans, mixed case. */
  wordmark: { name: "Tessera", trade: "Studio" },
  company: "Tessera Studio, Lda.",
  city: "Lisbon",
  /** The studio's IANA time zone, for the clock in the footer. */
  timeZone: "Europe/Lisbon",
};

/** The line above the wordmark: when the studio can start, its pages as one list, and the way in. */
export const nav = {
  availability: "Taking new projects from February",
  links: [
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/studio", label: "Studio" },
    { href: "/journal", label: "Journal" },
  ],
  action: { href: "/contact", label: "Start a project" },
  /** The menu button below md, and the full-screen menu it opens. */
  menu: "Menu",
  close: "Close",
};

/* ---------- Client work ---------------------------------------------------------------- */

/** The client sites the reel plays and the work grid shows. `art` picks the drawing in client-art.tsx. */
export type Discipline = "Brand" | "Product" | "Website" | "Campaign";

export type Project = {
  id: "kite" | "halden" | "atlas" | "mono" | "fenna" | "ostra";
  client: string;
  /** What the browser's address bar types in the reel. */
  domain: string;
  title: string;
  year: number;
  disciplines: readonly Discipline[];
  /** One line for the reel's caption and the work page. */
  line: string;
};

export const projects: readonly Project[] = [
  {
    id: "kite",
    client: "Kite",
    domain: "kite.example",
    title: "A breathing app that slows you down",
    year: 2026,
    disciplines: ["Product", "Brand"],
    line: "Brand, app and launch site for a guided breathing app, built around one slow animation.",
  },
  {
    id: "halden",
    client: "Halden Coffee",
    domain: "haldencoffee.example",
    title: "A roaster's shop, rebuilt around the bag",
    year: 2026,
    disciplines: ["Website", "Brand"],
    line: "A new identity and online shop for a small roaster on the Atlantic coast.",
  },
  {
    id: "atlas",
    client: "Atlas Rail",
    domain: "atlasrail.example",
    title: "Booking night trains across Europe",
    year: 2025,
    disciplines: ["Product", "Website"],
    line: "Journey planning and booking for a sleeper network of 41 cities.",
  },
  {
    id: "mono",
    client: "Mono Records",
    domain: "mono.example",
    title: "An independent label, loud on purpose",
    year: 2025,
    disciplines: ["Brand", "Campaign"],
    line: "Identity, sleeve system and release campaigns for a Porto record label.",
  },
  {
    id: "fenna",
    client: "Fenna",
    domain: "fenna.example",
    title: "Skincare with fewer steps",
    year: 2024,
    disciplines: ["Brand", "Website", "Campaign"],
    line: "Packaging, site and launch films for a three-product skincare line.",
  },
  {
    id: "ostra",
    client: "Ostra",
    domain: "ostra.example",
    title: "A bank account for people who make things",
    year: 2024,
    disciplines: ["Product", "Brand"],
    line: "Brand and mobile banking for freelancers, from first sketch to public launch.",
  },
];

/** The reel plays these, in order. Three or four reads best: each holds for a few seconds. */
export const reel = {
  label: "Case study reel",
  projects: ["halden", "kite", "atlas", "mono"] as const satisfies readonly Project["id"][],
  /** The browser's empty tab before the first site loads. */
  start: { title: "Selected work", line: "Four recent projects, played in turn." },
};

/* ---------- Home page sections --------------------------------------------------------- */

/** The page's h1, under the reel: what the studio is, in one sentence. */
export const intro = {
  title: "We are an independent design studio making brands, products and websites for people who care how things feel.",
  link: { href: "/work", label: "View all work" },
};

export const work = {
  label: "Selected work",
  all: "All",
  filters: ["Brand", "Product", "Website", "Campaign"] as const satisfies readonly Discipline[],
  more: { href: "/work", label: "See the full index" },
  /** Read to screen readers when the filter changes; `{count}` is the number shown. */
  results: { one: "1 project", other: "{count} projects" },
};

export const services = {
  label: "Services",
  title: "We make brands, products, websites and campaigns.",
  body: "One team takes a project from the first workshop to launch day, so the identity, the product and the site are designed together and tell the same story.",
  link: { href: "/contact", label: "Start a project" },
  /** Each row links to its service's page, /services/<slug>, written in content-services.ts. */
  more: "More on",
  items: [
    {
      id: "brand",
      slug: "brand-identity",
      title: "Brand identity",
      body: "Naming, logo and type, colour and motion, and the guidelines that keep them consistent once we hand over.",
      deliverables: ["Strategy", "Identity", "Motion", "Guidelines"],
    },
    {
      id: "product",
      slug: "product-design",
      title: "Product design",
      body: "Apps and tools designed with your engineers, prototyped early and tested with the people who will use them.",
      deliverables: ["Research", "Prototyping", "Interface", "Design systems"],
    },
    {
      id: "websites",
      slug: "websites",
      title: "Websites",
      body: "Marketing sites and shops that load fast and are easy to edit, built in React and handed over with the source.",
      deliverables: ["Content design", "Art direction", "Development", "CMS"],
    },
    {
      id: "campaigns",
      slug: "campaigns",
      title: "Campaigns",
      body: "Launch films, social and print for the day a product ships, made from the same system as the brand.",
      deliverables: ["Concept", "Film", "Social", "Print"],
    },
  ] as const,
};

export type ServiceId = (typeof services.items)[number]["id"];

/**
 * The client record: who the studio has worked for, newest first, with the sector, what was
 * made and the years. `style` sets each name in the type its brand uses; `project` links the
 * row to its case study. `years` is the first and last year, the same number for one year.
 */
export type ClientRecord = {
  name: string;
  style: "sans" | "serif" | "mono";
  sector: string;
  made: string;
  years: readonly [number, number];
  project?: Project["id"];
};

export const clients = {
  label: "Clients",
  title: "Studios, start-ups and a few institutions we have worked with.",
  columns: { client: "Client", sector: "Sector", made: "What we made", years: "Years" },
  /** Read after the name of a row that links to its case study. */
  caseStudy: "Case study",
  names: [
    { name: "Kite", style: "sans", sector: "Health", made: "Brand, app and launch site", years: [2025, 2026], project: "kite" },
    { name: "Halden Coffee", style: "serif", sector: "Food and drink", made: "Identity, packaging and shop", years: [2024, 2026], project: "halden" },
    { name: "mono", style: "mono", sector: "Music", made: "Identity, sleeve system and campaigns", years: [2021, 2026], project: "mono" },
    { name: "Atlas Rail", style: "sans", sector: "Transport", made: "Journey planner and booking", years: [2023, 2025], project: "atlas" },
    { name: "Cais Nove", style: "sans", sector: "Festival", made: "Identity, posters and wayfinding", years: [2022, 2025] },
    { name: "Fenna", style: "serif", sector: "Beauty", made: "Packaging, site and launch films", years: [2023, 2024], project: "fenna" },
    { name: "Ostra", style: "sans", sector: "Finance", made: "Brand and mobile banking", years: [2022, 2024], project: "ostra" },
    { name: "Museu Maré", style: "serif", sector: "Culture", made: "Exhibition graphics and website", years: [2020, 2023] },
    { name: "Lindeza Press", style: "serif", sector: "Publishing", made: "Series design, forty covers", years: [2018, 2022] },
    { name: "Quinta da Arelha", style: "serif", sector: "Wine", made: "Labels and identity", years: [2019, 2021] },
    { name: "Northfold", style: "sans", sector: "Furniture", made: "Identity, catalogue and shop", years: [2016, 2020] },
    { name: "Tramontela", style: "mono", sector: "Ceramics", made: "Identity and trade site", years: [2015, 2017] },
  ] as const satisfies readonly ClientRecord[],
  numbers: [
    { value: 11, label: "Years as an independent studio" },
    { value: 140, label: "Projects launched" },
    { value: 24, label: "Designers and engineers in Lisbon" },
  ],
};

/**
 * The careers and latest strip: press, writing and open roles, newest first. Each note links to
 * its journal post or job post with one line under its title; `art` picks its drawn cover in
 * covers.tsx.
 */
export const latest = {
  label: "Latest",
  title: "News, notes and open roles.",
  items: [
    {
      kind: "Press",
      date: "2026-10-02",
      title: "Studio of the year at the Lisbon Design Awards",
      line: "The jury named Tessera studio of the year, and gave the Atlas Rail booking flow the award for digital product.",
      art: "award",
      href: "/journal/studio-of-the-year",
    },
    {
      kind: "Article",
      date: "2026-09-18",
      title: "How we design motion before we design screens",
      line: "We used to animate a product once it was finished. Now we decide how it moves first, and the screens follow.",
      art: "motion",
      href: "/journal/motion-before-screens",
    },
    {
      kind: "Careers",
      date: "2026-09-04",
      title: "We are hiring a senior product designer",
      line: "Lead product projects like Ostra and Atlas Rail from the first research call to launch, in Lisbon or remotely in Europe.",
      art: "roles",
      href: "/careers/senior-product-designer",
    },
    {
      kind: "Article",
      date: "2026-08-21",
      title: "Kite, one year on: what slow design measured",
      line: "A year after Kite's first beta, we looked at what people actually did with an app that refuses to hurry them.",
      art: "rings",
      href: "/journal/kite-one-year-on",
    },
  ] as const,
  roles: {
    title: "Open roles",
    /** Each role's post is /careers/<slug>, written in content-careers.ts. */
    items: [
      { slug: "senior-product-designer", title: "Senior product designer", place: "Lisbon or remote in Europe" },
      { slug: "design-engineer", title: "Design engineer", place: "Lisbon" },
      { slug: "producer", title: "Producer", place: "Lisbon" },
    ] as const,
    link: { href: "mailto:jobs@tessera.example", label: "jobs@tessera.example" },
  },
};

export type RoleSlug = (typeof latest.roles.items)[number]["slug"];

export const contact = {
  label: "Contact",
  title: "Have a project in mind?",
  body: "Tell us what you are making and when it needs to ship. We reply to every message within two working days.",
  email: "hello@tessera.example",
  copy: "Copy email",
  copied: "Copied",
};

export const footer = {
  newsletter: {
    title: "Field notes, four times a year",
    body: "What we made, what we learned and what we are reading. No more than that.",
    placeholder: "Email address",
    action: "Subscribe",
    done: "Thanks. The next issue comes out in January.",
  },
  columns: [
    {
      title: "Studio",
      links: [
        { href: "/work", label: "Work" },
        { href: "/services", label: "Services" },
        { href: "/studio", label: "Studio" },
        { href: "/journal", label: "Journal" },
        { href: "/careers", label: "Careers" },
      ],
    },
    {
      title: "Contact",
      links: [
        { href: "/contact", label: "Start a project" },
        { href: "mailto:hello@tessera.example", label: "hello@tessera.example" },
        { href: "mailto:jobs@tessera.example", label: "jobs@tessera.example" },
      ],
    },
  ],
  address: ["Rua do Exemplo 12", "1000-000 Lisbon"],
  year: 2026,
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/imprint", label: "Imprint" },
  ],
};

/* ---------- The work page -------------------------------------------------------------- */

export const workPage = {
  title: "Work",
  lead: "Six of the projects we are proudest of, from first identity to public launch.",
  columns: { client: "Client", project: "Project", disciplines: "Disciplines", year: "Year" },
};

/* ---------- Not found ------------------------------------------------------------------ */

export const notFound = {
  code: "404",
  title: "This page is not in the studio.",
  body: "It may have moved when we rebuilt the site, or the link has a typo. These are the pages people usually want.",
  links: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/journal", label: "Journal" },
    { href: "/contact", label: "Start a project" },
  ],
};
