import { inspectable } from "@/components/config/inspectable";
import { SectionLabel } from "@/components/primitives/SectionLabel";
import { SiteLink } from "@/components/primitives/SiteLink";
import { StudyCard, StudyCards } from "@/components/work/StudyCard";
import type { Formatter } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";
import { localizedPath } from "@/i18n/paths";
import { featuredStudies } from "@/lib/work";
import styles from "./FeaturedWork.module.css";

/**
 * Home's selected work: the three studies Jason features, as compact cards, then the way into
 * Experience (feature 013, FR-003). Roles and their scope live on Experience, not here.
 */
export function FeaturedWork({ m, f }: { m: Messages; f: Formatter }) {
  const studies = featuredStudies();
  return (
    <section
      className={styles.work}
      id="work"
      aria-labelledby="work-heading"
      {...inspectable("FeaturedWork", "src/components/home/FeaturedWork.tsx")}
    >
      <SectionLabel>
        <span id="work-heading">{m.home.workHeading}</span>
      </SectionLabel>
      {studies.length > 0 ? (
        <StudyCards>
          {studies.map((s) => (
            <StudyCard key={s.id} entry={s} locale={f.code} compact level="h2" />
          ))}
        </StudyCards>
      ) : null}
      <SiteLink href={localizedPath(f.code, "/experience")} className={styles.more}>
        {m.home.allExperience}
      </SiteLink>
    </section>
  );
}
