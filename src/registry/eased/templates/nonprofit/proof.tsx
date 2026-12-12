import { ProofStrip } from "../_shared/proof-strip";
import { locale, proof, sampleNote } from "./content";
import { COLUMN, LABEL, NOTE, Reveal, SECTION } from "./kit";

/** Each supporter's name set as its own wordmark in the template's sans, so five names read as five marks. */
const SET: Record<(typeof proof.marks)[number]["style"], string> = {
  mono: "font-mono text-ui-md uppercase tracking-[0.12em]",
  heavy: "text-display-xl font-bold tracking-[-0.04em]",
  light: "text-display-xl font-light tracking-[-0.02em]",
  caps: "text-ui-md font-semibold uppercase tracking-[0.2em]",
  slab: "text-display-xl font-semibold tracking-[-0.03em] underline decoration-[3px] underline-offset-[6px]",
};

/**
 * Supporters and proof, centred: the heading set large and a line under it, four sample numbers
 * that roll up once on first sight, then the invented supporters' wordmarks in a ruled row
 * (template-core's ProofStrip). One quiet line says the figures are samples.
 */
export function Proof() {
  return (
    <section aria-labelledby="proof-title" className={`${COLUMN} ${SECTION} flex flex-col gap-group`}>
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-pad-md text-center">
        <p className={LABEL}>{proof.label}</p>
        <h2 id="proof-title" className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.05em] text-balance text-text">
          {proof.title}
        </h2>
        <p className="max-w-xl text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{proof.body}</p>
      </Reveal>
      <ProofStrip
        label={proof.label}
        marks={proof.marks.map((m) => ({ name: m.name, mark: <span className={`text-text ${SET[m.style]}`}>{m.name}</span> }))}
        numbers={proof.numbers}
        columns={5}
        locale={locale}
        className="gap-group [&>dl]:-order-1 [&>dl]:text-center"
        marksClassName="max-md:[&>li:last-child]:col-span-2"
        cellClassName="min-h-28 px-pad-sm"
        numberClassName="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.15] font-bold tracking-[-0.05em] text-text"
      />
      <p className={`${NOTE} text-center`}>{sampleNote}</p>
    </section>
  );
}
