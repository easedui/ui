import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { ReactNode } from "react";

export type SeparatorProps = {
  /** Default "horizontal". A vertical separator stretches to its row's height. */
  orientation?: "horizontal" | "vertical";
  /**
   * subtle (default) between sections on a surface; default where the rule must read on a
   * sunken or tinted fill (rule 18).
   */
  tone?: "subtle" | "default";
  /**
   * Inset from the leading edge, to line up with content that starts after an icon or avatar
   * (a list's text column). A length such as "2.5rem" or a CSS variable. Horizontal only.
   */
  inset?: string;
  /**
   * Purely visual: hidden from assistive tech. Use it when spacing or a heading already
   * separates the content; leave it off when the rule is the only thing marking a boundary.
   */
  decorative?: boolean;
  /** A label in the middle of the rule, like the "or" between sign-in methods. Horizontal only. */
  children?: ReactNode;
  className?: string;
};

const TONE = { subtle: "bg-line-subtle", default: "bg-line" } as const;

/**
 * A 1px rule in Eased's line colours, horizontal or vertical, optionally inset to a content
 * column or labelled ("or"). Base UI's Separator supplies `role="separator"` and
 * `aria-orientation`; decorative rules are hidden from assistive tech instead.
 */
export function Separator({ orientation = "horizontal", tone = "subtle", inset, decorative = false, children, className = "" }: SeparatorProps) {
  const a11y = decorative ? { role: "none", "aria-hidden": true as const } : {};

  if (orientation === "vertical") {
    return <BaseSeparator orientation="vertical" {...a11y} className={`w-px shrink-0 self-stretch ${TONE[tone]} ${className}`} />;
  }

  if (children != null) {
    // A string label names the separator ("or, separator"); the visible copy is not read twice.
    return (
      <BaseSeparator
        orientation="horizontal"
        aria-label={!decorative && typeof children === "string" ? children : undefined}
        {...a11y}
        className={`flex min-w-0 items-center gap-3 text-ui-xs text-text-muted ${className}`}
      >
        <span aria-hidden className={`h-px min-w-4 flex-1 ${TONE[tone]}`} />
        <span aria-hidden={typeof children === "string" || undefined} className="shrink-0">
          {children}
        </span>
        <span aria-hidden className={`h-px min-w-4 flex-1 ${TONE[tone]}`} />
      </BaseSeparator>
    );
  }

  return (
    <BaseSeparator
      orientation="horizontal"
      {...a11y}
      style={inset ? { marginInlineStart: inset } : undefined}
      className={`h-px shrink-0 ${TONE[tone]} ${className}`}
    />
  );
}
