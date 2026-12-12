import { BaseLink } from "../_shared/base";
import { Footer as SharedFooter } from "../_shared/footer";
import { brand, footer, nav } from "./content";
import { COLUMN, Wordmark } from "./kit";

/** The footer: the mark and its line, the pages and the addresses, over the legal line. */
export function Footer() {
  return (
    <div className="border-t border-line-subtle">
      <SharedFooter
        {...footer}
        brand={
          <div className="flex flex-col gap-2">
            <BaseLink href="/" aria-label={nav.home} className="focus-ring -ms-1 self-start rounded-control-xs px-1 text-ui-md text-text">
              <Wordmark />
            </BaseLink>
            <p className="text-ui text-text-secondary">{brand.line}</p>
          </div>
        }
        className={`${COLUMN} pt-group pb-pad-lg`}
        columnsClassName="max-[359px]:grid-cols-1 sm:grid-cols-2"
        linkClassName="inline-flex min-h-11 items-center sm:min-h-8"
      />
    </div>
  );
}
