"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Button } from "../../button/button";
import { Field } from "../../field/field";
import { Input } from "../../input/input";
import { enter, exitFast, reducedFade, useSafeReducedMotion } from "../../lib/motion";
import { brand, footer } from "./content";
import { COLUMN, LABEL, useHref } from "./kit";

const LINK = "focus-ring rounded-control-xs transition-colors duration-(--eased-duration-fast) ease-standard hover-fine:text-text";

/**
 * The newsletter on the left, the studio's links and address on the right, then the legal line
 * with the studio's local time, so a client abroad knows whether anyone is in, and the legal pages.
 */
export function Footer() {
  const to = useHref();
  return (
    <footer className={`${COLUMN} pt-group sm:pt-group-lg`}>
      <div className="grid gap-group border-t border-line-subtle pt-pad-lg pb-group lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-group-lg">
        <Newsletter />
        {/* One column under 360px, where an email address is wider than half the page. */}
        <div className="grid grid-cols-2 gap-pad-lg max-[359px]:grid-cols-1 sm:grid-cols-3">
          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex min-w-0 flex-col gap-in">
              <h2 className={LABEL}>{column.title}</h2>
              <ul className="flex flex-col gap-2 text-ui text-text-secondary">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={to(link.href)} className={LINK}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="flex flex-col gap-in">
            <h2 className={LABEL}>{brand.city}</h2>
            <address className="flex flex-col gap-2 text-ui text-text-secondary not-italic">
              {footer.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-pad-md gap-y-in border-t border-line-subtle py-pad-md text-ui-sm text-text-muted">
        <p className="tabular-nums">
          © {footer.year} {brand.company}
        </p>
        <div className="flex flex-wrap items-center gap-x-pad-md gap-y-in">
          <LocalTime />
          {footer.legal.map((link) => (
            <a key={link.label} href={to(link.href)} className={LINK}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

const TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: brand.timeZone });

const subscribeMinute = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

/** The studio's time, read on the client only (the server's clock would not match the visitor's render). */
function LocalTime() {
  const time = useSyncExternalStore(subscribeMinute, () => TIME.format(new Date()), () => "");
  return (
    <p className="tabular-nums">
      {brand.city} {time && <time>{time}</time>}
    </p>
  );
}

/**
 * Sign up for field notes: one field, checked on submit (rule 72), its error inline under it.
 * Once in, the form gives way to one line of thanks. Wire `onSubmit` to your mailing list.
 */
function Newsletter() {
  const reduced = useSafeReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email")?.toString().trim() ?? "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(email ? "That address looks incomplete." : "Enter your email address.");
      input.current?.focus();
      return;
    }
    setDone(true);
  };

  return (
    <div className="flex flex-col gap-pad-base">
      <div className="flex flex-col gap-1">
        <h2 className="text-ui-md font-medium text-text">{footer.newsletter.title}</h2>
        <p className="max-w-sm text-ui text-pretty text-text-secondary">{footer.newsletter.body}</p>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.p
            key="done"
            role="status"
            className="text-ui text-text"
            initial={{ opacity: 0, y: reduced ? 0 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? reducedFade : enter}
          >
            {footer.newsletter.done}
          </motion.p>
        ) : (
          <motion.form key="form" noValidate onSubmit={submit} className="flex max-w-md items-start gap-2" exit={{ opacity: 0, transition: exitFast }}>
            <Field error={error} className="min-w-0 flex-1">
              <Input
                ref={input}
                name="email"
                type="email"
                autoComplete="email"
                aria-label={footer.newsletter.placeholder}
                placeholder={footer.newsletter.placeholder}
                onChange={() => setError(undefined)}
              />
            </Field>
            <Button type="submit" variant="primary">
              {footer.newsletter.action}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
