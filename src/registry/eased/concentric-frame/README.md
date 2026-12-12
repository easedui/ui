# Concentric Frame

A layout primitive that keeps nested corners parallel: it owns its padding, radius and border, and hands the inner radius (outer − padding − border) to everything inside as CSS variables.

## When to use

- A rounded container with rounded things inside it, where the inner corners should follow the outer one: a media card with its cover image, a player with a button group, a tile with an inset well.
- Frames nested several deep: a frame with no `radius` continues its parent's curve, so each level rounds a little less.
- Geometry that has to match the rendered corners (guides, a canvas, an SVG): `useFrame()` gives the numbers in px.

## When not to use

- A card with its own parts and a clickable state: use [Card](/components/card).
- Superellipse corners on large surfaces: use [Squircle](/components/squircle).
- A single rounded box with nothing rounded inside: a `rounded-*` class is enough.

## Usage

```tsx now-playing.tsx
import { Frame, FrameInner } from "@/components/eased/concentric-frame/concentric-frame";

export function NowPlaying() {
  return (
    <Frame radius={24} pad={10} className="flex w-72 flex-col gap-3 border-line-subtle bg-surface">
      <FrameInner className="aspect-[2/1] overflow-hidden">
        <img src="/covers/slow-light.jpg" alt="" className="size-full rounded-[inherit] object-cover" />
      </FrameInner>
      <p className="px-1 text-ui font-medium text-text">Slow Light</p>
    </Frame>
  );
}
```

## Examples

### Nested frames

A frame inside a frame takes the parent's inner radius as its outer one, so the button group below rounds at 24 − 10 − 1 = 13px and its buttons at 13 − 4 = 9px.

```tsx
<Frame radius={24} pad={10} className="border-line-subtle bg-surface">
  <Frame pad={4} border={0} className="flex gap-1 bg-surface-sunken">
    <FrameInner as="button" className="h-9 flex-1 bg-surface">Previous</FrameInner>
    <FrameInner as="button" className="h-9 flex-1 bg-brand text-text-on-brand">Play</FrameInner>
  </Frame>
</Frame>
```

### Reading the variables

Any descendant can round itself with `var(--radius-inner)`, without `FrameInner`.

```tsx
<Frame pad={{ x: 16, y: 12 }} className="border-line-subtle bg-surface">
  <div className="rounded-[var(--radius-inner)] bg-surface-sunken p-3">Inset well</div>
</Frame>
```

### Portals and canvases

Content rendered elsewhere cannot inherit the variables; spread `useFrameVar()` onto it. `useFrame()` returns the metrics, with px values when every input is a number.

```tsx
function Guides() {
  const frame = useFrame();
  if (!frame?.px) return null;
  return <svg>{/* draw a circle of radius frame.px.inner */}</svg>;
}
```

## API reference

### Frame

| Prop | Type | Default | Description |
|---|---|---|---|
| `radius` | `number \| string` | parent's inner radius, else `var(--eased-radius-panel)` | Outer corner radius, in px or any CSS length. |
| `pad` | `number \| string \| { x, y }` | `12` | Padding on every side, or per axis. The inner radius is cut by the larger of the two. |
| `border` | `number \| string` | `1` | Border width, subtracted from the inner radius. Colour it with a class. |
| `min` | `number \| string` | `2` | Floor for the inner radius, so a deep nest stays slightly round instead of squaring off. |
| `concentric` | `boolean` | `true` | `false` hands children the outer radius unchanged, for comparisons. Inherited by nested frames. |
| `as` | `ElementType` | `"div"` | The element to render. |
| `style` | `CSSProperties` | | Merged after the frame's own styles. |

The inner radius is `min(radius, max(min, radius − pad − border))`: never rounder than the outer corner. Padding, radius and border width are set inline, so Tailwind `p-*`, `rounded-*` and `border-*` width classes on the frame are overridden; style only the border colour. Other props of the rendered element pass through, including `ref`.

The frame sets `--radius-outer`, `--pad`, `--pad-x`, `--pad-y`, `--border-w` and `--radius-inner` on its root. The `radius-nested` utility in the Eased tokens reads the same variables.

### FrameInner

A direct child that takes `border-radius: var(--radius-inner)`. Takes `as`, `style` and the rendered element's props. Images inside it should use `rounded-[inherit]`.

### useFrame and useFrameVar

| Hook | Returns |
|---|---|
| `useFrame()` | The nearest frame's `FrameMetrics` (`radius`, `pad`, `padX`, `padY`, `border`, `min`, `inner` as CSS lengths, `px` with the same values as numbers or `null` when any input is a CSS string, and `concentric`), or `null` outside a frame. |
| `useFrameVar()` | The nearest frame's CSS variables as a style object, or `{}` outside a frame. |

## Notes for AI

Use Frame wherever rounded content sits inside a rounded, padded container, and let it own the padding, radius and border width: pass `pad`, `radius` and `border` as props rather than classes. Nest frames instead of computing inner radii by hand, and use `FrameInner` or `var(--radius-inner)` for the inner corners.

Do not put `p-*`, `rounded-*` or `border` width classes on a Frame; they are overridden. When any input is a CSS string, `useFrame().px` is `null`, so pass numbers if you need the geometry in JavaScript.

## Related

- [Card](/components/card): a container with header, content and footer parts.
- [Squircle](/components/squircle): superellipse corners for large surfaces.
