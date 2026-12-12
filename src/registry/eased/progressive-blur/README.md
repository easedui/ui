# Progressive Blur

A blur that ramps from nothing to 20px over 80px toward an edge, built from stacked masked backdrop layers, for sticky headers, bottom bars and composers.

## When to use

- A header or toolbar floating over a scrolling list, where content should soften as it passes under instead of meeting a hard frosted strip.
- A bottom bar or a chat composer over a feed or a conversation.
- Any edge where the blur should appear only once content is actually underneath: link it to the scroller.

## When not to use

- Fading a scroller's own edges where there is more to scroll, with no bar on top: use a [Scroll Area](/components/scroll-area).
- A solid header that content scrolls behind out of sight: a plain background is cheaper.

## Usage

Place it as a sibling over the scroller, in a positioned parent, and render the header after it.

```tsx inbox.tsx
import { useRef } from "react";
import { ProgressiveBlur } from "@/components/eased/progressive-blur/progressive-blur";

export function Inbox() {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <div className="relative h-96">
      <div ref={scroller} className="h-full overflow-y-auto pt-12">…</div>
      <ProgressiveBlur side="top" size={72} scrollRef={scroller} />
      <header className="absolute inset-x-0 top-0 h-12">Inbox</header>
    </div>
  );
}
```

## Examples

### Under a composer

At the bottom edge, a linked blur shows while there is more below and fades out at the end of the conversation.

```tsx
<div className="relative h-[32rem]">
  <div ref={thread} className="h-full overflow-y-auto pb-24">…</div>
  <ProgressiveBlur side="bottom" size={96} scrollRef={thread} className="z-10" />
  <div className="absolute inset-x-3 bottom-3 z-20">
    <Composer onSubmit={send} />
  </div>
</div>
```

### Fixed strength

Without a scroller, set `strength` (a number or a MotionValue from 0 to 1).

```tsx
<ProgressiveBlur side="bottom" strength={0.6} tint={false} />
```

## API reference

### ProgressiveBlur

| Prop | Type | Default | Description |
|---|---|---|---|
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | The edge the blur is strongest at; it pins itself flush to that edge. |
| `size` | `number` | `80` | Ramp length in px. |
| `maxBlur` | `number` | `20` | Blur at the edge, px. |
| `layers` | `number` | `6` | More is smoother and costs more GPU. At least 2. |
| `tint` | `boolean` | `true` | A surface-coloured scrim under the ramp, so text over busy content stays legible. |
| `scrollRef` | `RefObject<HTMLElement \| null> \| HTMLElement \| null` | | Links strength to scroll. Top and left fade in as you scroll away from the start; bottom and right show while there is more to scroll. |
| `scrollRange` | `number` | `size` | Scroll distance to full strength, px. |
| `strength` | `number \| MotionValue<number>` | `1` | Strength from 0 to 1, when there is no `scrollRef`. |
| `className` | `string` | `""` | Position and stacking, e.g. `z-10`. |

A ref whose scroller mounts later links on the next render. Rows added or resized later re-measure at once.

## Accessibility

- It is `aria-hidden` and never takes pointer events, so clicks and scrolling pass through to the content underneath.
- The tint keeps text in the header legible over busy content; keep it on unless the bar has its own background.

## Motion

Six stacked backdrop layers, each double the last one's radius and masked to an overlapping band, so content softens gradually toward the edge. Linked to a scroller, strength follows the scroll position directly, with no animation of its own, so reduced motion needs no separate branch. Browsers without `backdrop-filter` show the tint only.

## Notes for AI

Put ProgressiveBlur as a sibling of the scroller, not inside it (it would scroll away), in a parent with `position: relative`, and render the header or bar after it so the bar sits on top. Pass `scrollRef` whenever there is a scroller, so the blur is gone when nothing is underneath.

Do not put `opacity`, `filter` or `mask` on it or on any ancestor up to the scroller: any of them becomes the backdrop root and the blur goes blank. That is why strength is applied as each layer's own opacity; fade it with `strength`, never with a wrapper.

## Related

- [Scroll Area](/components/scroll-area): a scroller whose edges fade where there is more.
- [Composer](/components/composer): a message input to float over a conversation.
