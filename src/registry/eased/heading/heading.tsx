import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
/** md 16 · lg 18 · xl 20 · 2xl 24 · 3xl 30 · 4xl 36 · 5xl 48 · 6xl 60 (px). */
export type HeadingSize = "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";

export type HeadingProps = {
  /** The outline level: renders h1–h6. Default 2. */
  level?: HeadingLevel;
  /** The visual size, separate from the level. Defaults by level: 1 → 4xl, 2 → 2xl, 3 → xl, 4 → lg, 5–6 → md. */
  size?: HeadingSize;
  /** secondary for a heading that sits under a stronger one. Default "default". */
  tone?: "default" | "secondary";
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<"h2">, "className" | "children">;

const BY_LEVEL: Record<HeadingLevel, HeadingSize> = { 1: "4xl", 2: "2xl", 3: "xl", 4: "lg", 5: "md", 6: "md" };

// Size, leading and tracking travel together: semibold from 24px, display tracking and the
// display face from 36px (rules 40, 41, 43). Below 24px a heading is medium, like a title.
const SIZE: Record<HeadingSize, string> = {
  md: "text-ui-md font-medium",
  lg: "text-ui-lg font-medium",
  xl: "text-display-xl font-medium",
  "2xl": "text-display-2xl font-semibold",
  "3xl": "text-display-3xl font-semibold",
  "4xl": "font-display text-display-4xl font-semibold tracking-display",
  "5xl": "font-display text-display-5xl font-semibold tracking-display",
  "6xl": "font-display text-display-6xl font-semibold tracking-display",
};

/**
 * A heading whose size, weight, tracking and leading are bound together, so a 36px title
 * always gets display tracking and a 20px one never goes semibold. `level` is the document
 * outline; `size` is how it looks. Balanced wrapping keeps short last lines off titles.
 */
export function Heading({ level = 2, size, tone = "default", className = "", ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      {...props}
      // The text-wrap-style longhand, not `text-balance` (the text-wrap shorthand): that resets
      // text-wrap-mode and so beats a `truncate` passed in className.
      className={`${SIZE[size ?? BY_LEVEL[level]]} ${tone === "secondary" ? "text-text-secondary" : "text-text"} min-w-0 [text-wrap-style:balance] break-words ${className}`}
    />
  );
}
