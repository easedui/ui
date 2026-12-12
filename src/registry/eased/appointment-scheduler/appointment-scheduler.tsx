"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Avatar, initialsOf } from "../avatar/avatar";
import { Button } from "../button/button";
import { ease, fade, reducedFade, smooth, useSafeReducedMotion } from "../lib/motion";
import { HEALTH_LOCALE, HEALTH_TIME_ZONE, formatClock, toMinutes } from "../_primitives/health-core/health-core";
import { Indicator, IndicatorGroup } from "../_primitives/indicator/indicator";
import { TextSwap } from "../_primitives/text-swap/text-swap";

export type SchedulerProvider = { id: string; name: string; short: string; role?: string };
export type BusyInterval = { start: number; end: number };
export type Booking = { providerId: string; start: number; end: number };

export type AppointmentSchedulerProps = {
  providers: readonly SchedulerProvider[];
  /** Booked time per provider id. A slot is open when the visit fits without touching any of it. */
  busy: Readonly<Record<string, readonly BusyInterval[]>>;
  /** Bookable days as midnight timestamps (epoch ms, in `timeZone`), e.g. the next five weekdays. */
  days: readonly number[];
  /** Clinic hours as "HH:MM": slots start every `slotMinutes` from `start`, skipping `lunch`. */
  hours: { start: string; end: string; lunch?: readonly [string, string]; slotMinutes: number };
  /** The visit being booked. */
  visit: { label: string; minutes: number };
  /** Called when Book is pressed; resolve to confirm. The button shows a spinner until it settles. */
  onBook?: (booking: Booking) => void | Promise<void>;
  defaultProvider?: string;
  /** Leading side of the toolbar. */
  title?: ReactNode;
  locale?: string;
  timeZone?: string;
  className?: string;
};

type Flight = { key: number; label: string; from: DOMRect; to: DOMRect };
const MIN = 60_000;

/**
 * Booking a visit in three choices. The provider and the day each carry a highlight that
 * glides; the day's slots re-tint in a ripple as availability changes; and picking a time
 * lifts that slot out of the grid and flies it into the confirmation card, where the rest of
 * the booking fades in around it. Book shows a spinner, then the label morphs to Booked.
 */
