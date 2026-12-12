# Tooltip

A short visual label for mouse and keyboard users on Base UI's Tooltip, with an optional keyboard shortcut. It never shows on touch.

## When to use

- Naming icon-only buttons in a toolbar: Bold, Italic, Insert link.
- Showing the keyboard shortcut for an action next to its name: Bold ⌘B.
- A row of controls people sweep across with the pointer: after the first tooltip, the rest appear at once.

## When not to use

- Anything people need in order to use the page, such as instructions, errors or why something is disabled: put it in the UI, because touch and screen reader users never see a tooltip.
- Content with links, buttons or more than a short line: use a [Popover](/components/popover).
- Explaining a disabled radio or setting: write it in the option's description, as [Radio Group](/components/radio-group) does.

## Usage

```tsx formatting-toolbar.tsx
import { Tooltip, TooltipProvider } from "@/components/eased/tooltip/tooltip";

export function FormattingToolbar() {
  return (
    <TooltipProvider>
      <Tooltip content="Bold" shortcut={["⌘", "B"]}>
        <button type="button" aria-label="Bold"><BoldIcon /></button>
      </Tooltip>
      <Tooltip content="Italic" shortcut={["⌘", "I"]}>
        <button type="button" aria-label="Italic"><ItalicIcon /></button>
      </Tooltip>
    </TooltipProvider>
  );
}
```

Wrap a toolbar, or your whole app, in one `TooltipProvider` so neighbouring tooltips share a delay group.

## Examples

### Below the trigger, with one key

A string `shortcut` shows a single key.

```tsx
<Tooltip content="Close panel" shortcut="Esc" side="bottom">
  <Button size="icon-sm" variant="ghost" aria-label="Close panel"><CloseIcon /></Button>
</Tooltip>
```

### Inside a dialog

Dialogs sit at z-index 50, the tooltip's default, so raise `zIndex` for a trigger inside one.

```tsx
<Tooltip content="Copy link" zIndex={60}>
  <Button size="icon-sm" aria-label="Copy link"><LinkIcon /></Button>
</Tooltip>
```

## API reference

### TooltipProvider

| Prop | Type | Default | Description |
|---|---|---|---|
| `delay` | `number` | `400` | How long the pointer must rest on the first trigger before its tooltip opens, ms. |
| `closeDelay` | `number` | `0` | How long a tooltip stays after the pointer leaves, ms. |
| `timeout` | `number` | `400` | After a tooltip closes, the next one within this window opens at once with no animation, ms. |

### Tooltip

| Prop | Type | Default | Description |
|---|---|---|---|
| `content` | `ReactNode` | | The label. Keep it short; the trigger still needs a matching `aria-label`. |
| `shortcut` | `string \| string[]` | | Keys shown after the label as Kbd caps: `["⌘", "B"]`, or `"Esc"` for one key. |
| `children` | `ReactElement` | | The trigger: one focusable element that accepts a ref, usually an icon button. |
| `side` | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | `"top"` | Preferred side; flips on collision. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | |
| `sideOffset` | `number` | `6` | Gap to the trigger, px. |
| `delay` | `number` | the provider's | Rest time before opening, ms. Base UI's 600 outside a provider. |
| `closeDelay` | `number` | the provider's | |
| `closeOnClick` | `boolean` | `true` | Close when the trigger is clicked. |
| `open` / `defaultOpen` | `boolean` | | Controlled or uncontrolled open state. |
| `onOpenChange` | `(open: boolean) => void` | | |
| `disabled` | `boolean` | | Never open. |
| `zIndex` | `number` | `50` | Raise it inside a higher layer such as a dialog. |
| `className` | `string` | `""` | Appended to the tooltip's classes. |

The tooltip is at most 16rem wide and wraps longer text.

## Keyboard

| Key | Action |
|---|---|
| `Tab` | Focusing the trigger opens its tooltip. |
| `Esc` | Closes the tooltip. |

## Accessibility

- Tooltips are supplementary visual labels. Give the trigger an `aria-label` that matches `content`, so screen reader users get the same name.
- The shortcut caps are hidden from screen readers; the label already names the action.
- Base UI disables tooltips on touch, where there is no way to reveal one before tapping.
- Keyboard focus opens the tooltip as well as hover.

## Motion

The tooltip grows from its trigger: it scales from 0.97 at the trigger's origin and travels 3px toward its resting place on the snappy spring, while its opacity fades in over 150ms. It leaves in 100ms, travelling half as far, with no overshoot, and closing during the open turns around mid-flight. Inside a provider, the first tooltip waits 400ms; while the pointer sweeps on to neighbouring triggers, the rest appear and leave at once with no animation. Reduced motion keeps only a 100ms fade.

## Notes for AI

Use Tooltip to name icon-only buttons and show their shortcuts, with one `TooltipProvider` around the toolbar or app. The child must be a single focusable element that accepts a ref, with its own `aria-label`.

Do not put essential information, links or buttons in a tooltip: use a Popover or text in the UI instead. Do not add your own delay or animation; the provider and floating layer handle both.

## Related

- [Popover](/components/popover): an interactive panel that touch and screen reader users can reach.
- [Kbd](/components/kbd): the key caps the shortcut uses.
