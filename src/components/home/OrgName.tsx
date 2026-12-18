import { ArrowOut } from "@/components/primitives/ArrowOut";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { WorkEntryId } from "@/content/work";
import type { LocaleCode } from "@/i18n/locales";
import { releasedHref } from "@/lib/work";
import type { RoleEntry } from "@/types/content";

/** A role's company: its page here when released (feature 013), else a link to its own site, or
 *  plain text. */
export function OrgName({ entry, locale }: { entry: RoleEntry; locale: LocaleCode }) {
  const here = releasedHref((entry.orgWork ?? entry.id) as WorkEntryId, locale);
  if (here) return <SiteLink href={here}>{entry.org}</SiteLink>;
  if (entry.orgHref) {
    return (
      <a href={entry.orgHref} target="_blank" rel="noreferrer">
        {entry.org}
        <ArrowOut />
      </a>
    );
  }
  return <>{entry.org}</>;
}
