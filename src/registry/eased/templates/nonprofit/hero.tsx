"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { Button } from "../../button/button";
import { NumberRoll } from "../../number-roll/number-roll";
import { Segmented } from "../../segmented/segmented";
import { Slider } from "../../slider/slider";
import { TextSwap } from "../../text-swap/text-swap";
import { BaseLink } from "../_shared/base";
import { AppealBar, appealWith, useAppealTime } from "./appeal";
import { Jar, Station } from "./art";
import { appeal, formatMoney, frequencies, giving, hero, locale, money, spend } from "./content";
import { useDemo } from "./demo";
import { amountOf, setShownGift, stepped, useGift, type Gift } from "./gift";
import { countOf, jarFills, largestRemainder, nounOf, parseAmount, remainderFor, sumOf, unitsFor, yearly } from "./giving";
import { COLUMN, LABEL, LINK } from "./kit";

/**
 * The first screen, and the template's signature: choose a gift and see what it does. On a
 * full-bleed band of the sea, the amount set as large as the column allows and what it gives on
 * the left, over twenty drawn jars, one per family, that fill as the amount moves (the last one
 * part-way with what is left over), and two lines on the appeal and the share that reaches a
 * home. On the right, a paper card does the sum in rows: what you give (typed, with one-off or
 * monthly), the slider and four amounts, the unit cost, the months, the remainder, what families
 * get, and Donate. The appeal's bar at the card's foot and along the header grows by the gift.
 *
 * A beat after the jars come into view it plays one example by itself (demo.ts), yields the
 * moment someone acts, and can be played again. Only a person's own choices are kept (gift.tsx),
 * and they follow them to the donate page.
 */
export function Hero() {
  const { gift: saved, chosen, live, choose } = useGift();
  const jars = useRef<HTMLDivElement>(null);
  const demo = useDemo(jars, !chosen);
  const [dragging, setDragging] = useState(false);
  const gift = demo.gift ?? saved;
  const jump = !live || dragging || demo.tweening;

  // The header's appeal bar adds whatever the hero shows; it adds nothing once the hero is gone.
  useEffect(() => setShownGift(gift), [gift]);
  useEffect(() => () => setShownGift(null), []);

  /** A person's own change: the example stops first, so nothing of it sticks. A gift chosen here goes to the appeal. */
  const { stop } = demo;
  const act = useCallback(
    (patch: Partial<Gift>) => {
      stop();
      choose({ ...patch, project: null });
    },
    [stop, choose],
  );
  const time = useAppealTime();

  return (
    <section aria-labelledby="hero-title" data-nf-sea="" className="bg-bg text-text" {...demo.yieldOn}>
      <div
        className={`${COLUMN} grid gap-x-group-lg gap-y-pad-md pt-pad-md pb-pad-lg [grid-template-areas:'copy'_'card'_'trust'] sm:pt-pad-xl lg:min-h-[min(calc(100svh-var(--nf-header)),56rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-y-pad-lg lg:py-pad-xl lg:[grid-template-areas:'copy_card'_'trust_card']`}
      >
        <div className="flex min-w-0 flex-col gap-pad-sm [grid-area:copy] lg:self-end">
          <p className={`nf-rise ${LABEL}`}>{time.closed ? appeal.general : appeal.name}</p>
          <Headline gift={gift} jump={jump} />
          <p className="nf-rise max-w-xl text-ui-md text-pretty text-text-secondary [--i:2] max-sm:hidden sm:text-ui-lg">{hero.lead}</p>
          <div ref={jars} className="nf-rise mt-pad-sm flex flex-col gap-pad-xs [--i:3]">
            <Jars gift={gift} jump={jump} />
            <div className="flex min-h-11 items-center justify-between gap-in">
              <Caption gift={gift} />
              {/* On phones the card's Donate is below the first screen, so one sits here too. */}
              <Button variant="primary" size="md" nativeButton={false} render={<BaseLink href="/donate" onClick={() => choose({ project: null })} />} className="h-11! sm:hidden">
                <TextSwap>{hero.donate(formatMoney(amountOf(gift)), hero.per[gift.frequency])}</TextSwap>
              </Button>
              <DemoControl demo={demo} />
            </div>
          </div>
        </div>
        <div data-nf-paper="" className="nf-rise rounded-surface bg-bg p-pad-base text-text shadow-overlay [--i:2] [grid-area:card] sm:p-pad-md">
          <Card gift={gift} jump={jump} closed={time.closed} act={act} onDrag={setDragging} />
        </div>
        <Trust />
      </div>
      <Spoken gift={saved} chosen={chosen} playing={demo.playing} />
    </section>
  );
}

