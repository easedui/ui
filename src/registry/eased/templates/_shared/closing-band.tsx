import { useId, type ReactNode } from "react";
import { Button } from "../../button/button";
import { BaseLink } from "./base";
import { EmailCapture, type EmailCaptureProps } from "./email-capture";
import type { HeadingLevel } from "./heading";

/**
 * The last ask before the footer: the template's own artwork full-bleed behind a display-size
 * line and exactly one primary action, either a link or an email field whose button is the
 * action (the type allows one or the other, never both). The artwork is decoration: it is
 * hidden from screen readers and takes no clicks.
 */

type Ask =
  /** A link: "Open an account" → "/signup". */
  | { action: { label: string; href: string }; email?: never }
  /** An email field and its button, for a waitlist or a newsletter. */
  | { email: EmailCaptureProps; action?: never };

export type ClosingBandProps = Ask & {
  /** The template's artwork, stretched to the band. Keep the text on it at 4.5:1 or better. */
  art?: ReactNode;
  /** The ask: "Close the month in a day." */
  title: ReactNode;
  body?: ReactNode;
  /** The ask's heading level. Default 2. */
  headingLevel?: HeadingLevel;
  /** On the band: its height, surface and the padding around the content. */
  className?: string;
  /** On the content over the art, a left-aligned column: its width and inset, or `items-center text-center`. */
  contentClassName?: string;
  /** On the heading: the template's face and size. Default: display 5xl, 6xl from sm. */
  titleClassName?: string;
};

export function ClosingBand({ art, title, body, action, email, headingLevel = 2, className = "", contentClassName = "", titleClassName = "" }: ClosingBandProps) {
  const id = useId();
  const H = `h${headingLevel}` as const;
  return (
    <section aria-labelledby={id} className={`relative isolate overflow-hidden ${className}`}>
      {art && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 select-none">
          {art}
        </div>
      )}
      <div className={`flex flex-col [:where(&)]:items-start [:where(&)]:gap-pad-lg ${contentClassName}`}>
        <div className="flex flex-col gap-pad-base">
          <H
            id={id}
            className={`text-balance text-text [:where(&)]:max-w-3xl [:where(&)]:font-display [:where(&)]:text-display-5xl [:where(&)]:font-medium [:where(&)]:tracking-display sm:[:where(&)]:text-display-6xl ${titleClassName}`}
          >
            {title}
          </H>
          {body && <p className="max-w-xl text-ui-md text-pretty text-text-secondary sm:text-ui-lg">{body}</p>}
        </div>
        {action && (
          <Button variant="primary" size="lg" nativeButton={false} render={<BaseLink href={action.href} />}>
            {action.label}
          </Button>
        )}
        {email && <EmailCapture size="lg" className="w-full max-w-md" {...email} />}
      </div>
    </section>
  );
}
