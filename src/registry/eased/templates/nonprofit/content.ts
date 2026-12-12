import type { ContactFormContent } from "../_shared/contact-form";
import type { EmailCaptureContent } from "../_shared/email-capture";
import type { FaqItem } from "../_shared/faq";
import type { FooterContent } from "../_shared/footer";
import type { ProofNumber } from "../_shared/proof-strip";
import type { Frequency, Range, Unit } from "./giving";

/**
 * Every word and number of the nonprofit template. The sample charity is Brimwell, a small
 * charity that funds household water filters, tap stands and well repairs, written for the
 * United Kingdom: pounds, en-GB dates and a generic tax-relief line. Every figure is a sample;
 * every registration, regulator and tax-relief claim is a bracketed placeholder you replace
 * (README, "Before you ship"). The places, people and supporters are invented. Links that start
 * with "/" are the template's own pages.
 */

export const brand = {
  name: "Brimwell",
  line: "Clean water, counted one household at a time.",
  domain: "brimwell.example",
  email: "hello@brimwell.example",
  /** Placeholders, never claims: replace each with your own wording and number. */
  registered: "[Registered charity in England and Wales, no. 0000000]",
  regulator: "[Regulated by your fundraising regulator]",
};

/** The quiet line under every sample figure. */
export const sampleNote = "Sample figures for this template.";

export const locale = "en-GB";
export const money: Intl.NumberFormatOptions = { style: "currency", currency: "GBP", maximumFractionDigits: 0 };
const GBP = new Intl.NumberFormat(locale, money);
export const formatMoney = (n: number) => GBP.format(n);

/* ---------- Giving ---------------------------------------------------------------------- */

/**
 * What a gift pays for. `unit` is the one thing every sentence counts: a household filter, its
 * spare cartridges and a follow-up visit for a year. The hero's figures, the jars, the appeal and
 * the donate page all derive from `unit.cost`, so change it here and they all stay true.
 */
export const giving = {
  unit: { cost: 15, one: "family", many: "families" } satisfies Unit,
  once: { min: 15, max: 300, step: 5, rest: 45, presets: [15, 45, 90, 150] } satisfies Range,
  monthly: { min: 5, max: 25, step: 1, rest: 10, presets: [5, 10, 15, 25] } satisfies Range,
  /** A typed amount, in whole pounds. */
  typed: { min: 1, max: 100_000 },
  /** The hero's jars, one per family: one-off and monthly both top out at 20. */
  jars: 20,
  /**
   * The hero's example: the one-off amount it slides up to and the monthly one it flips to. Both
   * give a single-digit count, like the resting gift, so the headline keeps its width as it plays.
   */
  example: { once: 90, monthly: 10 },
};

export const frequencies: readonly { value: Frequency; label: string }[] = [
  { value: "once", label: "One-off" },
  { value: "monthly", label: "Monthly" },
];

/**
 * The appeal the header carries on every page. Its target is counted in families and its money
 * target derives from the unit cost; `raised` is pounds in so far. `closes` is the last day, in
 * `timeZone`: after it, the header reads as closed (README).
 */
export const appeal = {
  name: "Winter filters appeal",
  short: "Winter appeal",
  target: 640,
  raised: 6135,
  closes: "2027-02-28",
  /**
   * Demo mode, for the sample: the appeal closes this many days after today, every day, so a
   * preview never reaches its closed state by itself. Set it to null for a real appeal, which
   * then closes on `closes`.
   */
  rolling: 61 as number | null,
  timeZone: "Europe/London",
  closesLabel: (date: string) => `Closes ${date}`,
  /** Before the client knows today, in demo mode: no date at all rather than a wrong one. */
  open: "Open now",
  left: (days: number) => (days === 0 ? "Last day" : days === 1 ? "1 day left" : `${days} days left`),
  closed: "Appeal closed",
  /** Once it has closed: where gifts go instead, said wherever the appeal was. */
  general: "Where it’s needed most",
  after: "The winter appeal has closed. Gifts now go to the project closest to finishing.",
  /** The progress bar's spoken value. */
  spoken: (funded: number, target: number, days: string) => `${funded} of ${target} families funded. ${days}.`,
  of: (target: number) => `of ${target}`,
  families: "families",
};

