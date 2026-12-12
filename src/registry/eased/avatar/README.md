# Avatar

Avatar and AvatarGroup on Base UI's Avatar: a profile picture that falls back to initials, and an overlapping stack that spreads apart on hover.

## When to use

- A person's or team's picture beside their name: comment threads, assignees, account menus.
- A row of people on a shared thing (a document's editors, a channel's members), with the extras folded into a `+N` tile.
- Anywhere a photo may be missing or slow: initials show instead, without flashing before a quick image.

## When not to use

- A status or count next to the picture: pair it with a [Badge](/components/badge).
- Decorative images or logos that are not a person or team: use an `img`.

## Usage

```tsx assignees.tsx
import { Avatar, AvatarGroup } from "@/components/eased/avatar/avatar";

export function Assignees() {
  return (
    <AvatarGroup aria-label="Design team" max={4}>
      <Avatar name="Maya Okafor" src="/people/maya.jpg" />
      <Avatar name="Theo Lindqvist" src="/people/theo.jpg" />
      <Avatar name="Priya Raman" />
      <Avatar name="Sam Ortega" src="/people/sam.jpg" />
      <Avatar name="Jun Watanabe" src="/people/jun.jpg" />
    </AvatarGroup>
  );
}
```

## Examples

### Sizes and shapes

Square avatars take the control radius for their size, for teams, workspaces and bots; at `xl` they get a superellipse.

```tsx
<Avatar name="Maya Okafor" src="/people/maya.jpg" size="lg" />
<Avatar name="Northwind" initials="NW" shape="square" size="xl" />
```

### On a coloured surface

The ring that separates stacked avatars is the page surface by default; match it to whatever the group sits on.

```tsx
<AvatarGroup aria-label="Reviewers" cutout="var(--eased-surface-raised)" size="sm">
  {reviewers.map((r) => <Avatar key={r.id} name={r.name} src={r.photo} />)}
</AvatarGroup>
```

## API reference

### Avatar

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | | The accessible name and the source of the initials. |
| `src` | `string` | | Image URL. |
| `initials` | `string` | first and last name's initials | Override, e.g. for a team or a bot. Generated initials are one letter at `xs`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | 20, 24, 32, 40 or 48px. |
| `shape` | `"circle" \| "square"` | `"circle"` | |
| `className` | `string` | `""` | Appended to the root's classes. |

`initialsOf(name, max?)` is exported too: `"Maya Okafor"` gives `"MO"`.

### AvatarGroup

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | | `Avatar` elements. The group sets their `size` and `shape`. |
| `max` | `number` | | Show at most this many tiles: `max − 1` avatars and a rolling `+N`. |
| `size` | `AvatarSize` | `"md"` | |
| `shape` | `"circle" \| "square"` | `"circle"` | |
| `aria-label` | `string` | | The group's name, e.g. "Design team". |
| `cutout` | `string` | `var(--eased-surface)` | Colour of the 2px ring between overlapping avatars. |
| `className` | `string` | `""` | |

## Accessibility

- Each avatar is `role="img"` named by `name`; the initials are hidden from assistive tech, so the name is read once.
- The group is `role="group"`; name it with `aria-label`. The overflow tile is announced as "and 3 more".
- Every avatar wears a 1px alpha ring, so photos keep an edge on any background.

## Motion

An image fades in from a 4px blur over 200ms once it has loaded. While it loads the tile stays blank for 400ms before the initials fade in, so a quick image never flashes them; a missing or failed image shows the initials at once. Under a fine pointer the stack spreads apart, each avatar shifting 4px further than the one before it on the snappy spring, and the `+N` count rolls when it changes. Reduced motion: the image fades without blur in 100ms and the stack does not spread.

## Notes for AI

Use Avatar for people and teams, always with `name` (it is the accessible name and the initials). Use AvatarGroup with `max` for more than four or five people, and set `cutout` to the surface colour behind it.

Pass `Avatar` elements directly as the group's children: the group re-renders each child as an Avatar from its props, so wrappers such as links or tooltips around an Avatar are lost. Do not add your own loading state or fallback; Base UI tracks the image and the initials wait for it.

## Related

- [Badge](/components/badge): a status or count chip to sit beside an avatar.
- [Skeleton](/components/skeleton): a placeholder while the person's data loads.
