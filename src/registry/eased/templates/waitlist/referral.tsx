"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useCopy } from "../../_primitives/copy/copy";
import { Button } from "../../button/button";
import { exitFast, instant, reducedFade, swap, swapIn, swapOut, swapShown, useSafeReducedMotion } from "../../lib/motion";
import { ShimmerText } from "../../shimmer-text/shimmer-text";
import { queue, referral } from "./content";
import { useLine } from "./line";

/**
 * Your referral link and the line over it. Copy the link and, a beat later, the demo plays a
 * friend joining from it: the line says so and `onCredit` moves your place up. It plays once;
 * copying again only copies. A real list credits you when the friend confirms their email,
 * so call `onCredit` from that instead (README, "Before you ship"). When the clipboard refuses,
 * the line says to select the link, which is selectable.
 */

/** How long after the copy the sample friend joins, ms: long enough to read "Copied". */
const FRIEND_MS = 1100;

type Phase = "idle" | "failed" | "waiting" | "credited";

export function Referral({
  credited,
  onCredit,
  moved,
  creditedPlace,
  className = "",
}: {
  /** Already credited (the line moved before): the line opens on the credit. */
  credited: boolean;
  onCredit: () => void;
  /** How many places the credit moves you: the credit, or less near the front. */
  moved: number;
  /** Your place once the credit applies, as read aloud ("#2,471"). */
  creditedPlace: string;
  className?: string;
}) {
  const reduced = useSafeReducedMotion();
  const { live } = useLine();
  const [phase, setPhase] = useState<Phase>("idle");
  const [said, setSaid] = useState("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // What the credit gave, kept when it lands so the line doesn't recount from the new place.
  const [gave, setGave] = useState(moved);
  const shown: Phase = credited && phase !== "failed" ? "credited" : phase;

  const { copied, copy } = useCopy(queue.link, {
    onCopy: () => {
      setSaid(referral.copied);
      if (credited || phase === "waiting") {
        if (phase === "failed") setPhase("idle");
        return;
      }
      setPhase("waiting");
      timer.current = window.setTimeout(() => {
        setGave(moved);
        setPhase("credited");
        onCredit();
        setSaid(referral.creditedSpoken(moved, creditedPlace));
      }, FRIEND_MS);
    },
  });

  const press = async () => {
    if (await copy()) return;
    setPhase("failed");
    setSaid(referral.failed);
  };

  const line =
    shown === "failed" ? referral.failed : shown === "waiting" ? referral.pending : shown === "credited" ? referral.credited(phase === "credited" ? gave : moved) : referral.title(queue.credit);

  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      {/* The line swaps like Text Swap but may wrap on phones, so it is its own swap, two lines
          tall below sm so the link under it never moves. */}
      <div className="grid text-ui text-text *:col-start-1 *:row-start-1 max-sm:min-h-[2lh]">
        <AnimatePresence initial={false}>
          <motion.p
            key={shown}
            className="text-pretty"
            initial={!live ? false : reduced ? { opacity: 0 } : swapIn}
            animate={reduced ? { opacity: 1 } : swapShown}
            exit={!live ? { opacity: 0, transition: instant } : reduced ? { opacity: 0, transition: reducedFade } : { ...swapOut, transition: { ...swap, opacity: exitFast, filter: exitFast } }}
            transition={reduced ? reducedFade : swap}
          >
            {shown === "waiting" ? (
              <ShimmerText swap={false} className="text-text-secondary">
                {line}
              </ShimmerText>
            ) : (
              line
            )}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="flex min-w-0 items-center gap-2">
        <span className="flex h-control-md min-w-0 flex-1 items-center rounded-control border border-line bg-surface px-3 font-mono text-ui-sm text-text">
          <span className="sr-only">{referral.linkLabel}: </span>
          <span className="truncate select-all">{queue.link.replace(/^https:\/\//, "")}</span>
        </span>
        <Button size="md" hitArea onClick={() => void press()} className="shrink-0">
          {copied ? referral.copied : referral.copy}
        </Button>
      </div>
      <p role="status" className="sr-only">
        {said}
      </p>
    </div>
  );
}
