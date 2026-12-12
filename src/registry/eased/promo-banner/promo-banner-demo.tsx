"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProductArt } from "../_primitives/commerce-core/commerce-core";
import { FIXTURE_NOW } from "../_primitives/fixtures/shared";
import { productById, promo } from "../_primitives/fixtures/ecommerce";
import { Button } from "../button/button";
import { DemoFrame } from "../lib/demo-frame";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../lib/motion";
import { PromoBanner } from "./promo-banner";

const SHELF = ["p1", "p6", "p4"].map(productById);

/** Fern & Field's storefront: a flash bar that folds away at zero, over the season's sale card. */
export function PromoBannerDemo() {
  const reduced = useSafeReducedMotion();
  // A new key restarts the flash offer from its full length.
  const [run, setRun] = useState(0);
  const [gone, setGone] = useState(false);
  const start = () => {
    setGone(false);
    setRun((r) => r + 1);
  };

  return (
    <DemoFrame>
      {/* A relative clock (now 0, ends at 14s) that starts when it mounts; a new key replays it. */}
      <PromoBanner
        key={run}
        className="shrink-0"
        variant="bar"
        now={0}
        endsAt={promo.flash.durationMs}
        headline={promo.flash.headline}
        detail={promo.flash.detail}
        onCollapsed={() => setGone(true)}
      />
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-(--pad)">
        <PromoBanner
          variant="card"
          now={FIXTURE_NOW}
          endsAt={promo.endsAt}
          headline={promo.headline}
          detail={promo.detail}
          code={promo.code}
          action={
            <Button variant="secondary" size="sm">
              Shop the sale
            </Button>
          }
        />
        <div className="grid grid-cols-3 gap-2">
          {SHELF.map((p) => (
            <ProductArt key={p.id} kind={p.art} color={p.variants[0].hex} label={p.name} className="h-24 rounded-control" />
          ))}
        </div>
        <AnimatePresence>
          {gone && (
            <motion.div
              className="-mt-1 flex justify-center"
              initial={{ opacity: 0, y: reduced ? 0 : 4 }}
              animate={{ opacity: 1, y: 0, transition: reduced ? reducedFade : enter }}
              exit={{ opacity: 0, transition: exitFast }}
            >
              <Button variant="ghost" size="sm" onClick={start}>
                Replay the flash offer
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DemoFrame>
  );
}
