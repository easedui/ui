import { Button } from "../../button/button";
import { BaseLink } from "../_shared/base";
import { EmailCapture } from "../_shared/email-capture";
import { Footer as SharedFooter } from "../_shared/footer";
import { brand, footer, footerExtra, nav } from "./content";
import { FORM_TARGETS, LABEL, Mark } from "./kit";

/**
 * The footer: a paper card inset in a full-bleed frame of the sea. Along the top, the line with
 * Donate, the registered office (every line a bracketed placeholder) and how to reach a person;
 * then the newsletter beside the pages (accounts and complaints among them) and the legal line;
 * and the name set large along the foot as the home link.
 */
export function Footer() {
  return (
    <div data-nf-sea="" className="bg-bg p-2 sm:p-3">
      <div data-nf-paper="" className="flex flex-col gap-group overflow-hidden rounded-surface bg-bg px-4 pt-pad-lg pb-24 text-text sm:px-pad-lg sm:pb-pad-lg xl:px-pad-xl">
        <div className="grid gap-pad-lg border-b border-line-subtle pb-pad-lg md:grid-cols-[2fr_1fr_1fr]">
          <div className="flex max-w-md flex-col items-start gap-pad-sm">
            <p className="text-ui-lg text-pretty text-text">{brand.line}</p>
            <p className="text-ui-sm text-text-muted">{brand.regulator}</p>
            <Button variant="primary" size="lg" nativeButton={false} render={<BaseLink href={nav.donate.href} />} className="mt-pad-xs max-sm:h-12">
              {nav.donate.label}
            </Button>
          </div>
          <address className="flex flex-col gap-1 text-ui not-italic text-text-secondary">
            <span className={`${LABEL} mb-1`}>{footerExtra.office.title}</span>
            {footerExtra.office.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          <div className="flex flex-col gap-1 text-ui text-text-secondary">
            <span className={`${LABEL} mb-1`}>{footerExtra.contact.title}</span>
            {footerExtra.contact.lines.map((l) => (
              <a key={l.href} href={l.href} className="focus-ring inline-flex min-h-11 items-center self-start rounded-control-xs text-text hover-fine:underline sm:min-h-0">
                {l.label}
              </a>
            ))}
            <span>{footerExtra.contact.hours}</span>
          </div>
        </div>
        <SharedFooter
          {...footer}
          newsletter={
            <div className="flex max-w-md flex-col gap-pad-sm">
              <p className="text-ui-md text-pretty text-text">{footerExtra.newsletter.title}</p>
              <EmailCapture {...footerExtra.newsletter.capture} className={`w-full max-sm:flex-col max-sm:items-stretch ${FORM_TARGETS}`} />
            </div>
          }
          columnsClassName="max-[359px]:grid-cols-1 sm:grid-cols-3"
          linkClassName="inline-flex min-h-11 items-center sm:min-h-8"
          className="gap-group"
        />
        <BaseLink href="/" aria-label={nav.home} className="focus-ring -mb-[0.12em] flex items-center gap-[0.12em] self-start rounded-control-sm text-[clamp(4rem,15vw,13rem)] leading-[0.9] font-bold tracking-[-0.06em] text-text">
          <Mark className="size-[0.78em] text-brand-text" />
          <span aria-hidden>{brand.name}</span>
        </BaseLink>
      </div>
    </div>
  );
}
