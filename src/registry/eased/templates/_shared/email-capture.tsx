"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "../../button/button";
import { Field } from "../../field/field";
import { Input } from "../../input/input";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { EMAIL, useSend, type SubmitHandler } from "./send";

/**
 * One email field and its button, for a newsletter or a waitlist: checked on submit (rule 72),
 * the error inline under the field, the button spinning while `onSubmit` runs, then one line
 * of thanks in its place. A send that throws keeps the address and says so in a toast.
 */

/** Every word of an email capture, for a template's content file. */
export type EmailCaptureContent = {
  /** The field's accessible name ("Work email"); the field shows `placeholder` instead. */
  label: string;
  placeholder?: string;
  /** The button's label. */
  submit: string;
  /** The error when it is empty, and when it is not an address. */
  required: string;
  invalid: string;
  /** The line of thanks that replaces the form. */
  sent: ReactNode;
  /** The toast's title when `onSubmit` throws. */
  failed: string;
};

export type EmailCaptureProps = EmailCaptureContent & {
  /** Where the address goes. Default: a 900ms demo that always succeeds. */
  onSubmit?: SubmitHandler<string>;
  /** The field's and the button's height: md 36px, lg 40px. Default "md". */
  size?: "md" | "lg";
  /** On the form and on the thanks that replaces it, so both keep one width: "max-w-md". */
  className?: string;
};

export function EmailCapture({ label, placeholder, submit, required, invalid, sent, failed, onSubmit, size = "md", className = "" }: EmailCaptureProps) {
  const reduced = useSafeReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();
  const { state, send } = useSend(onSubmit, failed);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = value.trim();
    const found = !email ? required : EMAIL.test(email) ? undefined : invalid;
    setError(found);
    if (found) {
      input.current?.focus();
      return;
    }
    void send(email);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state === "sent" ? (
        <Thanks key="sent" reduced={reduced} size={size} className={className}>
          {sent}
        </Thanks>
      ) : (
        <motion.form
          key="form"
          noValidate
          aria-label={label}
          onSubmit={handleSubmit}
          className={`flex items-start [:where(&)]:gap-2 ${className}`}
          exit={{ opacity: 0, transition: exitFast }}
        >
          <Field error={error} className="min-w-0 flex-1">
            <Input
              ref={input}
              name="email"
              type="email"
              autoComplete="email"
              required
              size={size}
              aria-label={label}
              placeholder={placeholder}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(undefined);
              }}
            />
          </Field>
          <Button type="submit" variant="primary" size={size} loading={state === "pending"}>
            {submit}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/** The thanks takes focus as it arrives, so a screen reader reads it and Tab carries on from it. */
function Thanks({ reduced, size, className, children }: { reduced: boolean; size: "md" | "lg"; className: string; children: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <motion.p
      ref={ref}
      tabIndex={-1}
      // Focused by script only, never by Tab or click: no ring to draw.
      // As tall as the row it replaces, so nothing under it moves.
      className={`flex items-center text-pretty outline-none [:where(&)]:text-ui-md [:where(&)]:text-text ${size === "lg" ? "min-h-control-lg" : "min-h-control-md"} ${className}`}
      initial={{ opacity: 0, y: reduced ? 0 : 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? reducedFade : enter}
    >
      {children}
    </motion.p>
  );
}
