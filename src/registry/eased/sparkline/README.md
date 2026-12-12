# Sparkline

A word-sized line chart with no axes that fills its container's width. It draws in once, rings its newest point in the surface colour, and morphs to new values from the shape on screen.

## When to use

- The trend beside a headline number: signups, revenue, active users over the last 30 days.
- A column of small trends in a list or table row, one per metric.
- A compact chart people can scrub to read a single day's value (`interactive`).

## When not to use

- When people need axes, gridlines or several series to compare: use [Area Chart](/components/area-chart).
- A single value against a goal: use [Progress](/components/progress).

## Usage

```tsx signups-trend.tsx
import { Sparkline } from "@/components/eased/sparkline/sparkline";

export function SignupsTrend({ signups }: { signups: number[] }) {
  return <Sparkline values={signups} label="Signups, last 30 days" />;
}
```

## Examples

### Scrubbable with a wash

`interactive` adds a crosshair and a small readout; `formatIndex` labels each point, usually with its date.

```tsx
const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

<Sparkline
  values={visitors}
  label="Daily active users, last 30 days"
  height={56}
  area
  interactive
  format={(v) => int.format(v)}
  formatIndex={(i) => dates[i]}
/>
```

### Colour by health

Any colour token works. `chartColor(n)` gives the nth chart colour.

```tsx
import { chartColor } from "@/components/eased/_primitives/chart-core/tokens";

<Sparkline values={latency} label="p95 latency" height={20} color={healthy ? chartColor(1) : "var(--eased-warning)"} />
```

## API reference

### Sparkline

| Prop | Type | Default | Description |
|---|---|---|---|
| `values` | `readonly number[]` | | Oldest first, evenly spaced. |
| `label` | `string` | | Accessible name; a first, last, low and high summary is appended. |
| `color` | `string` | `var(--eased-chart-1)` | Any colour token, or `chartColor(n)`. |
| `height` | `number` | `32` | Pixels. The width follows the container. |
| `area` | `boolean` | `false` | A soft wash under the line. |
| `dot` | `boolean` | `true` | Marks the newest point, ringed in the surface colour. Set `--chart-surface` when it sits on a different background. |
| `curve` | `"monotone" \| "linear"` | `"monotone"` | |
| `zero` | `boolean` | `false` | Include zero in the range, for counts and money. Off, the line uses the full height to show shape. |
| `interactive` | `boolean` | `false` | Scrub for a readout; the sparkline becomes a keyboard slider. |
| `format` | `(value: number) => string` | up to one decimal | Formats values for the readout and screen readers. |
| `formatIndex` | `(index: number) => string` | | The label of point `i`, e.g. its date. |
| `onActiveChange` | `(index: number \| null) => void` | | The scrubbed point, or null when scrubbing ends. |
| `className` | `string` | `""` | |

## Keyboard

With `interactive`:

| Key | Action |
|---|---|
| `Tab` | Focuses the sparkline on its newest point. |
| `←` / `→` | Moves one point back or forward (`↓` / `↑` too). |
| `Page Down` / `Page Up` | Moves a tenth of the points. |
| `Home` / `End` | First or last point. |
| `Escape` | Hides the readout. |

## Accessibility

- Static, it is `role="img"` named "Signups, last 30 days: 120 to 184, low 96, high 201", using `format`.
- Interactive, it is a `role="slider"` whose `aria-valuetext` reads the point's label and value, e.g. "Oct 18: 2,410".
- Touch scrubbing leaves vertical page scroll alone.

## Motion

It draws in left to right over 0.9s the first time a third of it scrolls into view, and the newest point fades and scales in as a ringed dot at the end of the draw. New values morph the line from the shape on screen on the smooth spring instead of redrawing it, so a range switch reads as one change. While scrubbing, the crosshair glides between points and the marker follows on the snappy spring. Reduced motion: the line is drawn at once and new values replace it without morphing.

## Notes for AI

Give Sparkline a container with a width, a `label` that names the metric and period, and a `format` that matches the number beside it. Keep `zero` off for trends and turn it on when the absolute size matters. Use `interactive` only where there is room for the readout above it.

Do not add axes, gridlines or a tooltip of your own, and do not re-key it to replay the draw on new data: changing `values` morphs it from the current shape.

## Related

- [Area Chart](/components/area-chart): a full chart with axes and a crosshair.
- [Number Roll](/components/number-roll): the rolling value that usually sits beside it.
