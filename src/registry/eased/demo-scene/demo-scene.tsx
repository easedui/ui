"use client";

import { useRef, type ReactNode } from "react";
import { useDemoTimeline, type DemoTarget } from "../_primitives/demo-core/demo-core";
import { Badge, type BadgeTone } from "../badge/badge";
import { Button } from "../button/button";
import { CaptionTicker } from "../caption-ticker/caption-ticker";
import { Card, CardContent } from "../card/card";
import { ClickRipple } from "../click-ripple/click-ripple";
import { DemoCursor } from "../demo-cursor/demo-cursor";
import { DemoFrame } from "../lib/demo-frame";
import { NumberRoll } from "../number-roll/number-roll";
import { TextSwap } from "../text-swap/text-swap";
import { ZoomSpotlight } from "../zoom-spotlight/zoom-spotlight";

/** Fathom's production deploy of fathom/web: the one this scene ships. */
const deploy = {
  project: "fathom/web",
  branch: "main",
  commit: "4f9c2ab",
  message: "Merge pull request #812",
  author: "Hana Kobayashi",
  environment: "Production",
  domain: "fathom.app",
  region: "Frankfurt",
  buildSeconds: 41,
  /** The deploy it replaces: what Production shows until the new one is live. */
  previous: { commit: "b71e0d3", age: "9 hours ago" },
};

/**
 * The scene, beat by beat (ms). Rest, glide to Deploy, press, start the build (the status
 * follows a beat later, once the press has landed), go live, push in on the result, pull back
 * out with the result still showing, then reset to exactly where it started, so the loop has
 * no seam.
 */
const STEPS = [
  { id: "rest", duration: 1000 },
  { id: "aim", duration: 900 },
  { id: "press", duration: 160 },
  { id: "build", duration: 400 },
  { id: "building", duration: 1200 },
  { id: "live", duration: 700 },
  { id: "zoom", duration: 2400 },
  { id: "out", duration: 700 },
  { id: "reset", duration: 600 },
] as const;
type Step = (typeof STEPS)[number]["id"];

const CAPTIONS = ["Press Deploy to ship main", "Fathom builds the commit", `Live at ${deploy.domain} in ${deploy.buildSeconds} seconds`];

/** Everything on screen is a function of the step, so seeking, looping and reduced motion all agree. */
function frame(step: Step) {
  const building = step === "build" || step === "building";
  const live = step === "live" || step === "zoom" || step === "out";
  const home: [DemoTarget, [number, number]] = ["time", [0.8, 0.75]];
  const cursor: Record<Step, [DemoTarget, [number, number]]> = {
    rest: home,
    // Past the label and below its line; once pressed it drifts to Build time, the empty cell
    // the build is about to fill, so the wider "Deploying…" never runs under the pointer.
    aim: ["deploy", [0.94, 0.88]],
    press: ["deploy", [0.94, 0.88]],
    build: home,
    building: home,
    // The lit card's empty right side, clear of the domain and status.
    live: ["result", [0.9, 0.78]],
    zoom: ["result", [0.9, 0.78]],
    out: home,
    reset: home,
  };
  const [to, at] = cursor[step];
  return {
    to,
    at,
    pressed: step === "press",
    label: building ? "Deploying…" : live ? "Deployed" : "Deploy",
    builds: building || live ? 1 : 0,
    status: (step === "building" ? ["Building", "info"] : ["Ready", "success"]) as [string, BadgeTone],
    shipped: live,
    caption: building ? 1 : live ? 2 : 0,
    zoom: step === "zoom",
  };
}

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export type DemoSceneProps = {
  /** Called when the viewer presses Replay, e.g. for analytics. */
  onReplay?: () => void;
};

/**
 * The Product demo set on one timeline: Fathom's dashboard for fathom/web, played by a demo
 * cursor. It glides to the real Deploy button and presses it (the button depresses and a
 * ripple rings out from the tip), the label swaps to Deploying…, the build count rolls 0 to 1,
 * the caption steps on, and the view pushes in on the live deploy before everything springs
 * back and loops. Pause and Replay sit in the header; off-screen it pauses. Under reduced
 * motion it rests on the result, lit but not zoomed.
 */
