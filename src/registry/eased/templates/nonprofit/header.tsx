"use client";

import { Dialog } from "@base-ui/react/dialog";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Indicator, IndicatorGroup } from "../../_primitives/indicator/indicator";
import { Button } from "../../button/button";
import { enter, reducedFade, smooth, stagger, useSafeReducedMotion } from "../../lib/motion";
import { BaseLink, useHref } from "../_shared/base";
import { AppealBar, appealWith, target, useAppealTime } from "./appeal";
import { appeal, brand, nav } from "./content";
import { amountOf, useAddedGift } from "./gift";
import { yearly } from "./giving";
import { COLUMN, Mark, Wordmark } from "./kit";

/**
 * The top bar, and the template's navigation device: the campaign is the bar. Its bottom edge is
 * the appeal's progress, a thin bar that fills to what is raised, with a sun-coloured stretch for
 * the gift being chosen in the hero (or the one chosen earlier in the visit). Beside the pages
 * it reads the families funded and the days left, worked out on the client from the closing day
 * in content.ts, so it is never stale and reads "Appeal closed" once the day has passed.
 *
 * It stays at the top while you read up the page and folds away as you read down, leaving only
 * the bar, so the appeal is on screen the whole way. The pages sit in one panel at the right
 * beside Donate; a chip marks the page you are on, with a sea dot,
 * and glides to the link under a resting mouse (after 120ms, mouse only) or keyboard focus, then
 * back. Below lg the pages fold into a menu that fills the screen with the sea, its water risen
 * to the appeal's level. `current` is the page's own path, passed by the page so the header
 * needs no router.
 */
export function Header({ current = "" }: { current?: string }) {
  const to = useHref();
  const layer = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const away = useAway(bar, open);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia(WIDE);
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 inline-flex min-h-11 -translate-y-24 items-center rounded-control bg-surface-raised px-4 text-ui font-medium text-text shadow-floating transition-transform duration-(--eased-duration-standard) ease-enter focus-visible:translate-y-0 reduced:transition-none"
      >
        {nav.skip}
      </a>
      <header
        ref={bar}
        data-away={away || undefined}
        className="sticky top-0 z-30 bg-bg transition-transform duration-(--eased-duration-slow) ease-standard data-away:-translate-y-[calc(100%-var(--nf-bar))] reduced:transition-none"
      >
        <div className={`${COLUMN} flex h-16 items-center gap-pad-sm sm:gap-pad-md`}>
          <BaseLink href="/" aria-label={nav.home} className="focus-ring -ms-1 flex min-h-11 items-center rounded-control-xs px-1 text-text">
            <Wordmark className="max-[359px]:[&>span:last-child]:sr-only" />
          </BaseLink>
          <Readout className="max-[359px]:hidden max-lg:ms-auto lg:ms-pad-lg lg:items-start lg:text-left" />
          <Nav path={current} className="ms-auto max-lg:hidden" />
          <div className="flex items-center gap-1.5 max-[359px]:ms-auto">
            <Button variant="primary" size="md" nativeButton={false} render={<a href={to(nav.donate.href)} />} hitArea>
              {nav.donate.label}
            </Button>
            <Dialog.Trigger render={<Button variant="ghost" size="md" hitArea edge="end" className="text-text lg:hidden" />}>{nav.menu}</Dialog.Trigger>
          </div>
        </div>
        <Progress />
      </header>
      {/* Outside the header, whose transform would otherwise pin the menu to it. */}
      <div ref={layer} />
      <Menu path={current} container={layer} onNavigate={() => setOpen(false)} />
    </Dialog.Root>
  );
}

/** Wide enough for the pages in the bar: the menu closes when the window grows past it. */
const WIDE = "(min-width: 64rem)";

/**
 * Away while reading down the page, back on any move up, at the top, with the menu open or with
 * focus inside it. Small moves (under 6px) are ignored, so a trackpad's jitter doesn't flicker it.
 */