/** The top bar: the pages, the action and the phone menu. */
export const nav = {
  label: "Main",
  skip: "Skip to content",
  home: "Brimwell home",
  links: [
    { label: "Projects", href: "/projects" },
    { label: "Impact", href: "/impact" },
    { label: "Get involved", href: "/get-involved" },
    { label: "About", href: "/about" },
  ],
  donate: { label: "Donate", href: "/donate" },
  menu: "Menu",
  close: "Close",
  contact: { label: "Contact", href: "/contact" },
};

/* ---------- Home ------------------------------------------------------------------------ */

export const hero = {
  label: "Choose a gift",
  lead: "Brimwell funds household water filters, school taps and wells that work again. Move the amount and watch it land.",
  /** The calculator card: what you give, the sum it works, what families get. */
  card: {
    give: "You give",
    get: "Families get",
    /** The sum, plainly: "£45 ÷ £15 = 3 families", or "£10 × 12 = £120 ÷ £15 = 8 families". */
    sum: (amount: string, yearly: string | null, cost: string, count: string) => (yearly ? `${amount} × 12 = ${yearly} ÷ ${cost} = ${count}` : `${amount} ÷ ${cost} = ${count}`),
    /** Under one family's worth there is no division to show: "£10 of the £15 one family needs". */
    sumUnder: (amount: string, yearly: string | null, cost: string) => (yearly ? `${amount} × 12 = ${yearly} of the ${cost} one family needs` : `${amount} of the ${cost} one family needs`),
    unit: (cost: string) => `${cost} is one family’s filter, cartridges and visits for a year`,
    left: (left: string) => `${left} left over goes toward the next family`,
    where: { label: "Where it goes", href: "/impact" },
  },
  /** The two lines under the jars: the share that reaches a home, and the follow-up promise. */
  trust: {
    reach: (pct: number) => `${pct}% of every pound reaches a home`,
    reachLink: { label: "See the split", href: "/impact" },
    visits: "Every filter visited twice in its first year",
    visitsLink: { label: "How we check", href: "/impact" },
  },
  /** After the amount: nothing for one-off, " a month" for monthly. */
  per: { once: "", monthly: " a month" } satisfies Record<Frequency, string>,
  gives: "gives",
  what: { once: "a water filter for a year.", monthly: "a water filter, every year." } satisfies Record<Frequency, string>,
  /** Under one family's worth: what the gift does instead. A monthly gift is counted over its year. */
  toward: (left: string, monthly = false) => `toward a family’s filter. ${left} more ${monthly ? "over the year " : ""}completes one.`,
  /** Past the last jar. */
  more: (n: string) => `and ${n} more beyond these twenty`,
  spoken: (amount: string, per: string, count: string, what: string) => `${amount}${per} gives ${count} ${what}`,
  spokenToward: (amount: string, left: string, per = "") => `${amount}${per} goes toward a family’s filter. ${left} more ${per ? "over the year " : ""}completes one.`,
  sliderLabel: { once: "One-off gift, in pounds", monthly: "Monthly gift, in pounds" } satisfies Record<Frequency, string>,
  frequencyLabel: "How often",
  presetsLabel: "Amounts",
  other: "Other amount",
  otherInvalid: (min: string) => `Enter whole pounds, ${min} or more.`,
  otherTooMuch: (max: string) => `For gifts over ${max}, please talk to us first.`,
  donate: (amount: string, per: string) => `Donate ${amount}${per}`,
  /** The appeal line under the controls, before the families funded with the gift. */
  withGift: "With your gift",
  jarsLabel: "Twenty jars, one for each family a gift gives a filter to",
  jarsCaption: "One jar is one family’s filter for a year",
  play: "Play the example",
  stop: "Stop the example",
  replay: "Play it again",
  playing: "Playing an example gift",
};

/** What a gift does: the chain from a donation to a filled glass, in four links. */
export const chain = {
  label: "What a gift does",
  title: "From your gift to a full glass in four steps.",
  steps: [
    { id: "gift", title: "Your gift", body: "Counted the day you give. Monthly gifts arrive on the same date each month.", detail: "Counted the same day" },
    { id: "filter", title: "A filter is bought", body: "In batches of fifty, from a maker near the villages, so parts are never a flight away.", detail: "Fifty at a time" },
    { id: "fitted", title: "A technician fits it", body: "A local technician installs it in the home and shows the family how to clean it.", detail: "About 40 minutes a home" },
    { id: "glass", title: "Safe water, all year", body: "We visit at three and nine months, swap the cartridge and test the water.", detail: "Visits at 3 and 9 months" },
  ],
  note: "The order is real; the timings in it are samples.",
};

