"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { useSafeReducedMotion } from "../../lib/motion";

/**
 * Demo core: what the Product demo set shares. A scripted scene is a list of named steps on
 * one clock (`useDemoTimeline`); the pieces read the current step and point at real elements
 * (`DemoTarget`), so a scene survives layout changes and every piece also works alone.
 */

/* ---------- Targets ---------------------------------------------------------------------- */

/** A point in the stage's own CSS px, from its top-left corner. */
export type DemoPoint = { x: number; y: number };

/**
 * What a demo piece points at: an element by ref, the name in an element's `data-demo`
 * attribute (`"deploy"` finds `data-demo="deploy"` inside the same stage), or a point.
 */
export type DemoTarget = RefObject<Element | null> | string | DemoPoint;

/** Fired on the element under the demo cursor when it presses, so a Click Ripple can ring there. */
export const DEMO_PRESS = "eased-demo-press";
export type DemoPressDetail = { clientX: number; clientY: number };

export const isPoint = (target: DemoTarget): target is DemoPoint => typeof target === "object" && "x" in target;

/** A stable key for a target, for effect dependencies: inline `{ x, y }` objects change every render. */
export function targetKey(target: DemoTarget | null | undefined): unknown {
  if (target == null) return null;
  return isPoint(target) ? `${target.x},${target.y}` : target;
}

/** The element a target names, looked up inside `scope` only, so two scenes on a page never collide. */
export function resolveElement(target: DemoTarget | null | undefined, scope: ParentNode | null): Element | null {
  if (target == null || isPoint(target)) return null;
  if (typeof target !== "string") return target.current;
  return scope?.querySelector(`[data-demo="${CSS.escape(target)}"]`) ?? null;
}

/**
 * An element's box in `frame`'s own CSS px. Client rects are divided by the frame's rendered
 * scale, so the numbers stay true while an ancestor is zoomed (Zoom Spotlight).
 */
export function localRect(el: Element, frame: HTMLElement) {
  const f = frame.getBoundingClientRect();
  const sx = f.width / (frame.offsetWidth || 1) || 1;
  const sy = f.height / (frame.offsetHeight || 1) || 1;
  const r = el.getBoundingClientRect();
  return { x: (r.left - f.left) / sx, y: (r.top - f.top) / sy, width: r.width / sx, height: r.height / sy };
}

/** A client point in `frame`'s own CSS px, the inverse of what `toClient` does. */
export function localPoint(clientX: number, clientY: number, frame: HTMLElement): DemoPoint {
  const f = frame.getBoundingClientRect();
  const sx = f.width / (frame.offsetWidth || 1) || 1;
  const sy = f.height / (frame.offsetHeight || 1) || 1;
  return { x: (clientX - f.left) / sx, y: (clientY - f.top) / sy };
}

/** A point in `frame`'s own CSS px as client coordinates. */
export function toClient(point: DemoPoint, frame: HTMLElement): DemoPressDetail {
  const f = frame.getBoundingClientRect();
  const sx = f.width / (frame.offsetWidth || 1) || 1;
  const sy = f.height / (frame.offsetHeight || 1) || 1;
  return { clientX: f.left + point.x * sx, clientY: f.top + point.y * sy };
}

/* ---------- Timeline --------------------------------------------------------------------- */

/** One beat of a scene: a name the pieces react to, and how long it holds, in ms. */
export type DemoStep<Id extends string = string> = { id: Id; duration: number };

export type DemoTimelineOptions<Id extends string = string> = {
  /** Start from the first step again after the last. Default true; never under reduced motion. */
  loop?: boolean;
  /** Start playing on its own. Default true; never under reduced motion. */
  autoplay?: boolean;
  /** The beat before the first step plays, in ms. Default 600. */
  delay?: number;
  /**
   * The step that shows the scene's result. Under reduced motion the timeline rests here
   * instead of looping, and Play steps through once and stops here. Default the last step.
   */
  endStep?: NoInfer<Id>;
  /** Pause while this element is off-screen (rule 85). The timeline always pauses in a hidden tab. */
  observe?: RefObject<Element | null>;
  /** Called as each step begins, after it renders. */
  onStep?: (id: Id, index: number) => void;
};

export type DemoTimeline<Id extends string = string> = {
  /** The current step's id. */
  step: Id;
  index: number;
  /** Playing, as the viewer set it with play and pause. */
  playing: boolean;
  /** Playing, on screen and in a visible tab: the clock is moving. */
  running: boolean;
  play: () => void;
  pause: () => void;
  /** From the first step, playing. */
  restart: () => void;
  /** Jump to a step; it holds for its full duration. */
  seek: (id: Id) => void;
};

const subscribeVisibility = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};
const useTabVisible = () => useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "visible", () => true);

function useOnScreen(ref: RefObject<Element | null> | undefined) {
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return onScreen;
}

type Clock = { start: number; suspendedAt: number };
/** Not started (or played through) unless given a start; mutated in place, never replaced. */
const setClock = (c: Clock, start = Number.NaN, suspendedAt = Number.NaN) => Object.assign(c, { start, suspendedAt });

