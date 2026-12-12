# Like Button

A heart that pops and bursts when liked, deflates quietly when unliked, and rolls its count.

## When to use

- Likes, favourites and upvotes on posts, comments, products and listings.
- Anywhere a count should visibly respond to the reader.

## When not to use

- Saving to a list or bookmarking: use a Button with a TextSwap label.
- Multiple reactions: use emoji reactions.

## Usage

```tsx example.tsx
import { LikeButton } from "@/components/eased/like-button/like-button";

export function Example({ post }: { post: Post }) {
  return (
    <LikeButton
      defaultLiked={post.likedByMe}
      count={post.likes}
      format={{ notation: "compact" }}
      onLikedChange={(liked) => fetch(`/api/posts/${post.id}/like`, { method: liked ? "POST" : "DELETE" })}
    />
  );
}
```

## API reference

### LikeButton

| Prop | Type | Default | Description |
|---|---|---|---|
| `liked` | `boolean` | | Controlled state. |
| `defaultLiked` | `boolean` | `false` | Uncontrolled start. |
| `onLikedChange` | `(liked) => void \| Promise` | | Return a promise for an optimistic toggle that rolls back on rejection. |
| `count` | `number` | | The count as loaded (including or excluding this viewer's like as it was then). Omit to hide it. Live updates from others are fine. |
| `format` / `locale` | `Intl.NumberFormatOptions` / `Intl.LocalesArgument` | | Count formatting. |
| `size` | `"sm" \| "md"` | `"sm"` | 32px or 36px. |
| `aria-label` | `string` | `"Like"` | The count is appended. |

Other button props pass through. Set `--like` (and `--like-alt` for alternate sparks) to recolour; defaults are the danger and warning tokens.

## Keyboard

| Key | Action |
|---|---|
| `Enter` / `Space` | Toggles the like. |

## Accessibility

- A toggle button (`aria-pressed`) named "Like, 1,286". The rolling digits are hidden from assistive tech.
- The count reserves two digits, so hearts in a column of rows line up.

## Motion

Liking scales the heart to 1.25 in 120ms, then the bouncy spring brings it back, while a ring opens and fades and eight sparks fly out and shrink over 500ms. The fill grows from the centre on the snappy spring. Unliking dips to 0.86 and springs back with no burst; the fill fades in 120ms. The count rolls in the direction of change. All of it is interruptible. Reduced motion: no pop, no burst, the fill and count change at once.

## Notes for AI

Use it for any like/favourite toggle with a count. Pass the server's count and the viewer's initial state; return the request promise from `onLikedChange` to get optimistic rollback for free.

Do not add one to the count yourself when liked; the component applies the viewer's change. Do not wrap it in another button.

## Related

- [Number Roll](/components/number-roll): the count's engine.
- [Button](/components/button): for actions that are not toggles.