/**
 * Where the money goes, in pounds over the sample year. The page shows each as a whole
 * percentage that sums to 100 by largest remainder (giving.ts), so editing a line keeps it true.
 */
export const spend = {
  label: "Where the money goes",
  title: "Most of every pound becomes a filter in a home.",
  body: "Filters, the technicians who fit them and the visits that keep them working come first. Raising the next pound and running a small office take the rest.",
  year: "Sample year to March",
  lines: [
    { id: "filters", label: "Filters, cartridges and parts", amount: 182_400 },
    { id: "fitting", label: "Fitting and training, by local technicians", amount: 61_250 },
    { id: "testing", label: "Water tests and follow-up visits", amount: 23_900 },
    { id: "fundraising", label: "Raising the next pound", amount: 14_300 },
    { id: "running", label: "Running the charity", amount: 9_150 },
  ],
  total: "Spent in the year",
  columns: ["Spending", "Pounds", "Share"],
  /** The lines that reach a home, for the headline share. */
  reach: ["filters", "fitting", "testing"],
  reachLabel: "reaches a home",
};

/* ---------- Projects -------------------------------------------------------------------- */

export type Project = {
  slug: string;
  name: string;
  /** An invented area: no real place is named. */
  area: string;
  kind: string;
  summary: string;
  /** Pounds raised and needed. */
  raised: number;
  target: number;
  /** What the money buys, as counts. */
  builds: readonly { count: number; label: string }[];
  steps: readonly { label: string; done: boolean }[];
  /** Where the pin sits on the drawn map, in its 1000 × 560 box. */
  pin: { x: number; y: number };
  story: string;
};

export const projects: readonly Project[] = [
  {
    slug: "hill-villages",
    name: "Filters for the hill villages",
    area: "North hills",
    kind: "Household filters",
    summary: "Seven villages above the river, each with a spring that runs brown after rain. A filter in every home, fitted by two technicians from the villages.",
    raised: 2520,
    target: 3300,
    builds: [
      { count: 220, label: "household filters" },
      { count: 2, label: "technicians trained" },
    ],
    steps: [
      { label: "Villages asked for filters", done: true },
      { label: "Technicians trained", done: true },
      { label: "First 160 filters fitted", done: true },
      { label: "Last 60 filters fitted", done: false },
    ],
    pin: { x: 300, y: 150 },
    story: "The villages chose their technicians themselves; both had fixed pumps for years before the training.",
  },
  {
    slug: "river-schools",
    name: "Six river schools",
    area: "River bend",
    kind: "School tanks and taps",
    summary: "A rain tank, a filter and a row of taps at each of six primary schools, so a morning’s lessons don’t stop for the walk to the river.",
    raised: 8400,
    target: 10800,
    builds: [
      { count: 6, label: "school tanks" },
      { count: 24, label: "taps" },
      { count: 6, label: "water clubs" },
    ],
    steps: [
      { label: "Schools and parents agreed sites", done: true },
      { label: "Four tanks built", done: true },
      { label: "Last two tanks built", done: false },
      { label: "Water clubs running", done: false },
    ],
    pin: { x: 520, y: 300 },
    story: "Each school runs a water club that checks the taps every Friday and keeps the log.",
  },
  {
    slug: "lake-shore",
    name: "Tap stands on the lake shore",
    area: "Lake shore",
    kind: "Tap stands",
    summary: "Four tap stands fed from one filtered tank, each within a short walk of every house in the settlement.",
    raised: 5150,
    target: 5200,
    builds: [
      { count: 4, label: "tap stands" },
      { count: 1, label: "filtered tank" },
    ],
    steps: [
      { label: "Tank site agreed", done: true },
      { label: "Tank and pipes laid", done: true },
      { label: "Tap stands opened", done: false },
    ],
    pin: { x: 790, y: 220 },
    story: "A committee of six keeps the taps and the small fund that pays for washers and parts.",
  },
  {
    slug: "market-clinic",
    name: "Water for the market clinic",
    area: "Market town",
    kind: "Clinic tank",
    summary: "A raised tank, a filter and hand-wash stations for the clinic beside the market, which sees every family in the valley at least once a year.",
    raised: 1890,
    target: 6400,
    builds: [
      { count: 1, label: "raised tank" },
      { count: 5, label: "hand-wash stations" },
    ],
    steps: [
      { label: "Clinic staff asked for it", done: true },
      { label: "Tank designed", done: false },
      { label: "Tank and stations built", done: false },
    ],
    pin: { x: 640, y: 430 },
    story: "The clinic’s nurses chose where each hand-wash station goes.",
  },
  {
    slug: "south-plain",
    name: "Wells back in use on the south plain",
    area: "South plain",
    kind: "Well repairs",
    summary: "Nine hand-pump wells that stopped working for want of parts. New pumps, new seals and a parts kit left with each well’s keeper.",
    raised: 3960,
    target: 4950,
    builds: [
      { count: 9, label: "wells repaired" },
      { count: 9, label: "parts kits" },
    ],
    steps: [
      { label: "Wells surveyed", done: true },
      { label: "Six wells repaired", done: true },
      { label: "Last three repaired", done: false },
    ],
    pin: { x: 230, y: 430 },
    story: "Every keeper has fixed their own pump at least once since the repair.",
  },
];

