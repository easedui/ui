import type { LegalDoc } from "../_shared/legal";

/** Wendle's privacy notice and terms for the waitlist. Sample text: replace it with your own before launch. */

export const legalLabels = {
  updated: "Last updated",
  contents: "On this page",
};
export const legalNote = "Sample text. Replace it with your own before you launch; it is not legal advice.";

export const privacy: LegalDoc = {
  title: "Privacy",
  updated: "2026-11-20",
  intro: "What we keep when you join the Wendle waitlist, why, and how to have it deleted. It is short because we keep very little.",
  sections: [
    {
      title: "Who we are",
      body: ["Wendle Labs, [your registered address], is the controller of your data. Write to privacy@wendle.example."],
    },
    {
      title: "What we keep",
      body: [
        "Only what the waitlist needs:",
        {
          list: [
            "Your email address",
            "Your place in line and when you joined",
            "The referral link we gave you, and how many people joined from it",
          ],
        },
        "We don’t keep the names of the people you share your link with. When they join, they give us their own email, and it is theirs.",
      ],
    },
    {
      title: "What we do with it",
      body: [
        "We email you when it’s your turn, and at most once a month before that if something about your place changes. We never sell your address or use it for advertising.",
      ],
    },
    {
      title: "Who we share it with",
      body: ["One email provider, [your email provider], which sends our emails and stores your address on our behalf under a data processing agreement."],
    },
    {
      title: "How long we keep it",
      body: ["Until you get in, or until you leave the waitlist. If you don’t open Wendle within six months of your invite, we delete your address."],
    },
    {
      title: "Your rights",
      body: [
        "You can ask for a copy of what we hold, correct it or have it deleted. Every email has a one-click link that removes you. You can also complain to [your data protection authority].",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms",
  updated: "2026-11-20",
  intro: "The rules of the waitlist. Wendle itself will have its own terms, which you’ll see before you start using it.",
  sections: [
    {
      title: "The waitlist",
      body: ["Joining is free and doesn’t commit you to anything. Your place is an estimate of when you’ll get in, not a promise of a date."],
    },
    {
      title: "Referrals",
      body: [
        "Each person who joins from your link and confirms their email moves you up the number of places shown on your page. We may change that number; it never takes places away that you already earned.",
        "One person, one place. We remove places earned with made-up or duplicate addresses, and may remove the place that earned them.",
      ],
    },
    {
      title: "Changes",
      body: ["If we change these terms in a way that affects your place, we’ll email you before the change applies."],
    },
    {
      title: "Contact",
      body: ["Questions about these terms go to hello@wendle.example."],
    },
  ],
};
