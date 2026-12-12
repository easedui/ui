"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NumberRoll } from "../../number-roll/number-roll";

export type ProofNumber = {
  value: number;
  /** What it counts: "Teams on Larch", "Paid out last year". */
  label: string;
  /** `Intl.NumberFormat` options: `{ notation: "compact" }` for "4.2B", `{ style: "percent" }` for 0.99. */
  format?: Intl.NumberFormatOptions;
  /** After the number, not rolled: "+". */
  suffix?: string;
};

const below = (el: Element) => el.getBoundingClientRect().top >= window.innerHeight;

/**
 * The numbers under a proof strip. The server renders them in full, so they read right without
 * script and to crawlers. Hydrated below the fold, they drop to 0 out of sight and roll up the
 * first time half of them is in view (rule 115); already in view, or under reduced motion, they
 * stay as they are.
 */
export function ProofNumbers({ numbers, locale, valueClassName }: { numbers: readonly ProofNumber[]; locale: string; valueClassName: string }) {
  const ref = useRef<HTMLDListElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (ref.current && below(ref.current) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setArmed(true);
  }, []);
  return (
    <dl ref={ref} className="grid gap-pad-lg sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
      {numbers.map((n) => (
        <div key={n.label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-ui text-pretty text-text-secondary">{n.label}</dt>
          {/* The number reads first; the term stays first in the markup, as a dl needs. */}
          <dd
            className={`order-first text-text tabular-nums [:where(&)]:font-display [:where(&)]:text-display-5xl [:where(&)]:font-medium [:where(&)]:tracking-display ${valueClassName}`}
          >
            <NumberRoll value={armed && !seen ? 0 : n.value} animated={seen} locale={locale} format={n.format} />
            {n.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