/** The project pages' values, for /projects/[slug]. */
export const projectSlugs = projects.map((p) => p.slug);

export const projectsBand = {
  label: "Projects",
  title: "Five places, one map.",
  body: "Every project starts with a community asking. These are the five we are funding now.",
  all: { label: "All projects", href: "/projects" },
  mapLabel: "A drawn map of the five project areas. The areas are invented for this template.",
  funded: (pct: string) => `${pct} funded`,
  read: (name: string) => `More on ${name.charAt(0).toLowerCase()}${name.slice(1)}`,
};

/* ---------- Stories, ways, proof, close ------------------------------------------------- */

/** Invented people, clearly samples: first names only, nothing that identifies anyone. */
export const stories = {
  label: "Stories",
  title: "In their words.",
  body: "The people who run the clubs, fit the filters and raise the money.",
  sample: "Sample stories: the people and their words are invented for this template.",
  items: [
    {
      id: "halima",
      quote: "The filter club at our school started with four of us. Now every class sends someone on Fridays to check the taps.",
      name: "Halima",
      role: "Runs a school water club, River bend",
    },
    {
      id: "joseph",
      quote: "I fitted forty filters in my first month. People stop me at the market to ask about the cartridge, which I like.",
      name: "Joseph",
      role: "Technician, North hills",
    },
    {
      id: "lucia",
      quote: "I asked friends for a pound a mile. It came to eleven filters, and a very sore pair of legs.",
      name: "Lucia",
      role: "Fundraiser, cycled 165 miles",
    },
  ],
};

export const ways = {
  label: "Other ways to give",
  title: "Not just a card number.",
  body: "Time, a team, a workplace or a line in a will each go as far as a gift.",
  /**
   * Each way, with a worked figure where one applies: the gift it describes, and the sentence
   * the counted families go into (worked out from `giving.unit`, like every other figure).
   */
  items: [
    {
      id: "monthly",
      title: "Give monthly",
      body: "Twelve gifts a year let us promise a technician a year of work.",
      href: "/donate",
      cta: "Set up a monthly gift",
      figure: { amount: 10, frequency: "monthly", matched: false, say: (n: string) => `£10 a month keeps ${n} in safe water every year` },
    },
    {
      id: "fundraise",
      title: "Fundraise for us",
      body: "A run, a bake, a long walk. We send a pack and cheer you on.",
      href: "/get-involved",
      cta: "Plan a fundraiser",
      figure: { amount: 300, frequency: "once", matched: false, say: (n: string) => `Twenty friends at £15 each fit filters for ${n}` },
    },
    {
      id: "workplace",
      title: "Through your workplace",
      body: "Match funding and giving from your pay, set up with your employer.",
      href: "/get-involved",
      cta: "Ask about workplace giving",
      figure: { amount: 20, frequency: "monthly", matched: true, say: (n: string) => `£20 a month from your pay, matched, reaches ${n} a year` },
    },
    {
      id: "will",
      title: "A gift in your will",
      body: "Any size, written by your own solicitor. We’re glad to talk it through.",
      href: "/contact",
      cta: "Talk to us",
      figure: null,
    },
  ] satisfies readonly { id: string; title: string; body: string; href: string; cta: string; figure: { amount: number; frequency: Frequency; matched: boolean; say: (n: string) => string } | null }[],
  noFigure: "A conversation first, with no obligation",
};

