"use client";

import { SiteLink } from "@/components/primitives/SiteLink";
import { useLocale } from "@/i18n/context";
import { localizedPath, splitLocalePath } from "@/i18n/paths";
import { usePathname } from "next/navigation";

/** The header's page links, with the current section marked. Work appears once its page is
 *  released, like every other link to it. */
export function NavLinks({ className }: { className?: string }) {
  const { locale, chrome, work } = useLocale();
  const { path } = splitLocalePath(usePathname());
  const items = chrome.palette.items;
  const links = [
    ...(work.some((e) => e.id === "work" && e.released)
      ? [{ href: "/work", label: chrome.nav.work }]
      : []),
    { href: "/experience", label: items.experience },
    { href: "/writing", label: items.writing },
  ];
  return (
    <nav className={className} aria-label={chrome.nav.label}>
      <ul>
        {links.map(({ href, label }) => {
          const here = path === href;
          const inside = path.startsWith(`${href}/`);
          return (
            <li key={href}>
              <SiteLink
                href={localizedPath(locale, href)}
                aria-current={here ? "page" : inside ? "true" : undefined}
              >
                {label}
              </SiteLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
