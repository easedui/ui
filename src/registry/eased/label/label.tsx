import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";

export type LabelProps = Omit<ComponentPropsWithoutRef<"label">, "className"> & {
  /** Shows a quiet asterisk after the label. Put `required` on the control too; this is only the marker. */
  required?: boolean;
  /** Shows "Optional" after the label: use it instead of `required` when most fields in a form are required. */
  optional?: boolean;
  /** Dims the label to match a disabled control. */
  disabled?: boolean;
  /** sm (13px) for dense forms and settings rows; md (14px) by default. */
  size?: "sm" | "md";
  className?: string;
  children?: ReactNode;
};

/**
 * A form label in Eased type. Point `htmlFor` at a control, or wrap one, and clicking the
 * label focuses or toggles it. A double-click never selects the label's text. Use `Field`
 * when you also need a description and an error; Label is the standalone piece for
 * checkboxes, switches and sliders.
 */
export function Label({ required, optional, disabled, size = "md", className = "", onMouseDown, children, ...props }: LabelProps) {
  const keepSelection = (e: MouseEvent<HTMLLabelElement>) => {
    onMouseDown?.(e);
    // A fast double-click on a label would otherwise select its text.
    if (!e.defaultPrevented && e.detail > 1) e.preventDefault();
  };
  return (
    <label
      {...props}
      onMouseDown={keepSelection}
      aria-disabled={disabled || undefined}
      className={`inline-flex min-w-0 items-baseline gap-1 font-medium ${size === "sm" ? "text-ui-sm" : "text-ui"} ${
        disabled ? "cursor-not-allowed text-text-disabled" : "cursor-default text-text"
      } ${className}`}
    >
      {children}
      {required && (
        <span aria-hidden className={disabled ? "text-text-disabled" : "text-text-muted"}>
          *
        </span>
      )}
      {optional && !required && <span className="font-normal text-text-muted">Optional</span>}
    </label>
  );
}
