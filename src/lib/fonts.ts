import localFont from "next/font/local";

// The site's three typefaces, from files in src/fonts. They used to come from Google during every
// build, and Next asked twice, once for the server and once for the browser. When Google answered
// the two differently, the names no longer matched and a typeface went missing with no error.
// Each file is the Latin subset (src/fonts/README.md).

// Every page opens with an italic heading, so the italic loads up front. The upright style is on
// some pages only: those import petronaUpright.ts, which loads it up front there. Everywhere else
// petronaLater.ts fetches it when something first shows it, such as a popover's heading. All
// three use the name `petrona`, because Next names the family after it.
export const petrona = localFont({
  variable: "--font-petrona",
  src: [{ path: "../fonts/petrona-500-italic.woff2", weight: "500", style: "italic" }],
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

// One variable file. Listing the weights keeps it to the three the design uses.
export const funnelSans = localFont({
  variable: "--font-funnel-sans",
  src: [
    { path: "../fonts/funnel-sans.woff2", weight: "300", style: "normal" },
    { path: "../fonts/funnel-sans.woff2", weight: "400", style: "normal" },
    { path: "../fonts/funnel-sans.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+00??, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const dmMono = localFont({
  variable: "--font-dm-mono",
  src: [{ path: "../fonts/dm-mono-400.woff2", weight: "400", style: "normal" }],
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+00??, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
