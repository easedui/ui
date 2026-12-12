# Snippet

A one-line command with a `$` prompt and a copy button.

**Motion signature:** when the command changes (pnpm ↔ npm) the old text lifts away and the new one rises in while the pill's width springs to fit, so the copy button glides instead of jumping; copying morphs the icon into a check.

## When to use

- Install and run commands in docs, onboarding and empty states.
- Anything a reader pastes into a terminal as one line.

## When not to use

- Multi-line code: use [Code Block](/components/code-block). A choice of package manager shown as tabs: use [Code Tabs](/components/code-tabs).

## Usage

```tsx install.tsx
import { Snippet } from "@/components/eased/snippet/snippet";
import { useChoice } from "@/components/eased/_primitives/code-core/choice";
import { PACKAGE_MANAGERS, packageCommand, type PackageManager } from "@/components/eased/code-tabs/code-tabs";

const [pm] = useChoice("package-manager", "pnpm", PACKAGE_MANAGERS);
<Snippet text={packageCommand(pm as PackageManager, { dlx: "shadcn add https://eased.dev/r/code-block.json" })} />
```

## Examples

### A fixed command

With no package manager to follow, pass the command as it is.

```tsx
<Snippet text="git clone https://github.com/eased-dev/starter.git my-app" />
```

### No prompt

`prefix={null}` drops the `$`, for a value rather than a command; `lang` changes the grammar and `label` the copy button's name.

```tsx
<Snippet prefix={null} lang="json" text={`"motion": "^12.23.0"`} label="Copy version" />
```

## API reference

### Snippet

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | | The command. Changing it swaps the text and springs the width. |
| `prefix` | `string \| null` | `"$"` | Shown, never copied. `null` hides it. |
| `lang` | `CodeLang \| string` | `"bash"` | Grammar for the command. |
| `label` | `string` | `"Copy command"` | Accessible name of the copy button. |
| `onCopy` | `(text: string) => void` | | After a successful copy. |
| `className` | `string` | `""` | Appended to the root's classes. |

The root is `inline-flex` and never wider than its container; a command wider than that scrolls sideways under 20px edge fades rather than wrapping.

## Accessibility

- The prompt is hidden from screen readers and cannot be selected, so neither copying nor reading picks it up.
- The copy button is a native button named by `label`, with a 44px hit area, and a polite status line announces "Copied".

## Motion

When `text` changes, the old command lifts 3px and blurs out while the new one rises 4px from below and sharpens on the snappy spring, and the pill's width springs to fit on the smooth spring, so the copy button glides. Copying lifts the sheets away while a check draws itself in, and the copy icon returns after 1.6s. Reduced motion: a 100ms cross-fade and an instant width.

## Notes for AI

Use Snippet for one shell command. To follow the reader's package manager, read it with `useChoice("package-manager", "pnpm", PACKAGE_MANAGERS)` and build the command with `packageCommand`: the same choice drives every Code Tabs with `groupId="package-manager"`.

Do not put `$` in `text` (the prompt is drawn for you and kept out of the copy), and do not use it for multi-line code: the text never wraps.

## Related

- [Code Tabs](/components/code-tabs): the same command for each package manager as tabs.
- [Code Block](/components/code-block): multi-line code with a title bar.
