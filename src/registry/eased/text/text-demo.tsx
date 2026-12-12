import { DemoFrame } from "../lib/demo-frame";
import { rowGrid, rowGridRow } from "../lib/layout";
import { Text } from "./text";

const THREADS = [
  {
    from: "Priya Raman",
    subject: "Contract renewal: Northwind, 24 months",
    preview: "Legal signed off on the indemnity clause. The only open item is the auto-renewal notice period, which they want at 60 days instead of 30.",
    time: "9:41",
    unread: true,
  },
  {
    from: "Stripe",
    subject: "Your payout of $18,420.55 is on the way",
    preview: "Expected to arrive in your account ending 6021 on Tuesday, October 21.",
    time: "8:02",
    unread: true,
  },
  {
    from: "Marcus Webb",
    subject: "Re: Onboarding checklist for the design hires",
    preview: "Added laptop provisioning and the Figma seat. Can you own the first-week buddy assignments?",
    time: "Yesterday",
    unread: false,
  },
  {
    from: "Linear",
    subject: "3 issues assigned to you in Platform",
    preview: "ENG-2214 Rate limiter drops bursts · ENG-2219 Flaky webhook retries · ENG-2230 Audit log export",
    time: "Mon",
    unread: false,
  },
];

/** An inbox: names medium, subjects truncate, previews clamp to two lines, times tabular. */
export function TextDemo() {
  return (
    <DemoFrame title="Inbox" meta="2 unread">
      <ul className={`${rowGrid} min-h-0 flex-1 content-start overflow-y-auto py-1 [--col:4.5rem]`}>
        {THREADS.map((t) => (
          <li key={t.subject} className={`${rowGridRow} items-start! gap-x-2.5 border-b border-line-subtle px-(--pad) py-3 last:border-0`}>
            <span aria-hidden className="flex h-5 w-2 items-center">
              {t.unread && <span className="size-1.5 rounded-pill bg-brand" />}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <Text as="span" weight="medium" truncate>
                {t.from}
              </Text>
              <Text as="span" size="sm" tone={t.unread ? "default" : "secondary"} truncate>
                {t.subject}
              </Text>
              <Text size="sm" tone="muted" lineClamp={2}>
                {t.preview}
              </Text>
            </div>
            <span className="flex h-5 items-center justify-end">
              <Text as="span" size="xs" tone="muted" tabular>
                {t.time}
              </Text>
            </span>
          </li>
        ))}
      </ul>
    </DemoFrame>
  );
}
