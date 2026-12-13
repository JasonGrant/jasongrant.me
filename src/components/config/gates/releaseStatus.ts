// The latest completed "Quality Gates" run on main, read from GitHub after the Gates tab opens
// and cached for the session (research R9; the constitution's approved GitHub status request).
// Any failure returns null and the panel says the run is unavailable.

export interface ReleaseStatus {
  conclusion: "success" | "failure" | "other";
  /** ISO date of the run. */
  date: string;
  url: string;
}

const KEY = "jg.gates.release";
const API =
  "https://api.github.com/repos/jasongrant/jasongrant.me/actions/workflows/quality.yml/runs?branch=main&status=completed&per_page=1";

export async function fetchReleaseStatus(signal?: AbortSignal): Promise<ReleaseStatus | null> {
  try {
    const cached = sessionStorage.getItem(KEY);
    if (cached) return JSON.parse(cached) as ReleaseStatus;
  } catch {
    // storage unavailable: fetch every time
  }
  try {
    const res = await fetch(API, { signal, headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return null;
    const body = (await res.json()) as {
      workflow_runs?: { conclusion: string | null; updated_at: string; html_url: string }[];
    };
    const run = body.workflow_runs?.[0];
    if (!run) return null;
    const out: ReleaseStatus = {
      conclusion:
        run.conclusion === "success"
          ? "success"
          : run.conclusion === "failure"
            ? "failure"
            : "other",
      date: run.updated_at,
      url: run.html_url,
    };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(out));
    } catch {
      // ignore
    }
    return out;
  } catch {
    return null;
  }
}