/** Supporters: invented businesses, set as wordmarks in the template's type. */
export const proof = {
  label: "Supporters",
  title: "Backed by neighbours.",
  body: "Local firms that match their staff’s gifts, and the numbers so far.",
  marks: [
    { name: "Tidewright Engineering", style: "mono" },
    { name: "Lowmoor Cycles", style: "heavy" },
    { name: "Greyling Print", style: "light" },
    { name: "Quillbeck Opticians", style: "caps" },
    { name: "Haddow Joinery", style: "slab" },
  ] as const,
  numbers: [
    { value: 12480, label: "Families with a filter" },
    { value: 51, label: "Wells back in use" },
    { value: 86, label: "Technicians trained" },
    { value: 3920, label: "Monthly givers" },
  ] satisfies ProofNumber[],
};

export const close = {
  title: "Fill the next jar.",
  body: "Fifteen pounds keeps a family in safe water for a year.",
  action: { label: "Donate", href: "/donate" },
};

/* ---------- Pages ----------------------------------------------------------------------- */

export const donatePage = {
  label: "Donate",
  title: "Your gift.",
  lead: "Three short steps, then your payment provider takes over.",
  steps: { amount: "Amount", details: "Your details", relief: "Tax relief" },
  restored: "We kept the amount you chose.",
  fields: {
    first: { label: "First name", required: "Enter your first name." },
    last: { label: "Last name", required: "Enter your last name." },
    email: { label: "Email", placeholder: "you@email.example", required: "Enter your email so we can send a receipt.", invalid: "That doesn’t look like an email address." },
    address: { label: "Home address", required: "Tax relief needs your home address." },
    postcode: { label: "Postcode", required: "Tax relief needs your postcode." },
  },
  relief: {
    label: "[Tax-relief scheme]: add [25%] to my gift at no cost to me",
    description:
      "I am a [country] taxpayer and understand that if I pay less [income tax] in the year than the amount claimed on all my donations, I must pay the difference. Replace this with your scheme’s exact wording.",
    /** [Your scheme's rate]: what the scheme adds to each pound given. */
    rate: 0.25,
    adds: (extra: string) => `Adds ${extra} at no cost to you.`,
  },
  updates: { label: "Email me now and then about what my gift did", description: "About four emails a year. Unsubscribe from any of them." },
  summary: {
    label: "Your gift",
    per: { once: "one-off", monthly: "a month" } satisfies Record<Frequency, string>,
    rows: { gift: "Your gift", gives: "Gives a year of filters to", relief: "Tax relief adds" },
    gives: (count: string, what: string) => `Gives ${count} ${what}`,
    toward: "Goes toward a family’s filter",
    appeal: (name: string) => `Counts toward the ${name}`,
  },
  submit: "Continue to payment",
  pending: "Checking…",
  next: {
    title: "Ready for payment.",
    to: (gift: string, where: string) => `Your gift of ${gift} goes to ${where}.`,
    body: "This is where your payment provider’s page opens. The sample stops here: no card or bank details are asked for or stored.",
    back: "Change my gift",
  },
  /** A gift that came from a project's page goes to that project. */
  project: {
    label: "Your gift goes to",
    instead: "Give to the appeal instead",
  },
  faq: [
    { question: "Is my payment secure?", answer: "Payment happens on your payment provider’s page, not on this site. [Name your provider here.]" },
    { question: "Can I change or stop a monthly gift?", answer: "Any time, from the link in your receipt or by writing to hello@brimwell.example." },
    { question: "Where does my gift go?", answer: "To the current appeal. If it is full, to the project closest to finishing." },
  ] satisfies FaqItem[],
};

