// The shared top of every route tree. It renders nothing itself: each tree's own layout
// ((en), [locale], ko) still renders <html> and <body> through RootShell, so `lang` is right in
// every page's static HTML. Having one layout above them is what lets Next move between
// languages in place. Without it each tree is a separate root and every language change is a
// full page load (research R1, "Changed 2026-12-12").
export default function TopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
