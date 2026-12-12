import type { EmailCaptureContent } from "../_shared/email-capture";
import type { FaqItem } from "../_shared/faq";
import type { FooterContent } from "../_shared/footer";

/**
 * Every word and number of the waitlist template. The sample product is Wendle, a calendar
 * that plans your week, not out yet and letting people in by place in line. Links that start
 * with "/" are the template's own pages. The count, the places and the leaderboard are sample
 * data: wire them to your list (README, "Before you ship").
 */

/** Your referral link, on the brand's own domain. Replace the path with each person's code. */
const LINK = "https://wendle.example/r/sample";

export const brand = {
  name: "Wendle",
  /** One line for the footer and the press kit. */
  line: "The calendar that plans your week.",
  /** The legal name in the footer and the legal pages. */
  company: "Wendle Labs",
  domain: "wendle.example",
};

/** The top bar: the home link's name, the one page link and the action. */
export const nav = {
  label: "Main",
  skip: "Skip to content",
  home: "Wendle home",
  press: { label: "Press kit", href: "/press" },
  place: { label: "Your place", href: "/thanks" },
  /** The action before you have a place: to the form. */
  join: { label: "Get a place", href: "/#join" },
};

/* ---------- The line ------------------------------------------------------------------- */

/**
 * The list. `waiting` is how many people are in line when the page loads; the count then
 * ticks up by itself, one or two people every `tick` seconds or so (kit.tsx). `credit` is
 * how many places a friend joining from your link moves you up.
 */
export const queue = {
  waiting: 2480,
  /** Seconds before the first tick, then the shortest and longest gap between ticks. */
  firstTick: 4,
  tick: [6, 15] as const,
  credit: 10,
  /** The place a visitor sees on the referral page before they have joined. */
  samplePlace: 2481,
  /** The sample referral link. */
  link: LINK,
};

/* ---------- Home ----------------------------------------------------------------------- */

export const hero = {
  label: "Private beta, opening in waves",
  title: "Get in line.",
  lead: "Wendle plans your week around the hours you actually have. We let people in by place in line, a few hundred at a time.",
  /** The count before you join, and after. */
  waiting: "people waiting",
  saving: "Saving your place…",
  yours: "your place in line",
  /** After you join: how many are behind you. */
  behind: (n: number) => (n === 0 ? "nobody behind you yet" : `${n.toLocaleString("en-US")} behind you`),
  /** Under the form before you join: what happens to the address. */
  promise: "One email when it’s your turn. Nothing else.",
  pause: "Pause motion",
  play: "Play motion",
};

export const capture: EmailCaptureContent = {
  label: "Email address",
  placeholder: "you@company.example",
  submit: "Join the waitlist",
  required: "Enter your email to get a place.",
  invalid: "That doesn’t look like an email address.",
  /** Replaced in hero.tsx by the line that names your place. */
  sent: "You’re in.",
  failed: "We couldn’t save your place. Try again in a moment.",
};

/** The line that takes the form's place: shown, and read once with the place. */
export const joined = {
  shown: "You’re in. Your link is below.",
  spoken: (place: string) => `You’re in. Your place in line is ${place}. Your link is below.`,
};

/** Share your link: the referral row under the form, and the referral page. */
export const referral = {
  title: (credit: number) => `Share your link and move up ${credit} places`,
  linkLabel: "Your referral link",
  copy: "Copy link",
  copied: "Copied",
  /** After the copy, a friend joins from the link (the demo plays it a beat later). */
  pending: "Copied. Waiting for a friend to join…",
  /** `moved` is what the credit actually gave: less than the credit near the front, 0 at #1. */
  credited: (moved: number) =>
    moved === 0 ? "A friend joined from your link. You’re already first in line." : `A friend joined from your link. You moved up ${moved} ${moved === 1 ? "place" : "places"}.`,
  creditedSpoken: (moved: number, place: string) =>
    moved === 0 ? "A friend joined from your link. You’re already first in line." : `A friend joined from your link. You moved up ${moved} ${moved === 1 ? "place" : "places"}, to ${place}.`,
  /** When the clipboard refuses: the link is selectable, so say how. */
  failed: "Couldn’t copy. Select the link and copy it.",
};

/** The press lines under the first screen: invented newsletters, invented words. */
export const press = {
  label: "Written about by",
  lines: [
    { quote: "A calendar that finally says no for you.", source: "Quarterday" },
    { quote: "Planning, without the planning.", source: "The Slow Tab" },
    { quote: "The first waitlist I sent to friends.", source: "Halfweek" },
  ],
} as const;