function useAway(ref: RefObject<HTMLElement | null>, open: boolean) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const height = ref.current?.offsetHeight ?? 68;
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > height * 2 && !ref.current?.contains(document.activeElement));
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref]);
  return away && !open;
}

/** The appeal's numbers, at the bar's end: the families funded of the target, and the days left. */
function Readout({ className = "" }: { className?: string }) {
  const { before } = appealWith(0);
  const time = useAppealTime();
  return (
    <p className={`flex min-w-0 flex-col items-end text-right leading-tight sm:flex-row sm:items-baseline sm:gap-2 ${className}`}>
      <span className="text-ui-sm whitespace-nowrap text-text">
        <span className="font-medium tabular-nums">{before}</span>
        <span className="text-text-muted">
          {" "}
          {appeal.of(appeal.target)}
          <span className="max-md:hidden"> {appeal.families}</span>
        </span>
      </span>
      <span className={`text-ui-xs whitespace-nowrap sm:text-ui-sm ${time.closed ? "text-text" : "text-text-muted"}`}>
        <span aria-hidden className="max-sm:hidden">· </span>
        {time.text}
      </span>
    </p>
  );
}

/** The bar itself: the appeal's progress, named, with the gift being chosen in the sun. */
function Progress() {
  const added = useAddedGift();
  const time = useAppealTime();
  const { before } = appealWith(0);
  return (
    <div
      role="progressbar"
      aria-label={appeal.name}
      aria-valuemin={0}
      aria-valuemax={target}
      aria-valuenow={appeal.raised}
      aria-valuetext={appeal.spoken(before, appeal.target, time.text)}
    >
      {/* Ink, not the sea, so the bar stays a line of its own over the hero's sea band. A closed appeal takes no more gifts. */}
      <AppealBar added={added && !time.closed ? yearly(amountOf(added), added.frequency) : 0} className="h-(--nf-bar)" raisedClassName="bg-text" />
    </div>
  );
}

const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

/** How long a resting mouse waits on a link before the level glides to it. */
const INTENT = 120;

/**
 * The pages. The level rests under the page you are in, glides to a link under a resting mouse
 * or keyboard focus, and fades out at rest on a page outside the list (the home page, legal).
 */
function Nav({ path, className = "" }: { path: string; className?: string }) {
  const to = useHref();
  const current = nav.links.findIndex((link) => within(path, link.href));
  const [pointed, setPointed] = useState<number | null>(null);
  const timer = useRef(0);
  const at = pointed ?? current;
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const point = (i: number | null, delay = 0) => {
    window.clearTimeout(timer.current);
    if (delay) timer.current = window.setTimeout(() => setPointed(i), delay);
    else setPointed(i);
  };
  return (
    <nav aria-label={nav.label} className={className}>
      <IndicatorGroup>
        <ul className="flex items-center rounded-panel border border-line-subtle bg-surface p-1" onPointerLeave={(e) => e.pointerType === "mouse" && point(null)}>
          {nav.links.map((link, i) => (
            <li key={link.href}>
              <a
                href={to(link.href)}
                aria-current={i === current ? "page" : undefined}
                onPointerEnter={(e) => e.pointerType === "mouse" && point(i, INTENT)}
                onFocus={() => point(i)}
                onBlur={() => point(null)}
                className={`relative flex h-9 items-center rounded-control-sm px-3.5 text-ui font-medium transition-colors duration-(--eased-duration-fast) ease-standard focus-ring ${
                  i === current ? "text-text" : "text-text-secondary hover-fine:text-text"
                }`}
              >
                {at === i && <Indicator name="level" className="inset-0 rounded-control-sm bg-surface-active" />}
                <span className="relative">{link.label}</span>
                {i === current && <span aria-hidden className="relative ms-1.5 size-1.5 rounded-full bg-(--nf-sea)" />}
              </a>
            </li>
          ))}
        </ul>
      </IndicatorGroup>
    </nav>
  );
}

