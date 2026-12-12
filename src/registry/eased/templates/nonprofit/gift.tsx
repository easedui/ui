"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { appeal, giving, projectSlugs } from "./content";
import { closingDay, daysLeft, onRange, type Frequency } from "./giving";

/**
 * The gift a visitor has chosen, how often, and the amount for each frequency, kept in
 * sessionStorage so it follows them from the home page to the donate page and survives a
 * reload. Only a person's own choices are saved; the hero's example never is. Beside it, the
 * gift the hero is showing right now (the example included), which the header's appeal bar
 * reads; and the appeal's days left, worked out on the client so a prerendered page is never
 * stale.
 */

/** A gift: how often, the amount for each frequency, and the project it goes to (null: the appeal). */
export type Gift = { frequency: Frequency; once: number; monthly: number; project: string | null };

export const REST: Gift = { frequency: "once", once: giving.once.rest, monthly: giving.monthly.rest, project: null };

/** The amount for the gift's own frequency. */
export const amountOf = (g: Gift) => (g.frequency === "monthly" ? g.monthly : g.once);

const KEY = "brimwell-gift";
const HIDE = "nf-restore";

/**
 * Runs as the page parses, before React: with a saved gift, it hides what will change
 * (`data-nf-restore`) until the saved gift is on screen, so a reload never flashes the sample
 * amount. A style in <head>, not an attribute, so hydration compares nothing it changed.
 */
export const RESTORE_SCRIPT = `try{if(sessionStorage.getItem("${KEY}")){var t=document.createElement("style");t.id="${HIDE}";t.textContent="[data-nf-restore]{visibility:hidden}";document.head.appendChild(t)}}catch(e){}`;

type Saved = { gift: Gift; chosen: boolean };
const EMPTY: Saved = { gift: REST, chosen: false };
let memory = EMPTY;
let raw: string | null | undefined;
const listeners = new Set<() => void>();

/** A saved number, or the frequency's resting amount when it is missing or out of bounds. */
const saneAmount = (n: unknown, fallback: number) => (Number.isInteger(n) && (n as number) >= giving.typed.min && (n as number) <= giving.typed.max ? (n as number) : fallback);

/** The saved gift, read once per change; storage can throw (private mode, blocked site data), so memory stands in. */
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
    const parsed = next ? (JSON.parse(next) as Partial<Gift>) : null;
    memory = parsed
      ? {
          chosen: true,
          gift: {
            frequency: parsed.frequency === "monthly" ? "monthly" : "once",
            once: saneAmount(parsed.once, REST.once),
            monthly: saneAmount(parsed.monthly, REST.monthly),
            project: typeof parsed.project === "string" && projectSlugs.includes(parsed.project) ? parsed.project : null,
          },
        }
      : EMPTY;
  } catch {
    memory = EMPTY;
  }
  return memory;
}

const emit = () => listeners.forEach((l) => l());

function write(gift: Gift) {
  memory = { gift, chosen: true };
  try {
    raw = JSON.stringify(gift);
    window.sessionStorage.setItem(KEY, raw);
  } catch {
    // Memory still holds it for this page.
  }
  emit();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** False for the first frame after hydration, while a saved gift is filled in; true after, on every page. */
let liveNow = false;
const subscribeLive = (l: () => void) => {
  listeners.add(l);
  if (!liveNow) {
    requestAnimationFrame(() => {
      if (liveNow) return;
      liveNow = true;
      document.getElementById(HIDE)?.remove();
      emit();
    });
  }
  return () => listeners.delete(l);
};

/**
 * The visitor's gift. `choose` saves a change they made; `chosen` is whether they have made one
 * this session. `live` is false while the saved gift is being restored: anything that would
 * animate the change (a roll, a fill) shows it at once.
 */
export function useGift() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);
  const live = useSyncExternalStore(subscribeLive, () => liveNow, () => false);
  const choose = useCallback((patch: Partial<Gift>) => {
    const next = { ...read().gift, ...patch };
    write({ ...next, once: Math.round(next.once), monthly: Math.round(next.monthly) });
  }, []);
  return { gift: saved.gift, chosen: saved.chosen, live, choose };
}

/* ---------- What the hero shows --------------------------------------------------------- */

let shown: Gift | null = null;
const shownListeners = new Set<() => void>();
const subscribeShown = (l: () => void) => {
  shownListeners.add(l);
  return () => shownListeners.delete(l);
};

/** The hero reports the gift it shows (its example included); null when there is no hero on the page. */
export function setShownGift(g: Gift | null) {
  if (g === shown || (g && shown && g.frequency === shown.frequency && g.once === shown.once && g.monthly === shown.monthly)) return;
  shown = g;
  shownListeners.forEach((l) => l());
}

/** The gift the appeal bar adds: the hero's, while there is one; else the saved one, once chosen; else none. */
export function useAddedGift() {
  const { gift, chosen } = useGift();
  const onHero = useSyncExternalStore(subscribeShown, () => shown, () => null);
  return onHero ?? (chosen ? gift : null);
}

/** An amount on a frequency's slider: in its range and on its step. */
export const stepped = (amount: number, frequency: Frequency) => onRange(amount, frequency === "monthly" ? giving.monthly : giving.once);

/* ---------- The appeal's clock ---------------------------------------------------------- */

/** Longest wait between re-checks: a laptop that slept or a tab left open past midnight is right within five minutes. */
const RECHECK = 5 * 60 * 1000;

/** The closing day as of `now`: rolling in demo mode, else the fixed date (giving.ts). */
export const closesOn = (now: Date) => closingDay(appeal.closes, appeal.rolling, appeal.timeZone, now);

/**
 * Days left in the appeal: null on the server and during hydration (the page shows the closing
 * date instead, or no date in demo mode), then today's count, re-checked every few minutes and
 * whenever the tab comes back.
 */
export function useDaysLeft() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const check = () => {
      const now = new Date();
      setDays(daysLeft(closesOn(now), appeal.timeZone, now));
    };
    check();
    const timer = window.setInterval(check, RECHECK);
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", check);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", check);
    };
  }, []);
  return days;
}

/** Now, on the client only: null on the server and during hydration, then re-read every few minutes and when the tab comes back. */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const check = () => setNow(new Date());
    check();
    const timer = window.setInterval(check, RECHECK);
    const onVisible = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return now;
}

/** A `YYYY-MM-DD` day as the page prints it, "28 February 2027". */
export const printDay = (day: string, month: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("en-GB", { weekday: month === "short" ? "short" : undefined, day: "numeric", month, year: month === "long" ? "numeric" : undefined, timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
