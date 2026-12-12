"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProductArt } from "../_primitives/commerce-core/commerce-core";
import { productById, productVariants } from "../_primitives/fixtures/ecommerce";
import { Button } from "../button/button";
import { DemoFrame } from "../lib/demo-frame";
import { enter, exit, reducedFade, useSafeReducedMotion } from "../lib/motion";
import { VariantPicker, type PickerVariant } from "./variant-picker";

const jacket = productById("p1");
const VARIANTS: PickerVariant[] = productVariants(jacket);

/** Fern & Field's down jacket: Clay is the marked-down colourway with thin stock; Moss is out in M. */
export function VariantPickerDemo() {
  const reduced = useSafeReducedMotion();
  const [id, setId] = useState("p1-0-S");
  const v = VARIANTS.find((x) => x.id === id)!;
  const out = v.stock <= 0;

  return (
    <DemoFrame>
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-(--pad)">
        <div className="flex items-center gap-3">
          <span className="relative grid size-14 shrink-0 overflow-hidden rounded-control *:col-start-1 *:row-start-1">
            <AnimatePresence initial={false}>
              <motion.span
                key={v.color}
                className="grid"
                initial={{ opacity: 0, filter: reduced ? "none" : "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)", transition: reduced ? reducedFade : { duration: 0.3, ease: enter.ease } }}
                exit={{ opacity: 0, transition: reduced ? reducedFade : { ...exit, delay: 0.1 } }}
              >
                <ProductArt kind={jacket.art} color={v.swatch} label={`${jacket.name} in ${v.color}`} className="size-14 rounded-control" />
              </motion.span>
            </AnimatePresence>
          </span>
          <div className="min-w-0">
            <p className="truncate text-ui font-medium text-text">{jacket.name}</p>
            <p className="truncate text-ui-sm text-text-muted">{jacket.blurb}</p>
          </div>
        </div>
        <VariantPicker
          variants={VARIANTS}
          value={id}
          onValueChange={setId}
          sizeGuide={
            <Button variant="ghost" size="sm" edge="end" hitArea={false} className="h-6!">
              Size guide
            </Button>
          }
        />
        <Button variant={out ? "secondary" : "primary"} size="lg" className="mt-auto w-full shrink-0">
          {out ? "Notify me when it’s back" : "Add to bag"}
        </Button>
      </div>
    </DemoFrame>
  );
}