/* ---------- The headline ---------------------------------------------------------------- */

/**
 * The amount, as large as the column allows, and what it gives. The visible figures roll and are
 * hidden from screen readers; the h1 carries the same sentence as plain text.
 */
function Headline({ gift, jump }: { gift: Gift; jump: boolean }) {
  const amount = amountOf(gift);
  const f = gift.frequency;
  const n = unitsFor(amount, f, giving.unit);
  const left = giving.unit.cost - remainderFor(amount, f, giving.unit);
  const what = f === "monthly" ? hero.what.monthly : hero.what.once;
  const spoken = n > 0 ? hero.spoken(formatMoney(amount), hero.per[f], countOf(n, giving.unit), what) : hero.spokenToward(formatMoney(amount), formatMoney(left), hero.per[f]);
  return (
    <h1 id="hero-title" className="flex flex-col gap-pad-xs">
      <span className="sr-only">{spoken}</span>
      <span aria-hidden data-nf-restore="" className="nf-rise flex items-baseline gap-x-3 [--i:1]">
        <NumberRoll
          value={amount}
          format={money}
          locale={locale}
          animated={!jump}
          aria-hidden
          className="-my-[0.08em] min-w-[3ch] font-display text-[clamp(4.25rem,min(11vw,17svh),10rem)] leading-[1.08] font-bold tracking-[-0.055em] tabular-nums"
        />
        <span className="font-display text-display-2xl font-semibold tracking-display whitespace-nowrap text-text-secondary sm:text-display-4xl">
          {/* A no-break space for one-off, so the line keeps its height when "a month" swaps in. */}
          <TextSwap>{hero.per[f] || " "}</TextSwap>
        </span>
      </span>
      <span
        aria-hidden
        data-nf-restore=""
        className="nf-rise max-w-[22ch] font-display text-[clamp(1.6rem,min(3.4vw,6svh),3.25rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance [--i:2]"
      >
        {n > 0 ? (
          <>
            {hero.gives}{" "}
            <span className="whitespace-nowrap text-(--nf-sun)">
              <NumberRoll value={n} animated={!jump} locale={locale} aria-hidden className="tabular-nums" /> <TextSwap>{nounOf(n, giving.unit)}</TextSwap>
            </span>{" "}
            {what}
          </>
        ) : (
          hero.toward(formatMoney(left), f === "monthly")
        )}
      </span>
    </h1>
  );
}

/* ---------- The jars -------------------------------------------------------------------- */

/** Twenty jars in two rows of ten, one per family, filled by the gift. */
function Jars({ gift, jump }: { gift: Gift; jump: boolean }) {
  const fills = jarFills(amountOf(gift), gift.frequency, giving.unit, giving.jars);
  return (
    <div role="img" aria-label={hero.jarsLabel} data-nf-restore="" className="grid grid-cols-10 gap-x-[2%] gap-y-2 sm:gap-y-3">
      {fills.map((fill, i) => (
        <Jar key={i} fill={fill} instant={jump} />
      ))}
    </div>
  );
}

/** What a jar means, or how many more families the gift reaches past the twentieth. From sm; phones have Donate there. */
function Caption({ gift }: { gift: Gift }) {
  const beyond = unitsFor(amountOf(gift), gift.frequency, giving.unit) - giving.jars;
  return <p className="min-w-0 text-ui-sm text-text-secondary max-sm:hidden">{beyond > 0 ? <TextSwap swapKey="beyond">{hero.more(beyond.toLocaleString(locale))}</TextSwap> : hero.jarsCaption}</p>;
}

/** Play, stop and play again: one button whose label swaps, anchored to the caption row's end. */
function DemoControl({ demo }: { demo: ReturnType<typeof useDemo> }) {
  const label = demo.playing ? hero.stop : demo.played ? hero.replay : hero.play;
  return (
    <Button
      variant="ghost"
      size="md"
      edge="end"
      hitArea
      data-nf-demo=""
      swapKey={label}
      onClick={demo.playing ? demo.stop : demo.play}
      className="text-text hover-fine:not-data-disabled:text-text"
    >
      {demo.playing ? <StopIcon /> : <PlayIcon />}
      {label}
    </Button>
  );
}

/* ---------- Trust ----------------------------------------------------------------------- */

/** The share of spending that reaches a home, worked out from the same lines as the split. */
const shares = largestRemainder(spend.lines.map((l) => l.amount));
const reach = spend.lines.reduce((sum, l, i) => sum + (spend.reach.includes(l.id) ? shares[i] : 0), 0);

