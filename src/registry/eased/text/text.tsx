import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type TextSize = "2xs" | "xs" | "sm" | "base" | "md" | "lg";
export type TextTone = "default" | "secondary" | "muted" | "disabled";

export type TextProps<T extends ElementType = "p"> = {
  /** The element to render. Default "p"; use "span" inline, "div" for blocks. */
  as?: T;
  /** 11, 12, 13, 14, 16 or 18px on Eased's UI scale, with paired leading and tracking. Default "base" (14px). */
  size?: TextSize;
  /** default for body and labels, secondary for descriptions, muted for metadata, disabled. Default "default". */
  tone?: TextTone;
  /** 400 or 500. Labels and titles are medium; nothing goes heavier at UI sizes (rule 43). Default "regular". */
  weight?: "regular" | "medium";
  /** Tabular figures, for numbers that change or line up in a column. */
  tabular?: boolean;
  /** One line with an ellipsis. */
  truncate?: boolean;
  /** Clamp to this many lines with an ellipsis. */
  lineClamp?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

const SIZE: Record<TextSize, string> = {
  "2xs": "text-ui-2xs",
  xs: "text-ui-xs",
  sm: "text-ui-sm",
  base: "text-ui",
  md: "text-ui-md",
  lg: "text-ui-lg",
};

const TONE: Record<TextTone, string> = {
  default: "text-text",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  disabled: "text-text-disabled",
};

const CLAMP = { 1: "line-clamp-1", 2: "line-clamp-2", 3: "line-clamp-3", 4: "line-clamp-4", 5: "line-clamp-5", 6: "line-clamp-6" } as const;

/**
 * Body text on Eased's UI scale. Size carries its own line height and tracking, so text reads
 * the same in any app whatever its root size. Paragraphs wrap with `text-pretty`.
 */
export function Text<T extends ElementType = "p">({
  as,
  size = "base",
  tone = "default",
  weight = "regular",
  tabular = false,
  truncate = false,
  lineClamp,
  className = "",
  ...props
}: TextProps<T>) {
  const Tag: ElementType = as ?? "p";
  const wrap = truncate ? "truncate" : lineClamp ? CLAMP[lineClamp] : "text-pretty";
  return (
    <Tag
      {...props}
      className={`${SIZE[size]} ${TONE[tone]} ${weight === "medium" ? "font-medium" : "font-normal"} ${tabular ? "tabular-nums" : ""} ${wrap} min-w-0 ${className}`}
    />
  );
}
