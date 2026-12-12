import type { LegalDoc } from "../_shared/legal";

/**
 * Brimwell's privacy notice and terms. Sample text written for a UK charity: every bracketed
 * line is a placeholder for your own details, and none of it is legal advice.
 */

export const legalLabels = {
  updated: "Last updated",
  contents: "On this page",
};
export const legalNote = "Sample text for this template. Replace it with your own before you launch; it is not legal advice.";

export const privacy: LegalDoc = {
  title: "Privacy",
  updated: "2026-11-28",
  intro: "What we keep when you give, fundraise or write to us, why we keep it, and how to have it changed or deleted.",
  sections: [
    {
      title: "Who we are",
      body: ["Brimwell, [registered office address], is the controller of your data. [Registered charity in England and Wales, no. 0000000.] Write to privacy@brimwell.example."],
    },
    {
      title: "What we keep",
      body: [
        "Only what giving and replying need:",
        {
          list: [
            "Your name and email, for your receipt and any updates you asked for",
            "Your gift: the amount, how often and the date",
            "Your home address, only if you ticked the tax-relief box, because the scheme requires it",
            "Your message, if you wrote to us",
          ],
        },
        "Card and bank details go to [your payment provider] and never reach us.",
      ],
    },
    {
      title: "Why we keep it",
      body: [
        "To take and acknowledge your gift, to claim tax relief you asked for under [the scheme], to send the updates you chose, and to answer you. [State your lawful bases here.]",
      ],
    },
    {
      title: "How long",
      body: ["Gift records for [the period your tax authority requires]. Messages for a year. Updates until you unsubscribe."],
    },
    {
      title: "Your rights",
      body: [
        "You can ask to see, correct or delete what we hold, or to stop updates, at any time. Write to privacy@brimwell.example. You can also complain to [your data protection authority].",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms",
  updated: "2026-11-28",
  intro: "The terms for giving to Brimwell through this site.",
  sections: [
    {
      title: "Your gift",
      body: [
        "Gifts go to the current appeal. If an appeal is full or closes, your gift goes to the project closest to finishing. [Describe your restricted and unrestricted funds policy.]",
      ],
    },
    {
      title: "Monthly gifts",
      body: ["Monthly gifts are taken on the same day each month until you stop them. Stop or change one any time from your receipt or by writing to hello@brimwell.example."],
    },
    {
      title: "Refunds",
      body: ["If you gave by mistake, write within [30] days and we will refund the gift in full."],
    },
    {
      title: "Figures on this site",
      body: ["The figures on this site are samples for this template. [Replace this section with where your published figures come from.]"],
    },
    {
      title: "Contact",
      body: ["Brimwell, [registered office address]. hello@brimwell.example."],
    },
  ],
};
