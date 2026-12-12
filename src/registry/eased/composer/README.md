# Composer

A chat input: a textarea that grows as you type, a row of attachment chips, and one button that is Send while you write and Stop while a reply streams. It wires straight into AI SDK's `useChat`.

## When to use

- The message box of an AI chat or assistant panel.
- Any chat-style input where people send text with files: support threads, comments with screenshots.
- Inputs that need slash commands or @mentions, through the `onTrigger` and `interceptKey` hooks.

## When not to use

- A plain multi-line form field: use [Textarea](/components/textarea).
- A single-line search or filter: use [Input](/components/input).
- Uploading files without a message: use [File Upload](/components/file-upload).

## Usage

```tsx chat-input.tsx
import { useChat } from "@ai-sdk/react";
import { fromUseChat } from "@/components/eased/_primitives/chat-core/chat-core";
import { Composer } from "@/components/eased/composer/composer";

export function ChatInput() {
  const { composer } = fromUseChat(useChat());
  return <Composer {...composer} placeholder="Ask about this week’s churn…" />;
}
```

`fromUseChat` fills `status`, `onSubmit` (which calls `sendMessage` with the text and any finished files) and `onStop`.

## Examples

### Uploading attachments

Pass `upload` and the composer keeps and uploads its own attachments, each with a progress ring. Send waits until every upload has finished.

```tsx
<Composer {...composer} upload={uploadToStorage} accept="image/*,.pdf,.csv" maxSize={20_000_000} />
```

### Without AI SDK

`onSubmit` receives the trimmed text, every attachment, and the finished ones as AI SDK `file` parts. Uncontrolled text and attachments clear themselves after a send.

```tsx
<Composer
  status={status}
  onStop={cancelReply}
  onSubmit={({ text, files }) => sendToSupport({ text, files })}
  allowAttachments={false}
/>
```

### A model picker and tools

`toolbar` sits after the attach button and `actions` just before Send.

```tsx
<Composer {...composer} actions={<ModelSelect />} toolbar={<WebSearchToggle />} />
```

## API reference

### Composer

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` / `defaultValue` | `string` | `""` | Controlled or uncontrolled text. |
| `onValueChange` | `(value: string) => void` | | |
| `onSubmit` | `(submission: ComposerSubmission) => void` | | Called on Enter or Send with `{ text, attachments, files }`. |
| `status` | `"submitted" \| "streaming" \| "ready" \| "error"` | `"ready"` | `useChat().status`. `submitted` and `streaming` turn Send into Stop. |
| `onStop` | `() => void` | | Stops the reply, from the Stop button or Escape. |
| `placeholder` | `string` | `"Ask anything…"` | |
| `minRows` | `number` | `1` | |
| `maxRows` | `number` | `6` | Grows to this many lines, then scrolls inside with soft edges. |
| `disabled` | `boolean` | `false` | |
| `autoFocus` | `boolean` | | |
| `aria-label` | `string` | `"Message"` | The textarea's accessible name. |
| `submitOn` | `"enter" \| "mod-enter"` | `"enter"` | `mod-enter` sends on ⌘ Enter or Ctrl Enter and lets Enter break the line. |
| `onEditLast` | `() => void` | | Edit your last message: ↑ in an empty composer, or ⌘↑ / Ctrl ↑ anywhere. |
| `className` | `string` | `""` | On the form. |
| `ref` | `Ref<ComposerHandle>` | | `{ focus, textarea, openFilePicker }`. |

### Attachments

| Prop | Type | Default | Description |
|---|---|---|---|
| `allowAttachments` | `boolean` | `true` | False hides the attach button and ignores dropped and pasted files. |
| `upload` | `UploadFn` | | Uncontrolled: uploads each file with progress. Without it, files stay local. |
| `accept` | `string` | | `<input accept>` syntax, e.g. `"image/*,.pdf"`. |
| `maxSize` | `number` | | Uncontrolled: bytes per file; bigger files show an error chip. |
| `maxFiles` | `number` | | Uncontrolled. |
| `attachments` | `Attachment[]` | | Controlled list. Leave it out to let the composer keep its own. |
| `onAttach` | `(files: File[]) => void` | | Files picked, dropped or pasted, when `attachments` is controlled. |
| `onRemoveAttachment` | `(id: string) => void` | | Controlled. |
| `onRetryAttachment` | `(id: string) => void` | | Controlled. |

### Slots and menu hooks

| Prop | Type | Default | Description |
|---|---|---|---|
| `header` | `ReactNode` | | Inside the box, above the attachments: a quoted reply, a context card. |
| `toolbar` | `ReactNode` | | Bottom row, after the attach button. |
| `actions` | `ReactNode` | | Bottom row, just before Send: a model picker, a voice button. |
| `onTrigger` | `(trigger: ComposerTrigger \| null) => void` | | The `/` or `@` trigger under the caret after each keystroke. `/` counts only at the start of a line. |
| `triggerChars` | `readonly string[]` | `["/", "@"]` | |
| `interceptKey` | `(event) => boolean` | | Runs first on every keydown; return true to claim the key for an open menu. |

## Keyboard

| Key | Action |
|---|---|
| `Enter` | Sends (with `submitOn="enter"`). Enter that confirms an IME composition never sends. |
| `Shift Enter` | Breaks the line. |
| `⌘ Enter` / `Ctrl Enter` | Sends, with `submitOn="mod-enter"`. |
| `Escape` | Stops the reply while one is streaming, when `onStop` is set. |
| `↑` | In an empty composer, calls `onEditLast`. |
| `⌘↑` / `Ctrl ↑` | Calls `onEditLast` from anywhere in the text. |
| `Tab` | Moves from the text to Add files, your toolbar and actions, then Send. |

## Accessibility

- The textarea is named "Message" by default; the button is named "Send message", "Stop generating" or "Waiting for uploads to finish", whichever applies.
- When it cannot act, the button is `aria-disabled` rather than disabled, so it stays focusable and keeps its name.
- A status region announces "Generating a reply" while a reply is on its way.
- On mobile the return key reads Send (`enterKeyHint="send"`).
- Removing a chip, picking files and pressing Stop return focus to the textarea.

## Motion

The box grows line by line on the smooth spring: the textarea is sized at once so the caret never leaves view, and a clip around it springs to the new height. The attachments row opens with Auto Height while chips pop in from 0.9 scale. The Send arrow morphs point for point into a Stop square on the bouncy spring while a reply streams, without changing the button's size. Dragging files over the box fades in a dashed "Drop files to attach" overlay. Reduced motion: height changes at once, the icon swaps without morphing, and the overlay fades.

## Notes for AI

With AI SDK, spread `fromUseChat(useChat()).composer` onto Composer and add `upload` so files reach your storage and get a URL before they are sent. Leave text and attachments uncontrolled unless you need them elsewhere: the composer clears both after a send.

Do not add your own Send or Stop button, keydown handler for Enter, or drop zone around it; all three are built in, including IME-safe Enter. For slash menus and mentions, open your menu from `onTrigger` and claim its keys with `interceptKey` rather than wrapping the textarea.

## Related

- [Attachment Chip](/components/attachment): the chips in the attachments row.
- [Message](/components/message): renders what the composer sends.
- [Textarea](/components/textarea): a form field that also grows with its text.
