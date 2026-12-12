"use client";

import { Dialog } from "@base-ui/react/dialog";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Indicator, IndicatorGroup } from "../../_primitives/indicator/indicator";
import { Button } from "../../button/button";
import { enter, exit, reducedFade, smooth, stagger, useSafeReducedMotion } from "../../lib/motion";
import { brand, nav } from "./content";
import { ArrowLink, COLUMN, Tiles, useHref } from "./kit";

const LINK = "relative focus-ring rounded-control-xs text-text transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:text-text-secondary";

/**
 * The masthead: one quiet line (when the studio can start; its pages written as a list, comma
 * after comma; and the way in), then the name set in the heavy sans as wide as the page. It
 * scrolls away with the page, and as it goes a small bar docks at the top of the screen: the
 * tiles, the same list and the way in, on a raised card, so the pages and the brief are never
 * more than a click away. It leaves again when the masthead comes back.
 *
 * The studio's vermilion tile, the full stop of its name, marks the page you are on: it sits
 * under the word and slides along the list after the pointer and keyboard focus, then back.
 * Every page past the home page takes the `compact` masthead: one row, the wordmark small as
 * the home link. Below md the list folds into a menu that fills the screen.
 *
 * `current` is the page's own path, passed by the page so the header needs no router; the home
 * page passes none.
 */
export function Header({ compact = false, current = "" }: { compact?: boolean; current?: string }) {
  const to = useHref();
  const ref = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const docked = useDocked(ref);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia(WIDE);
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <header ref={ref} className={`${COLUMN} pt-pad-base`}>
        {compact ? (
          <div className="flex min-h-control-md items-center justify-between gap-x-pad-lg text-ui">
            <a href={to("/")} aria-label={`${brand.name} home`} className="focus-ring block rounded-control-xs">
              <Wordmark className="h-7 w-auto sm:h-8" />
            </a>
            <div className="flex items-center gap-x-pad-lg">
              <Nav path={current} className="max-md:hidden" />
              <ArrowLink href={nav.action.href} className="max-sm:hidden">
                {nav.action.label}
              </ArrowLink>
              <MenuButton />
            </div>
          </div>
        ) : (
          <>
            <div className="flex min-h-control-md items-center justify-between gap-x-pad-lg text-ui">
              <p className="flex items-center gap-2 text-text-secondary max-md:hidden">
                <span aria-hidden className="size-2 rounded-[2px] bg-(--tessera-tile)" />
                {nav.availability}
              </p>
              <Nav path={current} className="max-md:hidden" />
              <ArrowLink href={nav.action.href}>{nav.action.label}</ArrowLink>
              <MenuButton />
            </div>
            <a href={to("/")} aria-label={`${brand.name} home`} className="focus-ring mt-pad-md block rounded-control-sm sm:mt-pad-lg">
              <Wordmark />
            </a>
          </>
        )}
        <Dock shown={docked} path={current} />
        {/* Portalled here so the menu stays inside the page's palette. */}
        <div ref={layer} />
        <Menu path={current} container={layer} onNavigate={() => setOpen(false)} />
      </header>
    </Dialog.Root>
  );
}

/** Wide enough for the list: the menu closes when the window grows past it. */
const WIDE = "(min-width: 48rem)";

