import { CompanyDeckShell } from "@/components/company-deck/CompanyDeckShell";
import { Retired } from "@/components/company-deck/Retired";
import { requireDeck } from "@/lib/decks/access";
import { tagSiteLinks } from "@/lib/decks/links";
import { assertRewritten } from "@/lib/decks/rewritten";
import { readDeckCss, readManifest, readSlide } from "@/lib/decks/store";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// One company deck (feature 012, research R9). The unlock is checked here, against the registry,
// before anything of the deck is read: a locked visitor goes to the door (with this address as
// `next`), a retired deck shows the retired notice. An unlocked visitor gets the whole deck in
// one render (a deck is tens of kilobytes of markup), so moving between slides fetches nothing
// but lazy images; each slide's own address only chooses which one shows.
export default async function CompanyDeckLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ company: string; role: string }>;
}) {
  await assertRewritten();
  const { company, role } = await params;
  const access = await requireDeck(company, role, await cookies());

  if (access.access === "retired")
    return <Retired company={company} prefix={`/deck/${company}/${role}/`} />;
  if (access.access !== "ok") {
    const path = (await headers()).get("x-company-deck-path") ?? "";
    const q = /^\/deck\/[^/]+\/[^/]+\/[^/]+$/.test(path) ? `?next=${encodeURIComponent(path)}` : "";
    redirect(`/deck/${encodeURIComponent(company)}${q}`);
  }

  const { version } = access.deck;
  const manifest = await readManifest(company, role, version);
  if (!manifest)
    return <Retired unavailable company={company} prefix={`/deck/${company}/${role}/`} />;

  const [css, ...htmls] = await Promise.all([
    readDeckCss(company, role, version),
    ...manifest.slides.map((s) => readSlide(company, role, version, s.id)),
  ]);

  const slides = manifest.slides.map((s, i) => ({
    id: s.id,
    title: s.title,
    html: tagSiteLinks(htmls[i] ?? "<section></section>", company),
  }));

  return (
    <CompanyDeckShell
      company={company}
      companyName={access.company.name}
      role={role}
      slides={slides}
      css={css}
    >
      {children}
    </CompanyDeckShell>
  );
}
