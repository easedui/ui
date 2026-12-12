# Progress

A progress bar on Base UI's Progress, with a rolling value and an indeterminate sweep that hands over to the bar as soon as a value arrives.

## When to use

- A task with a known length: an upload, an export, a migration, steps of an import.
- A task that starts with an unknown length and learns it later: pass `null` until the first value arrives.
- A quota or usage meter that fills towards a limit, such as storage used.

## When not to use

- A short wait with no measurable progress, inside a button or beside a label: use a [Spinner](/components/spinner).
- Content that is loading into a known layout: use a [Skeleton](/components/skeleton).

## Usage

```tsx upload-progress.tsx
import { Progress } from "@/components/eased/progress/progress";

export function UploadProgress({ sent }: { sent: number | null }) {
  return <Progress label="Launch film final.mov" value={sent} max={842} />;
}
```

## Examples

### Indeterminate

`null` sweeps a segment across the track until the length is known; the value is hidden meanwhile.

```tsx
<Progress label="Processing" value={null} />
```

### Units instead of a percentage

`format` shows and speaks the value itself rather than a percentage.

```tsx
<Progress
  label="Storage"
  value={7.4}
  max={10}
  format={{ style: "unit", unit: "gigabyte", maximumFractionDigits: 1 }}
  successOnComplete={false}
  size="sm"
/>
```

## API reference

### Progress

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number \| null` | | Current value. `null` is indeterminate. |
| `min` / `max` | `number` | `0` / `100` | |
| `label` | `ReactNode` | | Visible label and the accessible name. |
| `aria-label` | `string` | | The accessible name when there is no `label`. |
| `showValue` | `boolean` | `true` | The rolling value on the right of the label row; hidden while indeterminate. |
| `format` | `Intl.NumberFormatOptions` | whole-number percent | Formats the shown and spoken value. |
| `locale` | `Intl.LocalesArgument` | | |
| `getAriaValueText` | `(formattedValue: string, value: number \| null) => string` | | The spoken value, e.g. `` (f) => `${f} uploaded` ``. |
| `size` | `"sm" \| "md"` | `"md"` | 4px or 6px track. |
| `successOnComplete` | `boolean` | `true` | The bar turns success green at `max`. |
| `className` | `string` | `""` | Appended to the root's classes. |

Values outside `min` and `max` are clamped for the bar and the shown value.

## Accessibility

- Base UI renders `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-valuetext`; while indeterminate there is no `aria-valuenow`.
- The label names the bar; without a visible label, pass `aria-label`.
- The visible rolling value is hidden from assistive tech, so the value is read once, from the progressbar.

## Motion

The bar rides the smooth spring, which never overshoots, so it never reads past the real value. It is a full-width bar sliding in from the left rather than a growing width, so its rounded end never squashes. The value rolls its digits. An unknown length sweeps a 40% segment across the track every 1.6s on an accelerate–decelerate curve, paused while off-screen, and fades out as the bar fades in the moment a value arrives. Completing turns the bar green over 150ms. Reduced motion: the bar jumps to each value and the sweep becomes a still, faint full-width tint.

## Notes for AI

Use Progress whenever there is a number to show, and pass `null` (not 0) while the length is unknown so it sweeps instead of sitting empty. Give it a `label` that names the task, and `format` when the units mean more than a percentage; turn off `successOnComplete` for meters where full is not success.

Do not animate the value yourself or throttle updates for smoothness: the spring smooths jumps, and the value rolls. Do not swap between a spinner and a bar when the length becomes known; the indeterminate state already hands over.

## Related

- [Spinner](/components/spinner): a wait with nothing to measure.
- [Number Roll](/components/number-roll): the rolling value on its own.
- [Skeleton](/components/skeleton): placeholders for loading content.
