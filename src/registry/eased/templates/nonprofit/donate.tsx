"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { Button } from "../../button/button";
import { Checkbox } from "../../checkbox/checkbox";
import { Field } from "../../field/field";
import { Input } from "../../input/input";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { NumberRoll } from "../../number-roll/number-roll";
import { Segmented } from "../../segmented/segmented";
import { TextSwap } from "../../text-swap/text-swap";
import { Faq } from "../_shared/faq";
import { demoSubmit, EMAIL, type SubmitHandler } from "../_shared/send";
import { AppealBar, appealWith, useAppealTime } from "./appeal";
import { appeal, donatePage, formatMoney, frequencies, giving, hero, locale, money, projects, projectsPage } from "./content";
import { amountOf, useGift, type Gift } from "./gift";
import { countOf, parseAmount, unitsFor, yearly } from "./giving";
import { COLUMN, PageHead } from "./kit";
import { fundedOf } from "./projects";

/** What "Continue to payment" hands on: the gift and the details, never a card or bank detail. */
export type DonationValues = Gift & { first: string; last: string; email: string; relief: boolean; address: string; postcode: string; updates: boolean };

type FieldName = "first" | "last" | "email" | "address" | "postcode";

/**
 * The donate page: the amount (how often, a preset or a typed amount, with what it gives rolling
 * under it), your details, a generic tax-relief box that asks for a home address only when it is
 * ticked, and "Continue to payment", where your payment provider would take over. The gift chosen
 * on the home page is already here (sessionStorage, restored before it is shown, nothing rolls);
 * every change here is kept the same way. One centred column: the appeal the gift goes to at the
 * head, the three steps, then your gift as rows above a full-width button, and questions under it.
 *
 * Nothing leaves the page until you pass `onContinue` (README, "Before you ship").
 */
