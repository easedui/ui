# Thinking Bar

The line above a reasoning model's answer: "Thinking 4s" while it works, "Thought for 12s" when it's done, with the reasoning folded inside. A disclosure on Base UI's Collapsible when it has reasoning to show.

## When to use

- Above an assistant reply from a reasoning model, to show that it is thinking and for how long.
- Keeping the model's reasoning one click away without pushing the answer down the page.
- At the top of an agent trace or console, with `variant="row"`.

## When not to use

- A status line for work that is not reasoning (searching, uploading): use [Shimmer Text](/components/shimmer-text) on its own.
- General show-and-hide sections of a page: use an [Accordion](/components/accordion).

## Usage

```tsx reply-reasoning.tsx
import { ThinkingBar } from "@/components/eased/thinking-bar/thinking-bar";

export function ReplyReasoning({ reasoning, isReasoning }: { reasoning: string; isReasoning: boolean }) {
  return (
    <ThinkingBar status={isReasoning ? "thinking" : "done"} lines={["Reading your plan", "Comparing plans"]}>
      {reasoning}
    </ThinkingBar>
  );
}
```

With AI SDK, `status` is `"thinking"` while the message's last part is a streaming `reasoning` part.

## Examples

### From history

A message loaded later shows its real duration when you pass both times.

```tsx
<ThinkingBar status="done" startedAt={msg.reasoningStartedAt} endedAt={msg.reasoningEndedAt}>
  {msg.reasoning}
</ThinkingBar>
```

### A plain line

Without children there is nothing to open: the bar is a line with no chevron.

```tsx
<ThinkingBar status={status} icon={<AgentOrb size="sm" label={false} />} />
```

### In a console

`row` is a full-width 13px row with the chevron on the trailing edge, for a trace that stacks it over a rail of steps.

```tsx
<ThinkingBar status={status} variant="row" autoClose={false}>
  {reasoning}
</ThinkingBar>
```

## API reference

### ThinkingBar

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `"thinking" \| "done"` | | `thinking` shimmers and counts; `done` settles to "Thought for 12s". |
| `startedAt` / `endedAt` | `number \| Date` | | Omit `startedAt` to count from when `status` turns `thinking`. |
| `label` | `string` | `"Thinking"` | |
| `lines` | `string[]` | | Status lines to rotate through after `label`, each held 2 to 4s by length; it holds on the last. |
| `doneLabel` | `string` | `"Thought for"` | Under one second it reads "Thought for a moment". |
| `icon` | `ReactNode` | | Before the label, e.g. an Agent Orb. |
| `children` | `ReactNode` | | The reasoning. With it the bar is a disclosure; without it, a plain line. |
| `open` / `defaultOpen` | `boolean` | open while thinking when `autoOpen` | Controlled or uncontrolled. |
| `onOpenChange` | `(open: boolean) => void` | | Called for every change, the automatic ones included. |
| `autoOpen` | `boolean` | `true` | Open while thinking. |
| `autoClose` | `number \| false` | `1000` | Close this many ms after `done`. Both automatic behaviours stop once the reader toggles it, and come back on the next thinking run. |
| `variant` | `"inline" \| "row"` | `"inline"` | `inline` is a 14px muted line at the top of a reply; `row` is a full-width 13px row. |
| `className` | `string` | `""` | |

The duration reads `12s`, `1m 5s` or `1h 2m`.

## Keyboard

| Key | Action |
|---|---|
| `Tab` | Moves focus to the bar, when it has reasoning to show. |
| `Enter` / `Space` | Opens or closes the reasoning. |

## Accessibility

- Base UI's Collapsible makes the bar a button with `aria-expanded` and `aria-controls`.
- The rolling digits are hidden from assistive tech; the button's name is "Thinking…" or "Thought for 12 seconds".
- A polite status region announces the result once, when thinking ends.
- The bar sets `aria-busy` while thinking.

## Motion

The label shimmers while a seconds counter rolls beside it. Status lines swap in as they rotate. On completion "Thinking" swaps to "Thought for", and the counter, the same element, glides along the springing width to read "Thought for 12s". The reasoning opens and folds away with Auto Height on the smooth spring, and the chevron turns on the same spring. Reduced motion: no shimmer, labels cross-fade in 100ms, the digits change without rolling, and the panel and chevron change at once.

## Notes for AI

Drive `status` from the reasoning stream and pass the reasoning text as children; leave `open` uncontrolled so it opens while thinking and folds a second after the answer starts. Pass `startedAt` and `endedAt` for stored messages so the duration is real rather than counted from mount.

Do not add your own timer, chevron, live region or collapse animation; all are built in. Do not reset `open` yourself after the reader has toggled it: the component stops its automatic behaviour until the next thinking run on purpose.

## Related

- [Shimmer Text](/components/shimmer-text): the shimmering label it uses while thinking.
- [Agent Orb](/components/agent-orb): a small orb that fits in its `icon` slot.
- [Message](/components/message): the reply it sits above.
- [Accordion](/components/accordion): sections people open in place.
