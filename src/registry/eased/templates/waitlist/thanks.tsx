"use client";

import { useState, useSyncExternalStore } from "react";
import { useCopy } from "../../_primitives/copy/copy";
import { Button } from "../../button/button";
import { NumberRoll } from "../../number-roll/number-roll";
import { queue, thanks } from "./content";
import { FieldArt, MotionToggle } from "./field";
import { BaseLink } from "../_shared/base";
import { COLUMN, formatPlace, LABEL, Reveal, TITLE } from "./kit";
import { creditFrom, useLine } from "./line";
import { Referral } from "./referral";

/**
 * The referral page: your place set as large as the field allows, your link beside it, ready
 * messages to copy, and who moved furthest this week. It opens on `?place=` when the welcome
 * email links here with one, on the place you took on the home page when there is none, and on
 * the sample place otherwise, so it works reached directly.
 */
export function Thanks() {
  const line = useLine();
  const asked = useAskedPlace();
  // A place from the link or the sample keeps its credit here; the one you took keeps it in the line.
  const [localCredited, setLocalCredited] = useState(false);
  const mine = asked === null && line.place !== null;
  const start = asked ?? line.place ?? queue.samplePlace;
  const credited = mine ? line.credited : localCredited;
  const place = mine ? start : credited ? creditFrom(start) : start;
  const after = creditFrom(place);
  const sample = asked === null && line.place === null;

  return (
    <>
      <section aria-labelledby="page-title" data-wl-field="" className="relative isolate overflow-hidden text-text">
        <FieldArt step={credited ? 2 : 1} blur={false} />
        <div className={`${COLUMN} relative grid gap-pad-xl pt-[calc(var(--wl-header)+3rem)] pb-group lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:pt-[calc(var(--wl-header)+5rem)]`}>
          <div className="flex min-w-0 flex-col gap-pad-base">
            <p className={`wl-rise ${LABEL}`}>{thanks.label}</p>
            <h1 data-wl-restore="" id="page-title" className="wl-rise font-display text-display-4xl font-semibold tracking-display [--i:1] sm:text-display-5xl">
              {sample ? thanks.sampleTitle : thanks.title}
            </h1>
            <p data-wl-restore="" className="wl-rise [--i:2]">
              {/* A tall line for the digits' feathered mask, pulled back to the display's 0.95. */}
              <NumberRoll
                value={place}
                formatter={formatPlace}
                animated={line.live}
                aria-hidden
                className="-my-[0.175em] font-serif text-[clamp(5rem,17vw,13rem)] leading-[1.3] font-normal tracking-[-0.03em] tabular-nums"
              />
              <span className="sr-only">
                {thanks.placeLabel}: {formatPlace(place)}
              </span>
            </p>
            <p data-wl-restore="" className="wl-rise max-w-lg text-ui-md text-pretty text-text-secondary [--i:3] sm:text-ui-lg">
              {sample ? (
                <>
                  {thanks.sampleLead}{" "}
                  <BaseLink href={thanks.sampleAction.href} className="focus-ring inline-flex min-h-11 items-center rounded-control-xs font-medium text-text underline underline-offset-4 sm:min-h-0">
                    {thanks.sampleAction.label}
                  </BaseLink>
                </>
              ) : (
                thanks.lead
              )}
            </p>
          </div>
          <div data-wl-restore="" className="wl-rise flex w-full max-w-md min-w-0 flex-col gap-pad-md [--i:4] lg:justify-self-end">
            <Referral
              credited={credited}
              onCredit={mine ? line.credit : () => setLocalCredited(true)}
              moved={place - after}
              creditedPlace={formatPlace(after)}
            />
            <MotionToggle className="-ms-3 self-start lg:ms-0 lg:-me-3 lg:self-end" />
          </div>
        </div>
      </section>
      <div className={`${COLUMN} grid gap-group py-section lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-group-lg`}>
        <Share />
        <Board credited={credited} moved={credited ? (mine ? queue.credit : start - creditFrom(start)) : 0} />
      </div>
    </>
  );
}

