"use client";

import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header, type Current } from "./header";
import { Hero } from "./hero";
import { How } from "./how";
import { Root } from "./kit";
import { Legal } from "./legal";
import { NotFound } from "./not-found";
import { PressKit } from "./press";
import { Questions } from "./questions";
import { Thanks } from "./thanks";

/**
 * The waitlist template's pages, one export per route. Render `Waitlist` from app/page.tsx,
 * `WaitlistThanks` from app/thanks/page.tsx, `WaitlistPress` from app/press/page.tsx,
 * `WaitlistPrivacy` and `WaitlistTerms` from their pages, and `WaitlistNotFound` from
 * app/not-found.tsx. `base` is where the site is mounted, for links between its pages; leave
 * it out at the root of your app.
 */
type PageProps = { base?: string };

export function Waitlist({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/" overField>
      <Hero />
      <How />
      <Questions />
    </Page>
  );
}

export function WaitlistThanks({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/thanks" overField>
      <Thanks />
    </Page>
  );
}

export function WaitlistPress({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/press">
      <PressKit />
    </Page>
  );
}

export function WaitlistPrivacy({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <Legal doc="privacy" />
    </Page>
  );
}

export function WaitlistTerms({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <Legal doc="terms" />
    </Page>
  );
}

export function WaitlistNotFound({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <NotFound />
    </Page>
  );
}

/** The token root, the top bar with the page's own path, and the footer, around a page's sections. */
function Page({ base, current, overField = false, children }: { base: string; current?: Current; overField?: boolean; children: ReactNode }) {
  return (
    <Root base={base}>
      <div className="relative flex flex-1 flex-col">
        <Header current={current} overField={overField} />
        <main id="main" className="flex-1">
          {children}
        </main>
      </div>
      <Footer />
    </Root>
  );
}
