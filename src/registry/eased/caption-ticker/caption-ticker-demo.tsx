"use client";

import { useState, type ReactNode } from "react";
import { Button } from "../button/button";
import { DemoFrame } from "../lib/demo-frame";
import { CaptionTicker, type Caption } from "./caption-ticker";

/** Each line stays up as long as it takes to read: the short ones go quicker. */
const CAPTIONS: Caption[] = [
  { text: "Connect your repository", duration: 2000 },
  { text: "Push to main", duration: 1600 },
  { text: "Fathom builds every commit", duration: 2400 },
  { text: "Share the preview link", duration: 2000 },
];

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const STEPS: { label: string; icon: ReactNode }[] = [
  { label: "Repository", icon: <path d="M3.5 2.75h7.75v10.5H4.75c-.7 0-1.25-.55-1.25-1.25V2.75Zm0 8.5c0-.7.55-1.25 1.25-1.25h6.5" /> },
  { label: "Push", icon: <path d="M8 13.25V3M4.25 6.75 8 3l3.75 3.75" /> },
  { label: "Build", icon: <path d="M2.75 5.25 8 2.25l5.25 3v5.5L8 13.75l-5.25-3v-5.5ZM2.75 5.25 8 8.25l5.25-3M8 8.25v5.5" /> },
  {
    label: "Preview",
    icon: <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2.1-2.1a2.75 2.75 0 0 0-3.9-3.9l-.6.6M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2.1 2.1a2.75 2.75 0 0 0 3.9 3.9l.6-.6" />,
  },
];

/**
 * Onboarding for Fathom, narrated: four captions on the ticker's own clock, each with its own
 * timing, and the step each one describes lights as it comes up. Pause holds the line;
 * Replay starts from the first.
 */
export function CaptionTickerDemo() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);

  return (
    <DemoFrame
      title="Get started"
      actions={
        <div className="-mr-2 flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={() => setPaused((p) => !p)}>
            {paused ? "Play" : "Pause"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCurrent(0);
              setPaused(false);
              setRun((r) => r + 1);
            }}
          >
            Replay
          </Button>
        </div>
      }
    >
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-8 p-(--pad)">
        <ol aria-label="Steps" className="grid w-full grid-cols-4 gap-2">
          {STEPS.map((s, i) => (
            <li key={s.label} className="flex min-w-0 flex-col items-center gap-2" aria-current={i === current ? "step" : undefined}>
              <span
                className={`grid size-11 place-items-center rounded-panel border transition-colors duration-150 ease-standard ${
                  i === current ? "border-brand-line bg-brand-subtle text-brand-text" : "border-line-subtle bg-surface-sunken text-text-muted"
                }`}
              >
                <svg viewBox="0 0 16 16" aria-hidden className="size-4.5" {...STROKE}>
                  {s.icon}
                </svg>
              </span>
              <span className={`truncate text-ui-xs transition-colors duration-150 ease-standard ${i === current ? "text-text" : "text-text-muted"}`}>{s.label}</span>
            </li>
          ))}
        </ol>
        <CaptionTicker key={run} captions={CAPTIONS} paused={paused} onIndexChange={setCurrent} />
      </div>
    </DemoFrame>
  );
}
