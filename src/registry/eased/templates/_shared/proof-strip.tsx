import type { CSSProperties, ReactNode } from "react";
import { ProofNumbers, type ProofNumber } from "./proof-numbers";

export type { ProofNumber };

/**
 * Who already trusts the business: client or partner wordmarks in a ruled grid, each cell
 * drawing its right and bottom rule against the list's top and left, so the rules meet at
 * every count. An optional row of numbers under it rolls up once, the first time it is seen.
 * The words around it, and how each mark is set, are the template's.
 */

/** A client or partner. With a `mark` (its logo, or its name set in the template's type), the name is read out but not shown. */
export type ProofMark = { name: string; mark?: ReactNode };

export type ProofStripProps = {
  /** The marks' accessible name: "Clients", "Backed by". */
  label: string;
  marks: readonly ProofMark[];
  numbers?: readonly ProofNumber[];
  /** Columns of marks from md up; two below. Default 4. */
  columns?: number;
  /** Locale for the numbers. Default "en-US". */
  locale?: string;
  /** On the root, a column with the marks first: its gaps, or `[&>dl]:-order-1` to lead with the numbers. */
  className?: string;
  /** On the marks' list, the ruled grid: `border-0` drops the rules, `flex flex-wrap` makes a row. */
  marksClassName?: string;
  /** On every cell: its height, padding and type ("h-32 text-display-xl"). */
  cellClassName?: string;
  /** On each number: the template's face and size. Default: display 5xl, medium. */
  numberClassName?: string;
};

export function ProofStrip({
  label,
  marks,
  numbers,
  columns = 4,
  locale = "en-US",
  className = "",
  marksClassName = "",
  cellClassName = "",
  numberClassName = "",
}: ProofStripProps) {
  return (
    <div className={`flex min-w-0 flex-col [:where(&)]:gap-group ${className}`}>
      <ul
        aria-label={label}
        style={{ "--proof-columns": columns } as CSSProperties}
        className={`[:where(&)]:grid [:where(&)]:border-line-subtle [:where(&)]:grid-cols-2 [:where(&)]:border-t [:where(&)]:border-l md:[:where(&)]:grid-cols-[repeat(var(--proof-columns),minmax(0,1fr))] ${marksClassName}`}
      >
        {marks.map((m) => (
          <li
            key={m.name}
            className={`flex min-w-0 items-center justify-center text-center [:where(&)]:border-line-subtle [:where(&)]:min-h-24 [:where(&)]:border-r [:where(&)]:border-b [:where(&)]:p-pad-base [:where(&)]:text-text-secondary ${cellClassName}`}
          >
            {m.mark ? (
              <>
                <span aria-hidden className="contents">
                  {m.mark}
                </span>
                <span className="sr-only">{m.name}</span>
              </>
            ) : (
              m.name
            )}
          </li>
        ))}
      </ul>
      {numbers && numbers.length > 0 && <ProofNumbers numbers={numbers} locale={locale} valueClassName={numberClassName} />}
    </div>
  );
}
