# Code Tabs

Several files, or one command for each package manager, in one code block, on Eased's [Tabs](/components/tabs) (Base UI Tabs underneath).

**Motion signature:** the underline glides to the new tab on the snappy spring while the code cross-fades 6px in the direction of travel, the block's height springs to the new file and the language pill swaps its label in place; with a `groupId`, every block on the page switches together.

## When to use

- A component and its demo, or a page, its component and its stylesheet.
- Install, run and dlx commands across pnpm, npm, yarn and bun.

## When not to use

- One file: use [Code Block](/components/code-block). One command with no choice: use [Snippet](/components/snippet).

## Usage

```tsx install.tsx
import { CodeTabs, packageManagerItems } from "@/components/eased/code-tabs/code-tabs";

<CodeTabs items={packageManagerItems({ add: "motion" })} groupId="package-manager" label="Package manager" />

<CodeTabs
  items={[
    { label: "page.tsx", code: page },
    { label: "counter.tsx", code: counter, highlight: "6" },
  ]}
/>
```

## Examples

### Install commands that follow the reader

Every block with the same `groupId` switches together, in other browser tabs too, and the choice is remembered on the next visit.

```tsx
<CodeTabs items={packageManagerItems({ dlx: "shadcn@latest add https://eased.dev/r/code-tabs.json" })} groupId="package-manager" label="Package manager" />
<CodeTabs items={packageManagerItems({ run: "dev" })} groupId="package-manager" label="Package manager" />
```

### Files with line numbers

The language pill shows on its own when the files' languages differ; force it with `showLang`.

```tsx
<CodeTabs
  lineNumbers
  items={[
    { label: "route.ts", code: route, highlight: "12-14" },
    { label: "schema.ts", code: schema },
    { label: ".env.example", code: env, lang: "bash" },
  ]}
/>
```

## API reference

### CodeTabs

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `CodeTabItem[]` | | The tabs, in order. |
| `groupId` | `string` | | Sync the selection with every Code Tabs (and `useChoice`) sharing this id, across the page, other browser tabs and visits. |
| `value` / `defaultValue` | `string` | first item | Controlled or uncontrolled selection, by item `value`. |
| `onValueChange` | `(value: string) => void` | | |
| `label` | `string` | `"Files"` | Accessible name of the tab list. |
| `showLang` | `boolean` | when languages differ | The language pill. |
| `lineNumbers` | `boolean` | `false` | As Code Block. |
| `collapseAfter` | `number` | `20` | As Code Block: collapse panels past this many lines; `0` never. |
| `wrap` | `boolean` | `false` | As Code Block. |
| `copy` | `boolean` | `true` | The copy button, which copies the active tab. |
| `onCopy` | `(code: string, value: string) => void` | | After a successful copy. |
| `className` | `string` | `""` | Appended to the root's classes. |

### CodeTabItem

| Field | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | | The tab's text: a file name (`button.tsx`) or a choice (`pnpm`). |
| `value` | `string` | `label` | Identifies the tab; what `groupId` syncs. |
| `code` | `string` | | The source for this tab. |
| `lang` | `CodeLang \| string` | from the label's extension | The grammar. |
| `tokens` | `CodeLine[]` | | Pre-highlighted lines from `highlight()`. |
| `highlight`, `focus`, `added`, `removed` | `LineRange` | | Line decorations, as Code Block. |

### Helpers

- `packageManagerItems({ add | dlx | run })`: Code Tabs items for one command across pnpm, npm, yarn and bun. Pair it with `groupId="package-manager"`.
- `packageCommand(pm, { add | dlx | run })`: one command in one manager's dialect (`pnpm add`, `npm install`, `npx`, `yarn dlx`, `bunx --bun`, `npm run` …).
- `PACKAGE_MANAGERS` and the `PackageManager` type.

## Keyboard

| Key | Action |
|---|---|
| `Tab` | Moves focus into the tab list (to the active tab), then to the copy button and on to the code. |
| `←` / `→` | Moves focus between tabs. |
| `Home` / `End` | Moves focus to the first or last tab. |
| `Enter` / `Space` | Selects the focused tab. |

## Accessibility

- Base UI wires `role="tablist"`, `role="tab"` and `role="tabpanel"`; `label` names the list ("Files" by default, "Package manager" for install blocks).
- The copy button is named after the active tab ("Copy pnpm", "Copy page.tsx") and a polite status line announces "Copied".
- The panel sits flush in the frame, so its focus ring is drawn inside the edge rather than clipped.
- Line numbers, diff markers and long-code behaviour are as [Code Block](/components/code-block).

## Motion

The underline glides to the new tab on the snappy spring. The new code enters from 6px on the side of the tab you came from while the old leaves 3px the other way, and the block's height springs between files of different lengths. The language pill swaps its label with a lift and blur while its width springs. Copying morphs the icon into a check as in Code Block. Reduced motion keeps only opacity cross-fades: the underline jumps and the height snaps.

## Notes for AI

Use CodeTabs for two or more files that belong together, or for one command across package managers via `packageManagerItems`. Give every install block on a page `groupId="package-manager"` and `label="Package manager"`, so one choice switches them all.

Do not nest a Code Block inside each tab or build your own tab bar over code blocks: each tab is already a highlighted, collapsible block with one shared copy button. The selection persists in `localStorage` under `eased-code:<groupId>`, and the first paint always shows the default so server and client never mismatch.

## Related

- [Code Block](/components/code-block): one file.
- [Snippet](/components/snippet): one command with a `$` prompt; pair it with `useChoice("package-manager")` to follow the same choice.
- [Tabs](/components/tabs): the tabs it is built on, for content other than code.
