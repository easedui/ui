# Message

A chat message for AI SDK `UIMessage`s: the user's in a sunken bubble on the right, the assistant's flush on the left, with files as attachment chips above and an optional action row below.

## When to use

- Each turn of an AI chat, fed straight from `useChat().messages`.
- Person-to-person threads, grouped by `metadata.authorId`, where consecutive messages from one person should merge.
- Any reply that needs Copy, Retry or thumbs under it.

## When not to use

- A full streaming thread with markdown, scroll-following and branches: that is the Pro Conversation; Message is its free bubble.
- Notifications or system notices in a page: use an [Alert](/components/alert) or a [Toast](/components/toast).

## Usage

```tsx chat-thread.tsx
import { groupMessages, type ChatMessage } from "@/components/eased/_primitives/chat-core/chat-core";
import { CopyAction, Message } from "@/components/eased/message/message";

export function ChatThread({ messages }: { messages: ChatMessage[] }) {
  return (
    <div className="flex flex-col gap-4">
      {groupMessages(messages).map((g) => (
        <div key={g.key} className="flex flex-col gap-1">
          {g.messages.map(({ message, position }) => (
            <Message
              key={message.id}
              message={message}
              position={position}
              actions={message.role === "assistant" ? <CopyAction message={message} /> : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
```

`groupMessages` splits the list into runs from one author (by `metadata.authorId`, else the role) and starts a new run after a 5-minute pause when messages carry `metadata.createdAt`.

## Examples

### Messages that arrive later

Pass `animateIn` to messages added after the list first rendered, so they rise in once. Leave it off for history.

```tsx
<Message message={message} position={position} animateIn={message.id === latestId} />
```

### Rendering the text yourself

`children` replaces the message's text, for markdown or a streaming renderer. File parts still show above it.

```tsx
<Message message={message}>
  <Markdown>{messageText(message)}</Markdown>
</Message>
```

### Feedback actions

```tsx
<Message
  message={message}
  actionsVisible="always"
  actions={
    <>
      <CopyAction message={message} />
      <MessageAction label="Good response" pressed={rating === "up"} onClick={() => rate("up")}>
        <ThumbsUpIcon />
      </MessageAction>
    </>
  }
/>
```

## API reference

### Message

| Prop | Type | Default | Description |
|---|---|---|---|
| `message` | `ChatMessage` | | An AI SDK `UIMessage`. Its text and file parts are rendered. |
| `role` | `"system" \| "user" \| "assistant"` | `message.role`, else `"assistant"` | User messages sit in a bubble on the right; everything else is flush left. |
| `position` | `"single" \| "first" \| "middle" \| "last"` | `"single"` | Where it sits in a run from one author, from `groupMessages`. Sets which bubble corners tighten. |
| `children` | `ReactNode` | | Replaces the rendered text. |
| `actions` | `ReactNode` | | An action row under the message. |
| `actionsVisible` | `"hover" \| "always"` | `"hover"` | `hover` shows the row on hover or focus with a mouse and always on touch; it keeps its space either way. |
| `animateIn` | `boolean` | `false` | Rise in once on mount. |
| `className` | `string` | `""` | |

### MessageAction

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | | The button's accessible name. |
| `onClick` | `() => void` | | |
| `pressed` | `boolean` | | Sets `aria-pressed`, for toggles such as thumbs up. |
| `children` | `ReactNode` | | A 16px icon. |

A 28px ghost icon button.

### CopyAction

| Prop | Type | Default | Description |
|---|---|---|---|
| `message` | `ChatMessage` | | Copies the message's text parts, joined. |
| `text` | `string` | | Copies this instead. |

## Accessibility

- Files are a list named "Attachments"; each chip is named with its file name.
- Action buttons are named by `label`; toggles expose `aria-pressed`.
- `CopyAction` renames itself "Copied" and announces "Copied to clipboard" from a status region.
- Hover-only actions still appear when focus moves into the message, so keyboard users can reach them.

## Motion

Consecutive bubbles from one author merge: the corners where they meet tighten from 16px to 6px over 200ms as the next message lands, so the run reflows instead of snapping. A message with `animateIn` rises 8px on the smooth spring as it fades in. The Copy icon swaps to a check with Eased's text swap and back after 1.6s. Reduced motion: corners change at once, new messages only fade, and the icon swap is a short fade.

## Notes for AI

Map `groupMessages(messages)` to one wrapper per group and pass each message its `position`; that is what merges the bubble corners. Set `animateIn` only for messages that arrive while the list is on screen.

Do not draw your own bubble or corner radii around Message, and do not render file parts separately: Message shows them as attachment chips. For streaming markdown, pass the renderer as `children` rather than replacing Message.

## Related

- [Composer](/components/composer): the input that sends these messages.
- [Attachment Chip](/components/attachment): how a message's files are shown.
- [Thinking Bar](/components/thinking-bar): the reasoning line above an assistant reply.