/**
 * The product beside the form: Wendle's week for one sample person, Monday to Friday, 9:00 to
 * 18:00. Every total in it (meetings, planned, kept, free, and each task's hours) is counted
 * from `blocks`, so editing a block keeps them true. Hours are decimal: 9.5 is 9:30.
 */
export const product = {
  label: "Wendle planning a sample week: meetings from your calendars, the work Wendle placed around them, and the hours it keeps free.",
  title: "This week",
  range: "Mon to Fri",
  /** The working day the grid shows, in hours. */
  day: [9, 18] as const,
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  kinds: { meeting: "Meetings", planned: "Planned", kept: "Kept", free: "Free" },
  /** The app's own rail: its views (the week is open) and the signed-in person's initials. */
  views: ["Week", "Plans", "Kept"],
  initials: "AK",
  tasksLabel: "To plan",
  /** What Wendle is asked to fit in, and by when. A task's placed hours are its blocks'. */
  tasks: [
    { id: "plan", title: "Q1 plan", hours: 7, due: "Fri" },
    { id: "deck", title: "Board deck", hours: 3, due: "Wed" },
    { id: "notes", title: "Hiring notes", hours: 2, due: "Thu" },
    { id: "inbox", title: "Inbox", hours: 2.5, due: "Daily" },
  ],
  due: (day: string) => (day === "Daily" ? "30 min a day" : `By ${day}`),
  /** Shown under a task when its blocks add up to less than it asked for. */
  short: (hours: string) => `${hours} short`,
  /**
   * `day` is an index into `days`; a planned block names its task. Keep titles to a word or
   * two: a day is about 50px wide on a 320px phone and 60px at 1024.
   */
  blocks: [
    { day: 0, from: 9.5, to: 10, kind: "meeting", title: "Sync" },
    { day: 0, from: 10, to: 12, kind: "planned", title: "Q1 plan", task: "plan" },
    { day: 0, from: 12.5, to: 13.5, kind: "kept", title: "Lunch" },
    { day: 0, from: 13.5, to: 14.5, kind: "meeting", title: "Review" },
    { day: 0, from: 15, to: 16, kind: "planned", title: "Deck", task: "deck" },
    { day: 0, from: 16.5, to: 17, kind: "planned", title: "Inbox", task: "inbox" },
    { day: 1, from: 9.5, to: 10, kind: "meeting", title: "Sync" },
    { day: 1, from: 10, to: 11.5, kind: "meeting", title: "Hiring" },
    { day: 1, from: 11.5, to: 12.5, kind: "planned", title: "Deck", task: "deck" },
    { day: 1, from: 12.5, to: 13.5, kind: "kept", title: "Lunch" },
    { day: 1, from: 14, to: 16, kind: "planned", title: "Q1 plan", task: "plan" },
    { day: 1, from: 16.5, to: 17, kind: "planned", title: "Inbox", task: "inbox" },
    { day: 1, from: 17, to: 18, kind: "kept", title: "Gym" },
    { day: 2, from: 9.5, to: 10, kind: "meeting", title: "Sync" },
    { day: 2, from: 10, to: 11, kind: "planned", title: "Deck", task: "deck" },
    { day: 2, from: 11, to: 12, kind: "meeting", title: "Budget" },
    { day: 2, from: 12.5, to: 13.5, kind: "kept", title: "Lunch" },
    { day: 2, from: 14, to: 15, kind: "planned", title: "Notes", task: "notes" },
    { day: 2, from: 15.5, to: 16.5, kind: "meeting", title: "Partner" },
    { day: 2, from: 16.5, to: 17, kind: "planned", title: "Inbox", task: "inbox" },
    { day: 3, from: 9.5, to: 10, kind: "meeting", title: "Sync" },
    { day: 3, from: 10, to: 12, kind: "planned", title: "Q1 plan", task: "plan" },
    { day: 3, from: 12.5, to: 13.5, kind: "kept", title: "Lunch" },
    { day: 3, from: 13.5, to: 14.5, kind: "meeting", title: "1:1" },
    { day: 3, from: 15, to: 16, kind: "planned", title: "Notes", task: "notes" },
    { day: 3, from: 16.5, to: 17, kind: "planned", title: "Inbox", task: "inbox" },
    { day: 3, from: 17, to: 18, kind: "kept", title: "Gym" },
    { day: 4, from: 9.5, to: 10, kind: "meeting", title: "Sync" },
    { day: 4, from: 10, to: 11, kind: "meeting", title: "Retro" },
    { day: 4, from: 11, to: 12, kind: "planned", title: "Q1 plan", task: "plan" },
    { day: 4, from: 12.5, to: 13.5, kind: "kept", title: "Lunch" },
    { day: 4, from: 14, to: 15, kind: "meeting", title: "Client" },
    { day: 4, from: 16.5, to: 17, kind: "planned", title: "Inbox", task: "inbox" },
  ] satisfies { day: number; from: number; to: number; kind: "meeting" | "planned" | "kept"; title: string; task?: string }[],
};

