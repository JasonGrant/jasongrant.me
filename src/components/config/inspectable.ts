// Marks a component for the Inspect overlay (FR-022, research R7). The three data attributes
// carry the component's name, its source file and its public props; nothing private is put
// here because the repository is public. scripts/check-inspect-data.mjs asserts that every
// file named here exists.
export function inspectable(
  name: string,
  file: string,
  props?: Record<string, string | number | boolean | undefined>,
): { "data-c": string; "data-file": string; "data-props"?: string } {
  const clean = props
    ? Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined))
    : undefined;
  return {
    "data-c": name,
    "data-file": file,
    ...(clean && Object.keys(clean).length > 0 ? { "data-props": JSON.stringify(clean) } : {}),
  };
}
