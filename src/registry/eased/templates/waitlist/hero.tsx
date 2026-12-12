"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { NumberRoll } from "../../number-roll/number-roll";
import { ShimmerText } from "../../shimmer-text/shimmer-text";
import { TextSwap } from "../../text-swap/text-swap";
import { EmailCapture } from "../_shared/email-capture";
import { demoSubmit, type SubmitHandler } from "../_shared/send";
import { capture, hero, joined, press } from "./content";
import { FieldArt, MotionToggle } from "./field";
import { COLUMN, formatCount, formatPlace, LABEL } from "./kit";
import { creditFrom, useLine } from "./line";
import { Referral } from "./referral";
import { Week } from "./week";

/**
 * The first screen, and the template's signature: the ask set as large as the canvas allows
 * over the week, the count of people waiting ticking up above the form, and the product, a
 * week Wendle planned, beside it from lg and under it below. Join and the count rolls to your
 * place while your bar in the week rises, the form gives way to one line of thanks and your
 * referral link rises in under it; copy the link and, a beat later, your place rolls up ten
 * and your bar rises again. Nothing leaves the page unless you pass `onSubmit`.
 */
export function Hero({ onSubmit = demoSubmit }: { onSubmit?: SubmitHandler<string> }) {
  const line = useLine();
  const [pending, setPending] = useState(false);
  // Joined on this visit: the form shows its own thanks. Joined before (a reload, another
  // page): the thanks stands in its place from the start, and takes no focus.
  const [here, setHere] = useState(false);

  const join: SubmitHandler<string> = async (email) => {
    setPending(true);
    try {
      await onSubmit(email);
      setHere(true);
      line.join();
    } finally {
      setPending(false);
    }
  };

  return (
    <section aria-labelledby="hero-title" data-wl-field="" className="relative isolate flex min-h-dvh flex-col overflow-hidden text-text">
      <FieldArt step={line.place === null ? 0 : line.credited ? 2 : 1} />
      <div
        className={`${COLUMN} relative flex flex-1 flex-col items-center justify-center gap-pad-lg pt-[calc(var(--wl-header)+2rem)] pb-pad-xl text-center lg:gap-pad-base lg:pt-[calc(var(--wl-header)+1rem)] lg:pb-pad-base [@media(max-height:700px)]:gap-pad-sm [@media(max-height:700px)]:pt-[calc(var(--wl-header)+0.5rem)]`}
      >
        <p className={`wl-rise ${LABEL} rounded-full border border-line bg-surface px-3 py-1 text-text`}>{hero.label}</p>
        {/* Below 380px the floor drops with the width, so the ask stays on one line. */}
        <h1
          id="hero-title"
          className="wl-rise font-display text-[clamp(min(4.5rem,19vw),min(14vw,21svh),11.5rem)] leading-[0.92] font-semibold tracking-[-0.045em] text-balance [--i:1]"
        >
          {hero.title}
        </h1>
        <p className="wl-rise max-w-xl text-ui-md text-pretty text-text-secondary [--i:2] sm:text-ui-lg lg:max-w-5xl [@media(max-height:700px)]:text-ui">{hero.lead}</p>
        {/* From lg the product sits on the left and the count and form beside it, the whole of it
            inside the first screen with the press lines; below lg the product follows the form,
            so the form and its answer stay in the first screen on phones. */}
        <div className="grid w-full max-w-6xl gap-pad-base sm:gap-pad-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-group-lg">
          <div className="flex min-w-0 flex-col items-center lg:order-last lg:items-start lg:text-left">
            <div data-wl-restore="" className="wl-rise flex w-full max-w-lg flex-col items-center gap-pad-base [--i:3] lg:items-start">
              <Count pending={pending} />
              {/* One box for the form and what follows it, as tall as its tallest state (the stacked
                  form with an error on phones, the credited link): nothing outside it ever moves. */}
              <div id="join" className="flex h-60 w-full flex-col gap-pad-base sm:h-40">
                <div data-wl-paper="" className="w-full text-left text-text">
                  {line.place !== null && !here ? (
                    <p className={`${CAPSULE} flex items-center`}>
                      <Joined />
                    </p>
                  ) : (
                    <EmailCapture {...capture} sent={<Joined spoken />} onSubmit={join} size="lg" className={`${CAPSULE} max-sm:flex-col max-sm:items-stretch`} />
                  )}
                </div>
                <Next />
              </div>
            </div>
          </div>
          <Week className="wl-rise h-[22rem] [--i:4] sm:h-[24rem] lg:h-[min(21rem,40svh)]" />
        </div>
      </div>
      <Proof />
    </section>
  );
}