/**
 * How the line moves, shown as a sample person's referral page a week in. Every number on it is
 * counted from `friends`: each confirmed friend moves the place up `queue.credit` (never past
 * #1), and the next wave lets in #1 to `wave`.
 */
export const how = {
  label: "How the line moves",
  title: "Earlier for everyone who brings a friend.",
  lead: "Everyone in line gets a link. Each friend who joins from it and confirms their email moves you up ten places; a link opened and left moves nothing. We let people in from the front, a few hundred at a time, and email you when it’s your turn.",
  caption: "How the line moved for one sample person in the week after they joined.",
  /** The mock's title: a sample person's referrals, not the template's own Your place page. */
  page: "Leni’s referrals",
  person: { name: "Leni V.", initials: "LV" },
  link: "wendle.example/r/leni",
  copy: "Copy link",
  /** Where the sample person joined, and the last place in the next wave. */
  joinedAt: 412,
  wave: 300,
  stats: {
    place: "Place in line",
    from: (place: string) => `Joined at ${place}`,
    friends: "Friends joined",
    confirmed: (n: number) => `${n} confirmed`,
    moved: "Places moved",
    per: (credit: number) => `${credit} per confirmed friend`,
    /** The places between the sample person and the next wave, which lets in #1 to `through`. */
    wave: "To the next wave",
    toGo: (n: number, through: string) => (n === 0 ? `You’re in it: it lets in #1 to ${through}` : `It lets in #1 to ${through}`),
  },
  table: {
    caption: "Friends who joined from the sample link, and how far each moved the place",
    columns: { friend: "Friend", joined: "Joined", via: "From", status: "Status", moved: "Moved you", place: "Place after" },
    confirmed: "Confirmed",
    waiting: "Not confirmed",
  },
  /** In the order they joined. `via` is which of the referral page's messages they came from. */
  friends: [
    { name: "Oskar L.", joined: "Mon 08:42", via: "A text", confirmed: true },
    { name: "Dalia F.", joined: "Mon 19:15", via: "An email", confirmed: true },
    { name: "Mateus R.", joined: "Tue 12:03", via: "A post", confirmed: false },
    { name: "Signe H.", joined: "Wed 07:58", via: "A text", confirmed: true },
    { name: "Halvor K.", joined: "Thu 21:36", via: "A post", confirmed: true },
    { name: "Esme D.", joined: "Sat 10:20", via: "An email", confirmed: false },
    { name: "Ilse B.", joined: "Sun 16:47", via: "A text", confirmed: true },
  ],
};

export const faq = {
  label: "Questions",
  title: "Before you join",
  /** Beside the heading: where the questions not answered here go. */
  more: { lead: "Something else?", label: "hello@wendle.example", href: "mailto:hello@wendle.example" },
  items: [
    {
      question: "When do I get in?",
      answer: "We open in waves of a few hundred, from the front of the line. Most people who joined in the first month are already in.",
    },
    {
      question: "What does it cost?",
      answer: "Nothing while it’s in beta. When we add paid plans, everyone who joined from the waitlist keeps their first year free.",
    },
    {
      question: "Which calendars does it work with?",
      answer: "Any calendar that speaks CalDAV or iCal, plus the big hosted ones. Wendle reads them; it only writes to the one you choose.",
    },
    {
      question: "When does a friend count?",
      answer: "When they confirm their email. A link that’s only opened, or an address that never confirms, moves nobody.",
    },
    {
      question: "Can my place go down?",
      answer: "No. People who join after you go behind you, and a friend who later leaves the list doesn’t take their ten places back.",
    },
    {
      question: "Can I leave the waitlist?",
      answer: "Yes. Every email has a one-click link that takes you off the list and deletes your address.",
    },
  ] satisfies FaqItem[],
};

/* ---------- Referral page --------------------------------------------------------------- */