export const projectsPage = {
  label: "Projects",
  title: "What we’re funding now.",
  lead: "Five projects, each asked for by the people who will use it. Pick one and see what it buys.",
  raised: (raised: string, target: string) => `${raised} of ${target}`,
  of: (target: string) => `raised of ${target}`,
  builds: "What it pays for",
  progress: "Where it’s up to",
  done: "Done",
  next: "Next",
  give: (name: string) => `Give to ${name.toLowerCase()}`,
  back: "All projects",
  areaNote: "The areas are invented for this template.",
};

export const impactPage = {
  label: "Impact",
  title: "The year in numbers.",
  lead: "Our sample annual report, short enough to read on the bus. Every figure on this page is a sample for the template.",
  year: "Sample year to March",
  headline: { value: 12480, label: "families with safe water at home" },
  /** The first number, worked out from `months`. */
  fitted: "filters fitted this year",
  fittedMeans: "Each one is a household’s safe water for a year, cartridges and visits included.",
  numbers: [
    { id: "wells", value: 14, label: "wells repaired", means: "Hand pumps back in use, each left with a parts kit and a keeper." },
    { id: "schools", value: 6, label: "schools with taps", means: "A rain tank, a filter and a row of taps at each, kept by a pupils’ club." },
    { id: "working", value: 96, label: "of filters still working at nine months", means: "Checked in the home at the nine-month visit, cartridge swapped.", percent: true },
  ],
  months: {
    label: "Filters fitted each month",
    /** April to March, in fitted filters. */
    values: [140, 180, 210, 260, 230, 190, 240, 280, 300, 260, 250, 320],
    names: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
  },
  promise: {
    title: "What we promise",
    items: [
      "Every filter is visited at three and nine months.",
      "Every project is asked for by the people who use it.",
      "We publish what didn’t work, too: three filters in ten needed a second visit this year.",
    ],
  },
  accounts: { label: "Full accounts", body: "[Link to your filed accounts and annual report.]" },
};

export const involvedPage = {
  label: "Get involved",
  title: "Give time, not only money.",
  lead: "Volunteer at an event, fundraise in your own way, or bring your workplace along. Tell us what you have in mind and we’ll reply within a week.",
  /**
   * Each way in, with what it takes, what you get and when it next happens. `next` is a monthly
   * rule (the nth weekday, 0 Sunday to 6 Saturday), worked out on the visitor's device from today.
   */
  options: [
    {
      id: "volunteer",
      title: "Volunteer",
      body: "Help pack filter kits on our sorting days, or run a stall at a local event.",
      time: "Three hours, once or every month",
      get: "Lunch, a T-shirt and the kit you packed, counted",
      next: { nth: 1, weekday: 6, name: "Sorting day", rule: "first Saturday of the month" },
    },
    {
      id: "fundraise",
      title: "Fundraise",
      body: "Your challenge, your bake, your birthday. Join the group run if you want company.",
      time: "As long as your challenge takes",
      get: "A pack, a giving page and a running vest",
      next: { nth: 2, weekday: 0, name: "Group run", rule: "second Sunday of the month" },
    },
    {
      id: "workplace",
      title: "Your workplace",
      body: "Matched giving, a team challenge or a half-hour talk at lunch.",
      time: "A half-hour talk to start",
      get: "A matched-giving guide and a speaker",
      next: { nth: 1, weekday: 3, name: "Lunch talk", rule: "first Wednesday of the month" },
    },
  ],
  labels: { time: "Time", get: "You get", next: "Next" },
  form: {
    label: "Get involved",
    fields: [
      { name: "name", label: "Your name", type: "text", required: "Tell us your name.", autoComplete: "name" },
      { name: "email", label: "Email", type: "email", required: "Enter your email so we can reply.", invalid: "That doesn’t look like an email address.", autoComplete: "email" },
      {
        name: "kind",
        label: "I’d like to",
        type: "select",
        options: ["Volunteer at an event", "Fundraise for Brimwell", "Bring my workplace along", "Something else"],
        required: "Choose one.",
      },
      { name: "message", label: "What do you have in mind?", type: "textarea", rows: 4, required: "Tell us a little.", min: { length: 10, message: "A few more words, please." }, className: "sm:col-span-2" },
    ],
    submit: "Send",
    sent: { title: "Thanks, we’ll be in touch.", body: "Expect a reply within a week.", again: "Send another" },
    failed: "We couldn’t send that. Try again, or email hello@brimwell.example.",
  } satisfies ContactFormContent,
};