/** Two lines under the jars: the share that reaches a home, and the follow-up visits. */
function Trust() {
  return (
    <ul className="nf-rise grid gap-pad-md [--i:4] [grid-area:trust] sm:grid-cols-2 lg:self-start">
      <li className="flex items-start gap-in">
        <Station id="fitted" className="size-11 shrink-0" />
        <span className="flex flex-col items-start">
          <span className="text-ui-md font-medium text-text">{hero.trust.visits}</span>
          <BaseLink href={hero.trust.visitsLink.href} className={`inline-flex min-h-11 items-center text-ui sm:min-h-0 ${LINK}`}>
            {hero.trust.visitsLink.label}
          </BaseLink>
        </span>
      </li>
      <li className="flex items-start gap-in">
        <Station id="glass" className="size-11 shrink-0" />
        <span className="flex flex-col items-start">
          <span className="text-ui-md font-medium text-text">{hero.trust.reach(reach)}</span>
          <BaseLink href={hero.trust.reachLink.href} className={`inline-flex min-h-11 items-center text-ui sm:min-h-0 ${LINK}`}>
            {hero.trust.reachLink.label}
          </BaseLink>
        </span>
      </li>
    </ul>
  );
}

/* ---------- The card -------------------------------------------------------------------- */

/**
 * The sum, in the order it is worked: what you give (typed, one-off or monthly), the slider and
 * the amounts, then the sum itself and what is left over, then what families get, the two ways
 * on, and the appeal with the gift in it (or, once it has closed, where gifts go instead). Every
 * change here is the person's own (`act`); a slider, amount or frequency change clears a typed
 * amount and its error. On touch the slider takes a sideways drag or a tap, and lets a swipe up
 * or down scroll the page (`useTouchSlide`).
 */
function Card({ gift, jump, closed, act, onDrag }: { gift: Gift; jump: boolean; closed: boolean; act: (p: Partial<Gift>) => void; onDrag: (d: boolean) => void }) {
  const f = gift.frequency;
  const range = f === "monthly" ? giving.monthly : giving.once;
  const amount = amountOf(gift);
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const clear = () => {
    setText(null);
    setError(null);
  };
  const set = (n: number) => {
    clear();
    act(f === "monthly" ? { monthly: n } : { once: n });
  };
  const typed = (value: string) => {
    setText(value);
    const n = parseAmount(value);
    if (value.trim() === "") return setError(null);
    if (n === null || n < giving.typed.min) return setError(hero.otherInvalid(formatMoney(giving.typed.min)));
    if (n > giving.typed.max) return setError(hero.otherTooMuch(formatMoney(giving.typed.max)));
    setError(null);
    act(f === "monthly" ? { monthly: n } : { once: n });
  };
  const slide = useRef<HTMLDivElement>(null);
  useTouchSlide(slide, range, set, onDrag);
  const n = unitsFor(amount, f, giving.unit);

  return (
    <div className="flex flex-col gap-pad-sm">
      <div className="flex flex-col gap-1">
        <div className="flex min-h-16 items-stretch gap-pad-xs rounded-control border border-line-strong bg-surface p-1.5 ps-pad-sm focus-within:border-text-muted has-aria-invalid:border-danger">
          <label className="flex min-w-0 flex-1 flex-col justify-center">
            <span className="text-ui-sm text-text-secondary">{hero.card.give}</span>
            <span className="flex items-baseline gap-0.5 text-display-2xl font-semibold tracking-display text-text">
              <span aria-hidden>£</span>
              <input
                inputMode="numeric"
                aria-label={hero.other}
                value={text ?? String(amount)}
                onChange={(e) => typed(e.target.value)}
                onBlur={() => !error && setText(null)}
                aria-invalid={error ? true : undefined}
                aria-describedby="hero-give-help"
                data-nf-restore=""
                className="w-full min-w-0 bg-transparent tabular-nums outline-none"
              />
            </span>
          </label>
          <Segmented
            options={frequencies}
            value={f}
            onValueChange={(v) => {
              clear();
              act({ frequency: v });
            }}
            size="md"
            aria-label={hero.frequencyLabel}
            className="self-center max-sm:h-12 max-sm:[&>button]:min-h-11 max-[359px]:[&>button]:px-2"
          />
        </div>
        <p id="hero-give-help" aria-live="polite" className={`text-ui-sm ${error ? "text-danger-text" : "sr-only"}`}>
          {error}
        </p>
      </div>
      <div ref={slide} onPointerDown={(e) => e.pointerType === "mouse" && onDrag(true)} onPointerUp={() => onDrag(false)} onLostPointerCapture={() => onDrag(false)}>
        <Slider
          value={Math.min(range.max, Math.max(range.min, stepped(amount, f)))}
          onValueChange={set}
          onValueCommitted={() => onDrag(false)}
          min={range.min}
          max={range.max}
          step={range.step}
          largeStep={range.step * 5}
          format={money}
          locale={locale}
          aria-label={hero.sliderLabel[f]}
          className="[&_.touch-none]:h-11 [&_.touch-none]:cursor-pointer [&_.touch-none]:touch-pan-y [&_.touch-none>div]:h-2"
        />
      </div>
      <div role="group" aria-label={hero.presetsLabel} className="grid grid-cols-4 gap-1.5">
        {/* Keyed by slot, not value: flipping frequency changes each slot's amount in place. */}
        {range.presets.map((p, i) => (
          <Button
            key={i}
            variant="secondary"
            size="md"
            aria-pressed={p === amount}
            onClick={() => set(p)}
            className="tabular-nums max-sm:h-11 aria-pressed:bg-text aria-pressed:text-bg hover-fine:aria-pressed:bg-text"
          >
            {formatMoney(p)}
          </Button>
        ))}
      </div>
      <Sum gift={gift} />
      <div className="flex items-center justify-between gap-pad-base rounded-control border border-line-subtle bg-surface-sunken px-pad-sm py-2.5">
        <span className="text-ui-sm text-text-secondary">{hero.card.get}</span>
        <span className="text-display-xl font-semibold tracking-display text-text">
          <NumberRoll value={n} animated={!jump} locale={locale} className="tabular-nums" /> <TextSwap>{nounOf(n, giving.unit)}</TextSwap>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-pad-xs max-[359px]:grid-cols-1">
        <Button variant="secondary" size="lg" nativeButton={false} render={<BaseLink href={hero.card.where.href} />} className="max-sm:h-11">
          {hero.card.where.label}
        </Button>
        <Button variant="primary" size="lg" nativeButton={false} render={<BaseLink href="/donate" onClick={() => act({})} />} className="min-w-0 max-sm:h-11 max-sm:px-2">
          <TextSwap>{hero.donate(formatMoney(amount), hero.per[f])}</TextSwap>
        </Button>
      </div>
      {closed ? <p className="border-t border-line-subtle pt-pad-sm text-ui-sm text-pretty text-text-secondary">{appeal.after}</p> : <Reached gift={gift} jump={jump} />}
    </div>
  );
}

