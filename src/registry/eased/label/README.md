# Label

Name a form control in Eased type, with a quiet required marker or an "Optional" note, on a native `<label>`.

## When to use

- Name an input you lay out yourself: point `htmlFor` at it, and clicking the label focuses it.
- Mark required fields with a quiet asterisk, or mark the few optional ones with "Optional" when most fields are required.
- Dim a label to match a disabled control.

## When not to use

- A field that also needs a description and an error message: use [Field](/components/field), which ties all three to the control.
- A checkbox or switch: pass the label as `children` to [Checkbox](/components/checkbox) or [Switch](/components/switch), which lay out the row for you.
- A slider: pass `label` to [Slider](/components/slider).

## Usage

```tsx workspace-name.tsx
import { Input } from "@/components/eased/input/input";
import { Label } from "@/components/eased/label/label";

export function WorkspaceName() {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor="workspace-name" required>
        Workspace name
      </Label>
      <Input id="workspace-name" required defaultValue="Northwind Research" />
    </div>
  );
}
```

## Examples

### Optional

Use `optional` instead of `required` when most fields in the form are required, so only the exceptions carry a note.

```tsx
<Label htmlFor="website" optional>Website</Label>
<Input id="website" type="url" placeholder="https://northwind.com" />
```

### Disabled, with the reason

Dim the label with `disabled`, and say why the control is locked in text tied to it.

```tsx
<Label htmlFor="region" disabled>Data region</Label>
<Input id="region" disabled defaultValue="EU (Frankfurt)" aria-describedby="region-note" />
<p id="region-note" className="text-ui-sm text-text-muted">Set by your organisation. Ask an owner to change it.</p>
```

### Dense forms

Use `size="sm"` in settings rows and dense forms.

```tsx
<Label htmlFor="seats" size="sm">Seats</Label>
```

## API reference

### Label

| Prop | Type | Default | Description |
|---|---|---|---|
| `required` | `boolean` | | Shows a muted asterisk. It is only the marker: put `required` on the control too. |
| `optional` | `boolean` | | Shows "Optional" after the label. Ignored when `required` is set. |
| `disabled` | `boolean` | | Dims the label, sets a not-allowed cursor and `aria-disabled`. |
| `size` | `"sm" \| "md"` | `"md"` | 13 or 14px. |
| `className` | `string` | `""` | Appended to the label's classes. |

Every other `<label>` attribute passes through, including `htmlFor` and `onMouseDown`.

## Accessibility

- It is a native `<label>`: `htmlFor` (or wrapping the control) names the control, and clicking the label focuses or toggles it.
- The asterisk is hidden from screen readers. They announce "required" from the `required` attribute on the control, so always set it there.
- "Optional" is real text and is read as part of the name.
- A fast double-click never selects the label's text. Your own `onMouseDown` still runs first and can call `preventDefault` itself.

## Motion

None.

## Notes for AI

Pick Label only when you build the field layout yourself around an Input, Textarea or Select. When the field needs a description or an error, use Field instead; for checkboxes, switches and sliders, use their own label props.

Don't add your own asterisk or "(optional)" text, and don't rely on the asterisk alone: set `required` on the control. Don't add `select-none` to stop double-click selection; Label already handles it.

## Related

- [Field](/components/field): label, control, description and error in one.
- [Input](/components/input): the text control Label most often names.
