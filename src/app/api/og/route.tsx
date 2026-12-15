import { getStudy } from "@/content/studies";
import { workEntries } from "@/content/work";
import { workSection } from "@/i18n/messages/en/work";
import { ImageResponse } from "next/og";

export const runtime = "edge";

const SIZE = { width: 1200, height: 630 } as const;

type Page = "home" | "experience" | "writing" | "colophon";

const COPY: Record<Page, { display: string; sub: string }> = {
  home: {
    display: "I'm a design leader who ships production code.",
    sub: "Hi Marley · Hypoth · Designing Forward",
  },
  experience: {
    display: "Experience",
    sub: "Hi Marley · Hypoth · Klaviyo · Vertex",
  },
  writing: {
    display: "Writing",
    sub: "Designing Forward on Substack",
  },
  colophon: {
    display: "Colophon",
    sub: "Petrona · Funnel Sans · DM Mono · Next.js",
  },
};

function parsePage(value: string | null): Page {
  if (value === "experience" || value === "writing" || value === "colophon") {
    return value;
  }
  return "home";
}

function card(display: string, sub: string, eyebrow: string) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#15120D",
        color: "#ECE3CF",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 22,
          letterSpacing: "0.04em",
          color: "#A39C8B",
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: "serif",
          fontStyle: "italic",
          fontSize: 76,
          lineHeight: 1.05,
          letterSpacing: "-0.015em",
          color: "#ECE3CF",
          maxWidth: 980,
          display: "flex",
        }}
      >
        {display}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "monospace",
          fontSize: 20,
          letterSpacing: "0.04em",
          color: "#A39C8B",
        }}
      >
        <div>{sub}</div>
        {/* The accent, oklch(0.78 0.10 195), as hex: the card renderer cannot read oklch. */}
        <div style={{ color: "#5ECBCB" }}>Jason Grant</div>
      </div>
    </div>,
    SIZE,
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // Unlisted case-study pages (research D16): look the slug up in the study
  // registry so the OG card always reflects real content rather than
  // trusting an arbitrary query value.
  const studySlug = searchParams.get("study");
  if (studySlug) {
    const study = getStudy(studySlug);
    if (study) {
      return card(study.title, `Case study · ${study.company}`, "jasongrant.me");
    }
  }

  // Pages under /work, by registry id. A draft has no card.
  const workId = searchParams.get("work");
  const entry = workEntries.find((e) => e.id === workId && e.state !== "draft");
  if (entry) {
    const entries: Record<string, { title: string }> = workSection.entries;
    const title = entries[entry.id]?.title;
    const sub = entry.published ? "Case study · Hypoth" : "Case studies · Hypoth · Olllo";
    if (title) return card(title, sub, "jasongrant.me");
  }

  const page = parsePage(searchParams.get("page"));
  const copy = COPY[page];
  return card(copy.display, copy.sub, "jasongrant.me");
}
