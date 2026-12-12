"use client";

import { useEffect, useMemo, useRef } from "react";
import { TextSwap } from "../_primitives/text-swap/text-swap";
import { useDemoTimeline } from "../_primitives/demo-core/demo-core";

/** A line, or a line and how long it stays up on its own clock, in ms. */
export type Caption = string | { text: string; duration?: number };

export type CaptionTickerProps = {
  /** Short lines, one at a time. Keep each to a few words: a caption never wraps. */
  captions: readonly Caption[];
  /**
   * Show this line, for a ticker driven by a scene's timeline. `null` shows none. Leave it out
   * and the ticker steps through the lines on its own, each for its `duration`.
   */
  index?: number | null;
  /** On its own clock, start again after the last line. Default true. */
  loop?: boolean;
  /** Hold the current line on its own clock, e.g. from the scene's Pause control (rule 85). Default false. */
  paused?: boolean;
  /** How long a line without a `duration` stays up, in ms. Default 2400. */
  duration?: number;
  /** Called as its own clock moves to a line, so what the caption describes can follow it. */
  onIndexChange?: (index: number) => void;
  className?: string;
};

/**
 * Captions that step in under a scene, one short line at a time, with Text Swap's motion: the
 * old line lifts and blurs out, the new one rises in, and the box springs to its width. It
 * runs on its own clock (a timing per line, paused off-screen) or follows `index` from a
 * scene's timeline. Screen readers get every line at once as a list, so a loop never repeats
 * itself at them. Under reduced motion lines cross-fade, and the ticker's own clock rests on
 * the last line.
 */
export function CaptionTicker({ captions, index, loop = true, paused = false, duration = 2400, onIndexChange, className = "" }: CaptionTickerProps) {
  const root = useRef<HTMLDivElement>(null);
  const lines = useMemo(
    () => captions.map((c) => (typeof c === "string" ? { text: c, duration } : { text: c.text, duration: c.duration ?? duration })),
    [captions, duration],
  );
  const steps = useMemo(() => lines.map((l, i) => ({ id: String(i), duration: l.duration })), [lines]);
  const own = useDemoTimeline(steps, {
    loop,
    autoplay: index === undefined && !paused,
    delay: 0,
    observe: root,
    onStep: (_, i) => onIndexChange?.(i),
  });
  const { play, pause } = own;
  // Only a change of `paused` acts; the first render is autoplay's to decide.
  const wasPaused = useRef(paused);
  useEffect(() => {
    if (wasPaused.current === paused) return;
    wasPaused.current = paused;
    if (index !== undefined) return;
    if (paused) pause();
    else play();
  }, [index, paused, play, pause]);
  const shown = index === undefined ? own.index : index;
  const text = shown === null || shown < 0 ? "" : (lines[shown]?.text ?? "");

  return (
    <div ref={root} className={`flex min-h-control-sm min-w-0 items-center justify-center text-ui text-text-secondary ${className}`}>
      {/* No overflow clip: the new line shows whole while the box springs to its width. */}
      <p aria-hidden className="max-w-full min-w-0">
        <TextSwap>{text}</TextSwap>
      </p>
      <ol className="sr-only">
        {lines.map((l, i) => (
          <li key={i}>{l.text}</li>
        ))}
      </ol>
    </div>
  );
}
