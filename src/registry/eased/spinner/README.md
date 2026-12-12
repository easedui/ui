# Spinner

A quarter arc turning on a faint ring, the eased.dev status-badge mark, that announces itself to screen readers unless visible text already does.

## When to use

- A short wait with nothing to measure: saving, signing in, fetching search results.
- Inside a button or beside a label while an action runs.
- A small area that is refreshing, where a skeleton would be too much.

## When not to use

- A task with measurable progress, or one that takes more than a few seconds: use [Progress](/components/progress).
- Content loading into a known layout: use a [Skeleton](/components/skeleton).
- A pending button: [Button](/components/button) already renders this spinner while it is loading.

## Usage

```tsx saving.tsx
import { Spinner } from "@/components/eased/spinner/spinner";

export function Saving() {
  return (
    <p className="flex items-center gap-2 text-ui-sm text-text-muted">
      <Spinner size="sm" label={false} className="text-current" />
      Saving changes…
    </p>
  );
}
```

## Examples

### On its own

With no visible text, the default label is announced.

```tsx
<Spinner label="Loading messages" />
```

### Larger or custom sizes

`lg` sits beside 16px text; a number sets any diameter in px, and the ring's weight scales with it.

```tsx
<Spinner size="lg" />
<Spinner size={32} className="text-brand" />
```

## API reference

### Spinner

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | `sm` 14px beside 12px text, `md` 16px beside 13–14px, `lg` 20px beside 16px, or any diameter in px. |
| `label` | `string \| false` | `"Loading"` | The announced name. `false` when visible text beside it already says what is happening. |
| `className` | `string` | `"text-text-muted"` | The colour comes from `currentColor`; set a text colour class here. |

## Accessibility

- With a label it is `role="status"` named by the label, e.g. "Loading" or "Saving".
- With `label={false}` it is hidden from assistive tech, so "Saving changes…" beside it is not read twice.
- The colour follows the text colour, so the arc keeps the contrast of the text it sits beside.

## Motion

One linear turn every 900ms, run by a CSS animation on the compositor, so it keeps spinning while the main thread is busy. It pauses while off-screen. Reduced motion: the arc freezes in place.

## Notes for AI

Use Spinner for short, unmeasured waits, `size="sm"` inside buttons and beside small text. Pass `label={false}` whenever visible text describes the wait, and a specific `label` ("Saving") otherwise.

Do not add a spinner to an Eased Button or Search Field yourself: they render this same spinner while loading. Do not set its size with width or height classes; use `size`, so the ring's weight scales too.

## Related

- [Progress](/components/progress): a bar for waits you can measure.
- [Skeleton](/components/skeleton): placeholders that hold the layout.
- [Button](/components/button): renders this spinner while loading.
