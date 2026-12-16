import localFont from "next/font/local";

// Company decks (feature 012) set headings both upright and italic, so they need one Petrona
// family holding both faces: CSS synthesizes a slant rather than fall through to another family.
// The site's own setup splits the two (src/lib/fonts.ts, src/lib/petronaUpright.ts).
export const petronaBoth = localFont({
  variable: "--font-petrona",
  src: [
    { path: "../../fonts/petrona-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/petrona-500-italic.woff2", weight: "500", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+00??, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