/**
 * One clock for a scripted scene: named steps that play in order, loop, pause and seek.
 * Each step's start is scheduled from where the previous one was due, not from when its timer
 * fired, so late timers never add up and the loop holds its length for as long as it runs.
 * It pauses in a hidden tab or off-screen and resumes mid-step, in phase, and everything
 * reading `step` follows the same clock. Under reduced motion it rests on `endStep`.
 */
export function useDemoTimeline<Id extends string>(steps: readonly DemoStep<Id>[], options: DemoTimelineOptions<Id> = {}): DemoTimeline<Id> {
  const { loop = true, autoplay = true, delay = 600, endStep, observe, onStep } = options;
  const reduced = useSafeReducedMotion();
  const visible = useTabVisible();
  const onScreen = useOnScreen(observe);
  const end = Math.max(0, endStep === undefined ? steps.length - 1 : steps.findIndex((s) => s.id === endStep));

  // `pos` counts every step taken, so returning to the same index still re-schedules.
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(autoplay);
  const index = steps.length ? pos % steps.length : 0;
  const running = playing && visible && onScreen;

  // The clock: when the current step began (performance.now), and when it was suspended. One
  // object for the hook's life, only ever mutated, so every effect and timer sees the same one.
  const clock = useRef<Clock>({ start: Number.NaN, suspendedAt: Number.NaN });
  const latest = useRef({ steps, loop, reduced, end, running, onStep });
  useLayoutEffect(() => {
    latest.current = { steps, loop, reduced, end, running, onStep };
  });

  // Reduced motion rests on the result; switching it off starts the scene again. The first
  // render assumes motion (it does on the server), so a reduced first read counts as a change.
  const wasReduced = useRef(false);
  useEffect(() => {
    if (wasReduced.current === reduced) return;
    wasReduced.current = reduced;
    const n = latest.current.steps.length || 1;
    setClock(clock.current);
    setPos((p) => p - (p % n) + n + (reduced ? latest.current.end : 0));
    setPlaying(!reduced && autoplay);
  }, [reduced, autoplay]);

  // Suspending and resuming moves the step's start by the time it was away, so it picks up mid-step.
  useEffect(() => {
    if (!running) return;
    const c = clock.current;
    const now = performance.now();
    if (Number.isNaN(c.start)) c.start = now + delay;
    else if (!Number.isNaN(c.suspendedAt)) c.start += now - c.suspendedAt;
    c.suspendedAt = Number.NaN;
    return () => {
      c.suspendedAt = performance.now();
    };
    // `delay` applies to the first play only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  // One timer, due when the current step ends. A timer that fires late (a busy main thread)
  // skips whole steps it slept through, so the scene stays on the clock instead of catching up.
  useEffect(() => {
    if (!running) return;
    const c = clock.current;
    const { steps: list } = latest.current;
    if (!list.length) return;
    const due = c.start + list[pos % list.length].duration;
    const id = window.setTimeout(() => {
      const { steps: all, loop: loops, reduced: still, end: last } = latest.current;
      const now = performance.now();
      let next = pos;
      let start = c.start;
      do {
        start += all[next % all.length].duration;
        next++;
        const atEnd = next % all.length === 0;
        if ((atEnd && (!loops || still)) || (still && next % all.length === last + 1)) {
          // Played through: hold the last step (or the result, under reduced motion).
          setPlaying(false);
          setClock(c);
          return;
        }
      } while (start + all[next % all.length].duration <= now);
      c.start = start;
      setPos(next);
    }, Math.max(0, due - performance.now()));
    return () => clearTimeout(id);
  }, [running, pos]);

  // Only a step that changed calls onStep: not the first render, and not StrictMode's re-run of it.
  const lastPos = useRef(pos);
  useEffect(() => {
    if (lastPos.current === pos) return;
    lastPos.current = pos;
    const { steps: list, onStep: call } = latest.current;
    if (list.length) call?.(list[pos % list.length].id, pos % list.length);
  }, [pos]);

  const go = useCallback((to: number, play?: boolean) => {
    const n = latest.current.steps.length || 1;
    const now = performance.now();
    // Seeking while suspended counts as suspended from now, so the step holds its full length.
    setClock(clock.current, now, latest.current.running ? Number.NaN : now);
    // Moving to the next cycle always changes `pos`, so the step re-renders and re-schedules.
    setPos((p) => p - (p % n) + n + to);
    if (play !== undefined) setPlaying(play);
  }, []);

  const play = useCallback(() => {
    // A scene that played through starts over; a paused one resumes.
    if (Number.isNaN(clock.current.start)) go(0, true);
    else setPlaying(true);
  }, [go]);
  const pause = useCallback(() => setPlaying(false), []);
  const restart = useCallback(() => go(0, true), [go]);
  const seek = useCallback(
    (id: Id) => {
      const to = latest.current.steps.findIndex((s) => s.id === id);
      if (to !== -1) go(to);
    },
    [go],
  );

  return useMemo(
    () => ({ step: steps[index]?.id as Id, index, playing, running, play, pause, restart, seek }),
    [steps, index, playing, running, play, pause, restart, seek],
  );
}