export function AppointmentScheduler({
  providers,
  busy,
  days,
  hours,
  visit,
  onBook,
  defaultProvider,
  title,
  locale = HEALTH_LOCALE,
  timeZone = HEALTH_TIME_ZONE,
  className = "",
}: AppointmentSchedulerProps) {
  const reduced = useSafeReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLSpanElement>(null);
  const [providerId, setProviderId] = useState(defaultProvider ?? providers[0]?.id);
  const [booked, setBooked] = useState<Booking[]>([]);
  const [pick, setPick] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "booking" | "booked">("idle");
  const [flight, setFlight] = useState<Flight | null>(null);
  const flights = useRef(0);

  // Every slot start of a day, in minutes after midnight.
  const starts: number[] = [];
  const [lunchA, lunchB] = hours.lunch ? hours.lunch.map(toMinutes) : [-1, -1];
  for (let m = toMinutes(hours.start); m + visit.minutes <= toMinutes(hours.end); m += hours.slotMinutes) {
    if (m < lunchB && m + visit.minutes > lunchA) continue;
    starts.push(m);
  }
  const taken = (pid: string) => [...(busy[pid] ?? []), ...booked.filter((b) => b.providerId === pid)];
  const isOpen = (pid: string, start: number) => {
    const end = start + visit.minutes * MIN;
    return !taken(pid).some((b) => b.start < end && b.end > start);
  };
  const openCount = (pid: string, day: number) => starts.filter((m) => isOpen(pid, day + m * MIN)).length;
  const firstDay = Math.max(0, days.findIndex((d) => openCount(providerId, d) > 0));
  const [dayIndex, setDayIndex] = useState(firstDay);
  const day = days[dayIndex];

  const provider = providers.find((p) => p.id === providerId) ?? providers[0];
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone });
  const dateNum = new Intl.DateTimeFormat(locale, { day: "numeric", timeZone });
  const longDate = new Intl.DateTimeFormat(locale, { weekday: "short", month: "short", day: "numeric", timeZone });
  const fullDate = new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric", timeZone });
  const clock = (t: number) => formatClock(t, { locale, timeZone });

  const choose = (fn: () => void) => {
    fn();
    setPick(null);
    setFlight(null);
    setStatus("idle");
  };
  const pickSlot = (start: number, el: HTMLElement) => {
    setPick(start);
    setStatus("idle");
    const box = root.current?.getBoundingClientRect();
    const to = target.current?.getBoundingClientRect();
    if (reduced || !box || !to) return;
    const rel = (r: DOMRect) => new DOMRect(r.x - box.x, r.y - box.y, r.width, r.height);
    setFlight({ key: ++flights.current, label: clock(start), from: rel(el.getBoundingClientRect()), to: rel(to) });
  };
  const book = async () => {
    if (pick === null || status !== "idle") return;
    const booking = { providerId, start: pick, end: pick + visit.minutes * MIN };
    setStatus("booking");
    await Promise.resolve(onBook?.(booking));
    setBooked((b) => [...b, booking]);
    setStatus("booked");
  };

  const rovingKeys = (e: KeyboardEvent, i: number, count: number, go: (i: number) => void, list: (HTMLElement | null)[]) => {
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % count : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + count) % count : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    go(next);
    list[next]?.focus();
  };
  const providerButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const dayButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const landed = !flight;
  const mine = pick !== null && status === "booked";

  return (
    <div ref={root} className={`@container relative flex min-h-0 min-w-0 flex-col ${className}`}>
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line-subtle px-(--pad,16px)">
        <div className="flex min-w-0 items-center gap-2 text-ui font-medium text-text">{typeof title === "string" ? <p className="truncate">{title}</p> : title}</div>
        <p className="shrink-0 text-ui-sm text-text-muted">
          {visit.label} · {visit.minutes} min
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 p-(--pad,16px) @max-[26rem]:gap-3">
        <IndicatorGroup>
          <div role="radiogroup" aria-label="Provider" className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${providers.length}, minmax(0, 1fr))` }}>
            {providers.map((p, i) => {
              const active = p.id === providerId;
              return (
                <button
                  key={p.id}
                  ref={(el) => void (providerButtons.current[i] = el)}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`${p.name}${p.role ? `, ${p.role}` : ""}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(() => setProviderId(p.id))}
                  onKeyDown={(e) => rovingKeys(e, i, providers.length, (n) => choose(() => setProviderId(providers[n].id)), providerButtons.current)}
                  className={`relative flex h-control-md min-w-0 items-center gap-2 rounded-control border px-2 text-start @max-[26rem]:justify-center text-ui-sm transition-colors duration-150 ease-standard focus-ring ${
                    active ? "cursor-default border-line text-text" : "border-line-subtle text-text-secondary hover-fine:bg-surface-hover"
                  }`}
                >
                  {active && <Indicator name="provider" className="-inset-px rounded-control border border-line-strong bg-surface-active" />}
                  <Avatar name={p.name} initials={initialsOf(p.name.replace(/^Dr\.\s+/, "").replace(/,.*$/, ""))} size="sm" className="relative z-1 -ms-0.5 @max-[26rem]:hidden" />
                  <span className="relative z-1 truncate">{p.short}</span>
                </button>
              );
            })}
          </div>
        </IndicatorGroup>

        <IndicatorGroup>
          <div role="radiogroup" aria-label="Day" className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
            {days.map((d, i) => {
              const active = i === dayIndex;
              const open = openCount(providerId, d);
              return (
                <button
                  key={d}
                  ref={(el) => void (dayButtons.current[i] = el)}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={`${fullDate.format(d)}, ${open ? `${open} open` : "no times"}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(() => setDayIndex(i))}
                  onKeyDown={(e) => rovingKeys(e, i, days.length, (n) => choose(() => setDayIndex(n)), dayButtons.current)}
                  className={`relative flex min-w-0 flex-col items-center gap-0.5 rounded-control py-1.5 transition-colors duration-150 ease-standard focus-ring ${
                    active ? "cursor-default" : "hover-fine:bg-surface-hover"
                  }`}
                >
                  {active && <Indicator name="day" className="inset-0 rounded-control bg-surface-active" />}
                  <span className={`relative z-1 text-ui-xs transition-colors duration-150 ${active ? "text-text-secondary" : "text-text-muted"}`}>{weekday.format(d)}</span>
                  <span className="relative z-1 text-ui-md font-medium text-text tabular-nums">{dateNum.format(d)}</span>
                  <span className={`relative z-1 text-ui-2xs tabular-nums @max-[26rem]:hidden ${open ? "text-text-muted" : "text-text-disabled"}`}>
                    <TextSwap>{open ? `${open} open` : "Full"}</TextSwap>
                  </span>
                </button>
              );
            })}
          </div>
        </IndicatorGroup>

        <div role="group" aria-label={`Times on ${fullDate.format(day)}`} className="grid min-h-0 grid-cols-4 content-start gap-1.5 @min-[26rem]:grid-cols-5">
          {starts.map((m, i) => {
            const start = day + m * MIN;
            const yours = booked.some((b) => b.providerId === providerId && b.start === start);
            const open = isOpen(providerId, start);
            const selected = pick === start;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={selected}
                disabled={!open && !yours}
                aria-label={`${clock(start)}${yours ? ", booked for you" : open ? "" : ", taken"}`}
                onClick={(e) => open && pickSlot(start, e.currentTarget)}
                style={{ transitionDelay: reduced ? undefined : `${i * 12}ms` }}
                className={`h-control-sm rounded-control-sm border text-ui-sm tabular-nums transition-[background-color,color,border-color,box-shadow] duration-150 ease-standard focus-ring disabled:cursor-not-allowed ${
                  selected || yours
                    ? "border-brand-line bg-brand-subtle text-brand-text"
                    : open
                      ? "border-transparent bg-surface-hover text-text hover-fine:bg-surface-active"
                      : "border-transparent text-text-disabled"
                }`}
              >
                {clock(start)}
              </button>
            );
          })}
        </div>

        <div className="mt-auto flex min-w-0 items-center gap-3 rounded-panel border border-line-subtle bg-surface-raised p-3 ps-4 [--radius-outer:var(--eased-radius-panel)]">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="truncate text-ui-xs text-text-muted">
              <TextSwap>{pick === null ? "No time picked" : `${longDate.format(pick)} · ${provider.short}`}</TextSwap>
            </p>
            <p className="flex min-w-0 items-baseline text-ui-md font-medium text-text tabular-nums">
              <span ref={target} className={`whitespace-nowrap transition-opacity duration-100 ${pick !== null && !landed ? "opacity-0" : ""}`}>
                {pick === null ? <span className="font-normal text-text-secondary">Pick a time</span> : clock(pick)}
              </span>
              <AnimatePresence initial={false}>
                {pick !== null && landed && (
                  <motion.span
                    key={pick}
                    className="truncate whitespace-pre font-normal text-text-secondary"
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.08 } }}
                    transition={reduced ? reducedFade : fade}
                  >
                    {` – ${clock(pick + visit.minutes * MIN)}`}
                  </motion.span>
                )}
              </AnimatePresence>
            </p>
          </div>
          <Button
            variant={mine ? "secondary" : "primary"}
            className={mine ? "text-success-text" : ""}
            disabled={pick === null}
            aria-disabled={mine || pick === null || undefined}
            focusableWhenDisabled
            loading={status === "booking"}
            onClick={book}
            swapKey={mine ? "booked" : "book"}
          >
            {mine ? (
              <>
                <CheckGlyph reduced={reduced} />
                Booked
              </>
            ) : (
              "Book"
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {flight && (
          <motion.span
            key={flight.key}
            aria-hidden
            className="pointer-events-none absolute z-10 flex items-center justify-center rounded-control-sm border border-brand-line bg-brand-subtle text-ui-sm text-brand-text tabular-nums shadow-raised"
            style={{ left: flight.from.x, top: flight.from.y, width: flight.from.width, height: flight.from.height }}
            initial={{ x: 0, y: 0, scale: 1 }}
            animate={{
              x: flight.to.x - flight.from.x + (flight.to.width - flight.from.width) / 2,
              y: flight.to.y - flight.from.y + (flight.to.height - flight.from.height) / 2,
              scale: [1, 1.06, 1],
            }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
            transition={{ ...smooth, scale: { duration: 0.4, times: [0, 0.4, 1] } }}
            onAnimationComplete={() => setFlight((f) => (f?.key === flight.key ? null : f))}
          >
            {flight.label}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function CheckGlyph({ reduced }: { reduced: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="size-4 shrink-0">
      <motion.path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 0.3, ease: ease.inOut, delay: reduced ? 0 : 0.08 }}
      />
    </svg>
  );
}
