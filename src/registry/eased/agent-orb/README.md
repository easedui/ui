# Agent Orb

A small living disc for an AI assistant's state: idle, listening, thinking or speaking. Colour fields drift inside a glassy sphere, a band of light sweeps through while it thinks, and it breathes. Its speed follows the token rate.

## When to use

- The assistant's avatar in a chat or a voice interface, where its state should be visible at a glance.
- Inline next to a status line, at 16px, e.g. in a [Thinking Bar](/components/thinking-bar)'s `icon` slot.
- A voice mode that should swell with the microphone level while listening.

## When not to use

- A generic loading indicator: use a [Spinner](/components/spinner).
- A person's avatar: use [Avatar](/components/avatar).
- Showing progress toward an end: use [Progress](/components/progress).

## Usage

```tsx assistant-avatar.tsx
import { useTokenRate } from "@/components/eased/_primitives/thinking-core/thinking-core";
import { AgentOrb } from "@/components/eased/agent-orb/agent-orb";

export function AssistantAvatar({ text, streaming }: { text: string; streaming: boolean }) {
  const { rate } = useTokenRate(text);
  return <AgentOrb state={streaming ? "speaking" : "idle"} rate={rate} size="lg" />;
}
```

`useTokenRate` turns the streaming text into a smoothed 0–1 motion value, so the orb keeps pace with the stream without re-rendering.

## Examples

### Listening to a microphone

Pass a 0–1 level, for example a motion value you update from an `AnalyserNode`; the orb swells with it.

```tsx
<AgentOrb state="listening" level={micLevel} />
```

### Beside text that already names the state

```tsx
<span className="inline-flex items-center gap-1.5">
  <AgentOrb size="sm" label={false} />
  Thinking…
</span>
```

### Your own colours

Each state's palette is four custom properties, so you can re-theme it per state.

```css
.eased-orb[data-state="speaking"] {
  --eased-orb-a: oklch(72% 0.16 150);
  --eased-orb-b: oklch(64% 0.14 180);
  --eased-orb-c: oklch(86% 0.1 120);
  --eased-orb-deep: oklch(45% 0.12 165);
}
```

## API reference

### AgentOrb

| Prop | Type | Default | Description |
|---|---|---|---|
| `state` | `"idle" \| "listening" \| "thinking" \| "speaking"` | `"thinking"` | Each state has its own palette, speed and energy; changes cross-fade over 700ms. |
| `rate` | `number \| MotionValue<number>` | | 0–1 stream rate. Speeds the swirl up to 2× and deepens the breath. A motion value updates without re-rendering. |
| `level` | `number \| MotionValue<number>` | | 0–1 input level while `listening`. |
| `variant` | `"orb" \| OrbVariant` | `"orb"` | The free orb, or a Pro variant component. |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | 16, 24 or 40px, or any diameter in px. |
| `label` | `string \| false` | the state, e.g. "Thinking" | Accessible name. `false` hides the orb from assistive tech when visible text already says it. |
| `className` | `string` | `""` | |

### OrbVariant

The orb owns the clock; a variant only paints. An `OrbVariant` is a component that receives `{ size, state, phase, energy, reduced }`. `phase` is animated time in seconds, already scaled by speed, so derive every rotation from it and speed changes glide. `energy` is a smoothed 0–1 amplitude. Both freeze off-screen and under reduced motion.

## Accessibility

- With a label, the orb is `role="img"` named after its state ("Thinking"), or your `label`.
- With `label={false}` it is `aria-hidden`, for when nearby text already says the state.
- State changes are not announced; pair it with visible text or a live region when the change matters.
- In forced-colours mode it keeps its own colours.

## Motion

Three colour fields and a dark pocket orbit at different rates under a slow iridescent swirl, so the pattern never repeats. Speed eases with a 0.5s time constant and no overshoot: 0.4× while idle, 0.7× listening, 1× thinking and speaking, plus up to 1× more with the token rate. The breath swells from 1 up to 1.06, deeper with energy. A band of light sweeps through at full strength while thinking, faintly while listening or speaking, and not at all when idle. The palette cross-fades over 700ms between states. The clock runs only while the orb is on screen; under reduced motion it stands still and keeps its colours.

## Notes for AI

Map your assistant's status to `state` (`submitted` to thinking, `streaming` to speaking, otherwise idle) and pass `useTokenRate(text).rate` as `rate`. Use `size="sm"` inline with text and `label={false}` when the text names the state.

Do not drive its speed or breath with your own animation, re-render it on every token, or pass a new `rate` number each frame: pass the motion value. Do not use it as a general loading spinner.

## Related

- [Thinking Bar](/components/thinking-bar): the reasoning line it can sit in.
- [Shimmer Text](/components/shimmer-text): a status label for the same working states.
- [Spinner](/components/spinner): a plain loading indicator.
