// Loads a TypeScript module that has no runtime imports (the work registry, the content
// modules and the English catalogs) into a plain Node script, so the checks read the same
// source the site does.
import { readFileSync } from "node:fs";
import ts from "typescript";

export async function loadTs(path) {
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    fileName: path,
  });
  if (/^import /m.test(outputText)) throw new Error(`${path} has runtime imports`);
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}
