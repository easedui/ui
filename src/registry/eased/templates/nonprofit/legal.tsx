import { LegalPage } from "../_shared/legal";
import { legalLabels, legalNote, privacy, terms } from "./content-legal";
import { COLUMN } from "./kit";

/** Privacy and terms: the shared legal page, its contents beside the text from lg. */
export function Legal({ doc }: { doc: "privacy" | "terms" }) {
  return (
    <LegalPage
      doc={doc === "privacy" ? privacy : terms}
      labels={legalLabels}
      locale="en-GB"
      note={
        <p role="note" className="rounded-control border border-line-subtle bg-surface-sunken px-pad-sm py-in text-ui-sm text-text-secondary">
          {legalNote}
        </p>
      }
      className={`${COLUMN} pt-pad-xl pb-section`}
      titleClassName="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[1] font-semibold tracking-[-0.04em]"
      contentsClassName="lg:top-[calc(var(--nf-header)+1.5rem)] max-lg:[&_a]:inline-flex max-lg:[&_a]:min-h-11 max-lg:[&_a]:items-center"
    />
  );
}
