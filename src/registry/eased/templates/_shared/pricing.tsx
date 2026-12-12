"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Button } from "../../button/button";
import { NumberRoll } from "../../number-roll/number-roll";
import { Segmented } from "../../segmented/segmented";
import { BaseLink } from "./base";
import type { HeadingLevel } from "./heading";

/**
 * Plans from typed content, with an optional monthly/annual switch that rolls every price to
 * its new value (rule 96), one featured plan whose action is the one primary button, and an
 * optional comparison table. Layout only: by default the plans sit side by side and share rows
 * through subgrid, so names, prices, features and actions line up across cards whatever their
 * length; `plansClassName` and `planClassName` can lay them out any other way. Surfaces, borders
 * and type come from the className slots, and the featured plan carries `data-featured` for
 * them (`data-featured:bg-surface-raised`).
 */

export type Billing = "monthly" | "annual";

export type PricingPlan = {
  id: string;
  name: string;
  description?: string;
  /** A number for every period, one number per period, or words ("Custom", "Talk to us"). */
  price: number | string | Record<Billing, number>;
  /** After the price: "per seat a month", or one per period ("a month", "a month, billed yearly"). */
  unit?: string | Record<Billing, string>;
  features: readonly string[];
  action: { label: string; href: string };
  /** The recommended plan: its action is the primary button, and it carries `data-featured`. */
  featured?: boolean;
  /** A word beside the plan's name: "Most popular". */
  badge?: string;
};

export type PricingComparison = {
  /** The table's caption, its accessible name too: "Compare plans". */
  caption: string;
  /** One row per feature; `values` by plan id: true, false, or words ("5 seats", "30 days"). */
  rows: readonly { label: string; values: Readonly<Record<string, boolean | string>> }[];
  /** What a screen reader hears for a tick and for a dash: "Included", "Not included". */
  included: string;
  excluded: string;
};

/** Every word and number of a pricing table, for a template's content file. */
export type PricingContent = {
  plans: readonly PricingPlan[];
  /** The switch: its accessible name, its two labels, a note beside it ("Two months free"), and where it starts (default "monthly"). */
  billing?: { label: string; monthly: string; annual: string; note?: string; initial?: Billing };
  comparison?: PricingComparison;
};

export type PricingTableProps = PricingContent & {
  /** Locale for the prices. Default "en-US". */
  locale?: string;
  /** `Intl.NumberFormat` options for the prices. Default whole US dollars. */
  format?: Intl.NumberFormatOptions;
  /** The plans' heading level. Default 3. */
  headingLevel?: HeadingLevel;
  /** On the root, a column: its gaps. */
  className?: string;
  /** On the plans' list, a grid: one column, two from md, one per plan from lg. Set your own columns here. */
  plansClassName?: string;
  /** On every plan, a subgrid four rows tall (three when no plan lists features): its surface, border, radius, padding; or `grid-rows-none row-span-1` and columns, for a row. */
  planClassName?: string;
  /** On the badge: "rounded-pill bg-brand-subtle px-2 text-ui-xs text-brand-text". */
  badgeClassName?: string;
  /** On the price: the template's face and size. Default: display 5xl, semibold. */
  priceClassName?: string;
  /** On the comparison's scroll box. Set `[--comparison-bg:…]` to the surface under it, for the sticky first column. */
  comparisonClassName?: string;
};

const USD: Intl.NumberFormatOptions = { style: "currency", currency: "USD", maximumFractionDigits: 0 };

export function PricingTable({
  plans,
  billing,
  comparison,
  locale = "en-US",
  format = USD,
  headingLevel = 3,
  className = "",
  plansClassName = "",
  planClassName = "",
  badgeClassName = "",
  priceClassName = "",
  comparisonClassName = "",
}: PricingTableProps) {
  const [period, setPeriod] = useState<Billing>(billing?.initial ?? "monthly");
  const id = useId();
  const listed = plans.some((p) => p.features.length > 0);
  return (
    <div className={`flex min-w-0 flex-col [:where(&)]:gap-group ${className}`}>
      {billing && (
        <div className="flex flex-wrap items-center gap-x-pad-sm gap-y-in">
          <Segmented<Billing>
            aria-label={billing.label}
            options={[
              { value: "monthly", label: billing.monthly },
              { value: "annual", label: billing.annual },
            ]}
            value={period}
            onValueChange={setPeriod}
          />
          {billing.note && <p className="text-ui-sm text-text-muted">{billing.note}</p>}
        </div>
      )}
      <ul
        // A plan is four rows (head, price, features, action), three when no plan lists features.
        style={{ "--plans": plans.length, "--plan-rows": listed ? 4 : 3 } as CSSProperties}
        className={`grid [:where(&)]:gap-tiles md:[:where(&)]:grid-cols-2 lg:[:where(&)]:grid-cols-[repeat(var(--plans),minmax(0,1fr))] ${plansClassName}`}
      >
        {plans.map((plan) => (
          <Plan
            key={plan.id}
            plan={plan}
            period={period}
            titleId={`${id}-${plan.id}`}
            heading={headingLevel}
            price={{ locale, format, className: priceClassName }}
            className={planClassName}
            badgeClassName={badgeClassName}
            listed={listed}
          />
        ))}
      </ul>
      {comparison && <Comparison comparison={comparison} plans={plans} className={comparisonClassName} />}
    </div>
  );
}

