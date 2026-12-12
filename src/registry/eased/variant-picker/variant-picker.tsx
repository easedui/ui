"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { COMMERCE_LOCALE, discountLabel, Price, stockState, type ProductVariant } from "../_primitives/commerce-core/commerce-core";
import { Indicator, IndicatorGroup } from "../_primitives/indicator/indicator";
import { TextSwap } from "../_primitives/text-swap/text-swap";
import { Badge } from "../badge/badge";
import { ease, exitFast, reducedFade, useSafeReducedMotion } from "../lib/motion";

/** A variant as the picker takes it (commerce-core's `ProductVariant`). */
export type PickerVariant = ProductVariant;

export type VariantPickerProps = {
  variants: PickerVariant[];
  /** Selected variant id (controlled). */
  value?: string;
  /** Initially selected variant id. Default: the first in-stock variant. */
  defaultValue?: string;
  onValueChange?: (id: string, variant: PickerVariant) => void;
  /** Show the price line above the options. Default true. */
  showPrice?: boolean;
  /** Stock at or under this reads "Only n left". Default 3. */
  lowStockAt?: number;
  /** A trailing link on the size label row, e.g. a Size guide button. */
  sizeGuide?: ReactNode;
  /** Text under the sizes for an in-stock variant. Default "In stock, ships tomorrow". */
  inStockLabel?: string;
  currency?: string;
  locale?: Intl.LocalesArgument;
  className?: string;
};

const unique = <T,>(list: T[]) => [...new Set(list)];

/**
 * Colour and size for one product, on Base UI radio groups (one tab stop each, arrows move
 * and select). The ring glides between swatches and the size highlight between sizes; sizes
 * that are sold out in the chosen colour are struck with a line that wipes across, and wipes
 * back off when another colour has them. The price rolls when the variant's price differs.
 */
