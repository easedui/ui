"use client";

import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useSafeReducedMotion } from "../../lib/motion";
import { queue } from "./content";

/**
 * The line: how many people are waiting, your place once you join, whether a friend's credit
 * has moved you, and whether the page's motion is paused. The count starts at `queue.waiting`
 * and ticks up by one (now and then two) after a beat, at a slow, uneven pace, while the tab
 * is visible and motion isn't paused. Your place, the credit and the pause live in
 * sessionStorage, so they follow you between pages and survive a reload. Nothing here touches
 * the network: swap the ticking for your list's real count (README, "Before you ship").
 */

export type Line = {
  waiting: number;
  /** Your place, once you have joined; null before. */
  place: number | null;
  /** Whether a friend's credit has moved you up yet (the demo grants one). */
  credited: boolean;
  paused: boolean;
  setPaused: (paused: boolean) => void;
  /** Takes the next place in line and returns it. */
  join: () => number;
  /** Moves your place up by `queue.credit` (never past #1), once. */
  credit: () => void;
  /**
   * False for the first frame after hydration, while a saved place is filled in: anything that
   * would animate a change (a roll, the bar's rise, an entrance) shows the saved state at once.
   */
  live: boolean;
};

/* ---------- The stored part ------------------------------------------------------------- */

type Saved = { place: number | null; credited: boolean; paused: boolean | null };

const KEY = "wendle-line";
const HIDE = "wl-restore";

/**
 * Runs as the page parses, before React: with a saved place, it hides the parts that will change
 * (`data-wl-restore`) until the saved line is on screen, so a reload never flashes the form or the
 * sample count. A style in <head>, not an attribute, so hydration compares nothing it changed.
 */
export const RESTORE_SCRIPT = `try{var s=JSON.parse(sessionStorage.getItem("${KEY}")||"{}");if(s.place>0){var t=document.createElement("style");t.id="${HIDE}";t.textContent="[data-wl-restore]{visibility:hidden}";document.head.appendChild(t)}}catch(e){}`;
const EMPTY: Saved = { place: null, credited: false, paused: null };
let memory = EMPTY;
let raw: string | null | undefined;
const listeners = new Set<() => void>();

/** The saved line, read once per change; storage can throw (private mode, blocked site data), so memory stands in. */
function read(): Saved {
  let next: string | null = null;
  try {
    next = window.sessionStorage.getItem(KEY);
  } catch {
    return memory;
  }
  if (next === raw) return memory;
  raw = next;
  try {
    const parsed = next ? (JSON.parse(next) as Partial<Saved>) : {};
    memory = {
      place: Number.isInteger(parsed.place) && parsed.place! > 0 ? parsed.place! : null,
      credited: parsed.credited === true,
      paused: typeof parsed.paused === "boolean" ? parsed.paused : null,
    };
  } catch {
    memory = EMPTY;
  }
  return memory;
}

function write(patch: Partial<Saved>) {
  memory = { ...read(), ...patch };
  try {
    raw = JSON.stringify(memory);
    window.sessionStorage.setItem(KEY, raw);
  } catch {
    // Memory still holds it for this page.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/* ---------- The provider ---------------------------------------------------------------- */

const LineContext = createContext<Line | null>(null);

/** Seconds until the next person joins: uneven, inside `queue.tick`. */
const gap = () => queue.tick[0] + Math.random() * (queue.tick[1] - queue.tick[0]);

export function LineProvider({ children }: { children: ReactNode }) {
  // The server and hydration render the empty line; the saved one follows straight after.
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);
  const reduced = useSafeReducedMotion();
  // Under reduced motion the line starts still, ticking included, until you press Play.
  const paused = saved.paused ?? reduced;

  // A ref as well as state, so a join reads the count as it is now, ticks during the send included.
  const count = useRef(queue.waiting);
  const [ticked, setTicked] = useState(queue.waiting);
  const waiting = Math.max(ticked, saved.place ?? 0);

  useEffect(() => {
    if (paused) return;
    let timer = 0;
    const schedule = (seconds: number) => {
      timer = window.setTimeout(() => {
        // A hidden tab keeps its count: nobody sees it, and a burst on return would read as fake.
        if (!document.hidden) {
          count.current = Math.max(count.current, read().place ?? 0) + (Math.random() < 0.18 ? 2 : 1);
          setTicked(count.current);
        }
        schedule(gap());
      }, seconds * 1000);
    };
    schedule(queue.firstTick);
    return () => window.clearTimeout(timer);
  }, [paused]);

  const join = useCallback(() => {
    const next = Math.max(count.current, read().place ?? 0) + 1;
    count.current = next;
    setTicked(next);
    write({ place: next, credited: false });
    return next;
  }, []);

  const credit = useCallback(() => {
    const { place, credited } = read();
    if (place === null || credited) return;
    write({ place: Math.max(1, place - queue.credit), credited: true });
  }, []);

  const setPaused = useCallback((p: boolean) => write({ paused: p }), []);

  // The saved line arrives in the render right after hydration; a frame later the page is live.
  const [live, setLive] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setLive(true);
      document.getElementById(HIDE)?.remove();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const line = useMemo(
    () => ({ waiting, place: saved.place, credited: saved.credited, paused, setPaused, join, credit, live }),
    [waiting, saved.place, saved.credited, paused, setPaused, join, credit, live],
  );
  return <LineContext value={line}>{children}</LineContext>;
}

/** The line, from the template's Root. */
export function useLine() {
  const line = use(LineContext);
  if (!line) throw new Error("useLine needs the template's Root around it.");
  return line;
}

/** How far a credit moves a place: `queue.credit`, or less near the front. */
export const creditFrom = (place: number) => Math.max(1, place - queue.credit);
