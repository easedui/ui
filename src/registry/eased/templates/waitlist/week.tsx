import { product } from "./content";
import { LABEL, Mark } from "./kit";

/**
 * The product beside the form: Wendle's week for a sample person, drawn in code in the app's
 * own window, with its rail of views down the left. Meetings come from the calendars, Wendle
 * places the work around them and keeps the hours it was asked to keep; the totals in the bar
 * and each task's hours are counted from the blocks. It is a picture of the product, so it
 * reads as one image with a description and nothing in it takes focus. Below sm the rail and
 * the task list give their width to the five days.
 */

type Kind = keyof typeof product.kinds;
const [START, END] = product.day;
const SPAN = END - START;

/** "13h 30m", "2h", "30m". */
const hours = (h: number) => {
  const whole = Math.floor(h);
  const minutes = Math.round((h - whole) * 60);
  return [whole && `${whole}h`, minutes && `${minutes}m`].filter(Boolean).join(" ") || "0h";
};
const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

const total = (kind: Kind) => product.blocks.reduce((sum, b) => sum + (b.kind === kind ? b.to - b.from : 0), 0);
const placed = (task: string) => product.blocks.reduce((sum, b) => sum + ("task" in b && b.task === task ? b.to - b.from : 0), 0);
const busy = total("meeting") + total("planned") + total("kept");
const TOTALS: Record<Kind, number> = {
  meeting: total("meeting"),
  planned: total("planned"),
  kept: total("kept"),
  free: SPAN * product.days.length - busy,
};

/** Each kind's block, over an opaque backing so the hour lines never show through. */
const BLOCK: Record<Exclude<Kind, "free">, string> = {
  meeting: "bg-surface-sunken text-text-secondary shadow-[inset_0_0_0_1px_var(--eased-line-subtle)]",
  planned: "bg-brand-subtle text-brand-text shadow-[inset_2px_0_0_var(--eased-brand)]",
  kept: "bg-[repeating-linear-gradient(135deg,var(--eased-line-subtle)_0_1px,transparent_1px_6px)] text-text-muted shadow-[inset_0_0_0_1px_var(--eased-line)]",
};
const SWATCH: Record<Kind, string> = {
  meeting: "bg-surface-sunken shadow-[inset_0_0_0_1px_var(--eased-line)]",
  planned: "bg-brand",
  kept: "bg-[repeating-linear-gradient(135deg,var(--eased-line-strong)_0_1px,transparent_1px_3px)] shadow-[inset_0_0_0_1px_var(--eased-line)]",
  free: "shadow-[inset_0_0_0_1px_var(--eased-line-strong)]",
};

/** The hour lines down the grid, every hour; labelled every other one. */
const LINES = Array.from({ length: SPAN + 1 }, (_, i) => START + i);

/** The rail's glyphs for the views, in order: the week, the plans, the kept hours. */
const VIEW_ICONS = [
  <path key="week" d="M3 4.5h10v8H3zM3 7h10M6 3v3M10 3v3" />,
  <path key="plans" d="M6 5h7M6 8h7M6 11h5M3.5 5h.01M3.5 8h.01M3.5 11h.01" />,
  <path key="kept" d="M8 2.75 12.5 4.5v3.25c0 2.6-1.9 4.6-4.5 5.5-2.6-.9-4.5-2.9-4.5-5.5V4.5Z" />,
];

export function Week({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={product.label}
      data-wl-paper=""
      className={`flex min-w-0 overflow-hidden rounded-panel bg-bg text-left text-text shadow-floating ${className}`}
    >
      <div aria-hidden className="flex min-w-0 flex-1">
        <Rail />
        <div className="flex min-w-0 flex-1 flex-col bg-surface">
          <Bar />
          <div className="flex min-h-0 min-w-0 flex-1">
            <Grid />
            <Side />
          </div>
        </div>
      </div>
    </div>
  );
}

/** The app's rail: the mark, the views with the week open, and the signed-in person. */
function Rail() {
  return (
    <div className="flex w-11 shrink-0 flex-col items-center gap-1.5 border-e border-line-subtle py-2.5 max-sm:hidden">
      <Mark className="mb-2 size-4 text-brand" />
      {product.views.map((v, i) => (
        <span key={v} className={`grid size-7 place-items-center rounded-control-xs ${i === 0 ? "bg-surface-active text-text" : "text-text-muted"}`}>
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            {VIEW_ICONS[i]}
          </svg>
        </span>
      ))}
      <span className="mt-auto grid size-6 place-items-center rounded-full bg-brand-subtle font-mono text-[0.5625rem] text-brand-text">{product.initials}</span>
    </div>
  );
}

