# Text

Set body text, labels and metadata on Eased's UI scale, with each size's line height and tracking paired for you.

## When to use

- Get readable body copy and descriptions without picking leading and tracking by hand.
- Keep list rows tidy: truncate a subject to one line, or clamp a preview to two.
- Line up times, prices and counts in a column with tabular figures.

## When not to use

- Page and section titles: use [Heading](/components/heading).
- Rendered markdown or rich text: use [Prose](/components/prose).
- Words or numbers that change in place: use [Text Swap](/components/text-swap) or [Number Roll](/components/number-roll).

## Usage

```tsx thread-row.tsx
import { Text } from "@/components/eased/text/text";

export function ThreadRow() {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <Text as="span" weight="medium" truncate>
        Priya Raman
      </Text>
      <Text size="sm" tone="muted" lineClamp={2}>
        Legal signed off on the indemnity clause. The only open item is the auto-renewal notice period.
      </Text>
    </div>
  );
}
```

## Examples

### Tabular figures

Use `tabular` for numbers that change or line up in a column, so digits don't shift width.

```tsx
<Text as="span" size="xs" tone="muted" tabular>9:41</Text>
```

### Tones

Use `secondary` for descriptions, `muted` for metadata and `disabled` to match a disabled control.

```tsx
<Text tone="secondary">Your payout of $18,420.55 is on the way.</Text>
<Text size="sm" tone="muted">Expected Tuesday, October 21</Text>
```

## API reference

### Text

| Prop | Type | Default | Description |
|---|---|---|---|
| `as` | `ElementType` | `"p"` | The element it renders. Use `"span"` inline and `"div"` for blocks. |
| `size` | `"2xs" \| "xs" \| "sm" \| "base" \| "md" \| "lg"` | `"base"` | 11, 12, 13, 14, 16 or 18px. |
| `tone` | `"default" \| "secondary" \| "muted" \| "disabled"` | `"default"` | Body and labels, descriptions, metadata, or disabled. |
| `weight` | `"regular" \| "medium"` | `"regular"` | 400 or 500. Nothing goes heavier at UI sizes. |
| `tabular` | `boolean` | `false` | Tabular figures. |
| `truncate` | `boolean` | `false` | One line with an ellipsis. |
| `lineClamp` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | | Clamps to this many lines with an ellipsis. |
| `className` | `string` | `""` | Appended to the element's classes. |

Every other attribute of the `as` element passes through. Text wraps with `text-pretty` unless `truncate` or `lineClamp` is set; `truncate` wins over `lineClamp`.

## Accessibility

- It adds no role: the element you pass to `as` carries the meaning. Use `"p"` for paragraphs and `"span"` inside another element.
- Truncated and clamped text stays whole in the DOM, so screen readers read all of it. Sighted users only see the cut version; show the rest on the next screen or in a [Tooltip](/components/tooltip) when it matters.
- Keep `tone="muted"` and `tone="disabled"` for secondary information, not for text someone must read to act.

## Responsive

Text has `min-w-0`, so `truncate` and `lineClamp` work inside flex and grid children without extra wrappers. Sizes are fixed and don't change with the viewport.

## Motion

None. Pair it with Text Swap or Number Roll when the words or digits change.

## Notes for AI

Pick Text for any copy that isn't a heading or rendered markdown. Set `as="span"` inside rows, buttons and other inline contexts, since the default is a `p`. Use `size`, `tone` and `weight` instead of Tailwind text classes.

Don't add `leading-*`, `tracking-*` or `font-semibold`: the size already pairs leading and tracking, and UI text stops at medium. Don't wrap it in an extra `min-w-0` div to make truncation work; it already has `min-w-0`.

## Related

- [Heading](/components/heading): titles from 16 to 60px with the outline set apart.
- [Prose](/components/prose): typography for rendered markdown.
- [Number Roll](/components/number-roll): digits that roll when a number changes.
