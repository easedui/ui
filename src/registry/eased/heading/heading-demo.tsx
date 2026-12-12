import { DemoFrame } from "../lib/demo-frame";
import { Heading, type HeadingSize } from "./heading";

const SCALE: { size: HeadingSize; px: number; text: string }[] = [
  { size: "5xl", px: 48, text: "Ship faster" },
  { size: "4xl", px: 36, text: "Quarterly review" },
  { size: "3xl", px: 30, text: "Revenue by region" },
  { size: "2xl", px: 24, text: "Billing and invoices" },
  { size: "xl", px: 20, text: "Payment methods" },
  { size: "lg", px: 18, text: "Visa ending 4242" },
  { size: "md", px: 16, text: "Billing contact" },
];

/** The heading scale: each size brings its own weight, tracking and leading. */
export function HeadingDemo() {
  return (
    <DemoFrame title="Type scale" meta="Geist">
      <ol className="grid min-h-0 flex-1 grid-cols-[2.5rem_minmax(0,1fr)] content-center-safe items-baseline gap-x-3 gap-y-3 overflow-y-auto px-(--pad) py-4">
        {SCALE.map(({ size, px, text }) => (
          <li key={size} className="col-span-full grid grid-cols-subgrid items-baseline">
            <span className="font-mono text-ui-xs text-text-muted tabular-nums slashed-zero">{px}</span>
            <Heading level={3} size={size} className="truncate">
              {text}
            </Heading>
          </li>
        ))}
      </ol>
    </DemoFrame>
  );
}