/** Docked once the masthead is well off the screen; false on the server and before the first measure. */
function useDocked(ref: RefObject<HTMLElement | null>) {
  const [docked, setDocked] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The root reaches 160px above the screen, so the card waits until the page's own heading
    // has scrolled clear of where it docks.
    const io = new IntersectionObserver(([entry]) => setDocked(!entry.isIntersecting && entry.boundingClientRect.top < 0), { rootMargin: "160px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return docked;
}

const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

/**
 * The pages, written as one list, comma after comma. The tile rests under the page you are in,
 * follows the pointer and keyboard focus, and fades out at rest on a page outside the list.
 * Each list has its own tile, so the masthead's and the dock's never trade places.
 */
function Nav({ path, label = "Main", className = "" }: { path: string; label?: string; className?: string }) {
  const to = useHref();
  const current = nav.links.findIndex((link) => within(path, link.href));
  const [hovered, setHovered] = useState<number | null>(null);
  const [rest, setRest] = useState(Math.max(current, 0));
  const at = hovered ?? (current >= 0 ? current : rest);
  const point = (i: number | null) => {
    setHovered(i);
    if (i !== null) setRest(i);
  };
  return (
    <nav aria-label={label} className={className}>
      <IndicatorGroup>
        <ul className="flex flex-wrap items-center" onPointerLeave={() => point(null)}>
          {nav.links.map((link, i) => (
            <li key={link.label} className="whitespace-pre">
              <a
                href={to(link.href)}
                aria-current={i === current ? "page" : undefined}
                onPointerEnter={() => point(i)}
                onFocus={() => point(i)}
                onBlur={() => point(null)}
                className={LINK}
              >
                {link.label}
                {at === i && (
                  <Indicator
                    name="tile"
                    className="inset-x-0 -bottom-2 mx-auto size-1.5 rounded-[1.5px] bg-(--tessera-tile)"
                    initial={false}
                    animate={{ opacity: hovered !== null || current >= 0 ? 1 : 0 }}
                  />
                )}
              </a>
              {i < nav.links.length - 1 && <span className="text-text-muted">, </span>}
            </li>
          ))}
        </ul>
      </IndicatorGroup>
    </nav>
  );
}

/**
 * The dock: a raised card at the top of the screen while the masthead is away. It comes down
 * 12px from 0.97 on the smooth spring and goes back up half as far, faster; reduced motion
 * fades it. It is a second, labelled navigation, reachable by keyboard after the page's content
 * above it, and it leaves the tab order when it goes.
 */
function Dock({ shown, path }: { shown: boolean; path: string }) {
  const to = useHref();
  const reduced = useSafeReducedMotion();
  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: reduced ? reducedFade : { ...smooth, opacity: enter } }}
          exit={reduced ? { opacity: 0, transition: reducedFade } : { opacity: 0, y: -6, scale: 0.985, transition: exit }}
          className="fixed inset-x-0 top-3 z-40 mx-auto flex h-12 w-fit max-w-[calc(100%-16px)] origin-top items-center gap-pad-base rounded-panel border border-line bg-surface-raised ps-3.5 pe-1.5 text-ui shadow-floating"
        >
          <a href={to("/")} aria-label={`${brand.name} home`} className="focus-ring hit-area flex items-center gap-2 rounded-control-xs font-medium text-text">
            <Tiles className="size-4" />
            <span className="max-sm:hidden">{brand.wordmark.name}</span>
          </a>
          <span aria-hidden className="h-4 w-px bg-line max-md:hidden" />
          <Nav path={path} label="Pages" className="max-md:hidden" />
          <div className="flex items-center gap-1">
            <MenuButton />
            <Button variant="primary" size="md" nativeButton={false} render={<a href={to(nav.action.href)} />} className="ms-pad-xs">
              {nav.action.label}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MenuButton() {
  return (
    <Dialog.Trigger render={<Button variant="ghost" size="md" hitArea={false} className="md:hidden" />}>
      {nav.menu}
    </Dialog.Trigger>
  );
}

/**
 * Below md, the menu fills the screen with the page's own canvas: the pages set large, one to a
 * line, rising in 80ms apart, with the tile after the page you are on like the full stop of the
 * name; the availability and the way in at the foot. A modal: focus stays inside, the page
 * under it does not scroll, and Escape, Close or choosing a page closes it, focus back on the
 * button that opened it. Reduced motion fades it in and out.
 */
function Menu({ path, container, onNavigate }: { path: string; container: RefObject<HTMLDivElement | null>; onNavigate: () => void }) {
  const to = useHref();
  const reduced = useSafeReducedMotion();
  return (
    <Dialog.Portal container={container}>
      <Dialog.Popup className="fixed inset-0 z-50 flex flex-col bg-[color-mix(in_oklab,var(--eased-bg),var(--tessera-ink)_3%)] text-text opacity-100 transition-opacity duration-(--eased-duration-standard) ease-enter data-ending-style:opacity-0 data-ending-style:duration-(--eased-duration-fast) data-ending-style:ease-standard data-starting-style:opacity-0 reduced:duration-(--eased-duration-instant)">
        <div className={`${COLUMN} flex min-h-control-md items-center justify-between pt-pad-base text-ui`}>
          <Dialog.Title className="flex items-center gap-2 font-medium">
            <Tiles className="size-4" />
            {brand.wordmark.name}
          </Dialog.Title>
          <Dialog.Close render={<Button variant="ghost" size="md" hitArea={false} edge="end" />}>{nav.close}</Dialog.Close>
        </div>
        <nav aria-label={nav.menu} className={`${COLUMN} flex flex-1 flex-col justify-center`}>
          <ul className="flex flex-col">
            {nav.links.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduced ? reducedFade : { ...enter, duration: 0.4, delay: 0.05 + i * stagger.line }}
              >
                <a
                  href={to(link.href)}
                  aria-current={within(path, link.href) ? "page" : undefined}
                  onClick={onNavigate}
                  className="group focus-ring inline-flex items-baseline rounded-control-sm py-1 font-display text-display-5xl font-semibold tracking-display text-text transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:text-text-secondary"
                >
                  {link.label}
                  <span aria-hidden className="ms-1 hidden size-3 rounded-[2px] bg-(--tessera-tile) group-aria-[current=page]:inline-block" />
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduced ? reducedFade : { ...enter, delay: 0.05 + nav.links.length * stagger.line }}
          className={`${COLUMN} flex flex-col gap-pad-base pb-pad-lg`}
        >
          <p className="flex items-center gap-2 text-ui text-text-secondary">
            <span aria-hidden className="size-2 rounded-[2px] bg-(--tessera-tile)" />
            {nav.availability}
          </p>
          <Button variant="primary" size="lg" nativeButton={false} render={<a href={to(nav.action.href)} onClick={onNavigate} />}>
            {nav.action.label}
          </Button>
        </motion.div>
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

/**
 * The name, edge to edge, in the sans at 800 with tight tracking, mixed case, and a vermilion
 * tile for a full stop. It is the logo, so it is set heavier than any heading may be (rule 43 is
 * for headings). SVG text whose viewBox is measured to the text's own box, so it spans
 * the column exactly at any width once the font has loaded; an estimate holds the height until.
 */
function Wordmark({ className = "block w-full" }: { className?: string }) {
  const ref = useRef<SVGTextElement>(null);
  const [box, setBox] = useState({ x: 0, y: -84, w: 760, h: 104 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const b = el.getBBox();
      if (b.width) setBox({ x: b.x, y: b.y + b.height * 0.2, w: b.width, h: b.height * 0.72 });
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  // The tile sits on the baseline after the text, a gap's width beyond it.
  const tile = 17;
  return (
    <svg
      viewBox={`${box.x} ${box.y} ${box.w + tile * 1.6} ${box.h}`}
      className={`overflow-visible text-text ${className}`}
      role="img"
      aria-label={`${brand.wordmark.name} ${brand.wordmark.trade}`}
    >
      <text ref={ref} x="0" y="0" fill="currentColor" fontSize="112" fontWeight="800" letterSpacing="-6.5" className="font-display" aria-hidden>
        {brand.wordmark.name} {brand.wordmark.trade}
      </text>
      <rect x={box.x + box.w + tile * 0.6} y={-tile} width={tile} height={tile} rx="2" fill="var(--tessera-tile)" />
    </svg>
  );
}
