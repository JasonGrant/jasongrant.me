// Patches next/font/google after install so the build stops failing at random with
//
//   TypeError: Cannot read properties of null (reading '1')
//
// Google Fonts sometimes answers with a font URL that has no file extension
// (https://fonts.gstatic.com/l/font?kit=…) and Next 15 reads the extension off the
// URL without checking that there is one. Fall back to woff2, which is what Google
// serves to the user agent Next sends.
//
// Upstream: https://github.com/vercel/next.js/issues/99114. Next 16 has the fix.
// Delete this file and the "postinstall" script once the installed Next has it.

import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const loader = createRequire(import.meta.url).resolve(
  "next/dist/compiled/@next/font/dist/google/loader.js",
);

const broken = "/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const fixed = "/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)?.[1] ?? 'woff2';";

const source = readFileSync(loader, "utf8");

if (!source.includes(fixed)) {
  // Fail the install rather than let the flake come back unnoticed after an upgrade.
  if (!source.includes(broken)) {
    console.error(
      "patch-next-font: the line to patch is gone from next/font's Google loader. " +
        "If this Next version handles extensionless font URLs, delete scripts/patch-next-font.mjs " +
        'and the "postinstall" script; otherwise update the patch.',
    );
    process.exit(1);
  }
  writeFileSync(loader, source.replace(broken, fixed));
  console.log("patch-next-font: patched next/font/google");
}