export function VariantPicker({
  variants,
  value: controlled,
  defaultValue,
  onValueChange,
  showPrice = true,
  lowStockAt = 3,
  sizeGuide,
  inStockLabel = "In stock, ships tomorrow",
  currency = "USD",
  locale = COMMERCE_LOCALE,
  className = "",
}: VariantPickerProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultValue ?? (variants.find((v) => v.stock > 0) ?? variants[0])?.id);
  const selected = variants.find((v) => v.id === (controlled ?? own)) ?? variants[0];
  const colors = unique(variants.map((v) => v.color));
  const sizes = unique(variants.map((v) => v.size));
  const oneSize = sizes.length === 1;
  const find = (color: string, size: string) => variants.find((v) => v.color === color && v.size === size);

  const pick = (next: PickerVariant | undefined) => {
    if (!next || next.id === selected.id) return;
    if (controlled === undefined) setOwn(next.id);
    onValueChange?.(next.id, next);
  };
  // A new colour keeps the size when that colour comes in it; otherwise its first in-stock size.
  const pickColor = (color: string) =>
    pick(find(color, selected.size) ?? variants.find((v) => v.color === color && v.stock > 0) ?? variants.find((v) => v.color === color));

  const state = stockState(selected.stock, lowStockAt);
  const where = oneSize ? selected.color : `${selected.color}, ${selected.size}`;
  const stockText = state === "out" ? `Sold out in ${where}` : state === "low" ? `Only ${selected.stock} left in ${where}` : inStockLabel;
  const off = discountLabel(selected.price, selected.compareAt, locale);

  return (
    <div className={`flex min-w-0 flex-col gap-5 ${className}`}>
      {showPrice && (
        <div className="flex items-center gap-2">
          <Price value={selected.price} compareAt={selected.compareAt} currency={currency} locale={locale} className="text-ui-lg font-medium" />
          <AnimatePresence initial={false}>
            {off && (
              <motion.span key="off" className="inline-flex" exit={{ opacity: 0, transition: exitFast }}>
                <Badge tone="success" aria-label={`${off.replace("−", "")} off`}>
                  {off}
                </Badge>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      )}

      {colors.length > 1 && (
        <div className="flex flex-col gap-2">
          <p id={`${id}-color`} className="flex gap-1.5 text-ui-sm">
            <span className="text-text-muted">Colour</span>
            <TextSwap className="font-medium text-text">{selected.color}</TextSwap>
          </p>
          <RadioGroup value={selected.color} onValueChange={(c) => pickColor(c as string)} aria-labelledby={`${id}-color`} className="flex flex-wrap gap-2">
            <IndicatorGroup>
              {colors.map((color) => {
                const all = variants.filter((v) => v.color === color);
                const soldOut = all.every((v) => v.stock <= 0);
                return (
                  <Radio.Root
                    key={color}
                    value={color}
                    aria-label={soldOut ? `${color}, sold out` : color}
                    // The selected swatch sits above its siblings, so the ring never passes under a later swatch.
                    className={`group relative flex size-9 cursor-pointer items-center justify-center rounded-pill outline-none focus-ring ${color === selected.color ? "z-1" : ""}`}
                  >
                    {color === selected.color && <Indicator name="swatch" className="inset-0 rounded-pill border-[1.5px] border-text" />}
                    <span
                      aria-hidden
                      style={{ "--swatch": all[0].swatch } as CSSProperties}
                      className="relative size-7 overflow-hidden rounded-pill bg-(--swatch) image-ring after:rounded-[inherit]"
                    >
                      {soldOut && <span className="absolute top-1/2 left-1/2 h-px w-[140%] -translate-1/2 -rotate-45 bg-surface/80" />}
                    </span>
                  </Radio.Root>
                );
              })}
            </IndicatorGroup>
          </RadioGroup>
        </div>
      )}

      {!oneSize && (
        <div className="flex flex-col gap-2">
          <div className="flex h-5 items-center justify-between gap-3">
            <p id={`${id}-size`} className="flex gap-1.5 text-ui-sm">
              <span className="text-text-muted">Size</span>
              <TextSwap className="font-medium text-text">{selected.size}</TextSwap>
            </p>
            {sizeGuide}
          </div>
          <RadioGroup
            value={selected.size}
            onValueChange={(s) => pick(find(selected.color, s as string))}
            aria-labelledby={`${id}-size`}
            style={{ gridTemplateColumns: `repeat(${Math.min(sizes.length, 6)}, minmax(0, 1fr))` }}
            className="grid gap-2"
          >
            <IndicatorGroup>
              {sizes.map((size) => {
                const v = find(selected.color, size);
                const out = !v || v.stock <= 0;
                return (
                  <Radio.Root
                    key={size}
                    value={size}
                    disabled={!v}
                    aria-label={out ? `${size}, sold out` : size}
                    className={`relative flex h-control-md cursor-pointer items-center justify-center rounded-control border border-line text-ui-sm font-medium outline-none select-none focus-ring transition-colors duration-150 ease-standard ${
                      out ? "text-text-muted" : "text-text hover-fine:bg-surface-hover"
                    }`}
                  >
                    {size === selected.size && <Indicator name="size" className="-inset-px rounded-control border-[1.5px] border-text" />}
                    <span className="relative tabular-nums">{size}</span>
                    <Strike on={out} />
                  </Radio.Root>
                );
              })}
            </IndicatorGroup>
          </RadioGroup>
        </div>
      )}

      <p className="flex h-5 items-center gap-2 text-ui-sm text-text-secondary" aria-live="polite">
        <span aria-hidden className={`size-1.5 shrink-0 rounded-pill transition-colors duration-150 ${state === "out" ? "bg-text-muted" : state === "low" ? "bg-warning" : "bg-success"}`} />
        <TextSwap>{stockText}</TextSwap>
      </p>
    </div>
  );
}

/** The sold-out line: wipes in from the left, and back out to the right when stock returns. */
function Strike({ on }: { on: boolean }) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 -ml-3.5 h-px w-7 bg-text-muted"
      initial={false}
      animate={on ? { scaleX: 1, originX: 0, opacity: 1 } : { scaleX: 0, originX: 1, opacity: reduced ? 0 : 1 }}
      transition={reduced ? reducedFade : on ? { duration: 0.28, ease: ease.enter } : { ...exitFast, duration: 0.18 }}
    />
  );
}
