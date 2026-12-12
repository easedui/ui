"use client";

import { TextSwap } from "../../text-swap/text-swap";
import { BaseLink } from "../_shared/base";
import { nav } from "./content";
import { COLUMN, formatPlace, Wordmark } from "./kit";
import { useLine } from "./line";

/** The pages the top bar marks as current. */
export type Current = "/" | "/press" | "/thanks";

/**
 * The top bar: the name (home), the press kit and Your place, which shows your place once you
 * have one. The current page is underlined by one bar and marked `aria-current`. Over the
 * colour field (home and the referral page) it sits on the field in white; elsewhere on paper.
 */
export function Header({ current, overField = false }: { current?: Current; overField?: boolean }) {
  const { place, live } = useLine();
  const action = place === null ? nav.join : nav.place;
  return (
    <header
      data-wl-field={overField ? "" : undefined}
      className={`z-20 text-text ${overField ? "absolute inset-x-0 top-0 bg-transparent" : "relative border-b border-line-subtle"}`}
    >
      <a
        href="#main"
        className="focus-ring sr-only rounded-control bg-surface-raised px-3 py-2 text-ui focus:not-sr-only focus:absolute focus:top-3 focus:left-4"
      >
        {nav.skip}
      </a>
      <nav aria-label={nav.label} className={`${COLUMN} flex h-(--wl-header) items-center justify-between gap-pad-sm`}>
        <BaseLink href="/" aria-label={nav.home} aria-current={current === "/" ? "page" : undefined} className={`${ITEM} -ms-2 h-11 px-2 text-ui-md`}>
          <Wordmark />
          <Bar on={current === "/"} />
        </BaseLink>
        <div className="flex items-center gap-1 sm:gap-2">
          <BaseLink href={nav.press.href} aria-current={current === "/press" ? "page" : undefined} className={`${ITEM} h-11 px-2 text-ui text-text-secondary hover-fine:text-text`}>
            {nav.press.label}
            <Bar on={current === "/press"} />
          </BaseLink>
          <BaseLink
            href={action.href}
            aria-current={current === "/thanks" && place !== null ? "page" : undefined}
            data-wl-restore=""
            className={`${ITEM} hit-area h-control-md bg-surface-hover px-3 font-medium text-ui hover-fine:bg-surface-active`}
          >
            {live ? <TextSwap aria-hidden>{place === null ? action.label : formatPlace(place)}</TextSwap> : <span aria-hidden>{place === null ? action.label : formatPlace(place)}</span>}
            <span className="sr-only">{place === null ? action.label : `${nav.place.label}, ${formatPlace(place)}`}</span>
            <Bar on={current === "/thanks" && place !== null} className="-bottom-1.5 inset-x-3" />
          </BaseLink>
        </div>
      </nav>
    </header>
  );
}

/** The items: the links 44px tall, the action 36px with a 44px target; the name is pulled out by its padding so its mark, not its box, sits on the column's edge. */
const ITEM =
  "focus-ring relative inline-flex items-center rounded-control whitespace-nowrap transition-colors duration-(--eased-duration-fast) ease-standard";

/** The current page's bar, under the item's text. */
function Bar({ on, className = "inset-x-2 bottom-1" }: { on: boolean; className?: string }) {
  return on ? <span aria-hidden className={`absolute h-0.5 rounded-full bg-text ${className}`} /> : null;
}
