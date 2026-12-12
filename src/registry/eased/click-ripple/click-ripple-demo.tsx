"use client";

import { useRef } from "react";
import { DEMO_PRESS, useDemoTimeline, type DemoPressDetail } from "../_primitives/demo-core/demo-core";
import { Button } from "../button/button";
import { DemoFrame } from "../lib/demo-frame";
import { ClickRipple } from "./click-ripple";

/** Where the opening presses land, as fractions of each element's box. */
const PRESSES = [
  { on: "canvas", at: [0.32, 0.4] },
  { on: "canvas", at: [0.7, 0.62] },
  { on: "save", at: [0.55, 0.55] },
] as const;

const STEPS = [
  { id: "wait", duration: 300 },
  ...PRESSES.map((_, i) => ({ id: `press-${i}`, duration: 650 })),
] as const;

/**
 * A recording-ready panel: every press rings where it lands, on the canvas and on the buttons.
 * It plays three presses on its own after a beat (Replay plays them again); then it is yours
 * to click.
 */
export function ClickRippleDemo() {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useDemoTimeline(STEPS, {
    loop: false,
    observe: root,
    onStep: (id) => {
      const press = PRESSES[Number(id.split("-")[1])];
      const el = press && root.current?.querySelector(`[data-demo="${press.on}"]`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const detail: DemoPressDetail = { clientX: r.left + r.width * press.at[0], clientY: r.top + r.height * press.at[1] };
      el.dispatchEvent(new CustomEvent(DEMO_PRESS, { bubbles: true, detail }));
    },
  });

  return (
    <DemoFrame
      title="Click Ripple"
      actions={
        <Button variant="ghost" size="sm" edge="end" onClick={timeline.restart}>
          Replay
        </Button>
      }
    >
      {/* One ripple for the whole panel: presses on the canvas and the buttons all bubble to it. */}
      <div ref={root} className="relative flex min-h-0 flex-1 flex-col gap-4 p-(--pad) select-none">
        <div data-demo="canvas" className="flex min-h-0 flex-1 cursor-pointer items-center justify-center rounded-panel border border-line-subtle bg-surface-sunken">
          <p className="text-ui-sm text-text-muted">Click anywhere</p>
        </div>
        <div className="flex items-center justify-end gap-2">
          <Button>Cancel</Button>
          <Button data-demo="save" variant="primary">
            Save changes
          </Button>
        </div>
        <ClickRipple />
      </div>
    </DemoFrame>
  );
}
