# Code Block

Shiki-highlighted code in Eased's warm stone (dark) and cream (light) themes, with a file title bar, a language pill, a copy button, highlighted and focused lines, and long blocks that collapse under a progressive blur.

**Motion signature:** copying morphs the two sheets into a check that draws itself in while "Copied" slides out beside it; a long block melts into a progressive blur under "Show 22 more lines", and expanding springs the height open as the blur fades away.

## When to use

- Docs, READMEs, changelogs and AI answers: any code a reader will copy.
- One file with a name (`title`), or a bare excerpt (the copy button then floats over the code and appears on hover).

## When not to use

- Several files or one command per package manager: use [Code Tabs](/components/code-tabs).
- A single shell command: use [Snippet](/components/snippet).

## Usage

```tsx search.tsx
import { CodeBlock } from "@/components/eased/code-block/code-block";

<CodeBlock title="use-debounced-value.ts" code={source} lineNumbers highlight="7-8, 16-17" />
```

## Examples

### Pre-highlighted on the server

Pass `tokens` from `highlight()` so the first paint is already coloured, with no plain-text frame.

```tsx page.tsx
import { CodeBlock } from "@/components/eased/code-block/code-block";
import { highlight } from "@/components/eased/_primitives/code-core/highlighter";

export default async function Page() {
  const tokens = await highlight(source, "tsx");
  return <CodeBlock title="button.tsx" code={source} tokens={tokens} />;
}
```

### A diff

`added` and `removed` tint whole lines and add a `+` / `−` column.

```tsx
<CodeBlock
  title="next.config.ts"
  code={config}
  added="4-5"
  removed={3}
/>
```

### Focused lines in an excerpt

`focus` dims every other line until the pointer is over the block; `startLine` numbers an excerpt from where it sits in the file.

```tsx
<CodeBlock title="checkout.ts" code={excerpt} lineNumbers startLine={41} focus="44-46" collapseAfter={0} />
```

## API reference

### CodeBlock

| Prop | Type | Default | Description |
|---|---|---|---|
| `code` | `string` | | The source to show and copy. One trailing newline is ignored. |
| `lang` | `CodeLang \| string` | from `title` | tsx, ts, js, jsx, json, css, bash, html, md, python, diff (aliases such as `typescript`, `sh`, `py` work). Anything else renders as plain text. |
| `title` | `string` | | File name for the title bar. Without it, the copy button floats over the code. |
| `icon` | `ReactNode` | file glyph | Replaces the glyph before the title. Shell languages get a prompt glyph. |
| `showLang` | `boolean` | `true` | The language pill (hidden under 320px of block width). |
| `lineNumbers` | `boolean` | `false` | A `tabular-nums slashed-zero` gutter that is never selected or copied. |
| `startLine` | `number` | `1` | First line number, for excerpts. |
| `highlight` | `LineRange` | | Lines to tint: `"3-5, 9"`, `4`, or `[1, [6, 8]]`. |
| `focus` | `LineRange` | | Lines to keep sharp; the rest dim to 40% until hover. |
| `added` / `removed` | `LineRange` | | Diff lines, tinted green or red with a `+` / `−` marker. |
| `collapseAfter` | `number` | `20` | Collapse longer blocks; only when 3 or more lines would hide. `0` never collapses. |
| `defaultExpanded` | `boolean` | `false` | Start a collapsible block open. |
| `copy` | `boolean` | `true` | Show the copy button. |
| `onCopy` | `(code: string) => void` | | After a successful copy. |
| `wrap` | `boolean` | `false` | Soft-wrap instead of scrolling sideways. |
| `tokens` | `CodeLine[]` | | Lines from `highlight()`, to skip client highlighting. |
| `className` | `string` | `""` | Appended to the `<figure>`'s classes. |

`highlight(code, lang)` comes from `_primitives/code-core/highlighter` and returns `Promise<CodeLine[]>`, plain serialisable data a server component can hand to the block.

## Keyboard

| Key | Action |
|---|---|
| `Tab` | Moves through the copy button, the code (only when it scrolls sideways) and "Show more". |
| `←` / `→` | Scroll the focused code sideways. |
| `Enter` / `Space` | Copies the code, or expands and collapses a long block. |

## Accessibility

- A `<figure>` with the title as its `<figcaption>`. The copy button is named "Copy use-debounced-value.ts" (or "Copy code" without a title), and a polite status line announces "Copied".
- Code that overflows sideways becomes a focusable `region` named by the title, so keyboard users can scroll it.
- Added and removed lines carry hidden "(added)" and "(removed)" text, so the diff is not colour alone. Line numbers and diff markers are hidden from screen readers.
- "Show more" sets `aria-expanded` and `aria-controls`. Collapsed lines are clipped, not removed, and the copy button always copies the whole source.
- The copy button has a 44px hit area. Without a title it appears on hover or focus with a mouse, and is always visible on touch screens.

## Motion

Copying lifts and blurs the two sheets away while a check draws itself in on the snappy spring and "Copied" slides out beside it; after 1.6s the copy icon comes back. Expanding a long block springs its height open on the smooth spring (no overshoot) while the blur and tint fade in 100ms; collapsing brings them back over 150ms, the chevron turns on snappy, and a block whose top is off-screen scrolls back into view. Blocks with more than 480px of hidden code open in place, without the height spring, so the page does not lurch. Reduced motion: the copy icon cross-fades, the height snaps and the blur fades in 100ms.

## Notes for AI

Use CodeBlock for one file or one excerpt. Set `title` to the file name (it also picks the grammar), `highlight` for the lines the surrounding text talks about, and `lineNumbers` when the text cites line numbers. In a server component, pass `tokens` from `highlight()` so there is no plain-text first paint.

Do not wrap it in another copy button, a `<pre>`, or a card with its own border: it draws its own frame. Grammars load on demand through one shared Shiki instance (JavaScript regex engine, no WASM), and token colours use CSS `light-dark()`, so a theme switch never re-highlights; the block follows `.dark` or `data-theme="dark"` on an ancestor.

## Related

- [Code Tabs](/components/code-tabs): several files, or one command per package manager, in one block.
- [Snippet](/components/snippet): a one-line command with a `$` prompt.