/**
 * The sum, plainly: "£45 ÷ £15 = 3 families", or "£10 × 12 = £120 ÷ £15 = 8 families", and under
 * it what is left over toward the next family, when anything is. The second line keeps its height
 * when empty, so nothing under it moves.
 */
function Sum({ gift }: { gift: Gift }) {
  const f = gift.frequency;
  const amount = amountOf(gift);
  const { yearly: year, units, rest } = sumOf(amount, f, giving.unit);
  const perYear = f === "monthly" ? formatMoney(year) : null;
  const cost = formatMoney(giving.unit.cost);
  const under = units === 0;
  const line = under ? hero.card.sumUnder(formatMoney(amount), perYear, cost) : hero.card.sum(formatMoney(amount), perYear, cost, countOf(units, giving.unit));
  return (
    <div className="flex flex-col gap-0.5 px-1 text-ui-sm">
      <p className="font-medium text-text tabular-nums">
        <TextSwap swapKey={line}>{line}</TextSwap>
      </p>
      <p className={`text-text-secondary ${rest > 0 && !under ? "" : "invisible"}`} aria-hidden={rest > 0 && !under ? undefined : true}>
        {hero.card.left(formatMoney(rest))}
      </p>
    </div>
  );
}

/** The appeal with the gift in it: families funded with it, and the bar. */
function Reached({ gift, jump }: { gift: Gift; jump: boolean }) {
  const added = yearly(amountOf(gift), gift.frequency);
  const { before, after } = appealWith(added);
  return (
    <div className="flex flex-col gap-2 border-t border-line-subtle pt-pad-sm">
      <p className="flex flex-wrap items-baseline justify-between gap-x-pad-base gap-y-1 text-ui-sm text-text-secondary">
        <span>
          <span className="font-medium text-text tabular-nums">{before}</span> {appeal.of(appeal.target)} {appeal.families}
        </span>
        <span className="flex items-baseline gap-1.5">
          <span aria-hidden className="size-2.5 self-center rounded-[3px] bg-(--nf-sun)" />
          {hero.withGift}
          <NumberRoll value={after} animated={!jump} locale={locale} className="font-medium text-text tabular-nums" />
        </span>
      </p>
      <AppealBar added={added} instant={jump} className="h-2.5 rounded-pill" trackClassName="bg-surface-sunken inset-shadow-well" />
    </div>
  );
}

