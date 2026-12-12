"use client";

import { AnimatePresence, animate, motion, useMotionValue, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { TextSwap } from "../_primitives/text-swap/text-swap";
import {
  DEMO_PRESS,
  isPoint,
  localRect,
  resolveElement,
  targetKey,
  toClient,
  type DemoPoint,
  type DemoPressDetail,
  type DemoTarget,
} from "../_primitives/demo-core/demo-core";
import { duration, ease, enter, exit, exitFast, reducedFade, smooth, snappy, useSafeReducedMotion } from "../lib/motion";

export type DemoCursorProps = {
  /**
   * Where the cursor goes: an element by ref, a `data-demo` name inside the same stage, or a
   * point in the stage's px. It glides there whenever this changes, and stays on an element
   * as the layout moves. `null` hides the cursor.
   */
  to?: DemoTarget | null;
  /** Where inside an element target the tip lands, as fractions of its box. Default `[0.5, 0.5]`. */
  at?: readonly [number, number];
  /**
   * Hold the button down. The element under the tip depresses (0.97, 0.96 for icons, 0.985
   * past 220px) and gets `data-demo-pressed`; moving while pressed is a drag, in a straight line.
   */
  pressed?: boolean;
  /** Call the target's `click()` on release, so its own handler runs. Default false. */
  click?: boolean;
  /** A pill beside the pointer: a name, or what it is about to do. It swaps in place when it changes. */
  label?: ReactNode;
  /** A drag preview that travels under the pointer while it is set, e.g. a file being dragged. */
  carry?: ReactNode;
  /** Called when the cursor lands on its target. */
  onArrive?: (target: Element | null) => void;
  /** Called as it presses, with the point in the stage's px. */
  onPress?: (point: DemoPoint, target: Element | null) => void;
  className?: string;
};

/** How far a glide bows off the straight line, as a share of its length: a hand, not a ruler. */
const ARC = 0.06;
/** The pointer's own press. The target presses at the Eased press scales; the glyph needs more to read at 20px. */
const GLYPH_PRESS = 0.9;
/** The tip of the arrow in the glyph's own px. */
const TIP = { x: 2.7, y: 2 };

const pressDown = { duration: duration.instant, ease: ease.standard } as const;

/** Whether an `at` lands inside its element's box. */
const inBox = ([x, y]: readonly [number, number]) => x >= 0 && x <= 1 && y >= 0 && y <= 1;

/** The Eased press scale for an element of this size (rule 63); triggers that open a popup press by colour only (rule 64). */
function pressScale(el: Element) {
  if (el.hasAttribute("aria-haspopup")) return 1;
  const box = el.getBoundingClientRect();
  const read = (name: string, fallback: number) => Number.parseFloat(getComputedStyle(el).getPropertyValue(name)) || fallback;
  if (box.width > 220) return read("--eased-press-scale-wide", 0.985);
  if (box.width <= 48 && box.height <= 48) return read("--eased-press-scale-icon", 0.96);
  return read("--eased-press-scale", 0.97);
}

/**
 * A scripted pointer for product demos over live UI. It glides on the smooth spring along a
 * shallow arc to an element (by ref or `data-demo` name) or a point, follows that element
 * through resizes, marks it `data-demo-hover` on arrival, and when pressed depresses it and
 * fires a press a Click Ripple can ring at. Place it inside the positioned element that holds
 * the UI (the stage); it covers the stage and never takes pointer input. Under reduced motion
 * it jumps to each target and nothing scales.
 */
export function DemoCursor({ to, at = [0.5, 0.5], pressed = false, click = false, label, carry, onArrive, onPress, className = "" }: DemoCursorProps) {
  const reduced = useSafeReducedMotion();
  const layer = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [shown, setShown] = useState(false);
  // The element the tip is on, for press and hover, and whether the cursor is on the stage yet.
  const current = useRef<Element | null>(null);
  const placed = useRef(false);
  const latest = useRef({ at, pressed, reduced, onArrive });
  useLayoutEffect(() => {
    latest.current = { at, pressed, reduced, onArrive };
  });

  const key = targetKey(to);
  const [ax, ay] = at;

  useLayoutEffect(() => {
    const frame = layer.current;
    if (!frame || to == null) {
      placed.current = false;
      setShown(false);
      return;
    }
    const scope = frame.parentElement;
    let glide: AnimationPlaybackControls | undefined;
    let dest: DemoPoint | null = null;
    let el: Element | null = null;
    let landed = false;

    const land = () => {
      if (landed) return;
      landed = true;
      // A point outside the box (`at` beyond 0–1) is beside the element, not over it: no hover.
      if (el && !latest.current.pressed && inBox(latest.current.at)) el.setAttribute("data-demo-hover", "");
      latest.current.onArrive?.(el);
    };
    const point = (): DemoPoint | null => {
      if (isPoint(to)) return to;
      el = resolveElement(to, scope);
      if (!el) return null;
      const r = localRect(el, frame);
      return { x: r.x + r.width * ax, y: r.y + r.height * ay };
    };
    const place = (p: DemoPoint) => {
      x.jump(p.x);
      y.jump(p.y);
    };

    const go = (follow: boolean) => {
      const p = point();
      if (!p) return;
      current.current = el;
      // Already heading there (a resize that moved nothing): keep the glide and its velocity.
      if (follow && dest && Math.hypot(p.x - dest.x, p.y - dest.y) < 0.5) return;
      dest = p;
      // First sight, reduced motion, or the layout moving under a resting cursor: be there.
      if (!placed.current || latest.current.reduced || (follow && !glide)) {
        glide?.stop();
        glide = undefined;
        place(p);
        if (!placed.current) {
          placed.current = true;
          setShown(true);
        }
        land();
        return;
      }
      glide?.stop();
      const from = { x: x.get(), y: y.get() };
      const dx = p.x - from.x;
      const dy = p.y - from.y;
      // A drag travels straight; a free move bows a little, like a wrist turning.
      const bow = latest.current.pressed ? 0 : ARC;
      glide = animate(0, 1, {
        ...smooth,
        onUpdate: (t) => {
          const lift = Math.sin(Math.PI * t) * bow;
          x.set(from.x + dx * t - dy * lift);
          y.set(from.y + dy * t + dx * lift);
        },
        onComplete: () => {
          glide = undefined;
          land();
        },
      });
    };

    go(false);
    // An element that mounts a frame late (a lazy chunk, a list mid-transition) is found once it lands.
    const retry = el || isPoint(to) ? 0 : requestAnimationFrame(() => go(false));

    // Stay on the target as the stage or the target resizes (a window resize, text reflow).
    const ro = new ResizeObserver(() => go(true));
    ro.observe(frame);
    if (el) ro.observe(el);
    return () => {
      cancelAnimationFrame(retry);
      ro.disconnect();
      glide?.stop();
      el?.removeAttribute("data-demo-hover");
    };
    // `to` is keyed by `key`, so an inline point does not restart the glide every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ax, ay, x, y]);

  // Press and release: the target depresses on the press-down tween and springs back on snappy.
  useEffect(() => {
    if (!pressed) return;
    const frame = layer.current;
    const el = current.current;
    if (!frame) return;
    const point = { x: x.get(), y: y.get() };
    const detail: DemoPressDetail = toClient(point, frame);
    (el ?? frame.parentElement)?.dispatchEvent(new CustomEvent<DemoPressDetail>(DEMO_PRESS, { bubbles: true, detail }));
    onPress?.(point, el);
    if (!el) return;
    el.removeAttribute("data-demo-hover");
    el.setAttribute("data-demo-pressed", "");
    const scale = reduced ? 1 : pressScale(el);
    const down = scale === 1 ? undefined : animate(el, { scale }, pressDown);
    return () => {
      down?.stop();
      el.removeAttribute("data-demo-pressed");
      if (el.isConnected && current.current === el && inBox(latest.current.at)) el.setAttribute("data-demo-hover", "");
      if (scale !== 1) animate(el, { scale: 1 }, snappy);
      // A release, not an unmount mid-press: `latest` already holds the new props.
      if (click && !latest.current.pressed && el instanceof HTMLElement) el.click();
    };
    // A press reads the callbacks as they are when it happens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pressed]);

  return (
    <div ref={layer} aria-hidden className={`pointer-events-none absolute inset-0 z-2 overflow-hidden ${className}`}>
      <AnimatePresence>
        {shown && (
          <motion.div
            className="absolute top-0 left-0"
            style={{ x, y }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: reduced ? reducedFade : exit }}
            transition={reduced ? reducedFade : enter}
          >
            <AnimatePresence>
              {carry && (
                <Pop key="carry" reduced={reduced} className="absolute top-12 left-2 w-max">
                  {carry}
                </Pop>
              )}
            </AnimatePresence>
            <motion.svg
              viewBox="0 0 24 28"
              width="20"
              height="23"
              className="absolute overflow-visible"
              style={{ left: -TIP.x, top: -TIP.y, transformOrigin: `${TIP.x}px ${TIP.y}px` }}
              animate={{ scale: pressed && !reduced ? GLYPH_PRESS : 1 }}
              transition={pressed ? pressDown : snappy}
            >
              <path
                d="M3.2 2.4v19.7c0 .7.8 1 1.3.5l4.6-4.5 3.1 7.1c.2.5.8.7 1.3.5l2.4-1c.5-.2.7-.8.5-1.3l-3-7h6.4c.7 0 1-.8.5-1.3L4.5 1.9c-.5-.5-1.3-.2-1.3.5Z"
                className="fill-text stroke-surface"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </motion.svg>
            <AnimatePresence>
              {label != null && label !== false && (
                <Pop
                  key="label"
                  reduced={reduced}
                  y={-4}
                  className="absolute top-5 left-3.5 inline-flex h-6 items-center rounded-pill border border-line bg-surface-raised px-2 text-ui-xs font-medium whitespace-nowrap text-text shadow-floating"
                >
                  <TextSwap swapKey={typeof label === "string" || typeof label === "number" ? label : undefined}>{label}</TextSwap>
                </Pop>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** What travels with the pointer (the label, a drag preview): in from 0.97 on snappy from its top-left, out faster. */
function Pop({ reduced, y = 0, className, children }: { reduced: boolean; y?: number; className: string; children: ReactNode }) {
  return (
    <motion.span
      className={className}
      style={{ transformOrigin: "0 0" }}
      initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduced ? { opacity: 0, transition: reducedFade } : { opacity: 0, scale: 0.98, y: y / 2, transition: exitFast }}
      transition={reduced ? reducedFade : { ...snappy, opacity: enter }}
    >
      {children}
    </motion.span>
  );
}
