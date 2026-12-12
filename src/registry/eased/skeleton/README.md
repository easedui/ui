# Skeleton

Loading placeholders with one page-wide shimmer, which hand off to the real content in place when it arrives.

## When to use

- Content loading into a layout you already know: a profile header, a list of rows, a card's text.
- Wrapping the real component while its data loads, so the placeholder is exactly its size and nothing shifts at the handoff.
- Several placeholders on one screen, which should shimmer as one band rather than each on its own beat.

## When not to use

- A wait with no layout to stand in for, or an action in progress: use a [Spinner](/components/spinner).
- A task with measurable progress: use [Progress](/components/progress).

## Usage

Wrap the real content and pass `loading`. While data is missing, render stand-in text of a typical length so the placeholder takes its size.

```tsx profile-header.tsx
import { Avatar } from "@/components/eased/avatar/avatar";
import { Skeleton } from "@/components/eased/skeleton/skeleton";

export function ProfileHeader({ user }: { user?: { name: string; role: string; photo: string } }) {
  return (
    <div className="flex items-center gap-3">
      <Skeleton loading={!user} className="rounded-pill">
        <Avatar name={user?.name ?? "Maya Okafor"} src={user?.photo} />
      </Skeleton>
      <div className="flex flex-col">
        <Skeleton loading={!user} text>
          <p className="text-ui font-medium">{user?.name ?? "Maya Okafor"}</p>
        </Skeleton>
        <Skeleton loading={!user} text>
          <p className="text-ui-sm text-text-muted">{user?.role ?? "Product designer"}</p>
        </Skeleton>
      </div>
    </div>
  );
}
```

## Examples

### Plain blocks

Without children a skeleton is a block; size and round it with classes.

```tsx
<Skeleton className="h-24 w-full rounded-panel" />
```

### Paragraph

`SkeletonText` draws lines sized for 13–14px text, the last one shorter.

```tsx
<SkeletonText lines={4} loading={!summary} />
```

## API reference

### Skeleton

| Prop | Type | Default | Description |
|---|---|---|---|
| `loading` | `boolean` | `true` | While true the shimmer shows; set it false to hand off to `children`. |
| `children` | `ReactNode` | | The real content, laid out invisibly and inert while loading. Without children the skeleton is a plain block. |
| `text` | `boolean` | `false` | Cover the middle 60% of each line box, so it reads as a line of text. |
| `block` | `boolean` | `false` | Lay the wrapper out as a block instead of inline, for cards and rows. |
| `className` | `string` | | Size and radius classes. Default radius `rounded-control-xs`; pass `rounded-pill` for avatars. |

### SkeletonText

| Prop | Type | Default | Description |
|---|---|---|---|
| `lines` | `number` | `3` | Number of lines; the last one is shorter. |
| `loading` | `boolean` | `true` | |
| `className` | `string` | `""` | |

## Accessibility

- A skeleton wrapping content sets `aria-busy` while loading, and the stand-in content is `inert`, so it cannot be focused, clicked or read until it arrives.
- The shimmer itself is hidden from assistive tech. Announce the loaded state yourself if it matters, for example in a live region.

## Motion

Every skeleton paints the same viewport-space highlight and every shimmer is pinned to the same start time, so a single band sweeps across the whole page every 2s instead of each block flashing on its own beat. When loading ends the shimmer fades out as the content fades in from a 4px blur in the same box. Reduced motion: a still tint, and an opacity handoff in 100ms.

The shared sweep has limits. The band is painted with `background-attachment: fixed`, which iOS Safari ignores, so there each skeleton sweeps its own box (still on the shared beat). Inside an ancestor that keeps a `transform` or `will-change` (an entrance animation that never resets), the background becomes relative to that element; end entrances with `transitionEnd: { transform: "none" }`. The loop does not pause off-screen: skeletons are short-lived.

## Notes for AI

Prefer wrapping the real component in Skeleton over drawing separate placeholder shapes: pass stand-in content of a typical length while data is missing (`user?.name ?? "Maya Okafor"`), and the placeholder will match the loaded layout exactly. Use `text` for text, a `rounded-*` class for avatars and media, and `block` when the wrapper should fill its row.

Do not swap between a skeleton tree and the loaded tree with a conditional: keep the same Skeleton mounted and flip `loading`, so the handoff animates in place. Do not add your own shimmer or pulse.

## Related

- [Spinner](/components/spinner): a wait with no layout to stand in for.
- [Progress](/components/progress): a task with measurable progress.
- [Avatar](/components/avatar): a picture to wrap while the person loads.
