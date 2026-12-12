# Promo Banner

A time-boxed offer as an announcement bar or a hero card, with a countdown whose digits roll down and a copyable code.

## When to use

- A sale or free-shipping window with a real end time.
- A launch or drop announcement that should disappear on its own when it is over.

## When not to use

- Offers without a deadline: a plain announcement bar is calmer. Fake urgency erodes trust.
- Blocking messages: use Dialog, after rule 118's checks.

## Usage

```tsx example.tsx
import { PromoBanner } from "@/components/eased/promo-banner/promo-banner";

<PromoBanner
  endsAt={Date.parse("2026-10-19T23:59:00Z")}
  headline="End-of-season sale"
  detail="Up to 25% off outerwear"
  code="FIELD25"
/>
```

## Examples

### Card

A hero card with digit tiles and an action, for the top of a sale page.

```tsx
<PromoBanner variant="card" endsAt={endsAt} headline="End-of-season sale" code="FIELD25" action={<Button size="sm">Shop the sale</Button>} />
```

## API reference

### PromoBanner

| Prop | Type | Default | Description |
|---|---|---|---|
| `endsAt` | `number` | | Epoch ms. |
| `now` | `number` | the clock | Pins the first render so server and client agree; the clock then runs on real time. |
| `headline` / `detail` | `ReactNode` | | |
| `code` | `string` | | Copyable discount code. |
| `action` | `ReactNode` | | Trailing button or link. |
| `variant` | `"bar" \| "card"` | `"bar"` | |
| `tone` | `"brand" \| "neutral"` | `"brand"` | The bar's fill; `neutral` is ink on the canvas colour, calmer beside a brand CTA. |
| `collapseOnExpire` | `boolean` | `true` | Fold away at zero. |
| `onExpire` / `onCollapsed` | `() => void` | | At zero; when the fold has settled. |

`useCountdown(endsAt, { now, target })` is exported for your own layouts: it returns `{ days, hours, minutes, seconds, total }` and only ticks while `target` is on screen.

## Accessibility

- A `timer` with `aria-live="off"` carries the time left to the minute, so screen readers aren't read a tick every second.
- The code button announces "Code FIELD25 copied" politely.

## Motion

Every second each changed digit rolls down on the snappy spring, so 10 → 09 turns the tens column too. At zero the banner folds on Auto Height's smooth spring and the content below glides up; content fades out first. The copy icon draws a check and the code swaps to "Copied". Off screen, the clock stops ticking and catches up when it returns. Reduced motion: digits change in place and the fold snaps.

## Notes for AI

Pick it for any offer with an end time. Pass `now` when rendering on the server, or the first paint shows dashes until hydration.

The clock does not start until the banner is on screen, by design: a banner below the fold keeps its full time until it is scrolled into view. A pinned `now` maps to the moment the banner first appears, so the countdown starts from `endsAt - now` then, not on mount. Without `now` it reads the real clock when it appears.

Don't run your own interval or hide the banner yourself at zero: it does both, and calls `onCollapsed` when it is safe to unmount.

## Related

- [Number Roll](/components/number-roll): the digits.
- [Product Card](/components/product-card): what the sale links to.
