import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";

// Korean typefaces (FR-017, research R4). Imported only by the [locale] layout and applied
// only on /ko, so no other page references them. `optional` keeps layout shift at 0: if a font
// is not ready at first paint the system Korean font stays for that page view.
export const notoSerifKR = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["500"],
  preload: false,
  display: "optional",
});

export const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "500"],
  preload: false,
  display: "optional",
});
