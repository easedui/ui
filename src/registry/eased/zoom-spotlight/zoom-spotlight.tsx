"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { localRect, resolveElement, targetKey, type DemoTarget } from "../_primitives/demo-core/demo-core";
import { duration, ease, exit, reducedFade, smooth, useSafeReducedMotion } from "../lib/motion";

export type ZoomSpotlightProps = {
  /** Zoom onto the target and dim the rest. Turning it off springs back to the whole view. */
  active: boolean;
  /** The region to bring into focus: an element by ref, or a `data-demo` name inside the children. */
  target?: DemoTarget | null;
  /** The most it zooms. It zooms less when the target would not fit. Default 1.6. */
  scale?: number;
  /** Space between the target and the edge of the lit area, in px. Default 8. */
  padding?: number;
  /** Dim everything outside the target. Default true. */
  dim?: boolean;
  /** Classes for the frame: give it a size (`flex-1 min-h-0`, `h-96`); it clips what the zoom pushes out. */
  className?: string;
  children: ReactNode;
};

/** The lit area keeps this much of the frame around it when it zooms, so it never touches an edge. */
const FILL = 0.86;

type Fit = { scale: number; x: number; y: number; hole: string | null };
const IDENTITY: Fit = { scale: 1, x: 0, y: 0, hole: null };

/** A rounded rectangle cut out of the frame, as an even-odd clip path in the content's px. */
function cutout(w: number, h: number, r: { x: number; y: number; width: number; height: number }, radius: number) {
  const k = Math.min(radius, r.width / 2, r.height / 2);
  const [x0, y0, x1, y1] = [r.x, r.y, r.x + r.width, r.y + r.height];
  return `path(evenodd, "M0 0H${w}V${h}H0Z M${x0 + k} ${y0}H${x1 - k}A${k} ${k} 0 0 1 ${x1} ${y0 + k}V${y1 - k}A${k} ${k} 0 0 1 ${x1 - k} ${y1}H${x0 + k}A${k} ${k} 0 0 1 ${x0} ${y1 - k}V${y0 + k}A${k} ${k} 0 0 1 ${x0 + k} ${y0}Z")`;
}

/** Zoom that centres the target, never past `max`, and never so far off-centre that an edge of the content shows. */
function fit(content: HTMLElement, el: Element, max: number, padding: number, zoom: boolean): Fit {
  const w = content.offsetWidth;
  const h = content.offsetHeight;
  const box = localRect(el, content);
  const lit = { x: box.x - padding, y: box.y - padding, width: box.width + padding * 2, height: box.height + padding * 2 };
  // Concentric with the target's own corner (rule 4, inverted: the hole is the outer shape).
  const radius = (Number.parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0) + padding;
  const hole = cutout(w, h, lit, radius);
  if (!zoom) return { scale: 1, x: 0, y: 0, hole };
  const scale = Math.max(1, Math.min(max, (w * FILL) / lit.width, (h * FILL) / lit.height));
  const clamp = (v: number, size: number) => Math.min(0, Math.max(size - size * scale, v));
  return {
    scale,
    x: clamp(w / 2 - scale * (lit.x + lit.width / 2), w),
    y: clamp(h / 2 - scale * (lit.y + lit.height / 2), h),
    hole,
  };
}

/**
 * Zooms a region of live UI into focus, like a screen recording that pushes in: the view
 * scales and pans on the smooth spring until the target sits centred, the rest dims behind a
 * cutout that hugs the target's corners, and turning it off springs back to the whole view.
 * It follows the target through resizes. Under reduced motion it never zooms; the dim fades
 * in and out.
 */
export function ZoomSpotlight({ active, target, scale: max = 1.6, padding = 8, dim = true, className = "", children }: ZoomSpotlightProps) {
  const reduced = useSafeReducedMotion();
  const content = useRef<HTMLDivElement>(null);
  const scale = useMotionValue(1);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // The cutout outlives `active`, so the dim fades out around the same hole it faded in with.
  const [hole, setHole] = useState<string | null>(null);
  const key = targetKey(target);

  useLayoutEffect(() => {
    const el = content.current;
    if (!el) return;
    const found = active ? resolveElement(target, el) : null;
    const settle = (next: Fit) => {
      if (next.hole) setHole(next.hole);
      const zoom = reduced ? IDENTITY : next;
      for (const [value, to] of [
        [scale, zoom.scale],
        [x, zoom.x],
        [y, zoom.y],
      ] as const) {
        if (reduced) value.jump(to);
        else animate(value, to, smooth);
      }
    };
    settle(found ? fit(el, found, max, padding, !reduced) : IDENTITY);
    // Active with nothing to light: drop the old cutout, so the dim never frames a stale spot.
    if (active && !found) setHole(null);
    if (!found) return;
    // A resize mid-zoom retargets the same spring, so the push-in never jumps.
    const ro = new ResizeObserver(() => settle(fit(el, found, max, padding, !reduced)));
    ro.observe(el);
    ro.observe(found);
    return () => ro.disconnect();
    // `target` is keyed by `key`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, key, max, padding, reduced, scale, x, y]);

  const lit = active && dim && hole !== null;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div ref={content} className="relative h-full w-full" style={{ scale, x, y, transformOrigin: "0 0" }}>
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-1 bg-scrim"
          style={{ clipPath: hole ?? undefined }}
          initial={false}
          animate={{ opacity: lit ? 1 : 0 }}
          transition={reduced ? reducedFade : lit ? { duration: duration.slow, ease: ease.enter } : exit}
        />
      </motion.div>
    </div>
  );
}
