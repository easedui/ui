"use client";

import { useRef } from "react";
import { useDemoTimeline } from "../_primitives/demo-core/demo-core";
import { commits } from "../_primitives/fixtures/devtools";
import { Button } from "../button/button";
import { DemoFrame } from "../lib/demo-frame";
import { ZoomSpotlight } from "./zoom-spotlight";

/** Whole view, push in on latency, back out, light the latest deploy, back out. */
const STEPS = [
  { id: "overview", duration: 900 },
  { id: "latency", duration: 2200 },
  { id: "back", duration: 900 },
  { id: "deploy", duration: 2200 },
  { id: "rest", duration: 900 },
] as const;

const TILES = [
  { id: "requests", label: "Requests", value: "1.28M", note: "+6.2% this week" },
  { id: "latency", label: "p95 latency", value: "184 ms", note: "−22 ms since Monday" },
  { id: "errors", label: "Error rate", value: "0.21%", note: "Within budget" },
] as const;

const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

/**
 * Fathom's usage overview: the view pushes in on p95 latency, holds, springs back to the whole
 * page, then lights the latest deploy. Each target is a `data-demo` name, so it keeps working
 * at any width. It loops while on screen; Pause holds it.
 */
export function ZoomSpotlightDemo() {
  const stage = useRef<HTMLDivElement>(null);
  const timeline = useDemoTimeline(STEPS, { endStep: "latency", observe: stage });
  const { step } = timeline;
  const target = step === "latency" ? "latency" : step === "deploy" ? "latest" : null;

  return (
    <DemoFrame
      title="fathom/web · Usage"
      actions={
        <Button variant="ghost" size="sm" edge="end" onClick={timeline.playing ? timeline.pause : timeline.play}>
          {timeline.playing ? "Pause" : "Play"}
        </Button>
      }
    >
      <div ref={stage} inert className="relative flex min-h-0 flex-1 flex-col">
        <ZoomSpotlight active={target !== null} target={target} className="min-h-0 flex-1">
          <div className="flex h-full flex-col gap-4 p-(--pad)">
            <div className="grid grid-cols-3 gap-2">
              {TILES.map((t) => (
                <div key={t.id} data-demo={t.id} className="flex min-w-0 flex-col gap-1 rounded-panel border border-line-subtle bg-surface p-3">
                  <p className="truncate text-ui-xs text-text-muted">{t.label}</p>
                  <p className="truncate text-ui-md font-medium text-text tabular-nums">{t.value}</p>
                  <p className="truncate text-ui-xs text-text-muted">{t.note}</p>
                </div>
              ))}
            </div>
            <section className="flex min-h-0 flex-col gap-1.5">
              <p className="text-ui-sm text-text-muted">Deploys</p>
              <ul className="flex flex-col divide-y divide-line-subtle rounded-panel border border-line-subtle">
                {commits.slice(0, 3).map((c, i) => (
                  <li key={c.sha} data-demo={i === 0 ? "latest" : undefined} className="flex h-11 items-center gap-3 px-3">
                    <span aria-hidden className={`size-1.5 shrink-0 rounded-pill ${i === 0 ? "bg-success" : "bg-text-muted"}`} />
                    <span className="min-w-0 flex-1 truncate text-ui-sm text-text">{c.message}</span>
                    <span className="shrink-0 font-mono text-ui-xs text-text-muted slashed-zero">{c.sha}</span>
                    <span className="w-16 shrink-0 text-right text-ui-xs text-text-muted tabular-nums">{fmt.format(c.at)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </ZoomSpotlight>
      </div>
    </DemoFrame>
  );
}
