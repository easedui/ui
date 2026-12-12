import { ClosingBand } from "../_shared/closing-band";
import { Jar } from "./art";
import { close } from "./content";
import { COLUMN } from "./kit";

/**
 * The close, centred on a full-bleed band of the sun: the ask set larger than any heading above
 * it in ink, a line under it, one action (Donate, ink with paper type), and a row of full jars
 * rising from the band's foot.
 */
export function Close() {
  return (
    <div data-nf-sun="">
      <ClosingBand
        {...close}
        art={
          <div className="absolute inset-x-0 -bottom-8 flex justify-center gap-[3%] px-4 sm:-bottom-12">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <Jar key={i} fill={1} instant lid="var(--nf-ink)" className={`w-[10%] max-w-24 ${i === 0 || i === 6 ? "max-sm:hidden" : ""}`} />
            ))}
          </div>
        }
        className="bg-bg pt-section pb-[calc(var(--spacing-section)+5rem)] sm:pb-[calc(var(--spacing-section)+8rem)]"
        contentClassName={`${COLUMN} items-center gap-pad-lg text-center [&_p]:mx-auto max-sm:[&_a]:h-12 max-sm:[&_a]:px-6`}
        titleClassName="mx-auto max-w-5xl font-display text-[clamp(3.75rem,11vw,10rem)] leading-[0.95] font-bold tracking-[-0.055em]"
      />
    </div>
  );
}
