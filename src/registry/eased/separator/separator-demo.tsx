"use client";

import { Button } from "../button/button";
import { Input } from "../input/input";
import { DemoFrame } from "../lib/demo-frame";
import { Separator } from "./separator";

const GitHub = () => (
  <svg viewBox="0 0 16 16" aria-hidden className="size-4 fill-current">
    <path d="M8 .2a8 8 0 0 0-2.53 15.6c.4.07.55-.17.55-.38v-1.4c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 .2Z" />
  </svg>
);

const Google = () => (
  <svg viewBox="0 0 16 16" aria-hidden className="size-4">
    <path fill="#4285F4" d="M15.68 8.18c0-.57-.05-1.11-.15-1.64H8v3.1h4.3a3.68 3.68 0 0 1-1.6 2.42v2h2.6c1.52-1.4 2.38-3.46 2.38-5.88Z" />
    <path fill="#34A853" d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.14-2.52H.88v2.07A8 8 0 0 0 8 16Z" />
    <path fill="#FBBC05" d="M3.56 9.54a4.8 4.8 0 0 1 0-3.08V4.39H.88a8 8 0 0 0 0 7.22l2.68-2.07Z" />
    <path fill="#EA4335" d="M8 3.18c1.22 0 2.3.42 3.16 1.24l2.3-2.3A8 8 0 0 0 .88 4.39l2.68 2.07A4.77 4.77 0 0 1 8 3.18Z" />
  </svg>
);

/** A sign-in panel: a labelled "or" rule between methods, a plain rule above the footer, a vertical one in it. */
export function SeparatorDemo() {
  return (
    <DemoFrame title="Sign in to Acme">
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-5 px-(--pad) py-4">
        <div className="flex flex-col gap-2">
          <Button className="w-full">
            <Google />
            Continue with Google
          </Button>
          <Button className="w-full">
            <GitHub />
            Continue with GitHub
          </Button>
        </div>
        <Separator>or</Separator>
        <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
          <Input type="email" aria-label="Work email" placeholder="you@company.com" autoComplete="email" />
          <Button variant="primary" type="submit" className="w-full">
            Continue with email
          </Button>
        </form>
      </div>
      <Separator decorative />
      <div className="flex h-12 shrink-0 items-center justify-center gap-3 px-(--pad) text-ui-sm text-text-muted">
        <span>SSO available on Business</span>
        <Separator orientation="vertical" decorative className="my-4" />
        <span className="tabular-nums">SOC 2 Type II</span>
      </div>
    </DemoFrame>
  );
}
