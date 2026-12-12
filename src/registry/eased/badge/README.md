# Badge

A status or count chip: counts roll their digits, a count-only badge comes and goes with its count, and a live dot breathes.

## When to use

- A short status on a row or a card: Operational, Degraded, Beta, Draft.
- An unread or pending count on a nav item or a tab, which should disappear at zero.
- A label with a number: "Queued 4".

## When not to use

- A message that needs a sentence or an action: use an [Alert](/components/alert).
- Something a person can click, toggle or remove: use a [Button](/components/button) or a [Toggle Group](/components/toggle-group).
- A large standalone number: use [Number Roll](/components/number-roll) at the size you need.

## Usage

```tsx service-status.tsx
import { Badge } from "@/components/eased/badge/badge";

export function ServiceStatus({ unread }: { unread: number }) {
  return (
    <div className="flex items-center gap-2">
      <Badge tone="success" dot="live">Operational</Badge>
      <Badge count={unread} tone="brand" aria-label={`${unread} unread`} />
    </div>
  );
}
```

## Examples

### Tones and dots

Six tones, each a subtle fill with text in the state colour. `dot` adds a status dot in the text colour.

```tsx
<Badge tone="warning" dot>Degraded</Badge>
<Badge tone="info">Beta</Badge>
<Badge tone="danger" dot>Failed</Badge>
```

### Counts

A badge with a label shows its count after the label. A count-only badge leaves at 0 unless `showZero` is set; keep it mounted and let the count drive it.

```tsx
<Badge count={4}>Queued</Badge>
<Badge count={128} max={99} />  {/* shows 99+ */}
<Badge count={0} showZero />
```

## API reference

### Badge

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | | The label. Optional for count-only badges. |
| `count` | `number` | | Rolls when it changes. Shown after the label. |
| `max` | `number` | `99` | Counts above this show as `max+`. |
| `showZero` | `boolean` | `false` | Keep a count-only badge at 0; otherwise it leaves. |
| `dot` | `boolean \| "live"` | `false` | A status dot before the label; `"live"` breathes. |
| `tone` | `"neutral" \| "brand" \| "success" \| "warning" \| "danger" \| "info"` | `"neutral"` | |
| `size` | `"sm" \| "md"` | `"sm"` | 20px or 24px tall. |
| `locale` | `Intl.LocalesArgument` | | Formats the count. |
| `aria-label` | `string` | | Spoken instead of the visible text. |
| `className` | `string` | `""` | Appended to the badge's classes. |

## Accessibility

- With `aria-label`, the label is read and the visible text and count are hidden from assistive tech, so "3 unread" is read instead of "3".
- Without it, the visible text and the formatted count are read as they are.
- The dot is decorative and hidden; the tone colour is never the only signal, so the label must say the state.
- The badge is not a live region: a changing count is not announced on its own.

## Motion

Counts roll their digits in the direction of change on the snappy spring. A count-only badge pops in from 0.85 scale on the snappy spring and leaves in 100ms to 0.9, faster than it came. The live dot's halo swells to 2.25× and fades back every 2.4s, and pauses while off-screen. Reduced motion: the badge fades in and out in 100ms with no scale, the count changes without rolling, and the halo stops.

## Notes for AI

Use Badge for short statuses and counts. Pass `count` rather than putting a number in `children`, so it rolls and respects `max`, and give count-only badges an `aria-label` that says what is counted.

Do not wrap a count-only badge in your own conditional to hide it at zero: keep it mounted so it can animate out. Do not use the tone alone to carry meaning; the label should name the state.

## Related

- [Number Roll](/components/number-roll): the rolling digits on their own.
- [Avatar](/components/avatar): a picture to pair with a status badge.
- [Alert](/components/alert): a status that needs a sentence.
