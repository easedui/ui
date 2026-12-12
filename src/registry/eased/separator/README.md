# Separator

Mark a boundary between sections with a 1px rule in Eased's line colours, on Base UI's Separator.

## When to use

- Split a panel into sections where spacing alone doesn't read, such as above a footer.
- Offer alternatives side by side with a labelled rule, like the "or" between sign-in methods.
- Line a rule up with a list's text column, past its icons or avatars, with `inset`.
- Divide items in a toolbar or footer row with a vertical rule.

## When not to use

- Between every row of a list: use a border on the rows (`divide-y`) instead of a component per gap.
- When spacing or a heading already separates the content: add more space, or pass `decorative` if you keep the rule.
- Switching between views: use [Tabs](/components/tabs) or [Segmented](/components/segmented).

## Usage

```tsx sign-in-methods.tsx
import { Button } from "@/components/eased/button/button";
import { Input } from "@/components/eased/input/input";
import { Separator } from "@/components/eased/separator/separator";

export function SignInMethods() {
  return (
    <div className="flex flex-col gap-5">
      <Button className="w-full">Continue with Google</Button>
      <Separator>or</Separator>
      <Input type="email" aria-label="Work email" placeholder="you@company.com" />
    </div>
  );
}
```

## Examples

### Inset to a text column

Use `inset` so the rule starts where a list's text does, after a 32px avatar and its gap.

```tsx
<Separator inset="2.5rem" />
```

### Vertical

Use a vertical rule between items in a row. It stretches to the row's height, so give the row a height or the rule a margin.

```tsx
<div className="flex h-12 items-center gap-3 text-ui-sm text-text-muted">
  <span>SSO available on Business</span>
  <Separator orientation="vertical" decorative className="my-4" />
  <span>SOC 2 Type II</span>
</div>
```

### On a tinted fill

Use `tone="default"` when the rule sits on a sunken or tinted surface, where `subtle` disappears.

```tsx
<Separator tone="default" />
```

## API reference

### Separator

| Prop | Type | Default | Description |
|---|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | A vertical rule stretches to its row's height. |
| `tone` | `"subtle" \| "default"` | `"subtle"` | `default` reads on sunken or tinted fills. |
| `inset` | `string` | | Leading inset, as a CSS length or variable such as `"2.5rem"`. Horizontal, unlabelled rules only. |
| `decorative` | `boolean` | `false` | Hides the rule from assistive tech. |
| `children` | `ReactNode` | | A label in the middle of the rule, such as "or". Horizontal only. |
| `className` | `string` | `""` | Appended to the root's classes. |

No other props pass through to Base UI's Separator.

## Accessibility

- It renders `role="separator"` with `aria-orientation`, from Base UI.
- A string label names the separator through `aria-label` ("or, separator"), and the visible copy is hidden so it isn't read twice. A non-string label is read as content.
- `decorative` sets `role="none"` and `aria-hidden`. Use it when spacing or a heading already marks the boundary; leave it off when the rule is the only thing that does.

## Responsive

A labelled rule keeps at least 16px of line on each side of its label, so it still reads on a narrow screen. The label itself never shrinks, so keep it to a word or two.

## Motion

None. Rules mark structure; they never animate.

## Notes for AI

Pick Separator for a single boundary between sections, a labelled "or" between alternatives, or a vertical divider in a row. Pass `decorative` whenever the rule is only visual, which is most of the time inside cards and footers.

Don't use it between every list row; put `divide-y divide-line-subtle` on the list instead. Don't pass `inset` with a label or a vertical orientation, where it has no effect, and don't hand-roll a `<hr>` or a `h-px` div: you'd lose the role and the tone tokens.

## Related

- [Tabs](/components/tabs): switch between views rather than divide one.
- [Heading](/components/heading): separate sections with a title instead of a rule.
