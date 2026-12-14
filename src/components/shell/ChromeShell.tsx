import { AskJasonMount } from "@/components/ask/AskJasonMount";
import { BackgroundFX } from "@/components/chrome/BackgroundFX";
import { ClickTracker } from "@/components/chrome/ClickTracker";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { Footer } from "@/components/chrome/Footer";
import { LeftRail } from "@/components/chrome/LeftRail";
import { TopBar } from "@/components/chrome/TopBar";
import { TranslationNote } from "@/components/chrome/TranslationNote";
import { ConfigBar } from "@/components/config/ConfigBar";
import { ConfigProvider } from "@/components/config/ConfigProvider";
import { LazyTools } from "@/components/config/LazyTools";
import { SimulationProvider } from "@/components/config/SimulationProvider";
import { LocaleProvider } from "@/i18n/context";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { ASK_JASON_MODE } from "@/lib/askJasonFlag";
import { clientWork } from "@/lib/work";
import classNames from "classnames";
import styles from "./ChromeShell.module.css";

// The site chrome shared by the listed pages and the study routes, in both route trees:
// background, left rail, top bar, page column, footer, palette, Ask Jason and the click
// tracker. Studies pass `sections` so the rail follows the study's prose spine.
export function ChromeShell({
  locale,
  sections,
  children,
}: Readonly<{
  locale: LocaleCode;
  sections?: { id: string; label: string }[];
  children: React.ReactNode;
}>) {
  const m = getMessages(locale);
  return (
    <LocaleProvider
      locale={locale}
      chrome={m.chrome}
      config={m.config}
      ask={m.ask}
      work={clientWork(locale)}
    >
      <ConfigProvider>
        <div className={styles.shell} data-chrome-shell>
          <BackgroundFX />
          <LeftRail sections={sections} />
          <div
            data-page-column
            className={classNames(
              styles.page,
              ASK_JASON_MODE === "on" && [styles.withAskBar, "ask-reserve"],
            )}
          >
            <TopBar locale={locale} />
            <main>
              <TranslationNote />
              {children}
            </main>
            <Footer locale={locale} />
          </div>
          <CommandPalette />
          <AskJasonMount />
          <ClickTracker />
          <ConfigBar />
          <SimulationProvider>
            <LazyTools />
          </SimulationProvider>
        </div>
      </ConfigProvider>
    </LocaleProvider>
  );
}
