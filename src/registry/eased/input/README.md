# Input

A single-line text input on Base UI's Input, in a bordered shell that holds leading and trailing addons and shows the field's invalid state.

## When to use

- Short free text: a name, an email address, a workspace URL.
- A value with a fixed prefix or unit beside it: `eased.dev/` before a slug, `EUR` after an amount.
- Any text control inside a [Field](/components/field), which gives it a label, help text and errors.

## When not to use

- Text that runs to several lines: use a [Textarea](/components/textarea).
- Numbers people step up and down: use a [Number Field](/components/number-field).
- A fixed-length code from an SMS or an authenticator app: use an [OTP Field](/components/otp-field).
- Picking from a known list: use a [Select](/components/select), or a [Combobox](/components/combobox) when the list is long.

## Usage

```tsx workspace-url.tsx
import { useState } from "react";
import { Field } from "@/components/eased/field/field";
import { Input } from "@/components/eased/input/input";

export function WorkspaceUrl() {
  const [slug, setSlug] = useState("northwind");
  return (
    <Field label="URL" description="Changing it breaks links people have saved.">
      <Input value={slug} onValueChange={setSlug} start="eased.dev/" spellCheck={false} />
    </Field>
  );
}
```

## Examples

### Standalone, with a unit

Outside a Field, name it with `aria-label` and drive the error state with `invalid`.

```tsx
<Input aria-label="Amount" inputMode="decimal" end="EUR" invalid={amount > balance} />
```

### Validated as you type

Inside a Field, the field's validity drives the border and the shake; `invalid` is not needed.

```tsx
<Field label="URL" validate={validateSlug} validationMode="onChange">
  <Input value={slug} onValueChange={setSlug} start="eased.dev/" />
</Field>
```

## API reference

### Input

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 32, 36 or 40px tall. |
| `start` | `ReactNode` | | Leading content: an icon, or a prefix such as `https://`. |
| `end` | `ReactNode` | | Trailing content: a unit, a kbd hint, a button. |
| `invalid` | `boolean` | | Marks the input invalid outside a Field: danger border, `aria-invalid`, and one shake when it turns on. Inside a Field, the field's validity drives it. |
| `className` | `string` | `""` | Classes for the bordered shell. |
| `controlClassName` | `string` | `""` | Classes for the `<input>` itself. |

Every other Base UI Input prop passes through to the `<input>`: `value`, `defaultValue`, `onValueChange`, `type`, `placeholder`, `disabled`, `name`, `autoComplete` and the rest.

## Accessibility

- Inside a Field, Base UI ties the label to the input and points `aria-describedby` at the description and error. Outside one, pass `aria-label`.
- `invalid` sets `aria-invalid`, and the danger border stays while the input is focused, so the shake is never the only signal.
- Pressing a non-interactive part of the shell, such as a prefix or an icon, focuses the input; buttons in an addon keep their own clicks.
- Text is 16px on touch screens so iOS does not zoom in on focus.

## Motion

Hover steps the border up once; focus steps it up and grows a soft 3px glow, both over 200ms. An invalid input keeps its danger border and glows in danger while focused. When the input turns invalid the shell shakes once, 6px, over 360ms, and inside a Field the message line springs open under it. Reduced motion drops the shake and the colour transitions, so the border changes at once.

## Notes for AI

Use Input for single-line text and wrap it in a Field for its label and messages. Put prefixes, units and icons in `start` and `end` rather than positioning them yourself, and use `onValueChange` for the string value.

Do not add your own focus ring, error border or shake: the shell draws them. Do not pass `invalid` inside a Field unless you mean to override the field's validity.

## Related

- [Field](/components/field): the label and message line around it.
- [Textarea](/components/textarea): for text that runs to several lines.
- [Number Field](/components/number-field): for numbers with steppers.
