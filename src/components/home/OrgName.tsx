import { ArrowOut } from "@/components/primitives/ArrowOut";
import { SiteLink } from "@/components/primitives/SiteLink";
import type { LocaleCode } from "@/i18n/locales";
import { releasedHref } from "@/lib/work";
import type { RoleEntry } from "@/types/content";

/** A role's company: a link to its own site, to its page here, or plain text. */
export function OrgName({ entry, locale }: { entry: RoleEntry; locale: LocaleCode }) {
  if (entry.orgHref) {
    return (
      <a href={entry.orgHref} target="_blank" rel="noreferrer">
        {entry.org}
        <ArrowOut />
      </a>
    );
  }
  const href = entry.orgWork && releasedHref(entry.orgWork, locale);
  return href ? <SiteLink href={href}>{entry.org}</SiteLink> : <>{entry.org}</>;
}