/**
 * What screen readers hear after a person's own change, once it settles: the sentence, said
 * politely half a second after the last change. The example is never announced.
 */
function Spoken({ gift, chosen, playing }: { gift: Gift; chosen: boolean; playing: boolean }) {
  const [said, setSaid] = useState("");
  const amount = amountOf(gift);
  const f = gift.frequency;
  useEffect(() => {
    if (!chosen || playing) return;
    const n = unitsFor(amount, f, giving.unit);
    const left = formatMoney(giving.unit.cost - remainderFor(amount, f, giving.unit));
    const text = n > 0 ? hero.spoken(formatMoney(amount), hero.per[f], countOf(n, giving.unit), f === "monthly" ? hero.what.monthly : hero.what.once) : hero.spokenToward(formatMoney(amount), left, hero.per[f]);
    const timer = window.setTimeout(() => setSaid(text), 500);
    return () => window.clearTimeout(timer);
  }, [amount, f, chosen, playing]);
  return (
    <p aria-live="polite" className="sr-only">
      {said}
    </p>
  );
}

/* ---------- Touch ----------------------------------------------------------------------- */

/** Movement before a touch counts as a drag or a scroll. */
const SLOP = 8;

/**
 * The slider on touch. A finger that moves sideways first drags it; one that moves up or down
 * first scrolls the page and leaves the value alone; a tap sets the value under it. The slider's
 * own touch handling is kept out (it would move the value on the first contact, before the
 * gesture is known); mouse, pen and keys go to it as usual.
 */
function useTouchSlide(ref: RefObject<HTMLDivElement | null>, range: { min: number; max: number; step: number }, set: (n: number) => void, onDrag: (d: boolean) => void) {
  const latest = useRef({ range, set, onDrag });
  useEffect(() => {
    latest.current = { range, set, onDrag };
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let start: { x: number; y: number } | null = null;
    let mode: "pending" | "drag" | "scroll" = "pending";
    const valueAt = (x: number) => {
      const control = el.querySelector(".touch-none");
      if (!control) return null;
      const box = control.getBoundingClientRect();
      const { min, max, step } = latest.current.range;
      const t = Math.min(1, Math.max(0, (x - box.left) / box.width));
      return Math.min(max, min + Math.round((t * (max - min)) / step) * step);
    };
    const apply = (x: number) => {
      const v = valueAt(x);
      if (v !== null) latest.current.set(v);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") e.stopPropagation();
    };
    const onStart = (e: TouchEvent) => {
      e.stopPropagation();
      const t = e.touches[0];
      start = t ? { x: t.clientX, y: t.clientY } : null;
      mode = "pending";
    };
    const onMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!start || !t || mode === "scroll") return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (mode === "pending") {
        if (Math.abs(dy) > SLOP && Math.abs(dy) >= Math.abs(dx)) mode = "scroll";
        else if (Math.abs(dx) > SLOP) {
          mode = "drag";
          latest.current.onDrag(true);
        }
      }
      if (mode === "drag") apply(t.clientX);
    };
    const onEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (start && t && mode === "pending" && e.type === "touchend") apply(t.clientX);
      if (mode === "drag") latest.current.onDrag(false);
      start = null;
    };
    el.addEventListener("pointerdown", onPointer, { capture: true });
    el.addEventListener("touchstart", onStart, { capture: true, passive: true });
    el.addEventListener("touchmove", onMove, { passive: true });
    el.addEventListener("touchend", onEnd);
    el.addEventListener("touchcancel", onEnd);
    return () => {
      el.removeEventListener("pointerdown", onPointer, { capture: true });
      el.removeEventListener("touchstart", onStart, { capture: true });
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("touchcancel", onEnd);
    };
  }, [ref]);
}

/* ---------- Icons ----------------------------------------------------------------------- */

/** Shifted right about 10% of its width, so it sits optically centred (rule 57). */
function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="currentColor" aria-hidden>
      <path d="M5.5 3.6v8.8a.75.75 0 0 0 1.14.64l7-4.4a.75.75 0 0 0 0-1.28l-7-4.4a.75.75 0 0 0-1.14.64Z" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="currentColor" aria-hidden>
      <rect x="4" y="4" width="8" height="8" rx="1.5" />
    </svg>
  );
}