type PlanProps = {
  plan: PricingPlan;
  period: Billing;
  titleId: string;
  heading: HeadingLevel;
  price: { locale: string; format: Intl.NumberFormatOptions; className: string };
  className: string;
  badgeClassName: string;
  /** Whether any plan lists features, so every plan keeps a features row. */
  listed: boolean;
};

/** One plan: by default four rows of the list's grid (subgrid), three without features, so every card's rows line up with its neighbours'. */
function Plan({ plan, period, titleId, heading, price, className, badgeClassName, listed }: PlanProps) {
  const H = `h${heading}` as const;
  const amount = typeof plan.price === "object" ? plan.price[period] : plan.price;
  const unit = typeof plan.unit === "object" ? plan.unit[period] : plan.unit;
  return (
    <li
      data-featured={plan.featured || undefined}
      className={`grid min-w-0 [:where(&)]:row-span-(--plan-rows) [:where(&)]:grid-rows-subgrid [:where(&)]:gap-pad-md ${className}`}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1">
          <H id={titleId} className="text-ui-md font-medium text-text">
            {plan.name}
          </H>
          {plan.badge && <span className={badgeClassName}>{plan.badge}</span>}
        </div>
        {plan.description && <p className="text-ui text-pretty text-text-secondary">{plan.description}</p>}
      </div>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span
          className={`text-text tabular-nums [:where(&)]:font-display [:where(&)]:text-display-5xl [:where(&)]:font-semibold [:where(&)]:tracking-display ${price.className}`}
        >
          {typeof amount === "number" ? <NumberRoll value={amount} locale={price.locale} format={price.format} /> : amount}
        </span>
        {unit && <span className="text-ui text-text-muted">{unit}</span>}
      </p>
      {/* Kept, empty, while another plan lists features, so the actions stay on one row. */}
      {listed && (
        <ul className="flex flex-col gap-2.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-ui text-text-secondary">
              <Tick className="mt-0.5 text-text" />
              {feature}
            </li>
          ))}
        </ul>
      )}
      <Button
        variant={plan.featured ? "primary" : "secondary"}
        size="lg"
        nativeButton={false}
        render={<BaseLink href={plan.action.href} />}
        aria-describedby={titleId}
        className="w-full self-end"
      >
        {plan.action.label}
      </Button>
    </li>
  );
}

function Tick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  );
}

/** Whether the box scrolls sideways, and whether more is hidden past its right edge. */
function useOverflow() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ scrolls: false, more: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const scrolls = el.scrollWidth > el.clientWidth + 1;
      const more = scrolls && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      setState((s) => (s.scrolls === scrolls && s.more === more ? s : { scrolls, more }));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);
  return { ref, ...state };
}

/** The first column stays put while the plans scroll under it, on the surface the table sits on. */
const STICKY = "sticky left-0 z-1 bg-(--comparison-bg)";

/**
 * The comparison: a real table, plans across and features down, each feature a row header.
 * Narrower than its content it scrolls sideways under a sticky first column, fades at the right
 * edge while more is hidden there, and only then is it a tab stop, so a keyboard can scroll it.
 */
function Comparison({ comparison, plans, className }: { comparison: PricingComparison; plans: readonly PricingPlan[]; className: string }) {
  const { ref, scrolls, more } = useOverflow();
  const caption = useId();
  return (
    <div
      ref={ref}
      role="region"
      aria-labelledby={caption}
      tabIndex={scrolls ? 0 : undefined}
      // `relative` keeps the cells' sr-only text (position: absolute) inside the scroll box, or it widens the page.
      className={`relative min-w-0 overflow-x-auto focus-ring [:where(&)]:[--comparison-bg:var(--eased-bg)] ${
        more ? "[mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)]" : ""
      } ${className}`}
    >
      <table className="w-full min-w-[36rem] border-collapse text-ui">
        <caption id={caption} className="pb-pad-sm text-start text-ui-md font-medium text-text">
          {comparison.caption}
        </caption>
        <thead>
          <tr className="border-b border-line">
            <td className={STICKY} />
            {plans.map((plan) => (
              <th key={plan.id} scope="col" className="py-in ps-pad-sm text-start font-medium text-text">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map((row) => (
            <tr key={row.label} className="border-b border-line-subtle">
              <th scope="row" className={`${STICKY} py-in pe-pad-sm text-start font-normal text-text-secondary`}>
                {row.label}
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className="py-in ps-pad-sm text-text tabular-nums">
                  <Cell value={row.values[plan.id]} comparison={comparison} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cell({ value, comparison }: { value: boolean | string | undefined; comparison: PricingComparison }) {
  if (typeof value === "string") return value;
  return (
    <>
      {value ? <Tick className="text-text" /> : <span aria-hidden className="block h-px w-3 bg-line-strong" />}
      <span className="sr-only">{value ? comparison.included : comparison.excluded}</span>
    </>
  );
}