/** The window's top: the week, and its totals. */
function Bar() {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-pad-base gap-y-1.5 border-b border-line-subtle px-3 py-2.5">
      <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
        <Mark className="size-4 text-brand sm:hidden" />
        <span className="text-ui-sm font-semibold tracking-display">{product.title}</span>
        <span className="text-ui-xs text-text-muted">{product.range}</span>
      </div>
      <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 xl:ms-auto">
        {(Object.keys(product.kinds) as Kind[]).map((k) => (
          <li key={k} className="flex items-center gap-1.5 text-ui-xs whitespace-nowrap text-text-muted">
            <span className={`size-2.5 rounded-[3px] ${SWATCH[k]}`} />
            {product.kinds[k]}
            <span className="font-medium text-text tabular-nums">{hours(TOTALS[k])}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The days side by side, each block placed by its hours. */
function Grid() {
  return (
    <div className="flex min-w-0 flex-1 flex-col px-2 pb-2">
      <div className="grid grid-cols-[1.25rem_repeat(5,minmax(0,1fr))] sm:grid-cols-[1.5rem_repeat(5,minmax(0,1fr))] gap-x-1 py-1.5">
        <span />
        {product.days.map((d) => (
          <span key={d} className={`${LABEL} text-[0.625rem]`}>
            {d}
          </span>
        ))}
      </div>
      <div className="relative grid min-h-0 flex-1 grid-cols-[1.25rem_repeat(5,minmax(0,1fr))] sm:grid-cols-[1.5rem_repeat(5,minmax(0,1fr))] gap-x-1">
        {/* The hour lines and their labels, behind the days. */}
        <div className="pointer-events-none absolute inset-0">
          {LINES.map((h, i) => (
            <div key={h} className="absolute inset-x-0 flex items-center gap-1" style={{ top: `${(i / SPAN) * 100}%` }}>
              <span className="w-5 -translate-y-1/2 sm:w-6 text-[0.625rem] leading-none text-text-muted tabular-nums">{i % 2 === 0 && i < SPAN ? h : ""}</span>
              <span className="h-px flex-1 bg-line-subtle" />
            </div>
          ))}
        </div>
        <span />
        {product.days.map((d, day) => (
          <div key={d} className="relative">
            {product.blocks
              .filter((b) => b.day === day)
              .map((b) => {
                // A second line for the start time only where there is room for it.
                const tall = b.to - b.from >= 1.5;
                return (
                  <div
                    key={b.from}
                    className="absolute inset-x-0 overflow-hidden rounded-[5px] bg-surface"
                    style={{ top: `calc(${((b.from - START) / SPAN) * 100}% + 1px)`, height: `calc(${((b.to - b.from) / SPAN) * 100}% - 2px)` }}
                  >
                    <div className={`flex size-full px-1 sm:px-1.5 ${tall ? "flex-col pt-1" : "items-center"} ${BLOCK[b.kind]}`}>
                      <span className="truncate text-[0.625rem] leading-tight font-medium sm:text-ui-2xs">{b.title}</span>
                      {tall && <span className="truncate text-[0.625rem] leading-tight opacity-80 tabular-nums">{clock(b.from)}</span>}
                    </div>
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}

/** What Wendle was asked to fit in, with the hours it found for each. From sm. */
function Side() {
  return (
    <div className="flex w-40 shrink-0 flex-col gap-2.5 border-s border-line-subtle p-3 max-sm:hidden xl:w-48">
      <p className={`${LABEL} text-[0.625rem]`}>{product.tasksLabel}</p>
      <ul className="flex flex-col gap-2">
        {product.tasks.map((t) => {
          const got = placed(t.id);
          const short = t.hours - got;
          return (
            <li key={t.id} className="flex min-w-0 flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-ui-xs font-medium">{t.title}</span>
                <span className="shrink-0 text-ui-2xs text-text-muted tabular-nums">
                  {hours(got)}/{hours(t.hours)}
                </span>
              </div>
              <span className="relative h-1 overflow-hidden rounded-full bg-surface-sunken">
                <span className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${Math.min(1, got / t.hours) * 100}%` }} />
              </span>
              <span className={`text-ui-2xs ${short > 0 ? "text-brand-text" : "text-text-muted"}`}>
                {short > 0 ? product.short(hours(short)) : product.due(t.due)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
