"use client";

import { useMemo, useState } from "react";
import { DemoFrame } from "../lib/demo-frame";
import { NumberRoll } from "../number-roll/number-roll";
import { Segmented } from "../segmented/segmented";
import { TextSwap } from "../text-swap/text-swap";
import { AreaChart } from "./area-chart";

type Range = "3m" | "6m" | "1y";
const RANGES = [
  { value: "3m", label: "3M" },
  { value: "6m", label: "6M" },
  { value: "1y", label: "1Y" },
] as const;
const WEEKS: Record<Range, number> = { "3m": 13, "6m": 26, "1y": 52 };

// Two years of seeded weekly signups: a slow climb, a holiday dip, a launch in late August
// that is still settling, and noise. Each point is the Monday that starts its week.
const LAST_WEEK = new Date(2026, 9, 12);
const pad = (n: number) => String(n).padStart(2, "0");
const SIGNUPS = (() => {
  let s = 7;
  const rand = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  return Array.from({ length: 104 }, (_, i) => {
    const date = new Date(LAST_WEEK.getFullYear(), LAST_WEEK.getMonth(), LAST_WEEK.getDate() - (103 - i) * 7);
    const holiday = date.getMonth() === 11 && date.getDate() > 18 ? 0.75 : 1;
    const launch = i >= 96 ? 1 + 0.3 * Math.exp(-(i - 96) / 3.5) : 1;
    const value = (880 + i * 7.5 + Math.sin(i / 6) * 60) * holiday * launch * (0.9 + rand() * 0.2);
    return { week: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`, value: Math.round(value) };
  });
})();

const count = new Intl.NumberFormat("en-US");
const short = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const long = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
const parse = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export function AreaChartDemo() {
  const [range, setRange] = useState<Range>("3m");
  const n = WEEKS[range];
  const data = useMemo(() => {
    const now = SIGNUPS.slice(-n);
    const before = SIGNUPS.slice(-2 * n, -n);
    return now.map((d, i) => ({ week: d.week, signups: d.value, previous: before[i].value }));
  }, [n]);
  const total = data.reduce((sum, d) => sum + d.signups, 0);
  const [active, setActive] = useState<number | null>(null);
  const point = active !== null ? data[active] : null;

  return (
    <DemoFrame title="Signups" actions={<Segmented aria-label="Range" options={RANGES} value={range} onValueChange={setRange} />}>
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <p className="text-ui-sm text-text-muted">
            <TextSwap>{point ? `Week of ${long.format(parse(point.week))}` : `Last ${n} weeks`}</TextSwap>
          </p>
          <p className="text-ui-lg font-medium text-text tabular-nums">
            <NumberRoll value={point ? point.signups : total} locale="en-US" />
          </p>
        </div>
        <AreaChart
          data={data}
          xKey="week"
          series={{ key: "signups", label: "This period" }}
          compare={{ key: "previous", label: "Previous period" }}
          label={`Signups per week, last ${n} weeks, against the ${n} before`}
          height={224}
          format={(v) => count.format(v)}
          formatX={(k) => short.format(parse(k))}
          formatXDetail={(k) => `Week of ${long.format(parse(k))}`}
          onActiveChange={(i) => setActive(i)}
        />
      </div>
    </DemoFrame>
  );
}
