/**
 * The studio page, /studio: who works here, how a project runs, the numbers and the clients.
 * The numbers and the client names are `clients` in content.ts, so the home page and this page
 * always agree; the people here are the ones credited on the case studies.
 */

export const studio = {
  title: "Studio",
  lead: "Tessera is twenty-four designers and engineers in one room on Rua do Exemplo. We started in 2015 with three people and a borrowed table, and we have stayed independent since.",
  people: {
    label: "People",
    title: "The people you will work with.",
    body: "Every project is led by someone on this page. We do not sell a partner and send a junior; the person in the first meeting is in the last one.",
    items: [
      { name: "Inês Carvalho", role: "Founder, creative director" },
      { name: "Tomás Reis", role: "Partner, technology" },
      { name: "Marta Lopes", role: "Design director" },
      { name: "Daniel Okoro", role: "Product design lead" },
      { name: "Sofia Brandão", role: "Head of production" },
      { name: "Rui Antunes", role: "Lead design engineer" },
      { name: "Leah Whitfield", role: "Motion designer" },
      { name: "Hugo Matos", role: "Brand designer" },
      { name: "Aiko Tanaka", role: "Product designer" },
      { name: "Joana Pires", role: "Studio manager" },
    ],
    more: "And fourteen more designers, engineers and producers.",
  },
  approach: {
    label: "How we work",
    title: "Small teams, one room, and the work shown every week.",
    items: [
      { title: "One team, start to finish", body: "The people who run the first workshop design the product and build the site. Nothing is handed from one department to another." },
      { title: "Shown, not presented", body: "Every Thursday you see the work as it is, in the browser or on paper. No polished decks, no surprises at the end." },
      { title: "Built by designers", body: "A third of the studio writes code. What you approve on a screen is what ships, not a picture of it." },
      { title: "Handed over properly", body: "Source files, code and guidelines are yours from day one, and we train whoever looks after them next." },
    ],
  },
  careers: { title: "Want to work here?", body: "We have three open roles.", link: { href: "/careers", label: "See open roles" } },
};