/**
 * Below lg, the menu fills the screen with the sea: the pages set large, one to a line, rising
 * 80ms apart, with a sun dot after the page you are on; the appeal at the foot with its bar and
 * Donate. Behind it all, deeper water rises to the appeal's level as the menu opens. A modal:
 * focus stays inside, the page under it does not scroll, and Escape, Close or choosing a page
 * closes it, focus back on the button that opened it. Reduced motion fades it.
 */
function Menu({ path, container, onNavigate }: { path: string; container: RefObject<HTMLDivElement | null>; onNavigate: () => void }) {
  const to = useHref();
  const reduced = useSafeReducedMotion();
  const added = useAddedGift();
  const time = useAppealTime();
  const { before, raised } = appealWith(0);
  const rise = (i: number) => (reduced ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: reducedFade } : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { ...enter, duration: 0.4, delay: 0.05 + i * stagger.line } });
  return (
    <Dialog.Portal container={container}>
      <Dialog.Popup
        data-nf-sea=""
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg text-text opacity-100 transition-opacity duration-(--eased-duration-standard) ease-enter data-ending-style:opacity-0 data-ending-style:duration-(--eased-duration-fast) data-ending-style:ease-standard data-starting-style:opacity-0 reduced:duration-(--eased-duration-instant)"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-full"
          initial={{ y: reduced ? `${(1 - raised) * 100}%` : "100%" }}
          animate={{ y: `${(1 - raised) * 100}%` }}
          transition={reduced ? { duration: 0 } : { ...smooth, delay: 0.1 }}
        >
          <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="block h-6 w-full text-(--nf-sea-deep)">
            <path d="M0 12c50-12 100 12 150 0s100-12 150 0 75 6 100 0v12H0Z" fill="currentColor" />
          </svg>
          <div className="h-full bg-(--nf-sea-deep)" />
        </motion.div>
        <div className={`${COLUMN} flex h-16 shrink-0 items-center justify-between`}>
          <Dialog.Title className="flex items-center gap-1.5 text-ui-lg font-semibold tracking-[-0.03em]">
            <Mark className="size-6" />
            {brand.name}
          </Dialog.Title>
          <Dialog.Close render={<Button variant="ghost" size="md" hitArea edge="end" className="text-text" />}>{nav.close}</Dialog.Close>
        </div>
        <nav aria-label={nav.menu} className={`${COLUMN} flex flex-1 flex-col justify-center py-pad-lg`}>
          <ul className="flex flex-col">
            {[...nav.links, nav.contact].map((link, i) => (
              <motion.li key={link.href} {...rise(i)}>
                <a
                  href={to(link.href)}
                  aria-current={within(path, link.href) ? "page" : undefined}
                  onClick={onNavigate}
                  className="group focus-ring inline-flex min-h-14 items-center gap-3 rounded-control-sm font-display text-display-5xl font-semibold tracking-display text-text"
                >
                  {link.label}
                  <span aria-hidden className="hidden size-3 rounded-full bg-(--nf-sun) group-aria-[current=page]:inline-block" />
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
        <motion.div {...rise(nav.links.length + 1)} className={`${COLUMN} flex shrink-0 flex-col gap-pad-base pb-pad-lg`}>
          <div className="flex flex-col gap-2">
            <p className="flex flex-wrap items-baseline justify-between gap-x-pad-base text-ui text-text-secondary">
              <span className="font-medium text-text">{appeal.name}</span>
              <span>{time.text}</span>
            </p>
            <p className="text-ui-md text-text">
              <span className="font-semibold tabular-nums">{before}</span> {appeal.of(appeal.target)} {appeal.families}
            </p>
            <AppealBar added={added && !time.closed ? yearly(amountOf(added), added.frequency) : 0} className="h-3 rounded-pill" trackClassName="bg-surface-sunken" raisedClassName="bg-text" />
          </div>
          <Button variant="primary" size="lg" nativeButton={false} render={<a href={to(nav.donate.href)} onClick={onNavigate} />} className="h-12!">
            {nav.donate.label}
          </Button>
        </motion.div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}
