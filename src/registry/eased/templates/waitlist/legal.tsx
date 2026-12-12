import { LegalPage } from "../_shared/legal";
import { legalLabels, legalNote, privacy, terms } from "./content-legal";
import { COLUMN } from "./kit";

/** Privacy and terms: the shared legal page in one narrow column, as short as the waitlist's rules are. */
export function Legal({ doc }: { doc: "privacy" | "terms" }) {
  return (
    <LegalPage
      doc={doc === "privacy" ? privacy : terms}
      labels={legalLabels}
      note={
        <p role="note" className="rounded-control border border-line-subtle bg-surface-sunken px-pad-sm py-in text-ui-sm text-text-secondary">
          {legalNote}
        </p>
      }
      className={`${COLUMN} pt-group pb-section`}
      titleClassName="font-display text-display-5xl font-semibold tracking-display sm:text-display-6xl"
      bodyClassName="lg:grid-cols-1"
      contentsClassName="lg:static"
    />
  );
}
