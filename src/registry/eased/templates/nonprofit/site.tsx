"use client";

import type { ReactNode } from "react";
import { About } from "./about";
import { Chain } from "./chain";
import { Close } from "./close";
import { Contact } from "./contact";
import { Donate } from "./donate";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { Impact } from "./impact";
import { Involved } from "./involved";
import { Root } from "./kit";
import { Legal } from "./legal";
import { NotFound } from "./not-found";
import { ProjectsBand } from "./projects";
import { ProjectPage, ProjectsIndex } from "./projects-page";
import { Proof } from "./proof";
import { Spend } from "./spend";
import { Stories } from "./stories";
import { Ways } from "./ways";

/**
 * The nonprofit template's pages, one export per route. Render `Nonprofit` from app/page.tsx,
 * `NonprofitDonate` from app/donate/page.tsx, `NonprofitProjects` and `NonprofitProject` (with
 * the `slug` from app/projects/[slug]/page.tsx), `NonprofitImpact`, `NonprofitGetInvolved`,
 * `NonprofitAbout`, `NonprofitContact`, `NonprofitPrivacy` and `NonprofitTerms` from their
 * pages, and `NonprofitNotFound` from app/not-found.tsx. `base` is where the site is mounted,
 * for links between its pages; leave it out at the root of your app.
 */
type PageProps = { base?: string };

export function Nonprofit({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/">
      <Hero />
      <Chain />
      <Spend className="border-t border-line-subtle" />
      <ProjectsBand />
      <Stories />
      <Ways />
      <Proof />
      <Close />
    </Page>
  );
}

export function NonprofitDonate({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/donate">
      <Donate />
    </Page>
  );
}

export function NonprofitProjects({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/projects">
      <ProjectsIndex />
      <Close />
    </Page>
  );
}

export function NonprofitProject({ base = "", slug = "" }: PageProps & { slug?: string }) {
  return (
    <Page base={base} current={`/projects/${slug}`}>
      <ProjectPage slug={slug} />
      <Close />
    </Page>
  );
}

export function NonprofitImpact({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/impact">
      <Impact />
      <Close />
    </Page>
  );
}

export function NonprofitGetInvolved({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/get-involved">
      <Involved />
    </Page>
  );
}

export function NonprofitAbout({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/about">
      <About />
      <Close />
    </Page>
  );
}

export function NonprofitContact({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/contact">
      <Contact />
    </Page>
  );
}

export function NonprofitPrivacy({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/privacy">
      <Legal doc="privacy" />
    </Page>
  );
}

export function NonprofitTerms({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/terms">
      <Legal doc="terms" />
    </Page>
  );
}

export function NonprofitNotFound({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <NotFound />
    </Page>
  );
}

/** The token root, the top bar with the page's own path, and the footer, around a page's sections. */
function Page({ base, current, children }: { base: string; current?: string; children: ReactNode }) {
  return (
    <Root base={base}>
      <Header current={current} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </Root>
  );
}
