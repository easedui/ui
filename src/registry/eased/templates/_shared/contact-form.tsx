"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "../../button/button";
import { Field } from "../../field/field";
import { Input } from "../../input/input";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { Select } from "../../select/select";
import { Textarea } from "../../textarea/textarea";
import { usePortalContainer } from "./base";
import { EMAIL, useSend, type SubmitHandler } from "./send";

/**
 * A contact or enquiry form from a list of fields. It checks itself on submit (rule 72): each
 * error sits under its field and the first one takes focus. Then the button spins while
 * `onSubmit` runs, and the form gives way to a thank-you that takes focus, with a way back.
 * A send that throws keeps every value and says so in a toast.
 */

type FieldBase = {
  /** The key in the submitted values. */
  name: string;
  label: string;
  placeholder?: string;
  /** Helper text under the control; an error takes its place while there is one. */
  description?: string;
  /** The error when it is left empty. Leave it out and the field is optional. */
  required?: string;
  /** Appended to the field's wrapper, for its place in your grid: "sm:col-span-2". */
  className?: string;
};

export type ContactField =
  | (FieldBase & { type: "text" | "tel"; autoComplete?: string })
  /** `invalid`: the error for an address with no "@" or no domain. */
  | (FieldBase & { type: "email"; autoComplete?: string; invalid: string })
  /** `rows`: its starting height. `min`: the fewest characters, and the error under them. */
  | (FieldBase & { type: "textarea"; rows?: number; min?: { length: number; message: string } })
  /** `options`: plain strings, or `{ value, label }` when what is submitted differs from what is shown. */
  | (FieldBase & { type: "select"; options: readonly (string | { value: string; label: string })[] });

/** What `onSubmit` receives: every field's trimmed value by name, "" when left empty. */
export type ContactValues = Record<string, string>;

/** Every word of a contact form, for a template's content file. */
export type ContactFormContent = {
  /** The form's accessible name: "Project enquiry". */
  label: string;
  fields: readonly ContactField[];
  /** The submit button's label. */
  submit: string;
  /** The thank-you that replaces the form, and the label of the button back to it. */
  sent: { title: ReactNode; body?: ReactNode; again?: string };
  /** The toast's title when `onSubmit` throws: "Couldn't send. Try again, or email hello@…". */
  failed: string;
};

export type ContactFormProps = ContactFormContent & {
  /** Where the values go. Default: a 900ms demo that always succeeds. */
  onSubmit?: SubmitHandler<ContactValues>;
  /** Beside the submit button: a reply time, a privacy line. */
  note?: ReactNode;
  /** On the form, a one-column grid with a 20px gap: your columns and gaps win ("sm:grid-cols-2 gap-pad-lg"). */
  className?: string;
  /** On the thank-you panel: its surface and padding. */
  sentClassName?: string;
};

const blank = (fields: readonly ContactField[]): ContactValues => Object.fromEntries(fields.map((f) => [f.name, ""]));

/** The field's error for this value, or undefined. */
function check(field: ContactField, raw: string) {
  const value = raw.trim();
  if (!value) return field.required;
  if (field.type === "email" && !EMAIL.test(value)) return field.invalid;
  if (field.type === "textarea" && field.min && value.length < field.min.length) return field.min.message;
  return undefined;
}

/** The control a field's label and errors point at: its input, textarea or select trigger. */
const CONTROL = ":is(input:not([type=hidden]), textarea, button, [role=combobox])";
const focusField = (form: HTMLFormElement | null, name: string) =>
  form?.querySelector<HTMLElement>(`[data-field="${CSS.escape(name)}"] ${CONTROL}`)?.focus();

export function ContactForm({ label, fields, submit, sent, failed, onSubmit, note, className = "", sentClassName = "" }: ContactFormProps) {
  const reduced = useSafeReducedMotion();
  const form = useRef<HTMLFormElement | null>(null);
  const returning = useRef(false);
  const [values, setValues] = useState(() => blank(fields));
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const { state, send, reset } = useSend(onSubmit, failed);

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = Object.fromEntries(fields.map((f) => [f.name, check(f, values[f.name] ?? "")]));
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) {
      focusField(form.current, first.name);
      return;
    }
    void send(Object.fromEntries(fields.map((f) => [f.name, (values[f.name] ?? "").trim()])));
  };

  const again = () => {
    setValues(blank(fields));
    setErrors({});
    returning.current = true;
    reset();
  };

  // Back from the thank-you, focus lands on the first field of the new form, not on <body>.
  const formRef = (el: HTMLFormElement | null) => {
    form.current = el;
    if (el && returning.current && fields[0]) {
      returning.current = false;
      focusField(el, fields[0].name);
    }
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state === "sent" ? (
        <Sent key="sent" sent={sent} onAgain={again} reduced={reduced} className={sentClassName} />
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          noValidate
          aria-label={label}
          onSubmit={handleSubmit}
          className={`grid [:where(&)]:gap-pad-md ${className}`}
          exit={{ opacity: 0, transition: exitFast }}
        >
          {fields.map((field) => (
            <div key={field.name} data-field={field.name} className={`min-w-0 ${field.className ?? ""}`}>
              <Field label={field.label} description={field.description} error={errors[field.name]}>
                <Control field={field} value={values[field.name] ?? ""} onChange={(v) => set(field.name, v)} />
              </Field>
            </div>
          ))}
          <div className="col-span-full flex flex-wrap items-center gap-x-pad-md gap-y-in">
            <Button type="submit" variant="primary" size="lg" loading={state === "pending"}>
              {submit}
            </Button>
            {note && <p className="text-ui-sm text-pretty text-text-muted">{note}</p>}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Control({ field, value, onChange }: { field: ContactField; value: string; onChange: (value: string) => void }) {
  const container = usePortalContainer();
  const common = { name: field.name, placeholder: field.placeholder, required: field.required !== undefined };
  if (field.type === "textarea") return <Textarea {...common} minRows={field.rows ?? 5} value={value} onValueChange={onChange} />;
  if (field.type === "select") {
    return (
      <Select<string>
        items={field.options.map((o) => (typeof o === "string" ? { value: o, label: o } : o))}
        placeholder={field.placeholder}
        required={common.required}
        container={container}
        value={value || null}
        onValueChange={(v) => onChange(v ?? "")}
      />
    );
  }
  return <Input {...common} type={field.type} autoComplete={field.autoComplete} value={value} onChange={(e) => onChange(e.target.value)} />;
}

/** The thank-you: it takes focus as it arrives, so a screen reader reads it and Tab carries on from it. */
function Sent({ sent, onAgain, reduced, className }: { sent: ContactFormContent["sent"]; onAgain: () => void; reduced: boolean; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => ref.current?.focus(), []);
  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-labelledby={`${id}-title`}
      aria-describedby={sent.body ? `${id}-body` : undefined}
      // Focused by script only, never by Tab or click: no ring to draw.
      className={`flex flex-col items-start outline-none [:where(&)]:gap-pad-base ${className}`}
      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? reducedFade : enter}
    >
      <p id={`${id}-title`} className="text-ui-lg font-medium text-balance text-text">
        {sent.title}
      </p>
      {sent.body && <p id={`${id}-body`} className="max-w-lg text-ui-md text-pretty text-text-secondary">{sent.body}</p>}
      {sent.again && (
        <Button className="mt-in" onClick={onAgain}>
          {sent.again}
        </Button>
      )}
    </motion.div>
  );
}
