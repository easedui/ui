"use client";

import { ContactForm, type ContactValues } from "../_shared/contact-form";
import type { SubmitHandler } from "../_shared/send";
import { contactPage } from "./content";
import { COLUMN, FORM_TARGETS, LABEL, LINK, PageHead, Reveal } from "./kit";

/**
 * Contact: the ways to reach a person (all on reserved names and numbers) beside the form
 * (template-core's ContactForm). It sends nothing until you pass `onSubmit`.
 */
export function Contact({ onSubmit }: { onSubmit?: SubmitHandler<ContactValues> }) {
  return (
    <div className={`${COLUMN} grid gap-group pt-pad-xl pb-section lg:grid-cols-[5fr_7fr] lg:gap-group-lg`}>
      <div className="flex flex-col gap-group">
        <PageHead label={contactPage.label} title={contactPage.title} lead={contactPage.lead} />
        <dl className="nf-rise flex flex-col border-t border-line [--i:3]">
          {contactPage.details.map((d) => (
            <div key={d.label} className="grid grid-cols-[5rem_1fr] items-baseline gap-pad-base border-b border-line py-pad-sm">
              <dt className={LABEL}>{d.label}</dt>
              <dd className="text-ui-md text-text">
                {"href" in d && d.href ? (
                  <a href={d.href} className={`inline-flex min-h-11 items-center sm:min-h-0 ${LINK}`}>
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Reveal className="rounded-surface bg-surface-sunken p-pad-md sm:p-pad-xl lg:mt-pad-xl">
        <ContactForm {...contactPage.form} onSubmit={onSubmit} className={`sm:grid-cols-2 ${FORM_TARGETS}`} sentClassName="rounded-panel bg-surface p-pad-lg" />
      </Reveal>
    </div>
  );
}
