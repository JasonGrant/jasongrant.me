import localFont from "next/font/local";

// The upright heading font, loaded up front. Import this from a page that shows it without any
// interaction, and put `variable` on an element of that page. The same family as src/lib/fonts.ts.
export const petrona = localFont({
  variable: "--font-petrona",
  src: [{ path: "../fonts/petrona-500.woff2", weight: "500", style: "normal" }],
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
