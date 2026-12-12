/**
 * The contact page, /contact: the email, a project enquiry form and the studio's address. The
 * email and address are the ones on the home page and in the footer. Wire the form's `onSubmit`
 * in enquiry.tsx to your inbox or CRM.
 */

export const contactPage = {
  title: "Start a project",
  lead: "Tell us what you are making and when it needs to ship. We read every enquiry and reply within two working days.",
  email: { label: "Email", href: "mailto:hello@tessera.example", value: "hello@tessera.example" },
  form: {
    label: "Project enquiry",
    fields: {
      name: { label: "Your name", placeholder: "Ana Ferreira", required: "Tell us your name." },
      email: { label: "Email", placeholder: "ana@example.com", required: "Enter your email address.", invalid: "That address looks incomplete." },
      company: { label: "Company", placeholder: "Optional" },
      service: { label: "What do you need?", placeholder: "Choose a service", required: "Choose what you need, or Not sure yet." },
      budget: { label: "Budget", placeholder: "Choose a range", required: "Choose a range, or Not sure yet." },
      timeline: { label: "When should it launch?", placeholder: "Choose a timeline", required: "Choose a timeline." },
      message: { label: "About the project", placeholder: "What are you making, who is it for, and what does good look like?", required: "Tell us a little about the project.", short: "A few more words would help us reply properly." },
    },
    services: ["Brand identity", "Product design", "Website", "Campaign", "Not sure yet"],
    budgets: ["Under €25,000", "€25,000 to €50,000", "€50,000 to €100,000", "Over €100,000", "Not sure yet"],
    timelines: ["Within a month", "In one to three months", "In three to six months", "Later than that"],
    submit: "Send enquiry",
    note: "We only use these details to reply to you.",
    sent: {
      title: "Thank you. Your enquiry is with us.",
      body: "Someone from the studio will reply within two working days, usually sooner. If it is urgent, write to hello@tessera.example.",
      again: "Send another",
    },
  },
  visit: {
    label: "Visit",
    address: ["Tessera Studio", "Rua do Exemplo 12, 2nd floor", "1000-000 Lisbon, Portugal"],
    hours: "Monday to Friday, 9:30 to 18:30",
    directions: "Five minutes from Cais do Sodré station. Ring the bell marked Tessera.",
  },
  jobs: { label: "Jobs", body: "Looking for work rather than offering it?", link: { href: "/careers", label: "See open roles" } },
};
