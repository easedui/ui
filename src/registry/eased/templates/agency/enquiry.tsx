"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "../../button/button";
import { Field } from "../../field/field";
import { Input } from "../../input/input";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { Select } from "../../select/select";
import { Textarea } from "../../textarea/textarea";
import { contactPage } from "./content-contact";
import { ArrowLink, COLUMN, LABEL, PageHead, Reveal } from "./kit";

const { form, visit, email, jobs } = contactPage;

/**
 * The contact page, /contact: the email and the studio's address on the left, a project enquiry
 * form on the right. The form checks itself on submit (rule 72): each error sits under its
 * field and the first one takes focus. Once sent, it gives way to a thank-you you can send
 * another from.
 */
export function ContactPage() {
  return (
    <section aria-labelledby="page-title" className={`${COLUMN} pt-section-sm pb-group`}>
      <PageHead title={contactPage.title} lead={contactPage.lead} />
      <div className="mt-group grid gap-group border-t border-line-subtle pt-pad-lg lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-group-lg">
        <Reveal className="flex flex-col gap-pad-lg">
          <div className="flex flex-col gap-1.5">
            <h2 className={LABEL}>{email.label}</h2>
            <a
              href={email.href}
              className="focus-ring self-start rounded-control-xs font-display text-display-2xl font-medium tracking-display break-all text-text underline decoration-line-strong decoration-2 underline-offset-[0.18em] transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:decoration-text"
            >
              {email.value}
            </a>
          </div>
          <div className="flex flex-col gap-1.5">
            <h2 className={LABEL}>{visit.label}</h2>
            <address className="flex flex-col text-ui-md text-text not-italic">
              {visit.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <p className="max-w-sm text-ui text-pretty text-text-secondary">
              {visit.hours}. {visit.directions}
            </p>
          </div>
          <div className="flex flex-col items-start gap-1.5">
            <h2 className={LABEL}>{jobs.label}</h2>
            <p className="text-ui text-text-secondary">{jobs.body}</p>
            <ArrowLink href={jobs.link.href}>{jobs.link.label}</ArrowLink>
          </div>
        </Reveal>
        <Reveal index={1}>
          <Enquiry />
        </Reveal>
      </div>
    </section>
  );
}

type Values = { name: string; email: string; company: string; service: string | null; budget: string | null; timeline: string | null; message: string };
type Key = keyof Values;

const EMPTY: Values = { name: "", email: "", company: "", service: null, budget: null, timeline: null, message: "" };
/** In the form's order, so the first error found is the first one on the page. */
const ORDER: Key[] = ["name", "email", "company", "service", "budget", "timeline", "message"];

const options = (list: readonly string[]) => list.map((value) => ({ value, label: value }));

/** Each field's error for these values, or none. */
function validate(v: Values) {
  const f = form.fields;
  const errors: Partial<Record<Key, string>> = {};
  if (!v.name.trim()) errors.name = f.name.required;
  if (!v.email.trim()) errors.email = f.email.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = f.email.invalid;
  if (!v.service) errors.service = f.service.required;
  if (!v.budget) errors.budget = f.budget.required;
  if (!v.timeline) errors.timeline = f.timeline.required;
  if (!v.message.trim()) errors.message = f.message.required;
  else if (v.message.trim().length < 20) errors.message = f.message.short;
  return errors;
}

/** The enquiry form, and its sent state. Wire `submit` to your inbox or CRM. */
function Enquiry() {
  const reduced = useSafeReducedMotion();
  const ref = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [sent, setSent] = useState(false);
  const f = form.fields;

  const set = <K extends Key>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      // The field's own control: the input, the textarea or the select's trigger.
      ref.current?.querySelector<HTMLElement>(`[data-field="${first}"] :is(input:not([type=hidden]), textarea, button)`)?.focus();
      return;
    }
    setSent(true);
  };

  const again = () => {
    setValues(EMPTY);
    setSent(false);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <motion.div
          key="sent"
          role="status"
          className="flex flex-col items-start gap-pad-base rounded-panel bg-surface-sunken p-pad-lg"
          initial={{ opacity: 0, y: reduced ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? reducedFade : enter}
        >
          <p className="font-display text-display-3xl font-medium tracking-display text-balance text-text">{form.sent.title}</p>
          <p className="max-w-lg text-ui-md text-pretty text-text-secondary">{form.sent.body}</p>
          <Button className="mt-in" onClick={again}>
            {form.sent.again}
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={ref}
          noValidate
          aria-label={form.label}
          onSubmit={submit}
          className="grid gap-x-pad-md gap-y-pad-md sm:grid-cols-2"
          exit={{ opacity: 0, transition: exitFast }}
        >
          <div data-field="name">
            <Field label={f.name.label} error={errors.name}>
              <Input name="name" autoComplete="name" placeholder={f.name.placeholder} value={values.name} onChange={(e) => set("name", e.target.value)} />
            </Field>
          </div>
          <div data-field="email">
            <Field label={f.email.label} error={errors.email}>
              <Input name="email" type="email" autoComplete="email" placeholder={f.email.placeholder} value={values.email} onChange={(e) => set("email", e.target.value)} />
            </Field>
          </div>
          <div data-field="company" className="sm:col-span-2">
            <Field label={f.company.label}>
              <Input name="company" autoComplete="organization" placeholder={f.company.placeholder} value={values.company} onChange={(e) => set("company", e.target.value)} />
            </Field>
          </div>
          <div data-field="service" className="sm:col-span-2">
            <Field label={f.service.label} error={errors.service}>
              <Select items={options(form.services)} placeholder={f.service.placeholder} value={values.service} onValueChange={(v) => set("service", v)} />
            </Field>
          </div>
          <div data-field="budget">
            <Field label={f.budget.label} error={errors.budget}>
              <Select items={options(form.budgets)} placeholder={f.budget.placeholder} value={values.budget} onValueChange={(v) => set("budget", v)} />
            </Field>
          </div>
          <div data-field="timeline">
            <Field label={f.timeline.label} error={errors.timeline}>
              <Select items={options(form.timelines)} placeholder={f.timeline.placeholder} value={values.timeline} onValueChange={(v) => set("timeline", v)} />
            </Field>
          </div>
          <div data-field="message" className="sm:col-span-2">
            <Field label={f.message.label} error={errors.message}>
              <Textarea name="message" minRows={5} placeholder={f.message.placeholder} value={values.message} onValueChange={(v) => set("message", v)} />
            </Field>
          </div>
          <div className="flex flex-wrap items-center gap-x-pad-md gap-y-in sm:col-span-2">
            <Button type="submit" variant="primary" size="lg">
              {form.submit}
            </Button>
            <p className="text-ui-sm text-text-muted">{form.note}</p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
