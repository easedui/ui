/**
 * The legal pages, /privacy and /imprint: plain-English sample text with a note at the top.
 * Replace both with your own before you launch.
 */

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string;
  sections: readonly { title: string; body: readonly string[] }[];
};

export const legalNote = "Sample text. Replace with your own before you launch; this is not legal advice.";
export const legalUpdated = "Last updated";

export const legal: Record<"privacy" | "imprint", LegalDoc> = {
  privacy: {
    title: "Privacy",
    updated: "2026-10-01",
    intro: "This page explains what personal data Tessera Studio, Lda. collects through this website, why, and what you can ask us to do with it.",
    sections: [
      {
        title: "Who we are",
        body: ["Tessera Studio, Lda. is the controller of your data. You can reach us at Rua do Exemplo 12, 1000-000 Lisbon, Portugal, or at privacy@tessera.example."],
      },
      {
        title: "What we collect",
        body: [
          "When you send a project enquiry: your name, email, company and what you tell us about the project.",
          "When you subscribe to field notes: your email address.",
          "When you apply for a role: your email, your work and anything else you choose to send.",
          "We do not use advertising cookies. We count visits with a privacy-friendly analytics tool that stores no personal data.",
        ],
      },
      {
        title: "Why we use it",
        body: ["To reply to you, to send the newsletter you asked for, and to consider your application. Our legal basis is your consent or the steps needed before entering a contract with you."],
      },
      {
        title: "How long we keep it",
        body: [
          "Enquiries that do not become projects are deleted after two years. Applications are deleted after twelve months unless you ask us to keep them longer. You can unsubscribe from field notes at any time from any issue.",
        ],
      },
      {
        title: "Who we share it with",
        body: ["Only the providers that run our email and website, all within the European Union or covered by an adequacy decision. We never sell your data."],
      },
      {
        title: "Your rights",
        body: [
          "You can ask to see, correct or delete your data, to restrict how we use it or to take a copy with you. Write to privacy@tessera.example and we will answer within a month.",
          "If you are unhappy with our answer, you can complain to the Comissão Nacional de Proteção de Dados (CNPD), Portugal's data protection authority.",
        ],
      },
    ],
  },
  imprint: {
    title: "Imprint",
    updated: "2026-10-01",
    intro: "The company responsible for this website.",
    sections: [
      {
        title: "Company",
        body: ["Tessera Studio, Lda.", "Rua do Exemplo 12, 2nd floor", "1000-000 Lisbon, Portugal"],
      },
      {
        title: "Registration",
        body: ["Registered at the Commercial Registry of Lisbon under number 515 482 907, which is also our tax number (NIPC).", "VAT number: PT 515 482 907", "Share capital: €5,000"],
      },
      {
        title: "Managing directors",
        body: ["Inês Carvalho and Tomás Reis"],
      },
      {
        title: "Contact",
        body: ["hello@tessera.example"],
      },
      {
        title: "Responsible for content",
        body: ["Inês Carvalho, at the address above."],
      },
      {
        title: "Dispute resolution",
        body: ["We are not obliged to, and do not, take part in dispute resolution proceedings before a consumer arbitration board."],
      },
    ],
  },
};