/** The form's paper capsule: its radius is the controls' plus its padding, so the corners nest. */
const CAPSULE = "w-full rounded-[calc(var(--eased-radius-control)+--spacing(1.5))] bg-surface p-1.5 shadow-floating";

/**
 * The count above the form, in the serif: people waiting, ticking up on its own; then, from
 * the moment you join, your place. The digits are hidden from screen readers, which get the
 * count as plain text that is never live (the place is read once, by the thanks). Below sm,
 * and in the column beside the product from lg, the caption sits under the number on one
 * line, so the block never changes height.
 */
function Count({ pending }: { pending: boolean }) {
  const { waiting, place, live } = useLine();
  const caption = place !== null ? `${hero.yours} · ${hero.behind(Math.max(0, waiting - place))}` : hero.waiting;
  return (
    <div className="flex flex-col items-center gap-1 sm:flex-row sm:items-baseline sm:gap-x-3 lg:flex-col lg:items-start lg:gap-1">
      {/* A tall line for the digits' feathered mask, pulled back so the block keeps its height. */}
      <NumberRoll
        value={place ?? waiting}
        formatter={place !== null ? formatPlace : formatCount}
        animated={live}
        aria-hidden
        className="-my-[0.15em] font-serif text-display-6xl leading-[1.3] font-normal tracking-display tabular-nums"
      />
      <span aria-hidden className="text-ui whitespace-nowrap text-text-secondary sm:text-ui-md">
        {pending ? <ShimmerText className="text-text-secondary">{hero.saving}</ShimmerText> : live ? <TextSwap>{caption}</TextSwap> : caption}
      </span>
      <span className="sr-only">{place !== null ? `${hero.yours}: ${formatPlace(place)}` : `${formatCount(waiting)} ${hero.waiting}`}</span>
    </div>
  );
}

/** The thanks in the form's place. Said with the place when it arrives (it takes focus then); shown only when it was already there. */
function Joined({ spoken = false }: { spoken?: boolean }) {
  const { place } = useLine();
  const said: ReactNode = spoken && place !== null ? <span className="sr-only">{joined.spoken(formatPlace(place))}</span> : null;
  return (
    <span className="inline-flex min-h-control-lg items-center gap-2 px-2.5">
      <svg viewBox="0 0 16 16" fill="none" className="size-4 shrink-0 text-brand-text" aria-hidden>
        <path d="M3.25 8.5 6.5 11.75 12.75 4.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span aria-hidden={spoken || undefined}>{joined.shown}</span>
      {said}
    </span>
  );
}

/** Under the form: the promise before you join, your link after. The link waits for the place to finish rolling before it rises in. */
function Next() {
  const { place, credited, credit, live } = useLine();
  const reduced = useSafeReducedMotion();
  const after = place === null ? 1 : creditFrom(place);
  return (
    <div className="grid w-full min-w-0 text-left *:col-start-1 *:row-start-1">
      <AnimatePresence initial={false}>
        {place === null ? (
          <motion.p key="promise" className="justify-self-center text-ui text-text-muted lg:justify-self-start" exit={{ opacity: 0, transition: exitFast }}>
            {hero.promise}
          </motion.p>
        ) : (
          <motion.div
            key="referral"
            className="min-w-0"
            initial={!live ? false : reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? reducedFade : { ...enter, duration: 0.4, delay: 0.45 }}
          >
            <Referral credited={credited} onCredit={credit} moved={place - after} creditedPlace={formatPlace(after)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The press lines along the foot of the field, with the motion switch at the end; padded clear of a docked bar. */
function Proof() {
  return (
    <div className={`${COLUMN} relative flex flex-col gap-pad-md pb-20 sm:flex-row sm:items-end sm:justify-between`}>
      <span aria-hidden className="absolute inset-x-4 top-0 h-px bg-line sm:inset-x-6 xl:inset-x-10" />
      <figure className="wl-rise flex flex-col gap-in pt-pad-md [--i:4]">
        <figcaption className={LABEL}>{press.label}</figcaption>
        <ul className="grid gap-x-pad-lg gap-y-pad-sm sm:grid-cols-3">
          {press.lines.map((l, i) => (
            <li key={l.source} className="flex max-w-64 flex-col gap-1 text-left">
              <q className="text-ui text-pretty text-text-secondary">{l.quote}</q>
              <span className={`text-ui-md text-text ${SOURCE[i]}`}>{l.source}</span>
            </li>
          ))}
        </ul>
      </figure>
      <MotionToggle className="-ms-3 self-start sm:ms-0 sm:-me-3 sm:self-end" />
    </div>
  );
}

/** Each invented publication gets its own set of the name, so they read as three mastheads. */
const SOURCE = ["font-serif italic", "font-mono text-ui-sm uppercase tracking-caps", "font-semibold tracking-[-0.03em]"];
