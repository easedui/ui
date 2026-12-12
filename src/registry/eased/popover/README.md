# Popover

A non-modal panel anchored to a button, on Base UI's Popover and the Eased floating layer: it grows out of its trigger, moves focus inside, and closes on Escape or an outside click.

## When to use

- A small task next to the thing it acts on: sharing a document, renaming a file, setting a reminder.
- A short form or a few controls that should not take people off the page: invite by email, pick a due date.
- Detail that people open on purpose and that can hold buttons and links, which a tooltip cannot.

## When not to use

- A one-line label for an icon button: use a [Tooltip](/components/tooltip).
- A list of actions or options to choose from: use a [Dropdown Menu](/components/dropdown-menu) or a [Select](/components/select).
- A decision that must be made before people carry on, or a long form: use a [Dialog](/components/dialog).

## Usage

```tsx share-popover.tsx
import { Button } from "@/components/eased/button/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/eased/popover/popover";

export function SharePopover() {
  return (
    <Popover>
      <PopoverTrigger>Share</PopoverTrigger>
      <PopoverContent align="end">
        <PopoverTitle>Share “Q3 launch plan”</PopoverTitle>
        <PopoverDescription>People you invite can view and comment.</PopoverDescription>
        {/* an email field and the people with access */}
        <PopoverFooter>
          <span className="text-ui-sm text-text-muted">Anyone with the link can view</span>
          <PopoverClose render={<Button variant="primary" size="sm" className="radius-nested" />}>Done</PopoverClose>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  );
}
```

## Examples

### Icon trigger, opening to the side

Use `size="icon-sm"` for a square trigger and give it an `aria-label`. The panel flips to the other side when there is no room, and enters from the side it lands on.

```tsx
<Popover>
  <PopoverTrigger size="icon-sm" variant="ghost" aria-label="Set reminder">
    <BellIcon />
  </PopoverTrigger>
  <PopoverContent side="right" align="start" className="w-64">
    <PopoverTitle>Remind me</PopoverTitle>
    …
  </PopoverContent>
</Popover>
```

### Controlled

Control the open state to close the panel after an action completes.

```tsx
const [open, setOpen] = useState(false);

<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger>Rename</PopoverTrigger>
  <PopoverContent>
    <form onSubmit={(e) => { e.preventDefault(); rename(); setOpen(false); }}>…</form>
  </PopoverContent>
</Popover>
```

## API reference

### Popover

Base UI's `Popover.Root`, unchanged: `open`, `defaultOpen`, `onOpenChange`, `modal` (`false` by default; `true` or `"trap-focus"` to keep focus inside), `actionsRef`.

### PopoverTrigger

An Eased [Button](/components/button) that opens the popover, stays pressed (`aria-expanded`) while it is open, and never scales on press.

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `ButtonVariant` | `"secondary"` | The Button variant. |
| `size` | `ButtonSize` | `"sm"` | The Button size; `"icon-sm"` for a square icon trigger. |
| `render` | `ReactElement` | | Bring your own trigger; style it with `floatingTrigger` from the floating primitive. |
| `openOnHover` | `boolean` | `false` | Also open on hover. |
| `delay` / `closeDelay` | `number` | `300` / `0` | Hover delays in ms, with `openOnHover`. |
| `className` | `string` | `""` | Passed to the Button. |

Other Base UI `Popover.Trigger` props pass through.

### PopoverContent

| Prop | Type | Default | Description |
|---|---|---|---|
| `side` | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | `"bottom"` | Preferred side; flips on collision and the enter direction follows. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | |
| `sideOffset` | `number` | `6` | Gap to the trigger, px. |
| `alignOffset` | `number` | `0` | |
| `motion` | `Partial<FloatingMotion>` | | Override the enter distance, scale, fade or exit. |
| `initialFocus` | Base UI `initialFocus` | first tabbable element | Where focus goes on open. |
| `finalFocus` | Base UI `finalFocus` | the trigger | Where focus returns on close. |
| `container` | `HTMLElement \| null` | `document.body` | Portal target. |
| `zIndex` | `number` | `50` | Raise it inside a higher layer, such as a dialog. |
| `className` | `string` | `""` | Appended to the panel's classes. Set a width here; the default is `w-80`, never wider than the viewport. |

The panel keeps 8px from the viewport edge, and has 16px padding and corners.

### PopoverTitle, PopoverDescription, PopoverFooter and PopoverClose

`PopoverTitle` and `PopoverDescription` label and describe the panel. `PopoverFooter` is a full-bleed sunken action bar at the bottom; it keeps the body's padding as its inset, so buttons using `radius-nested` get concentric corners. `PopoverClose` is Base UI's `Popover.Close`; pass `render` to make any button close the panel.

## Keyboard

| Key | Action |
|---|---|
| `Enter` / `Space` | On the trigger, opens or closes the popover. |
| `Esc` | Closes the popover and returns focus to the trigger. |
| `Tab` | Moves through the controls inside the panel. |

## Accessibility

- Base UI gives the panel `role="dialog"`, labelled by `PopoverTitle` and described by `PopoverDescription`, and sets `aria-expanded` on the trigger.
- On open, focus moves to the first tabbable element inside, or to the panel itself when opened by touch so the on-screen keyboard does not pop up. On close it returns to the trigger.
- The popover is non-modal: the rest of the page stays usable and focus is not trapped. Set `modal` on `Popover` when it should be.
- An outside click or `Esc` dismisses it.

## Motion

The panel grows out of its trigger: it scales from 0.97 at Base UI's transform origin and travels 5px toward its resting place from the side of the trigger, on the snappy spring, while its opacity fades in over 200ms. It closes in 150ms, travelling half as far and scaling half as much, with no overshoot. Both are CSS transitions, so closing during the open turns around mid-flight. The trigger presses by colour, never by scale, so the origin stays put. Reduced motion keeps only a 100ms fade.

## Notes for AI

Use Popover for a small interactive panel tied to a button: give it a `PopoverTitle`, put actions in `PopoverFooter`, and set a width with `className` on `PopoverContent` when 320px is wrong. Raise `zIndex` when it opens inside a dialog.

Do not use it for plain hover labels (that is Tooltip) or for menus of actions (that is Dropdown Menu). Do not add your own open animation, focus management or outside-click handling, and do not scale the trigger on press: Base UI and the floating layer already handle them.

## Related

- [Tooltip](/components/tooltip): a short, non-interactive label on hover and focus.
- [Dropdown Menu](/components/dropdown-menu): a list of actions from a button.
- [Dialog](/components/dialog): a modal decision or form that blocks the page.