export function Donate({ onContinue = demoSubmit }: { onContinue?: SubmitHandler<DonationValues> }) {
  const { gift, chosen, live, choose } = useGift();
  const { closed } = useAppealTime();
  const [values, setValues] = useState({ first: "", last: "", email: "", address: "", postcode: "" });
  const [relief, setRelief] = useState(false);
  const [updates, setUpdates] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [state, setState] = useState<"idle" | "pending" | "ready">("idle");
  const ready = useRef<HTMLDivElement>(null);

  const set = (name: FieldName) => (value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "pending") return;
    const f = donatePage.fields;
    const found: Partial<Record<FieldName, string>> = {};
    if (!values.first.trim()) found.first = f.first.required;
    if (!values.last.trim()) found.last = f.last.required;
    if (!values.email.trim()) found.email = f.email.required;
    else if (!EMAIL.test(values.email.trim())) found.email = f.email.invalid;
    if (relief && !values.address.trim()) found.address = f.address.required;
    if (relief && !values.postcode.trim()) found.postcode = f.postcode.required;
    setErrors(found);
    const first = (Object.keys(found) as FieldName[])[0];
    if (first) {
      document.getElementById(`donate-${first}`)?.focus();
      return;
    }
    setState("pending");
    try {
      await onContinue({ ...gift, ...values, relief, updates });
      setState("ready");
    } catch {
      setState("idle");
    }
  };

  useEffect(() => {
    if (state === "ready") ready.current?.focus();
  }, [state]);

  return (
    <div className={`${COLUMN} pt-pad-xl pb-section`}>
      <div className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-group">
        <PageHead label={donatePage.label} title={donatePage.title} lead={donatePage.lead}>
          {chosen && <p className="nf-rise text-ui-sm text-text-muted [--i:3]">{donatePage.restored}</p>}
        </PageHead>
        <AppealCard gift={gift} live={live} choose={choose} />
        {state === "ready" ? (
          <Ready panel={ready} to={donatePage.next.to(`${formatMoney(amountOf(gift))} ${donatePage.summary.per[gift.frequency]}`, destination(gift, closed))} onBack={() => setState("idle")} />
        ) : (
          <form noValidate onSubmit={submit} aria-label={donatePage.label} className="nf-rise flex flex-col gap-group [--i:3]">
            <Step n={1} title={donatePage.steps.amount}>
              <Amount gift={gift} live={live} choose={choose} />
            </Step>
            <Step n={2} title={donatePage.steps.details}>
              <div className="grid gap-pad-md sm:grid-cols-2">
                <Text name="first" value={values.first} error={errors.first} onChange={set("first")} autoComplete="given-name" />
                <Text name="last" value={values.last} error={errors.last} onChange={set("last")} autoComplete="family-name" />
                <Text name="email" value={values.email} error={errors.email} onChange={set("email")} autoComplete="email" type="email" className="sm:col-span-2" />
              </div>
            </Step>
            <Step n={3} title={donatePage.steps.relief}>
              <div className="flex flex-col gap-pad-md">
                <Checkbox checked={relief} onCheckedChange={setRelief} description={donatePage.relief.description}>
                  {donatePage.relief.label}
                </Checkbox>
                <AnimatePresence initial={false}>
                  {relief && (
                    <motion.div
                      key="address"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0, transition: enter }}
                      exit={{ opacity: 0, transition: exitFast }}
                      className="grid gap-pad-md sm:grid-cols-[2fr_1fr]"
                    >
                      <Text name="address" value={values.address} error={errors.address} onChange={set("address")} autoComplete="street-address" />
                      <Text name="postcode" value={values.postcode} error={errors.postcode} onChange={set("postcode")} autoComplete="postal-code" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <Checkbox checked={updates} onCheckedChange={setUpdates} description={donatePage.updates.description}>
                  {donatePage.updates.label}
                </Checkbox>
              </div>
            </Step>
            <div className="flex flex-col gap-pad-md border-t border-line-subtle pt-pad-md">
              <Summary gift={gift} live={live} relief={relief} />
              <Button type="submit" variant="primary" size="lg" loading={state === "pending"} className="h-12! w-full">
                {donatePage.submit}
              </Button>
            </div>
          </form>
        )}
        <Faq items={donatePage.faq} className="border-t border-line-subtle" itemClassName="[&_button]:min-h-11 [&_button]:text-ui-md" />
      </div>
    </div>
  );
}

/** One numbered step of the form, its title the fieldset's legend. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-pad-md">
      <legend className="mb-pad-md flex items-baseline gap-2.5 font-display text-display-2xl font-semibold tracking-display text-text">
        <span className="text-brand-text tabular-nums">{n}</span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

/** A labelled text field with its error. */
function Text({
  name,
  value,
  error,
  onChange,
  autoComplete,
  type = "text",
  className = "",
}: {
  name: FieldName;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  autoComplete: string;
  type?: "text" | "email";
  className?: string;
}) {
  const f = donatePage.fields[name];
  return (
    <Field label={f.label} error={error} className={className}>
      <Input
        id={`donate-${name}`}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        aria-required
        placeholder={"placeholder" in f ? f.placeholder : undefined}
        size="lg"
        className="max-sm:h-11"
      />
    </Field>
  );
}

/**
 * The amount: how often, the four amounts for it, or a typed one in whole pounds. What the gift
 * gives rolls under it. Every change is kept for the visit.
 */
