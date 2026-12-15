import { GlossaryChip } from "@/components/work/GlossaryChip";
import { RecreationLabel } from "@/components/work/RecreationLabel";
import { MilestoneTimeline } from "@/components/work/Timeline";
import { ContextStrip } from "@/components/work/app-shell/ContextStrip";
import { DesignHandoffScreens } from "@/components/work/app-shell/DesignHandoffScreens";
import { NavFootprintBefore } from "@/components/work/app-shell/NavFootprintBefore";
import { OptionsExplored } from "@/components/work/app-shell/OptionsExplored";
import { RiskTiers } from "@/components/work/app-shell/RiskTiers";
import { ShellAfterScreen } from "@/components/work/app-shell/ShellAfterScreen";
import { ShellBeforeScreens } from "@/components/work/app-shell/ShellBeforeScreens";
import { DEMO_COMPONENTS } from "@/components/work/demos/registry";
import { AuditSheet } from "@/components/work/figures/AuditSheet";
import { AccordionExample, EmailTranslationFlow, Player } from "@/components/work/lazy";
import { reduceSettingsSteps } from "@/components/work/player/stepReducer";
import type { GlossaryText } from "@/content/studies/localize";
import type {
  CaseStudy,
  ConceptDemoBlock,
  ContentBlock,
  DemoId,
  EmailFlowBlock,
  FigureBlock,
  FigureId,
  Milestone,
  ProseSection,
  RichText,
  StudyWalkthroughSegment,
  TextRun,
  WalkthroughSegment,
} from "@/content/studies/types";
import type { EntryText } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import type { Formatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages/en";
import Image from "next/image";
import type { ComponentType } from "react";
import styles from "./StudyPage.module.css";

// What the study components need from the catalog and the page's language.
export interface StudyCtx {
  glossary: GlossaryText;
  ui: Messages["study"];
  f: Formatter;
  locale: LocaleCode;
  /** A released study labels the product screens it recreates (spec FR-036). */
  released: boolean;
}

// Which depth shows a block (research R6): the overview and the closing result read on their
// own at depth 1, the other prose sections add at depth 2, and the interactive demos,
// walkthroughs, flows and figures belong to the deepest level.
function depthOf(block: ContentBlock): 1 | 2 | 3 {
  if (block.kind !== "prose") return 3;
  return block.id === "overview" || block.id === "impact" || block.id === "outcome" ? 1 : 2;
}

// App Shell study (feature 007) figures — static recreations + annotated
// diagrams. Each reads its data from the shared fixture / constants, so the
// map values take no props.
const FIGURE_COMPONENTS: Record<FigureId, ComponentType> = {
  "context-strip": ContextStrip,
  "shell-before": ShellBeforeScreens,
  "accordion-example": AccordionExample,
  "nav-footprint-before": NavFootprintBefore,
  "options-explored": OptionsExplored,
  "design-handoff": DesignHandoffScreens,
  "shell-after": ShellAfterScreen,
  "risk-tiers": RiskTiers,
  "audit-sheet": AuditSheet,
};

function renderRun(run: TextRun, key: number, ctx: StudyCtx) {
  if (typeof run === "string") return <span key={key}>{run}</span>;
  if ("term" in run)
    return <GlossaryChip key={key} term={run.term} entry={ctx.glossary[run.term]} />;
  if ("em" in run) return <em key={key}>{run.em}</em>;
  return (
    <a
      key={key}
      className={styles.sourceLink}
      href={run.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {run.text}
    </a>
  );
}

function renderRichText(body: RichText, ctx: StudyCtx, depths?: readonly number[]) {
  return body.map((node, n) => {
    const runs = Array.isArray(node) ? node : [node];
    const firstRun = runs[0];
    const key =
      typeof firstRun === "string"
        ? firstRun.slice(0, 32)
        : "term" in firstRun
          ? firstRun.term
          : "em" in firstRun
            ? firstRun.em.slice(0, 32)
            : firstRun.href;
    return (
      <p key={key} data-depth={depths?.[n]}>
        {runs.map((r, i) => renderRun(r, i, ctx))}
      </p>
    );
  });
}

// Inserts an <h3> between two body paragraphs (see ProseSection.subheading) —
// a secondary point that earns its own label without breaking out to a new
// top-level section.
function renderBody(block: ProseSection, ctx: StudyCtx) {
  const { subheading } = block;
  const paragraphs = renderRichText(block.body, ctx, block.bodyDepth);
  if (!subheading) return paragraphs;
  const result = paragraphs.slice();
  result.splice(
    subheading.afterParagraph + 1,
    0,
    <h3 key="subheading" className={styles.subheading} data-depth={block.detailDepth}>
      {subheading.text}
    </h3>,
  );
  return result;
}

// Standout stat: a large figure plus a completing phrase, with an optional
// link to the figure's public source. Shared by prose and demo blocks.
function Callout({ callout }: { callout: NonNullable<ProseSection["callout"]> }) {
  return (
    <p className={styles.demoCallout}>
      <span className={styles.calloutFigure}>{callout.figure}</span>
      <span className={styles.calloutBody}>
        <span className={styles.calloutText}>{callout.text}</span>
        {callout.source ? (
          <a
            className={styles.calloutSource}
            href={callout.source.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {callout.source.label}
          </a>
        ) : null}
      </span>
    </p>
  );
}

function ProseBlock({
  block,
  milestones,
  ctx,
}: {
  block: ProseSection;
  milestones: readonly Milestone[];
  ctx: StudyCtx;
}) {
  const EmbeddedDemo = block.embedDemo ? DEMO_COMPONENTS[block.embedDemo] : null;
  const MidFigure = block.midFigure ? FIGURE_COMPONENTS[block.midFigure.figure] : null;

  const mainContent = (
    <>
      <div className={styles.body}>{renderBody(block, ctx)}</div>
      {MidFigure ? (
        <div className={styles.midFigure} data-depth={block.detailDepth}>
          <div lang="en">
            <MidFigure />
          </div>
          <p className={styles.srOnly}>{block.midFigure?.staticDescription}</p>
          {block.midFigure?.figure === "audit-sheet" ? (
            <RecreationLabel locale={ctx.locale} />
          ) : null}
        </div>
      ) : null}
      {block.list ? (
        <ul className={styles.list} data-depth={block.detailDepth}>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {block.callout ? <Callout callout={block.callout} /> : null}
      {block.image ? (
        <figure className={styles.figure}>
          <div className={styles.figureFrame}>
            <Image
              src={block.image.src}
              alt={block.image.alt}
              width={block.image.width}
              height={block.image.height}
              className={styles.figureImg}
              sizes="(min-width: 900px) 1080px, 100vw"
            />
          </div>
          {block.image.caption ? (
            <figcaption className={styles.figureCaption}>{block.image.caption}</figcaption>
          ) : null}
        </figure>
      ) : null}
      {block.showTimeline ? (
        <div data-depth={block.timelineDepth}>
          <MilestoneTimeline milestones={milestones} label={ctx.ui.timelineLabel} f={ctx.f} />
        </div>
      ) : null}
      {EmbeddedDemo ? (
        <div className={styles.embeddedDemo}>
          <div lang="en">
            <EmbeddedDemo annotationLinks={block.embedDemoLinks} />
          </div>
        </div>
      ) : null}
    </>
  );

  if (block.sideFigure) {
    const SideFigure = FIGURE_COMPONENTS[block.sideFigure.figure];
    return (
      <section
        id={block.id}
        className={`${styles.section} ${styles.wide}`}
        aria-labelledby={`${block.id}-heading`}
        data-depth={depthOf(block)}
      >
        <h2 id={`${block.id}-heading`} className={styles.sectionHeading}>
          {block.heading}
        </h2>
        <div className={styles.withSideFigure}>
          <div className={styles.withSideFigureMain}>{mainContent}</div>
          <div className={styles.withSideFigureAside}>
            <div lang="en">
              <SideFigure />
            </div>
            <p className={styles.srOnly}>{block.sideFigure.staticDescription}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={block.id}
      className={styles.section}
      aria-labelledby={`${block.id}-heading`}
      data-depth={depthOf(block)}
    >
      <h2 id={`${block.id}-heading`} className={styles.sectionHeading}>
        {block.heading}
      </h2>
      {mainContent}
    </section>
  );
}

function DemoBlock({ block, ctx }: { block: ConceptDemoBlock; ctx: StudyCtx }) {
  const DemoComponent = DEMO_COMPONENTS[block.demo];
  return (
    <section
      id={block.id}
      className={styles.section}
      aria-labelledby={`${block.id}-heading`}
      data-depth={depthOf(block)}
    >
      <h2 id={`${block.id}-heading`} className={styles.sectionHeading}>
        {demoTitle(block.demo, ctx.ui)}
      </h2>
      <div className={styles.demoIntro}>{renderRichText(block.intro, ctx)}</div>
      {block.callout ? <Callout callout={block.callout} /> : null}
      <div lang="en">
        <DemoComponent annotationLinks={block.annotationLinks} />
      </div>
      <noscript>
        <p className={styles.noscriptNote}>
          {block.staticCaption} {ctx.ui.needsScripting}
        </p>
      </noscript>
    </section>
  );
}

function demoTitle(demo: DemoId, ui: Messages["study"]): string {
  switch (demo) {
    case "language-break":
      return ui.seeItBreak;
    case "text-expansion":
      return ui.textExpansion;
    case "word-order":
      return ui.wordOrder;
    case "formatting":
      return ui.formatting;
    case "flags-rule":
      return ui.culturalElements;
  }
}

function WalkthroughBlock({
  block,
  orgSelectedLanguages,
  ctx,
}: {
  block: StudyWalkthroughSegment;
  orgSelectedLanguages: string[];
  ctx: StudyCtx;
}) {
  return (
    <section
      id={block.id}
      className={`${styles.section} ${styles.wide}`}
      aria-labelledby={`${block.id}-heading`}
      data-depth={depthOf(block)}
    >
      <h2 id={`${block.id}-heading`} className={styles.sectionHeading}>
        {block.title}
      </h2>
      <Player segment={block} orgSelectedLanguages={orgSelectedLanguages} ui={ctx.ui.player} />
      {ctx.released ? <RecreationLabel locale={ctx.locale} /> : null}
    </section>
  );
}

function FigureSection({ block, ctx }: { block: FigureBlock; ctx: StudyCtx }) {
  const Figure = FIGURE_COMPONENTS[block.figure];
  return (
    <section
      id={block.id}
      className={`${styles.section} ${styles.wide} ${block.heading ? "" : styles.attached}`}
      aria-labelledby={block.heading ? `${block.id}-heading` : undefined}
      data-depth={depthOf(block)}
    >
      {block.heading ? (
        <h2 id={`${block.id}-heading`} className={styles.sectionHeading}>
          {block.heading}
        </h2>
      ) : null}
      {block.intro ? (
        <div className={styles.demoIntro}>{renderRichText(block.intro, ctx)}</div>
      ) : null}
      {block.callout ? <Callout callout={block.callout} /> : null}
      <div className={styles.figureBlock} lang="en">
        <Figure />
      </div>
      {block.caption ? <p className={styles.figureBlockCaption}>{block.caption}</p> : null}
      <p className={styles.srOnly}>{block.staticDescription}</p>
    </section>
  );
}

function EmailFlowSection({ block, ctx }: { block: EmailFlowBlock; ctx: StudyCtx }) {
  return (
    <section
      id={block.id}
      className={`${styles.section} ${styles.wide}`}
      aria-labelledby={`${block.id}-heading`}
      data-depth={depthOf(block)}
    >
      <h2 id={`${block.id}-heading`} className={styles.sectionHeading}>
        {block.heading}
      </h2>
      <div lang="en">
        <EmailTranslationFlow />
      </div>
      {ctx.released ? <RecreationLabel locale={ctx.locale} /> : null}
    </section>
  );
}

export function StudyPage({
  study,
  ctx,
  top,
}: {
  study: CaseStudy;
  ctx: StudyCtx;
  /** The result-first opening, for a study that has one (contracts/work-content.md). */
  top?: EntryText;
}) {
  // FR-021 continuity: the email segment offers exactly the languages the
  // org-settings segment's narrative ends up with — computed once from
  // content, independent of a visitor's live progress in either player.
  const orgSegment = study.blocks.find(
    (b): b is WalkthroughSegment<"org-settings"> =>
      b.kind === "walkthrough" && b.screen === "org-settings",
  );
  const orgSelectedLanguages = orgSegment
    ? reduceSettingsSteps(orgSegment.steps, orgSegment.steps.length - 1).localizationLanguages
    : [];

  // Meta row shows only the span (first to last milestone) unless the study
  // overrides it; the full milestone breakdown lives in the Overview timeline
  // below regardless.
  const firstMilestone = study.milestones[0];
  const lastMilestone = study.milestones[study.milestones.length - 1];
  const quarterOf = (m: Milestone) =>
    ctx.f.quarter(Number(m.quarter.slice(1)) as 1 | 2 | 3 | 4, m.year);
  const timelineRange =
    study.timelineLabel ??
    fill(ctx.ui.timelineRange, {
      from: quarterOf(firstMilestone),
      to: quarterOf(lastMilestone),
    });

  return (
    <article className={styles.page}>
      <p className={styles.eyebrow}>{ctx.ui.caseStudy}</p>
      <h1 className={styles.title}>{study.title}</h1>
      {top?.why && top.part
        ? [top.result, top.why, top.part].map((line) => (
            <p key={line} className={styles.lede}>
              {line}
            </p>
          ))
        : null}
      <div className={styles.metaRows}>
        <span className={styles.metaLabel}>{ctx.ui.company}</span>
        <span>{study.company}</span>
        <span className={styles.metaLabel}>{ctx.ui.role}</span>
        <span>{study.role}</span>
        <span className={styles.metaLabel}>{ctx.ui.timeline}</span>
        <span>{timelineRange}</span>
      </div>

      {study.blocks.map((block) => {
        if (block.kind === "prose")
          return (
            <ProseBlock key={block.id} block={block} milestones={study.milestones} ctx={ctx} />
          );
        if (block.kind === "demo") return <DemoBlock key={block.id} block={block} ctx={ctx} />;
        if (block.kind === "figure")
          return <FigureSection key={block.id} block={block} ctx={ctx} />;
        if (block.kind === "email-flow")
          return <EmailFlowSection key={block.id} block={block} ctx={ctx} />;
        return (
          <WalkthroughBlock
            key={block.id}
            block={block}
            orgSelectedLanguages={orgSelectedLanguages}
            ctx={ctx}
          />
        );
      })}
    </article>
  );
}