export const thanks = {
  label: "Your place",
  title: "You’re in line.",
  lead: "Keep this page. It’s where your place lives, and your link is how you move it.",
  /** Reached without a place: the page shows a sample and says so. */
  sampleTitle: "A place in line looks like this.",
  sampleLead: "You haven’t joined yet. Leave your email and this page shows your own place.",
  sampleAction: { label: "Get a place", href: "/#join" },
  placeLabel: "Place",
  shareLabel: "Share it your way",
  /** Share buttons copy a ready message; they never open another site. */
  shares: [
    { id: "text", title: "A text message", message: `I’m in line for Wendle, the calendar that plans your week. Join with my link and we both move up: ${LINK}` },
    {
      id: "email",
      title: "An email",
      message:
        `Subject: A calendar that plans the week for you\n\nI joined the waitlist for Wendle. If you join with my link we both move up ten places: ${LINK}`,
    },
    { id: "post", title: "A post", message: `Waiting for Wendle? Me too. Skip ahead with my link: ${LINK}` },
  ],
  copy: (title: string) => `Copy ${title.toLowerCase()}`,
  copyShort: "Copy",
  copied: "Copied",
  sharedNote: (title: string) => `${title} copied. Paste it wherever you talk to people.`,
  board: {
    title: "Moving up this week",
    caption: "Who moved furthest this week, by friends who joined from their link",
    columns: { rank: "Rank", name: "Name", friends: "Friends", moved: "Places moved" },
    rows: [
      { name: "Ines M.", friends: 14, moved: 140 },
      { name: "Tobi A.", friends: 11, moved: 110 },
      { name: "Rafaela K.", friends: 9, moved: 90 },
      { name: "Jun P.", friends: 6, moved: 60 },
      { name: "Marit S.", friends: 4, moved: 40 },
    ],
    you: "You",
  },
};

/* ---------- Press kit ------------------------------------------------------------------- */

export const pressKit = {
  label: "Press kit",
  title: "Wendle, for people writing about it.",
  lead: "The name, the mark, the colours and a paragraph about us. Use them as they are; ask us before changing them.",
  mark: {
    title: "The wordmark",
    body: "The mark is a week seen side on, and a line of people: seven days, one of them lifted. That one is your place. Keep a space around it as wide as a day.",
    tiles: [
      { id: "field", label: "On vermilion" },
      { id: "paper", label: "On paper" },
      { id: "ink", label: "On ink" },
    ],
    download: "SVG",
  },
  colours: {
    title: "Colours",
    /** The week's bars on vermilion: drawn in the mark's tile, not listed. */
    fieldBar: "#FD8453",
    copy: "Copy",
    copied: "Copied",
    swatches: [
      { id: "vermilion", name: "Vermilion", hex: "#FA5E2E", note: "The field in light" },
      { id: "signal", name: "Signal", hex: "#CE2700", note: "Buttons and links on paper" },
      { id: "cream", name: "Your place", hex: "#F8D8B4", note: "The lifted day, in light" },
      { id: "ink", name: "Ink", hex: "#260906", note: "Type on vermilion and paper" },
      { id: "paper", name: "Paper", hex: "#FEF9F4", note: "Type on ink" },
    ],
  },
  boilerplate: {
    title: "About Wendle",
    copy: "Copy paragraph",
    text: "Wendle is a calendar that plans your week. You tell it what matters and when you work best; it finds the hours, guards them and moves things when your week changes. Wendle is built by Wendle Labs, a team of nine, and is in private beta with people let in by place in line.",
  },
  assets: {
    title: "Downloads",
    items: [
      { name: "Logo pack", detail: "SVG and PNG, light and dark", size: "1.4 MB", format: "ZIP" },
      { name: "Product screens", detail: "Six screens at 2x", size: "18.2 MB", format: "ZIP" },
      { name: "Team photo", detail: "Print resolution", size: "6.8 MB", format: "JPG" },
      { name: "Fact sheet", detail: "One page", size: "220 KB", format: "PDF" },
    ],
    download: "Download",
    /** What a download says in the sample, where there is no file behind it. */
    sample: "Sample asset",
  },
  contact: { title: "Press enquiries", body: "We answer within a working day.", email: "press@wendle.example" },
};

/* ---------- Chrome ---------------------------------------------------------------------- */

export const footer: FooterContent = {
  columns: [
    {
      title: "Wendle",
      links: [
        { label: "Waitlist", href: "/" },
        { label: "Your place", href: "/thanks" },
        { label: "Press kit", href: "/press" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "hello@wendle.example", href: "mailto:hello@wendle.example" },
        { label: "press@wendle.example", href: "mailto:press@wendle.example" },
      ],
    },
  ],
  legal: {
    line: "© 2026 Wendle Labs",
    label: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
};

export const notFound = {
  art: "404",
  ticket: "No such place",
  title: "This place isn’t in line.",
  body: "The page you followed doesn’t exist, or it moved. Your place on the waitlist is safe.",
  linksLabel: "Pages people look for",
  links: [
    { label: "Join the waitlist", href: "/" },
    { label: "Your place", href: "/thanks" },
    { label: "Press kit", href: "/press" },
  ],
};
