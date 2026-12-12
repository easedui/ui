"use client";

import { useRef } from "react";
import { useDemoTimeline } from "../_primitives/demo-core/demo-core";
import { TextSwap } from "../_primitives/text-swap/text-swap";
import { Button } from "../button/button";
import { DemoFrame } from "../lib/demo-frame";
import { DemoCursor } from "./demo-cursor";

/** Rest on the file, pick it up, drag it into the drop zone, let go, then press Attach. */
const STEPS = [
  { id: "rest", duration: 900 },
  { id: "grab", duration: 260 },
  { id: "drag", duration: 900 },
  { id: "drop", duration: 500 },
  { id: "aim", duration: 700 },
  { id: "press", duration: 160 },
  { id: "done", duration: 1800 },
  { id: "reset", duration: 800 },
] as const;
type Step = (typeof STEPS)[number]["id"];

const FILE = { name: "Q3 board deck.pdf", size: "2.4 MB" };

const TARGET: Record<Step, string> = {
  rest: "file",
  grab: "file",
  drag: "drop",
  drop: "drop",
  aim: "attach",
  press: "attach",
  done: "attach",
  reset: "file",
};

function FileIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4 shrink-0 text-text-muted">
      <path d="M4 1.75h5.25L12.5 5v8.25c0 .55-.45 1-1 1H4c-.55 0-1-.45-1-1V2.75c0-.55.45-1 1-1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 1.75V5.25h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function FileChip({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex h-8 items-center gap-2 rounded-control-sm border border-line bg-surface-raised px-2.5 text-ui-sm text-text ${className}`}>
      <FileIcon />
      {FILE.name}
    </span>
  );
}

/**
 * Ama's cursor attaches a file: it rests on the file, presses to pick it up, drags it in a
 * straight line into the drop zone with the file under the pointer, lets go, then glides to
 * Attach and presses it. Every target is a `data-demo` name, so the script survives any layout.
 */
export function DemoCursorDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const timeline = useDemoTimeline(STEPS, { endStep: "done", observe: stage });
  const { step } = timeline;
  const holding = step === "grab" || step === "drag";
  const dropped = !(step === "rest" || step === "reset" || holding);
  const attached = step === "done";

  return (
    <DemoFrame
      title="Attachments"
      actions={
        <Button variant="ghost" size="sm" edge="end" onClick={timeline.restart}>
          Replay
        </Button>
      }
    >
      <div ref={stage} inert className="relative flex min-h-0 flex-1 flex-col gap-4 p-(--pad)">
        <section className="flex flex-col gap-1.5">
          <p className="text-ui-sm text-text-muted">Recent files</p>
          <div
            data-demo="file"
            className={`flex h-11 items-center gap-2 rounded-control border border-line-subtle px-3 transition-opacity duration-150 ease-standard ${
              holding || dropped ? "opacity-40" : ""
            }`}
          >
            <FileIcon />
            <span className="min-w-0 flex-1 truncate text-ui text-text">{FILE.name}</span>
            <span className="text-ui-sm text-text-muted tabular-nums">{FILE.size}</span>
          </div>
        </section>

        <div
          data-demo="drop"
          className={`flex min-h-0 flex-1 flex-col items-center justify-center gap-2 rounded-panel border border-dashed transition-colors duration-150 ease-standard ${
            step === "drag" ? "border-brand bg-brand-subtle" : "border-line-strong bg-surface-sunken"
          }`}
        >
          {/* Swapped, not cut, so the reset at the loop seam doesn't pop. */}
          <TextSwap swapKey={dropped ? "file" : "empty"}>{dropped ? <FileChip /> : <span className="text-ui-sm text-text-muted">Drop files to attach</span>}</TextSwap>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 text-ui-sm text-text-muted">
            <TextSwap>{attached ? "Attached to the board update" : dropped ? "1 file ready" : "No files yet"}</TextSwap>
          </p>
          <Button data-demo="attach" variant="primary" disabled={!dropped && !attached} className="data-demo-hover:bg-brand-hover data-demo-pressed:bg-brand-active">
            {attached ? "Attached" : "Attach"}
          </Button>
        </div>

        <DemoCursor
          to={TARGET[step]}
          at={step === "rest" || step === "grab" || step === "reset" ? [0.32, 0.55] : [0.5, 0.55]}
          pressed={holding || step === "press"}
          label="Ama"
          carry={holding ? <FileChip className="shadow-floating" /> : undefined}
        />
      </div>
    </DemoFrame>
  );
}
