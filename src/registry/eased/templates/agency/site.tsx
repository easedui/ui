"use client";

import type { ReactNode } from "react";
import { CareersIndex, JobPost } from "./careers";
import { CaseStudy } from "./case-study";
import { Clients } from "./clients";
import { Contact } from "./contact";
import { services, type Project, type RoleSlug, type ServiceId } from "./content";
import { ContactPage } from "./enquiry";
import { Footer } from "./footer";
import { Header } from "./header";
import { Intro } from "./intro";
import { JournalIndex, JournalPost } from "./journal";
import { BaseProvider, PALETTE } from "./kit";
import { Latest } from "./latest";
import { LegalPage } from "./legal";
import { NotFound } from "./not-found";
import { Reel } from "./reel";
import { Services } from "./services";
import { ServicePage, ServicesIndex } from "./services-page";
import { Studio, StudioCareers } from "./studio";
import { Work } from "./work";
import { WorkPage } from "./work-page";

/**
 * The agency template's pages, one export per route. Render `Agency` from app/page.tsx,
 * `AgencyWork` from app/work/page.tsx, `AgencyWorkKite` from app/work/kite/page.tsx, and so on
 * (the starter writes every route for you); `AgencyNotFound` is app/not-found.tsx. `base` is
 * where the site is mounted, for links between its pages; leave it out at the root of your app.
 */
type PageProps = { base?: string };

export function Agency({ base = "" }: PageProps) {
  return (
    <Page base={base} home>
      <Reel />
      <Intro />
      <Work />
      <Services />
      <Clients />
      <Latest />
      <Contact />
    </Page>
  );
}

export function AgencyWork({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/work">
      <WorkPage />
      <Contact />
    </Page>
  );
}

/* ---------- Case studies: /work/<id>, one per project in content.ts ---------------------- */

const caseStudy = (id: Project["id"]) =>
  function AgencyCaseStudy({ base = "" }: PageProps) {
    return (
      <Page base={base} current={`/work/${id}`}>
        <CaseStudy id={id} />
      </Page>
    );
  };

export const AgencyWorkKite = caseStudy("kite");
export const AgencyWorkHalden = caseStudy("halden");
export const AgencyWorkAtlas = caseStudy("atlas");
export const AgencyWorkMono = caseStudy("mono");
export const AgencyWorkFenna = caseStudy("fenna");
export const AgencyWorkOstra = caseStudy("ostra");

/* ---------- Services: /services and /services/<slug> ------------------------------------ */

export function AgencyServices({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/services">
      <ServicesIndex />
      <Contact />
    </Page>
  );
}

const service = (id: ServiceId) =>
  function AgencyService({ base = "" }: PageProps) {
    return (
      <Page base={base} current={`/services/${services.items.find((s) => s.id === id)?.slug}`}>
        <ServicePage id={id} />
        <Contact />
      </Page>
    );
  };

export const AgencyServiceBrand = service("brand");
export const AgencyServiceProduct = service("product");
export const AgencyServiceWebsites = service("websites");
export const AgencyServiceCampaigns = service("campaigns");

/* ---------- Studio, careers and the journal --------------------------------------------- */

export function AgencyStudio({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/studio">
      <Studio />
      <Clients />
      <StudioCareers />
    </Page>
  );
}

export function AgencyCareers({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/careers">
      <CareersIndex />
    </Page>
  );
}

const jobPost = (slug: RoleSlug) =>
  function AgencyJobPost({ base = "" }: PageProps) {
    return (
      <Page base={base} current={`/careers/${slug}`}>
        <JobPost slug={slug} />
      </Page>
    );
  };

export const AgencyCareersSeniorProductDesigner = jobPost("senior-product-designer");
export const AgencyCareersDesignEngineer = jobPost("design-engineer");
export const AgencyCareersProducer = jobPost("producer");

export function AgencyJournal({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/journal">
      <JournalIndex />
    </Page>
  );
}

const journalPost = (slug: string) =>
  function AgencyJournalPost({ base = "" }: PageProps) {
    return (
      <Page base={base} current={`/journal/${slug}`}>
        <JournalPost slug={slug} />
      </Page>
    );
  };

export const AgencyJournalStudioOfTheYear = journalPost("studio-of-the-year");
export const AgencyJournalMotionBeforeScreens = journalPost("motion-before-screens");
export const AgencyJournalKiteOneYearOn = journalPost("kite-one-year-on");
export const AgencyJournalMonoSleeveSystem = journalPost("mono-sleeve-system");

/* ---------- Contact, legal and not found ------------------------------------------------ */

export function AgencyContact({ base = "" }: PageProps) {
  return (
    <Page base={base} current="/contact">
      <ContactPage />
    </Page>
  );
}

export function AgencyPrivacy({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <LegalPage doc="privacy" />
    </Page>
  );
}

export function AgencyImprint({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <LegalPage doc="imprint" />
    </Page>
  );
}

export function AgencyNotFound({ base = "" }: PageProps) {
  return (
    <Page base={base}>
      <NotFound />
    </Page>
  );
}

/**
 * The canvas in the studio's palette, the masthead (full on the home page, compact elsewhere) and the footer around a page's sections.
 * `current` is the page's own path, for the masthead to mark where you are.
 */
function Page({ base, home = false, current, children }: { base: string; home?: boolean; current?: string; children: ReactNode }) {
  return (
    <BaseProvider base={base}>
      <div id="top" className={`min-h-dvh pb-pad-xs font-sans text-ui text-text ${PALETTE}`}>
        <Header compact={!home} current={current} />
        <main className="mt-in sm:mt-pad-md">{children}</main>
        <Footer />
      </div>
    </BaseProvider>
  );
}
