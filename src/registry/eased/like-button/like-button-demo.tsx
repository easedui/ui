"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "../avatar/avatar";
import { DemoFrame } from "../lib/demo-frame";
import { useSafeReducedMotion } from "../lib/motion";
import { rowGrid, rowGridRow } from "../lib/layout";
import { LikeButton } from "./like-button";

const REPLIES = [
  { name: "Jonas Weber", when: "2h", text: "The divider snapping to 50 is so good.", count: 18 },
  { name: "Priya Raman", when: "1h", text: "Shipping this in our changelog today.", count: 7 },
  { name: "Sam Lindqvist", when: "12m", text: "Does it work with two themes side by side?", count: 0 },
];

/** A changelog post: like it for the burst; other readers keep liking it, so the count rolls on its own. */
export function LikeButtonDemo() {
  const [others, setOthers] = useState(1286);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.5 });
  const reduced = useSafeReducedMotion();

  // Someone else likes the post every few seconds, while the demo is on screen.
  useEffect(() => {
    if (!inView || reduced) return;
    const t = window.setInterval(() => setOthers((n) => n + 1 + Math.floor(Math.random() * 2)), 3200);
    return () => window.clearInterval(t);
  }, [inView, reduced]);

  return (
    <DemoFrame title="Changelog" meta="Oct 18">
      <div ref={root} className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <article className="flex flex-col gap-3 border-b border-line-subtle p-(--pad)">
          <div className="flex items-center gap-2.5">
            <Avatar name="Maya Okafor" size="md" />
            <div className="min-w-0">
              <p className="truncate text-ui font-medium text-text">Maya Okafor</p>
              <p className="text-ui-sm text-text-muted">Design engineer · 3h</p>
            </div>
          </div>
          <p className="text-ui text-pretty text-text-secondary">
            Image Compare is live: drag the divider, flick it to an edge, or tab to it and use the arrows. It compares
            anything, not just images.
          </p>
          <div className="-ms-2.5 flex items-center gap-1">
            <LikeButton size="md" count={others} aria-label="Like post" />
            <span className="inline-flex h-control-md items-center gap-2 px-2.5 text-ui text-text-muted tabular-nums">
              <svg viewBox="0 0 16 16" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
                <path d="M2.75 7.6c0-2.6 2.3-4.35 5.25-4.35s5.25 1.75 5.25 4.35S10.95 12 8 12c-.6 0-1.17-.07-1.7-.2L3.4 13l.75-2.3A4.1 4.1 0 0 1 2.75 7.6Z" />
              </svg>
              3
            </span>
          </div>
        </article>
        <ul className={`${rowGrid} gap-x-2.5 px-(--pad) py-2 [--col:3.5rem]`}>
          {REPLIES.map((r) => (
            <li key={r.name} className={`${rowGridRow} items-start py-2`}>
              <Avatar name={r.name} size="sm" className="mt-px" />
              <div className="min-w-0">
                <p className="truncate text-ui-sm text-text">
                  <span className="font-medium">{r.name}</span> <span className="text-text-muted">· {r.when}</span>
                </p>
                <p className="truncate text-ui-sm text-text-secondary">{r.text}</p>
              </div>
              <LikeButton count={r.count} aria-label={`Like ${r.name}'s reply`} className="-me-2 -mt-1.5 justify-self-end" />
            </li>
          ))}
        </ul>
      </div>
    </DemoFrame>
  );
}