export function DemoScene({ onReplay }: DemoSceneProps) {
  const stage = useRef<HTMLDivElement>(null);
  const timeline = useDemoTimeline(STEPS, { endStep: "zoom", observe: stage });
  const f = frame(timeline.step);
  const [statusLabel, statusTone] = f.status;

  return (
    <DemoFrame
      height={412}
      className="select-none [--demo-width:72rem]"
      title={
        <>
          <span className="text-text-muted">fathom</span>
          <span aria-hidden className="text-text-muted">/</span>
          <span>web</span>
        </>
      }
      actions={
        <div className="-mr-2 flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            hitArea={false}
            aria-label={timeline.playing ? "Pause" : "Play"}
            swapKey={timeline.playing ? "pause" : "play"}
            onClick={timeline.playing ? timeline.pause : timeline.play}
          >
            <svg viewBox="0 0 16 16" aria-hidden className="size-4" {...STROKE}>
              {timeline.playing ? (
                <path d="M5.5 3.5v9M10.5 3.5v9" />
              ) : (
                <path d="M5.75 3.9v8.2a.5.5 0 0 0 .76.43l6.5-4.1a.5.5 0 0 0 0-.86l-6.5-4.1a.5.5 0 0 0-.76.43Z" fill="currentColor" stroke="none" />
              )}
            </svg>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              timeline.restart();
              onReplay?.();
            }}
          >
            Replay
          </Button>
        </div>
      }
    >
      <p className="sr-only">
        A recorded walkthrough: a cursor presses Deploy on {deploy.project}, the build count goes from 0 to 1, and the production
        deploy goes live at {deploy.domain}.
      </p>
      {/* A performance, not the product: out of the tab order and the accessibility tree. */}
      <div ref={stage} inert data-step={timeline.step} className="relative flex min-h-0 flex-1 flex-col">
        <ZoomSpotlight active={f.zoom} target="result" className="min-h-0 flex-1">
          {/* Centred, so the space above and below the content matches at any width. */}
          <div className="flex h-full flex-col justify-center gap-6 p-6 @max-md:gap-4 @max-md:p-4">
            <header className="flex items-start justify-between gap-4 @max-sm:flex-col @max-sm:items-start @max-sm:gap-3">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-ui-sm text-text-muted">{deploy.environment}</p>
                <p className="truncate text-ui-lg font-medium text-text">{deploy.message}</p>
                <p className="truncate text-ui-sm text-text-muted">
                  <span className="font-mono text-text-secondary">{deploy.branch}</span> ·{" "}
                  <span className="font-mono slashed-zero">{deploy.commit}</span>
                  <span className="@max-sm:hidden"> · {deploy.author}</span>
                </p>
              </div>
              <Button
                data-demo="deploy"
                variant="primary"
                className="shrink-0 data-demo-hover:bg-brand-hover data-demo-pressed:bg-brand-active"
              >
                {f.label}
              </Button>
            </header>

            <dl className="grid grid-cols-3 rounded-panel border border-line-subtle @max-sm:grid-cols-2">
              <Stat term="Builds today">
                <NumberRoll value={f.builds} />
              </Stat>
              <Stat term="Build time" demo="time">
                <TextSwap>{f.shipped ? `${deploy.buildSeconds}s` : "–"}</TextSwap>
              </Stat>
              <Stat term="Region" className="@max-sm:hidden">
                {deploy.region}
              </Stat>
            </dl>

            <div className="grid grid-cols-2 gap-4 @max-xl:grid-cols-[3fr_2fr] @max-md:grid-cols-1">
              <Card data-demo="result" size="sm">
                <CardContent>
                  <Row
                    icon={
                      <>
                        <circle cx="8" cy="8" r="5.75" />
                        <path d="M2.25 8h11.5M8 2.25c1.6 1.6 2.4 3.5 2.4 5.75S9.6 12.15 8 13.75M8 2.25C6.4 3.85 5.6 5.75 5.6 8s.8 4.15 2.4 5.75" />
                      </>
                    }
                    title={
                      <>
                        <span className="truncate">
                          {deploy.domain}
                        </span>
                        <Badge dot tone={statusTone} className="transition-colors duration-150 ease-standard">
                          <TextSwap>{statusLabel}</TextSwap>
                        </Badge>
                      </>
                    }
                  >
                    <span className="font-mono slashed-zero">{f.shipped ? deploy.commit : deploy.previous.commit}</span> ·{" "}
                    <TextSwap>{f.shipped ? "just now" : deploy.previous.age}</TextSwap>
                  </Row>
                </CardContent>
              </Card>
              <Card size="sm" className="@max-md:hidden">
                <CardContent>
                  <Row
                    icon={
                      <>
                        <rect x="3.25" y="7" width="9.5" height="6.75" rx="1.5" />
                        <path d="M5.25 7V5.25a2.75 2.75 0 0 1 5.5 0V7" />
                      </>
                    }
                    title="2 domains"
                  >
                    Certificates valid
                  </Row>
                </CardContent>
              </Card>
            </div>
          </div>
          <DemoCursor to={f.to} at={f.at} pressed={f.pressed} />
          <ClickRipple trigger="demo" />
        </ZoomSpotlight>
      </div>
      <div className="flex h-12 shrink-0 items-center justify-center border-t border-line-subtle px-(--pad)">
        <CaptionTicker captions={CAPTIONS} index={f.caption} />
      </div>
    </DemoFrame>
  );
}

/** An icon tile, a title line and a muted detail line: one card's content. */
function Row({ icon, title, children }: { icon: ReactNode; title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-control bg-surface-sunken text-text-muted">
        <svg viewBox="0 0 16 16" className="size-4" {...STROKE}>
          {icon}
        </svg>
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="flex min-w-0 items-center gap-2 font-medium text-text">{title}</p>
        <p className="truncate text-ui-sm text-text-muted">{children}</p>
      </div>
    </div>
  );
}

function Stat({ term, demo, className = "", children }: { term: string; demo?: string; className?: string; children: ReactNode }) {
  return (
    // A rule before every stat but the first: a hidden last stat (Region, when narrow) leaves no stray border.
    <div className={`flex min-w-0 flex-col gap-1 border-line-subtle px-4 py-3 not-first:border-l @max-md:px-3 ${className}`}>
      <dt className="truncate text-ui-sm text-text-muted">{term}</dt>
      <dd data-demo={demo} className="truncate text-ui-lg font-medium text-text tabular-nums">
        {children}
      </dd>
    </div>
  );
}
