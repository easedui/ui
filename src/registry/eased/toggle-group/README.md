# Toggle Group

A row of toggle buttons on Base UI's ToggleGroup (one tab stop, arrow keys, `aria-pressed` on each), sharing one highlight that travels or fuses.

## When to use

- Formatting toolbars where several options can be on at once: bold, italic, underline, strikethrough (`multiple`).
- One-of-several settings that act on something else, like text alignment, where clearing the choice is allowed (single mode).
- Filter rows of on/off chips, such as days of the week or tags: `variant="chips"`.

## When not to use

- A single choice between views or values, where one must always be selected: use [Segmented](/components/segmented), which has radio semantics and submits with a form.
- Switching between panels of content: use [Tabs](/components/tabs).
- A single on/off setting with a label: use a [Switch](/components/switch) or a [Checkbox](/components/checkbox).

## Usage

```tsx formatting-toolbar.tsx
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/eased/toggle-group/toggle-group";

export function FormattingToolbar() {
  const [formats, setFormats] = useState<string[]>(["bold"]);
  return (
    <ToggleGroup multiple aria-label="Text formatting" value={formats} onValueChange={setFormats}>
      <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
    </ToggleGroup>
  );
}
```

## Examples

### Single choice that can't be cleared

Single mode lets people press the pressed item to clear it. To keep one selected, ignore empty updates.

```tsx
<ToggleGroup aria-label="Alignment" value={align} onValueChange={(v) => v.length && setAlign(v)}>
  <ToggleGroupItem value="left" aria-label="Align left"><AlignLeftIcon /></ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align centre"><AlignCenterIcon /></ToggleGroupItem>
  <ToggleGroupItem value="right" aria-label="Align right"><AlignRightIcon /></ToggleGroupItem>
</ToggleGroup>
```

### Chips

Separate bordered chips that fill when pressed, for filter rows. Wrap a long row in a horizontal [Scroll Area](/components/scroll-area).

```tsx
<ToggleGroup variant="chips" multiple aria-label="Days" defaultValue={["mon", "wed"]}>
  <ToggleGroupItem value="mon">Mon</ToggleGroupItem>
  <ToggleGroupItem value="tue">Tue</ToggleGroupItem>
  <ToggleGroupItem value="wed">Wed</ToggleGroupItem>
</ToggleGroup>
```

## API reference

### ToggleGroup

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string[]` | | Pressed values (controlled). |
| `defaultValue` | `string[]` | `[]` | Initially pressed values (uncontrolled). |
| `onValueChange` | `(value: string[]) => void` | | |
| `multiple` | `boolean` | `false` | `false`: at most one item pressed, and the highlight travels between them. `true`: any number, and pressed neighbours fuse into one shape. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | |
| `variant` | `"track" \| "chips"` | `"track"` | `track`: items share one 32px bordered track and one highlight, the height of Segmented, Tabs and a small Button. `chips`: separate 32px bordered chips that fill when pressed. |
| `disabled` | `boolean` | | Disables every item. |
| `aria-label` / `aria-labelledby` | `string` | | Names the group, e.g. "Text formatting". |
| `className` | `string` | `""` | Appended to the group's classes. |

### ToggleGroupItem

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | | |
| `children` | `ReactNode` | | An icon, a short label, or both. Icons are sized to 16px. |
| `aria-label` | `string` | | Required for icon-only items, e.g. "Bold". |
| `disabled` | `boolean` | | |
| `className` | `string` | `""` | |

## Keyboard

| Key | Action |
|---|---|
| `Tab` | Moves focus into the group, then out of it. |
| `←` / `→` | Moves focus between items, wrapping at the ends (`↑` / `↓` when vertical). |
| `Home` / `End` | Moves focus to the first or last item. |
| `Enter` / `Space` | Presses or releases the focused item. |

## Accessibility

- Each item is a button with `aria-pressed`; name the group with `aria-label` and give every icon-only item its own `aria-label`.
- One tab stop for the whole group, so keyboard users are not walked through every item.
- Items have no extended hit area: they sit edge to edge, and a larger target would steal the neighbour's clicks.
- A pressed item's label changes colour, never weight or size, so nothing shifts.

## Motion

In single mode one highlight travels to the newly pressed item on the snappy spring; when the group was empty it grows in from 0.9 instead, and clearing the group fades it out in 100ms. In multiple mode each pressed item's highlight grows in from 0.9 on the snappy spring with a 120ms fade, leaves in 100ms, and a bridge fades in over 150ms across the seam to a pressed neighbour, so a run of pressed items reads as one shape. Chips change colour over 150ms. Reduced motion: highlights fade in 100ms without scaling, the travelling highlight jumps, and the bridge fades in 100ms.

## Notes for AI

Use ToggleGroup for pressing options on and off: `multiple` for formatting and filters, single mode for a choice that may be cleared. Give icon-only items an `aria-label`, and use `variant="chips"` for filter rows.

Do not use it for a required single choice or a form value: [Segmented](/components/segmented) is the radio-style control. Do not draw your own pressed background or merge pressed items yourself; the highlight and the bridge already do it.

## Related

- [Segmented](/components/segmented): a required single choice with a raised thumb.
- [Tabs](/components/tabs): switching between panels of content.
- [Scroll Area](/components/scroll-area): for a chip row that scrolls sideways.
