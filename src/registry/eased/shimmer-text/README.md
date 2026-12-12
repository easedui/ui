# Shimmer Text

A soft band of light sweeps across a label while something is working: "Searching 14 sources…". Status changes swap in through Text Swap without restarting the band.

## When to use

- The status line of an AI agent or tool call while it runs: "Reading 4 pages…".
- A label that names the work in progress, where a spinner alone would say too little.
- Several running items in a list, which should shine together rather than out of step.

## When not to use

- Loading placeholders for content that has not arrived: use [Skeleton](/components/skeleton).
- Work with a known amount left: use [Progress](/components/progress).
- A reasoning model's "Thinking…" line with a timer and a fold: use [Thinking Bar](/components/thinking-bar), which is built on this.

## Usage

```tsx search-status.tsx
import { ShimmerText } from "@/components/eased/shimmer-text/shimmer-text";

export function SearchStatus({ status, running }: { status: string; running: boolean }) {
  return (
    <ShimmerText active={running} className="text-text-secondary">
      {status}
    </ShimmerText>
  );
}
```

## Examples

### Multi-line copy

Swapped text does not wrap. Pass `swap={false}` for a paragraph; the band still sweeps every line.

```tsx
<ShimmerText swap={false}>Comparing the three vendor contracts against your standard terms…</ShimmerText>
```

### A different band colour

The text colour is the base the band sweeps over; `--shimmer-highlight` sets the band.

```tsx
<ShimmerText className="text-brand-text [--shimmer-highlight:var(--eased-text)]">Deploying to production…</ShimmerText>
```

## API reference

### ShimmerText

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | | The text. Loading labels end with `…`. |
| `active` | `boolean` | `true` | Turning it off fades the band out where it is (300ms) instead of cutting it mid-sweep. |
| `duration` | `number` | `2.4` | Seconds per cycle: the sweep takes the first 70%, then the band rests off the right edge. |
| `swap` | `boolean` | on for strings and numbers | Route changes through Text Swap: the old status lifts and blurs out, the new one rises in, and the box springs to its width with a left-to-right reveal. Swapped text does not wrap; pass `false` for multi-line copy. |
| `className` | `string` | `text-text-muted` | The text colour is the base the band sweeps over. Set `[--shimmer-highlight:…]` to change the band (default the `text` token). |
| `style` | `CSSProperties` | | |

## Accessibility

- The text stays real text, so it can be selected and is read by screen readers as written; the band is a background clipped to the glyphs.
- It is not a live region. If status changes should be announced, put it inside one.
- Forced-colours mode draws plain text with no band.

## Motion

One 5em band of light, the same width on a short label and a long one, crosses the text on a soft in-out curve every 2.4s. Every shimmer on the page shares one phase, pinned to the document timeline, so a status that swaps mid-sweep carries the band on, and a list of them shines together. A finished one lets its band fade where it is over 300ms. The sweep pauses off-screen. Under reduced motion there is no sweep, and status changes cross-fade in 100ms instead of lifting.

## Notes for AI

Pass the status as a plain string child so it swaps smoothly, and set `active={false}` when the work finishes rather than unmounting, so the band fades out in place. Colour it with a `text-*` class; the band adapts to both themes on its own.

Do not wrap it in another text-swap or fade animation, and do not restart it with a `key` when the status changes: that breaks the shared phase. Do not use it on a whole paragraph of content people need to read.

## Related

- [Thinking Bar](/components/thinking-bar): the reasoning line that uses this shimmer while a model thinks.
- [Text Swap](/components/text-swap): the label swap it uses for status changes.
- [Skeleton](/components/skeleton): placeholders that share one page-wide shimmer.
