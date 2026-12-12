# Attachment Chip

A chat attachment: images as a 56px thumbnail, everything else as a typed file chip, with upload progress, errors, Retry and remove. Pair it with `useAttachments` from chat-core, which runs the uploads.

## When to use

- Files added to a chat composer or a message form, before and while they upload.
- Files shown on a sent message, rebuilt from AI SDK `file` parts with `fromFilePart`.
- Any short list of uploads where each file needs its own progress and its own way to retry.

## When not to use

- The drop area and the picker themselves: use [File Upload](/components/file-upload), which has a dropzone and per-file progress rows.
- A long list of documents with columns (owner, date, size): use a [Table](/components/table).

## Usage

```tsx message-attachments.tsx
import { useAttachments, type UploadFn } from "@/components/eased/_primitives/chat-core/chat-core";
import { AttachmentList } from "@/components/eased/attachment/attachment-chip";

const upload: UploadFn = async (file, { onProgress, signal }) => {
  // Report progress 0–1 as it arrives; abort when `signal` fires.
  const { url } = await uploadToStorage(file, { onProgress, signal });
  return { url };
};

export function MessageAttachments() {
  const { attachments, add, remove, retry } = useAttachments({ upload, maxSize: 20_000_000 });
  return (
    <>
      <AttachmentList attachments={attachments} onRemove={remove} onRetry={retry} />
      <input type="file" multiple onChange={(e) => add(Array.from(e.target.files ?? []))} />
    </>
  );
}
```

## Examples

### One chip on its own

`AttachmentChip` takes plain data, so you can render a stored or sent file without the hook.

```tsx
<AttachmentChip
  attachment={{ id: "a2", name: "Q3 board deck.pdf", kind: "file", mediaType: "application/pdf", size: 4_812_000 }}
/>
```

### A failed upload

With `status: "error"`, the chip shows the error under the name and a Retry link when `onRetry` is set. An image shows a retry button over the thumbnail instead.

```tsx
<AttachmentChip
  attachment={{ id: "a4", name: "churn-by-cohort.csv", kind: "file", mediaType: "text/csv", status: "error", error: "Connection lost" }}
  onRetry={retry}
/>
```

## API reference

### AttachmentChip

| Prop | Type | Default | Description |
|---|---|---|---|
| `attachment` | `Attachment` | | The file to show. |
| `onRemove` | `(id: string) => void` | | Shows the remove button in the top-right corner. |
| `onRetry` | `(id: string) => void` | | Shows Retry on a failed upload. |
| `variant` | `"auto" \| "file"` | `"auto"` | `auto` shows images as a thumbnail and everything else as a file chip. `file` forces the chip. |
| `className` | `string` | `""` | Appended to the chip's classes. |

A file chip shows a short type label from the extension (`PDF`, `CSV`) and the size, "Uploading… 42%" while uploading, or the error.

### AttachmentList

| Prop | Type | Default | Description |
|---|---|---|---|
| `attachments` | `Attachment[]` | | |
| `onRemove` | `(id: string) => void` | | Passed to every chip. |
| `onRetry` | `(id: string) => void` | | Passed to every chip. |
| `label` | `string` | `"Attachments"` | The list's accessible name. |
| `className` | `string` | `""` | |
| `children` | `ReactNode` | | Rendered after the chips, e.g. an Add tile. |

### ProgressRing

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | | Progress from 0 to 1. Leave it out when the size is unknown and the ring spins a quarter arc. |
| `name` | `string` | | The file name, for the ring's label "Uploading <name>". |

### Attachment

| Field | Type | Description |
|---|---|---|
| `id` | `string` | |
| `name` | `string` | |
| `kind` | `"image" \| "file"` | `image` shows a thumbnail. |
| `mediaType` | `string` | MIME type, e.g. `image/png`. |
| `size` | `number` | Bytes. |
| `url` | `string` | Where the file lives once uploaded. |
| `previewUrl` | `string` | A local preview for images while they upload. |
| `status` | `"uploading" \| "done" \| "error"` | Defaults to `done`. |
| `progress` | `number` | 0–1 while uploading; leave it out when unknown. |
| `error` | `string` | Shown when `status` is `error`. |

### useAttachments

Takes `upload`, `accept`, `maxSize`, `maxFiles`, `onReject`, and `value` / `defaultValue` / `onChange` for a controlled list. Returns `attachments`, `add`, `remove` (which aborts the upload), `retry`, `clear`, `update`, `uploading`, `failed` and `fileParts` (the finished files as AI SDK `file` parts). Files over `maxSize` are added with an error such as "Over 20 MB" so people see why; files that fail `accept` or `maxFiles` go to `onReject`.

## Accessibility

- Each chip is a `role="group"` named with the file name and its state: "dunes.jpg, uploading 42%" or "churn-by-cohort.csv, failed: Connection lost".
- The ring is a `role="progressbar"` with `aria-valuenow` while the size is known.
- The remove button is named "Remove <name>" and the image retry button "Retry <name>".
- With a mouse, the remove button appears on hover or when focus is inside the chip; on touch it is always visible, with a hit area larger than its 20px circle.
- The list is a `<ul>` named "Attachments".

## Motion

A thumbnail sharpens from a 4px blur and fades in over 300ms once the image decodes. Progress is a ring that springs between reported values on the smooth spring, and spins (900ms a turn, paused off-screen) when the size is unknown; when the upload finishes, the veil over a thumbnail waits 250ms and fades. A file chip's icon and status line swap with a short blur as the state changes. A failure shakes the chip once, 3px either side over 320ms. In a list, new chips pop in from 0.9 scale on the snappy spring, a removed chip shrinks away fast, and its neighbours slide into the gap on the smooth spring. Nothing animates on first render. Reduced motion keeps opacity fades only: no blur, no spin, no shake and no sliding.

## Notes for AI

Use `useAttachments` for the state and `AttachmentList` to show it; pass the hook's `remove` and `retry` straight through. Hold Send while `uploading` is true, and send `fileParts` with the message (`sendMessage({ text, files: fileParts })` in AI SDK), then call `clear()`.

Do not track upload progress or abort controllers yourself, and do not revoke preview URLs by hand: the hook frees them when an attachment leaves the list and on unmount. Do not wrap chips in your own list markup; `AttachmentList` is the `<ul>` and owns the enter, exit and reflow animation.

## Related

- [Composer](/components/composer): the chat input that shows these chips above its text.
- [Message](/components/message): shows a sent message's file parts as chips.
- [File Upload](/components/file-upload): a dropzone with per-file progress, for forms rather than chat.
