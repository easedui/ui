# Cells kit

Six table cells that make rows look finished: a person, a status, a number with its change, a progress meter, a relative time and an ID. They work in any table and size themselves to an Eased [Table](/components/table)'s density.

## When to use

- Filling the columns of a data table: accounts, invoices, users, jobs.
- A metric column where both the value and its change matter: revenue with its month-on-month delta.
- Times that should read as "2 hr. ago" but keep the full date one hover away.
- Order, invoice or run IDs people copy into another tool.

## When not to use

- A single headline number outside a table: use [Number Roll](/components/number-roll).
- A progress bar for a task that is running now: use [Progress](/components/progress).
- A status chip on its own, outside a row: use [Badge](/components/badge).

## Usage

```tsx accounts-table.tsx
import { DeltaCell, PersonCell, ProgressCell, StatusCell } from "@/components/eased/cells/cells";
import { easedColumns, Table } from "@/components/eased/table/table";

type Account = { id: string; name: string; mrr: number; delta: number; onboarding: number; state: string };

const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const col = easedColumns<Account>();
const columns = col.columns([
  col.accessor("name", { header: "Account", cell: (c) => <PersonCell name={c.getValue()} />, meta: { emphasis: true, grow: true } }),
  col.accessor("mrr", {
    header: "MRR",
    cell: (c) => <DeltaCell value={c.getValue()} delta={c.row.original.delta} format={usd} />,
    meta: { align: "end" },
  }),
  col.accessor("onboarding", { header: "Onboarding", cell: (c) => <ProgressCell value={c.getValue()} label="Onboarding" /> }),
  col.accessor("state", { header: "Status", cell: (c) => <StatusCell tone="success" live>{c.getValue()}</StatusCell> }),
]);

export function AccountsTable({ accounts }: { accounts: Account[] }) {
  return <Table label="Accounts" data={accounts} columns={columns} getRowId={(r) => r.id} />;
}
```

## Examples

### Metrics where down is good

Pass `invert` for churn, latency or cost, so a fall reads as success.

```tsx
<DeltaCell value={182} delta={-0.081} format={{ style: "unit", unit: "millisecond" }} invert />
```

### Times and IDs

```tsx
<RelativeTimeCell date={invoice.issuedAt} />
<IdCell id="INV-2041" copyable />
```

## API reference

### PersonCell

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | | The name, and the avatar's initials when there is no image. |
| `src` | `string` | | Avatar image URL. |
| `detail` | `ReactNode` | | A second line (email, role), shown only in comfortable tables. |

A 24px avatar in dense tables, 32px in comfortable ones.

### StatusCell

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | | The status label. |
| `tone` | `"neutral" \| "brand" \| "success" \| "warning" \| "danger" \| "info"` | `"neutral"` | The Badge tone. |
| `live` | `boolean` | `false` | The dot breathes, for states happening now ("Running", "Live"). |

### DeltaCell

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | | The number; it rolls when it changes. |
| `delta` | `number` | | The change as a fraction: `0.124` is +12.4%. |
| `format` | `Intl.NumberFormatOptions` | | How `value` is formatted, e.g. currency. |
| `locale` | `Intl.LocalesArgument` | | |
| `invert` | `boolean` | `false` | A fall reads as success and a rise as warning. |

A rise is success and a fall is warning, never danger. A change under 0.05% shows as a muted 0%. The delta sits in a fixed-width track, so values and deltas each keep one right edge down the column.

### ProgressCell

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | | |
| `max` | `number` | `100` | |
| `label` | `string` | | The meter's accessible name. |
| `locale` | `Intl.LocalesArgument` | | Formats the percentage. |

The track and the percentage have fixed widths, so every row's bar starts and ends on the same lines.

### RelativeTimeCell

| Prop | Type | Default | Description |
|---|---|---|---|
| `date` | `Date \| string \| number` | | |
| `now` | `Date \| number` | | Render relative to this instant instead of a live clock: tests, fixtures, server output. |
| `locale` | `Intl.LocalesArgument` | | |

Renders a `<time>` with the ISO date as `dateTime` and the full date and time as its `title`. Under 45 seconds it reads "just now". It updates on a shared 30-second clock and shows the short date before hydration, so server and client markup agree. `formatRelative(date, now, locale)` is exported for use elsewhere.

### IdCell

| Prop | Type | Default | Description |
|---|---|---|---|
| `id` | `string` | | Shown in mono with slashed zeros. |
| `copyable` | `boolean` | `false` | Adds a copy button that appears on row hover or focus. |

The copy button always holds its space, so nothing shifts when it appears. Hover reveal needs a `group` class on the row, which an Eased Table row has.

Put `DeltaCell` and any other numeric cell in an `align: "end"` column.

## Accessibility

- `DeltaCell` hides its arrow and percentage and speaks "up 12.4%", "down 3.8%" or "unchanged" instead, so the colour is never the only signal.
- `ProgressCell` is a `role="meter"` with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`; name it with `label`.
- `IdCell`'s button is named "Copy INV-2041", and a polite live region announces "Copied".
- `RelativeTimeCell` keeps the full date in the `title` and the machine-readable date in `dateTime`.

## Motion

Values roll digit by digit on the snappy spring, in the direction they change. A meter fills from empty the first time it scrolls into view, then glides on the smooth spring with no overshoot and turns green at 100%. A live status dot breathes on a 2.4s cycle and pauses while off-screen. The copy icon swaps to a tick with Eased's text swap (out up 3px, in from 4px below with a soft blur) and swaps back after 1.4s. Under reduced motion values and meters change at once, the dot stays still and the icon swap is a short fade.

## Notes for AI

Use these cells as the `cell` renderers of TanStack columns made with `easedColumns<T>()`, in an Eased Table. Give `DeltaCell` its delta as a fraction, not a percentage, and set `invert` for metrics where lower is better. Pass a fixed `now` to `RelativeTimeCell` when rendering fixtures or tests so the output is stable.

Do not wrap `DeltaCell` values in your own number formatting or animation: pass `format` and let it roll. Do not add your own copy button or tooltip next to `IdCell`, or your own live region for deltas; each cell already handles its announcement.

## Related

- [Table](/components/table): the hairline table these cells are made for.
- [Badge](/components/badge): what `StatusCell` renders.
- [Avatar](/components/avatar): what `PersonCell` renders.
- [Number Roll](/components/number-roll): the rolling number inside `DeltaCell`.