/** Invented people. */
export const aboutPage = {
  label: "About",
  title: "A small charity with one job.",
  lead: "Brimwell funds clean water close to home: filters in houses, taps at schools and wells that work again. We stay small on purpose, so most of what you give reaches a home.",
  story: {
    title: "How we work",
    body: [
      "We only fund what a community asks for, and we only buy parts that can be bought again nearby. Technicians come from the villages they work in.",
      "We go back. Every filter is visited twice in its first year, and we publish what we find.",
    ],
  },
  people: {
    title: "The team",
    list: [
      { name: "Mercy Fairbairn", role: "Director" },
      { name: "Siobhan Tomlin", role: "Projects" },
      { name: "Tobiah Arkwright", role: "Finance" },
      { name: "Femi Penhale", role: "Supporters" },
    ],
    note: "Invented people for the template.",
  },
  governance: {
    title: "Governance",
    items: [brand.registered, "[Registered office address]", "[Names of trustees]", brand.regulator],
  },
};

export const contactPage = {
  label: "Contact",
  title: "Talk to a person.",
  lead: "Questions about a gift, a fundraiser or a receipt. We reply within two working days.",
  details: [
    { label: "Email", value: "hello@brimwell.example", href: "mailto:hello@brimwell.example" },
    { label: "Phone", value: "020 7946 0752", href: "tel:+442079460752" },
    { label: "Post", value: "Brimwell, 12 Sample Row, Exampleton, XX0 0XX" },
  ],
  form: {
    label: "Contact",
    fields: [
      { name: "name", label: "Your name", type: "text", required: "Tell us your name.", autoComplete: "name" },
      { name: "email", label: "Email", type: "email", required: "Enter your email so we can reply.", invalid: "That doesn’t look like an email address.", autoComplete: "email" },
      { name: "topic", label: "About", type: "select", options: ["A gift I made", "A receipt", "A fundraiser", "Something else"], required: "Choose one." },
      { name: "message", label: "Message", type: "textarea", rows: 5, required: "Write a message.", min: { length: 10, message: "A few more words, please." }, className: "sm:col-span-2" },
    ],
    submit: "Send message",
    sent: { title: "Message sent.", body: "We’ll reply within two working days.", again: "Send another" },
    failed: "We couldn’t send that. Try again, or email hello@brimwell.example.",
  } satisfies ContactFormContent,
};

export const notFound = {
  title: "This page has run dry.",
  body: "The link may be old, or the page has moved. These are the pages people look for.",
  linksLabel: "Pages people look for",
  links: [
    { label: "Donate", href: "/donate" },
    { label: "Projects", href: "/projects" },
    { label: "Home", href: "/" },
  ],
};

/** The footer's own blocks beside the shared columns: where to write, and the newsletter. */
export const footerExtra = {
  office: {
    title: "Registered office",
    lines: ["Brimwell", "[Registered office address]", brand.registered, "[Company number, if incorporated]"],
  },
  contact: {
    title: "Talk to us",
    lines: [
      { label: "hello@brimwell.example", href: "mailto:hello@brimwell.example" },
      { label: "020 7946 0752", href: "tel:+442079460752" },
    ],
    hours: "Weekdays, 9am to 5pm",
  },
  newsletter: {
    title: "Four letters a year about what your gifts did.",
    capture: {
      label: "Email address",
      placeholder: "you@email.example",
      submit: "Sign up",
      required: "Enter your email to sign up.",
      invalid: "That doesn’t look like an email address.",
      sent: "Thanks. The next letter comes in the spring.",
      failed: "We couldn’t sign you up. Try again in a moment.",
    } satisfies EmailCaptureContent,
  },
};

export const footer: FooterContent = {
  columns: [
    {
      title: "Give",
      links: [
        { label: "Donate", href: "/donate" },
        { label: "Get involved", href: "/get-involved" },
      ],
    },
    {
      title: "Brimwell",
      links: [
        { label: "Projects", href: "/projects" },
        { label: "Impact", href: "/impact" },
        { label: "About", href: "/about" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Contact", href: "/contact" },
        { label: "Accounts", href: "/impact" },
        { label: "Complaints", href: "/contact" },
      ],
    },
  ],
  legal: {
    line: `Brimwell. ${brand.registered}`,
    label: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
};
