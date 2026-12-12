"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { DEMO_PRESS, localPoint, type DemoPoint, type DemoPressDetail } from "../_primitives/demo-core/demo-core";
import { duration, ease, reducedFade, smooth, useSafeReducedMotion } from "../lib/motion";

export type ClickRippleProps = {
  /**
   * Which presses ring: a real pointer press anywhere on the parent, a Demo Cursor's press on
   * or inside it, or both. Default "both".
   */
  trigger?: "pointer" | "demo" | "both";
  /** The ring's colour is `currentColor`; set it with a text class. Default `text-brand-text`. */
  className?: string;
};

type Ring = DemoPoint & { id: number };

/** More than this many presses in flight and the oldest gives way, so a burst of clicks stays light. */
const MAX_RINGS = 4;
/** The ring's full width in px: wider than a 44px hit target (rule 66), so it clears the control it pressed. */
const RING = 56;

/**
 * A press ring for clicks you want seen: in product demos, recordings and tutorials. It rings
 * out from the exact press point: a soft disc marks the press and a 1.5px ring grows on the
 * smooth spring as it fades. Mount it inside any positioned element; it listens to that
 * element and draws over it without taking input. Under reduced motion the ring shows at
 * full size and fades, without growing.
 */
export function ClickRipple({ trigger = "both", className = "text-brand-text" }: ClickRippleProps) {
  const reduced = useSafeReducedMotion();
  const layer = useRef<HTMLSpanElement>(null);
  const [rings, setRings] = useState<Ring[]>([]);
  const next = useRef(0);

  useEffect(() => {
    const frame = layer.current;
    const host = frame?.parentElement;
    if (!frame || !host) return;
    const ring = (clientX: number, clientY: number) => {
      const id = ++next.current;
      setRings((all) => [...all.slice(1 - MAX_RINGS), { id, ...localPoint(clientX, clientY, frame) }]);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.button === 0) ring(e.clientX, e.clientY);
    };
    const onDemo = (e: Event) => {
      const { clientX, clientY } = (e as CustomEvent<DemoPressDetail>).detail;
      ring(clientX, clientY);
    };
    if (trigger !== "demo") host.addEventListener("pointerdown", onPointer);
    if (trigger !== "pointer") host.addEventListener(DEMO_PRESS, onDemo);
    return () => {
      host.removeEventListener("pointerdown", onPointer);
      host.removeEventListener(DEMO_PRESS, onDemo);
    };
  }, [trigger]);

  const done = (id: number) => setRings((all) => all.filter((r) => r.id !== id));

  return (
    <span ref={layer} aria-hidden className={`pointer-events-none absolute inset-0 z-2 ${className}`}>
      {rings.map((r) => (
        <span key={r.id} className="absolute size-0" style={{ left: r.x, top: r.y }}>
          {/* The press: a soft disc under the tip, gone before the ring has spread. */}
          <motion.span
            className="absolute -top-3 -left-3 size-6 rounded-pill bg-current"
            initial={{ opacity: 0.18, scale: reduced ? 1 : 0.6 }}
            animate={{ opacity: 0, scale: 1 }}
            transition={reduced ? { ...reducedFade, delay: duration.slow } : { opacity: { duration: duration.slow, ease: ease.exit }, scale: smooth }}
          />
          {/* The ring: grows on smooth with no overshoot and fades on its own clock, holding its
              colour before it goes (ease-in). A surface-coloured halo under the stroke keeps it
              legible over a filled button too. Sized inline, so a parent's `[&_svg]:size-4`
              (Button's icon rule) cannot shrink it. */}
          <motion.svg
            viewBox="0 0 56 56"
            className="absolute overflow-visible"
            style={{ width: RING, height: RING, left: -RING / 2, top: -RING / 2 }}
            initial={{ opacity: 1, scale: reduced ? 1 : 0.3 }}
            animate={{ opacity: 0, scale: 1 }}
            transition={reduced ? { ...reducedFade, delay: duration.slow } : { scale: smooth, opacity: { duration: duration.sheet, ease: ease.exit } }}
            onAnimationComplete={() => done(r.id)}
          >
            <circle cx="28" cy="28" r="27" fill="none" className="stroke-surface" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
            <circle cx="28" cy="28" r="27" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </motion.svg>
        </span>
      ))}
    </span>
  );
}