function Amount({ gift, live, choose }: { gift: Gift; live: boolean; choose: (p: Partial<Gift>) => void }) {
  const f = gift.frequency;
  const range = f === "monthly" ? giving.monthly : giving.once;
  const amount = amountOf(gift);
  const [text, setText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const invalid = error !== null;
  const setAmount = (n: number) => choose(f === "monthly" ? { monthly: n } : { once: n });
  const typed = (value: string) => {
    setText(value);
    const n = parseAmount(value);
    if (value.trim() === "") return setError(null);
    if (n === null || n < giving.typed.min) return setError(hero.otherInvalid(formatMoney(giving.typed.min)));
    if (n > giving.typed.max) return setError(hero.otherTooMuch(formatMoney(giving.typed.max)));
    setError(null);
    setAmount(n);
  };
  const n = unitsFor(amount, f, giving.unit);
  return (
    <div className="flex flex-col gap-pad-md">
      <Segmented
        options={frequencies}
        value={f}
        onValueChange={(v) => {
          setText(null);
          setError(null);
          choose({ frequency: v });
        }}
        size="md"
        aria-label={hero.frequencyLabel}
        className="max-sm:h-12 max-sm:w-full max-sm:[&>button]:min-h-11 max-sm:[&>button]:flex-1 sm:self-start"
      />
      <div className="grid gap-pad-sm sm:grid-cols-[auto_minmax(0,14rem)] sm:items-start">
        <div role="group" aria-label={hero.presetsLabel} className="grid grid-cols-4 gap-1.5">
          {range.presets.map((p, i) => (
            <Button
              key={i}
              variant="secondary"
              size="lg"
              aria-pressed={p === amount}
              onClick={() => {
                setText(null);
                setError(null);
                setAmount(p);
              }}
              className="tabular-nums max-sm:h-11 aria-pressed:bg-text aria-pressed:text-bg hover-fine:aria-pressed:bg-text"
            >
              {formatMoney(p)}
            </Button>
          ))}
        </div>
        <Field error={error ?? undefined}>
          <Input
            aria-label={hero.other}
            inputMode="numeric"
            start="£"
            value={text ?? String(amount)}
            onChange={(e) => typed(e.target.value)}
            onBlur={() => !invalid && setText(null)}
            size="lg"
            className="max-sm:h-11"
            data-nf-restore=""
          />
        </Field>
      </div>
      <p data-nf-restore="" className="text-ui-lg text-pretty text-text">
        {n > 0 ? (
          <>
            {formatMoney(amount)}
            {hero.per[f]} {hero.gives}{" "}
            <span className="font-semibold text-brand-text">
              <NumberRoll value={n} animated={live} locale={locale} className="tabular-nums" /> <TextSwap>{n === 1 ? giving.unit.one : giving.unit.many}</TextSwap>
            </span>{" "}
            {f === "monthly" ? hero.what.monthly : hero.what.once}
          </>
        ) : (
          `${formatMoney(amount)}${hero.per[f]} ${hero.toward(formatMoney(giving.unit.cost - (yearly(amount, f) % giving.unit.cost)), f === "monthly")}`
        )}
      </p>
    </div>
  );
}

/** Where the gift goes, as words for the confirmation: the project, the appeal, or (once it has closed) where it is needed most. */
function destination(gift: Gift, closed: boolean) {
  const project = projects.find((p) => p.slug === gift.project);
  return project ? project.name.charAt(0).toLowerCase() + project.name.slice(1) : closed ? appeal.general.toLowerCase() : `the ${appeal.name.toLowerCase()}`;
}

/**
 * Where the gift goes, at the head of the page. A gift from a project's page goes to that
 * project, shown with its funding and a way back to the appeal; otherwise the appeal, with its
 * families funded, days left and the bar with the gift in it; once the appeal has closed, a line
 * on where gifts go instead.
 */
function AppealCard({ gift, live, choose }: { gift: Gift; live: boolean; choose: (p: Partial<Gift>) => void }) {
  const added = yearly(amountOf(gift), gift.frequency);
  const { before, after } = appealWith(added);
  const time = useAppealTime();
  const project = projects.find((p) => p.slug === gift.project);
  const card = "nf-rise flex flex-col gap-pad-sm rounded-surface border border-line-subtle bg-surface p-pad-md [--i:3]";
  if (project) {
    const pct = fundedOf(project);
    return (
      <div data-nf-restore="" className={card}>
        <p className="text-ui-sm text-text-muted">{donatePage.project.label}</p>
        <p className="text-ui-lg font-semibold text-text">{project.name}</p>
        <span aria-hidden className="relative block h-2.5 overflow-hidden rounded-pill bg-surface-sunken inset-shadow-well">
          <span className="absolute inset-y-0 left-0 w-full origin-left rounded-pill bg-(--nf-sea)" style={{ transform: `scaleX(${pct / 100})` }} />
        </span>
        <div className="flex flex-wrap items-center justify-between gap-x-pad-base">
          <p className="text-ui text-text-secondary tabular-nums">{projectsPage.raised(formatMoney(project.raised), formatMoney(project.target))}</p>
          <Button variant="ghost" size="md" edge="end" hitArea onClick={() => choose({ project: null })}>
            {donatePage.project.instead}
          </Button>
        </div>
      </div>
    );
  }
  if (time.closed) {
    return (
      <div className={card}>
        <p className="text-ui-md font-medium text-text">{appeal.general}</p>
        <p className="text-ui text-pretty text-text-secondary">{appeal.after}</p>
      </div>
    );
  }
  return (
    <div data-nf-restore="" className={card}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-pad-base gap-y-1">
        <p className="text-ui-md font-medium text-text">{donatePage.summary.appeal(appeal.name)}</p>
        <p className="text-ui-sm text-text-muted">{time.text}</p>
      </div>
      <AppealBar added={added} instant={!live} className="h-2.5 rounded-pill" trackClassName="bg-surface-sunken inset-shadow-well" />
      <p className="text-ui text-text-secondary tabular-nums">
        <span className="font-medium text-text">{before}</span> {appeal.of(appeal.target)} {appeal.families} · {hero.withGift}{" "}
        <NumberRoll value={after} animated={live} locale={locale} className="font-medium text-text" />
      </p>
    </div>
  );
}

/** Your gift, as rows above the button: the gift, what it gives, and what tax relief adds when it is ticked. */
function Summary({ gift, live, relief }: { gift: Gift; live: boolean; relief: boolean }) {
  const f = gift.frequency;
  const amount = amountOf(gift);
  const n = unitsFor(amount, f, giving.unit);
  const extra = new Intl.NumberFormat(locale, { style: "currency", currency: "GBP" }).format(amount * donatePage.relief.rate);
  const rows = [
    { label: donatePage.summary.rows.gift, value: <><NumberRoll value={amount} format={money} locale={locale} animated={live} /> {donatePage.summary.per[f]}</> },
    { label: donatePage.summary.rows.gives, value: n > 0 ? countOf(n, giving.unit) : donatePage.summary.toward },
    ...(relief ? [{ label: donatePage.summary.rows.relief, value: extra }] : []),
  ];
  return (
    <div className="flex flex-col gap-pad-xs">
      <h2 className="text-ui-md font-semibold text-text">{donatePage.summary.label}</h2>
      <dl data-nf-restore="" className="flex flex-col">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-pad-base py-1.5 text-ui-md">
            <dt className="text-text-secondary">{r.label}</dt>
            <dd className="text-right text-text tabular-nums">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** After "Continue to payment": where the provider takes over. Takes focus so it is read. */
function Ready({ panel, to, onBack }: { panel: RefObject<HTMLDivElement | null>; to: string; onBack: () => void }) {
  const reduced = useSafeReducedMotion();
  return (
    <motion.div
      ref={panel}
      tabIndex={-1}
      role="status"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? reducedFade : enter}
      className="flex flex-col items-start gap-pad-md rounded-surface border border-line-subtle p-pad-md outline-none sm:p-pad-lg"
    >
      <h2 className="font-display text-display-4xl font-semibold tracking-display text-text">{donatePage.next.title}</h2>
      <p className="text-ui-lg text-text">{to}</p>
      <p className="max-w-lg text-ui-md text-pretty text-text-secondary">{donatePage.next.body}</p>
      <Button variant="secondary" size="lg" onClick={onBack}>
        {donatePage.next.back}
      </Button>
    </motion.div>
  );
}
