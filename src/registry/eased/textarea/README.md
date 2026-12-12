# Textarea

A multi-line text input on Base UI's Field.Control that grows with its text on a spring, with an optional character counter.

## When to use

- Free text that runs to a few lines: a reply to a support ticket, a review, a note on an order.
- Text with a length limit people should see as they type, such as a 280-character post: set `maxLength` and the counter turns on.
- A box that should start small and grow as people write, up to a cap, rather than a fixed tall box.

## When not to use

- A single line of text, such as a name or an email address: use an [Input](/components/input).
- A chat message box with send, attachments and keyboard submit: use a [Composer](/components/composer).
- Rich text with formatting: a textarea holds plain text only.

## Usage

```tsx reply.tsx
import { useState } from "react";
import { Field } from "@/components/eased/field/field";
import { Textarea } from "@/components/eased/textarea/textarea";

export function Reply() {
  const [text, setText] = useState("");
  return (
    <Field label="Reply">
      <Textarea value={text} onValueChange={setText} maxLength={280} minRows={2} maxRows={6} placeholder="Write a reply…" />
    </Field>
  );
}
```

## Examples

### Without a counter

`showCount={false}` keeps the native limit but hides the counter, for limits people are unlikely to reach.

```tsx
<Field label="Delivery note" description="Gate codes, where to leave it.">
  <Textarea name="note" maxLength={500} showCount={false} minRows={2} />
</Field>
```

### Standalone

Outside a Field, name it with `aria-label` and drive the error state with `invalid`.

```tsx
<Textarea aria-label="Feedback" size="sm" minRows={4} invalid={tooShort} />
```

## API reference

### Textarea

| Prop | Type | Default | Description |
|---|---|---|---|
| `minRows` | `number` | `3` | Height when empty, in lines. |
| `maxRows` | `number` | `8` | Grows up to this many lines, then scrolls. |
| `value` | `string` | | Controlled text. |
| `defaultValue` | `string` | | Uncontrolled starting text. |
| `onValueChange` | `(value: string) => void` | | Called with the new text on every change. |
| `maxLength` | `number` | | The native limit. Turns the counter on. |
| `showCount` | `boolean` | `maxLength !== undefined` | Shows a `count/max` counter under the text. It needs `maxLength`. |
| `invalid` | `boolean` | | Marks the textarea invalid outside a Field. Inside one, the field's validity drives it. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Type size, radius and padding, matching Input. |
| `className` | `string` | `""` | Classes for the bordered shell. |
| `controlClassName` | `string` | `""` | Classes for the `<textarea>` itself. |

Every other `<textarea>` prop passes through (`name`, `placeholder`, `disabled`, `onKeyDown` …) except `rows`, which `minRows` sets.

## Accessibility

- Inside a Field, Base UI ties the label to the textarea and points `aria-describedby` at the description and error. Outside one, pass `aria-label`.
- The counter is hidden from screen readers. A status line announces only "Approaching the 280 character limit" at 90% and "Character limit reached" at the limit, not every keystroke.
- The counter turns warning-coloured at 90%, and the native limit stops typing at `maxLength`.
- Text is 16px on touch screens so iOS does not zoom in on focus.

## Motion

As you type, the textarea itself is sized at once, so the caret never scrolls out of view, and a clip around it springs to the new height on the smooth spring instead of jumping a line at a time. A controlled value that changes without typing (a reset, an inserted template) springs the same way; a change of width re-measures without animating. The counter's digits roll in the direction of change on the snappy spring, and its colour changes over 150ms. Focus and error states are the same as [Input](/components/input): a border step, a soft glow, and one 6px shake when it turns invalid. Reduced motion jumps the height, changes the digits in place and drops the shake.

## Notes for AI

Use Textarea for plain multi-line text inside a Field. Set `minRows` and `maxRows` to fit the space, and `maxLength` when there is a real limit; the counter and its announcements come with it.

Do not add your own autosize logic, counter or `aria-live` region, and do not set `rows` or a fixed height: the component measures and springs its own height.

## Related

- [Input](/components/input): a single line of text.
- [Field](/components/field): the label and message line around it.
- [Composer](/components/composer): a chat input with send and attachments.
