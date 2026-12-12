"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type FocusEvent, type PointerEvent, type RefObject } from "react";
import { useSafeReducedMotion } from "../../lib/motion";
import { giving } from "./content";
import { REST, stepped, type Gift } from "./gift";

/**
 * The hero's example: one gift chosen by itself, so a visitor sees what the controls do before
 * touching them. A beat after the jars are well in view it slides the one-off amount up, flips to
 * monthly, flips back and slides home to where it started, about six seconds in all. It plays
 * once per visit, only for someone who hasn't chosen a gift yet, and never under reduced motion
 * (Play the example shows it as a few still steps then).
 *
 * It yields the moment the person acts: a mouse or pen press anywhere in the hero, a key
 * anywhere on the page, focus moving in, or a change to any control (a touch counts only when it changes something, so a
 * swipe that scrolls the page leaves it playing). Stopping drops the example's gift entirely,
 * so the hero shows the person's own (or the resting one) and nothing of the example sticks. It
 * also stops for good when the hero leaves the screen, and pauses while the tab is hidden.
 */

/** Milliseconds: the beat before it moves, the slide up, the hold, monthly, back, the slide home. */
const BEAT = 1000;
const UP = 1000;
const HOLD = 1200;
const MONTHLY = 1600;
const BACK = 500;
const HOME = 800;
const END = BEAT + UP + HOLD + MONTHLY + BACK + HOME;

type Frame = { gift: Gift; tweening: boolean; ended: boolean };

/** The ease-in-out curve (`ease.inOut`) for the slides, as a function. */
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);

function slide(from: number, to: number, p: number, reduced: boolean) {
  if (reduced) return p < 1 ? from : to;
  return stepped(from + (to - from) * inOut(Math.min(1, Math.max(0, p))), "once");
}

/** The example at `t` ms. Under reduced motion the slides become single steps. */
export function exampleAt(t: number, reduced: boolean): Frame {
  const peak = giving.example.once;
  const once = (amount: number, tweening = false): Frame => ({ gift: { ...REST, once: amount }, tweening: tweening && !reduced, ended: false });
  if (t < BEAT) return once(REST.once);
  if (t < BEAT + UP) return once(slide(REST.once, peak, (t - BEAT) / UP, reduced), true);
  if (t < BEAT + UP + HOLD) return once(peak);
  if (t < BEAT + UP + HOLD + MONTHLY) return { gift: { ...REST, frequency: "monthly", once: peak, monthly: giving.example.monthly }, tweening: false, ended: false };
  if (t < END - HOME) return once(peak);
  if (t < END) return once(slide(peak, REST.once, (t - (END - HOME)) / HOME, reduced), true);
  return { ...once(REST.once), ended: true };
}

const same = (a: Frame | null, b: Frame | null) =>
  a === b || (!!a && !!b && a.tweening === b.tweening && a.ended === b.ended && a.gift.frequency === b.gift.frequency && a.gift.once === b.gift.once && a.gift.monthly === b.gift.monthly);

const subscribeVisibility = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};
const useTabVisible = () => useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => true);

/** Whether an event came from the example's own button, which must not stop what it starts. */
const fromControl = (target: EventTarget | null) => target instanceof Element && target.closest("[data-nf-demo]") !== null;

export function useDemo(panel: RefObject<HTMLElement | null>, autoplay: boolean) {
  const reduced = useSafeReducedMotion();
  const visible = useTabVisible();
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);
  const [frame, setFrame] = useState<Frame | null>(null);
  const clock = useRef(0);

  const stop = useCallback(() => {
    setPlaying(false);
    setFrame(null);
  }, []);

  const play = useCallback(() => {
    clock.current = 0;
    auto.current = false;
    setPlayed(true);
    setPlaying(true);
  }, []);

  // Once per visit, for someone who hasn't chosen yet, when the jars are half in view; out of
  // view, it stops for good, so it never plays on above someone who scrolled away.
  const started = useRef(false);
  const allowed = useRef(false);
  /** Whether this run started by itself: one that did stops if reduced motion or a saved gift turns up during its first beat. */
  const auto = useRef(false);
  useEffect(() => {
    allowed.current = autoplay && !reduced;
  });
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio === 0) stop();
        else if (entry.intersectionRatio >= 0.5 && !started.current && allowed.current) {
          started.current = true;
          play();
          auto.current = true;
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [panel, play, stop]);

  // A key anywhere on the page counts: someone tabbing in from the top bar is taking over.
  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => !fromControl(e.target) && stop();
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [playing, stop]);

  // The clock runs in animation frames while playing and the tab is visible.
  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      clock.current += now - last;
      last = now;
      const next = exampleAt(clock.current, reduced);
      if (next.ended || (auto.current && !allowed.current)) {
        stop();
        return;
      }
      setFrame((prev) => (same(prev, next) ? prev : next));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible, reduced, stop]);

  /** On the hero: the person's own press or focus stops it. Touch waits for a real change. */
  const yieldOn = useMemo(
    () => ({
      onPointerDownCapture: (e: PointerEvent) => {
        if (e.pointerType !== "touch" && !fromControl(e.target)) stop();
      },
      onFocusCapture: (e: FocusEvent) => {
        if (!fromControl(e.target)) stop();
      },
    }),
    [stop],
  );

  return { gift: playing ? (frame?.gift ?? null) : null, tweening: playing && !!frame?.tweening, playing, played, play, stop, yieldOn };
}