const subscribeNever = () => () => {};

/** `?place=2483` once hydrated: one to seven digits, above zero; anything else is no place. */
function useAskedPlace() {
  const search = useSyncExternalStore(subscribeNever, () => window.location.search, () => "");
  const raw = new URLSearchParams(search).get("place") ?? "";
  const n = /^\d{1,7}$/.test(raw) ? Number(raw) : 0;
  return n > 0 ? n : null;
}

/** Ready messages, each a button that copies it. Nothing opens another site. */
function Share() {
  const [said, setSaid] = useState("");
  return (
    <Reveal className="flex flex-col gap-pad-md">
      <h2 className={`${TITLE} lg:text-display-4xl`}>{thanks.shareLabel}</h2>
      <ul className="flex flex-col divide-y divide-line-subtle border-y border-line-subtle">
        {thanks.shares.map((s) => (
          <ShareRow key={s.id} title={s.title} message={s.message} onCopied={() => setSaid(thanks.sharedNote(s.title))} />
        ))}
      </ul>
      <p role="status" className="sr-only">
        {said}
      </p>
    </Reveal>
  );
}

function ShareRow({ title, message, onCopied }: { title: string; message: string; onCopied: () => void }) {
  const { copied, copy } = useCopy(message, { onCopy: onCopied });
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-pad-md gap-y-1 py-pad-base">
      <h3 className="text-ui-md font-medium text-text">{title}</h3>
      <Button size="sm" hitArea aria-label={thanks.copy(title)} onClick={() => void copy()} className="row-span-2 min-w-[4.75rem]">
        {copied ? thanks.copied : thanks.copyShort}
      </Button>
      <p className="line-clamp-2 text-ui text-pretty whitespace-pre-line text-text-muted">{message}</p>
    </li>
  );
}

/** This week's leaderboard as a table, with your row under it: one friend once the credit applies, and the places it gave. */
function Board({ credited, moved }: { credited: boolean; moved: number }) {
  const { board } = thanks;
  const cell = "py-in pe-pad-sm text-ui-md tabular-nums";
  return (
    <Reveal index={1} className="flex flex-col gap-pad-md">
      <h2 className={`${TITLE} lg:text-display-4xl`}>{board.title}</h2>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{board.caption}</caption>
        <thead>
          <tr className="border-b border-line text-ui-sm text-text-muted">
            <th scope="col" className="w-10 py-in font-normal">
              <span className="sr-only">{board.columns.rank}</span>
            </th>
            <th scope="col" className="py-in font-normal">
              {board.columns.name}
            </th>
            <th scope="col" className="py-in text-right font-normal">
              {board.columns.friends}
            </th>
            <th scope="col" className="py-in text-right font-normal">
              {board.columns.moved}
            </th>
          </tr>
        </thead>
        <tbody>
          {board.rows.map((r, i) => (
            <tr key={r.name} className="border-b border-line-subtle">
              <td className={`${cell} font-mono text-ui-sm text-text-muted`}>{i + 1}</td>
              <th scope="row" className={`${cell} font-normal text-text`}>
                {r.name}
              </th>
              <td className={`${cell} text-right text-text-secondary`}>{r.friends}</td>
              <td className={`${cell} pe-0 text-right text-text`}>+{r.moved}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-brand-subtle">
            <td className={cell} />
            <th scope="row" className={`${cell} font-medium text-text`}>
              {board.you}
            </th>
            <td className={`${cell} text-right text-text`}>
              <NumberRoll value={credited ? 1 : 0} />
            </td>
            <td className={`${cell} pe-2 text-right text-text`}>
              <NumberRoll value={moved} formatter={(v) => `+${v}`} />
            </td>
          </tr>
        </tfoot>
      </table>
    </Reveal>
  );
}
