# Data model: Company decks (012)

Everything here lives in the **private store**, except two things:
- the fictional fixture, which mirrors the same layout under `src/content/decks-example/`;
- the cookies, which live in visitors' browsers.

Types are in `src/lib/decks/types.ts`, and they're checked when read (`assertRegistry`,
`assertManifest`). A malformed file is treated as "no deck", so the visitor sees the neutral
door. It is never a server error.

## 1. Store layout

```text
decks/
├── registry.json                              # §2, the only file rewritten in place
└── <company>/<role>/
    ├── <version>/                             # immutable once written
    │   ├── manifest.json                      # §3
    │   ├── deck.css                           # scoped CSS (research R8.5)
    │   └── slides/<slide-id>.html             # sanitized, rewritten <section>
    └── media/<sha256-12>.<ext>                # content-addressed, shared by versions:
                                               # pictures, films, GIFs and caption files (.vtt)
```

`<version>` is a UTC timestamp, `YYYYMMDDTHHMMSSZ`. The fixture uses `fixture` as its version.

## 2. Registry (`decks/registry.json`)

```ts
type Registry = {
  format: "company-deck-registry/1";
  updatedAt: string;                 // ISO 8601
  companies: Record<CompanySlug, Company>;
};

type Company = {
  name: string;                      // "Example Ltd", shown as "Prepared for Example Ltd"
  tagline: string;                   // one line on the door, ≤ 90 characters
  decks: Record<RoleSlug, Deck>;
};

type Deck = {
  title: string;                     // "Head of Client Experience", for screen readers and the owner
  status: "live" | "retired";
  version: string;                   // the folder under <company>/<role>/ that is current
  generation: number;                // bumped only when the passphrase changes on purpose (research R5)
  passphrase: {
    kind: "phrase" | "job";          // "job" also strips requisition prefixes and leading zeros
    salt: string;                    // base64, 16 bytes
    hash: string;                    // base64, scrypt N=2^14 r=8 p=1, 32 bytes
  };
  publishedAt: string;
};
```

Validation rules:

- **Slugs.** `CompanySlug` and `RoleSlug` match `^[a-z0-9]+(?:-[a-z0-9]+)*$`, up to 40
  characters.
- **Reserved company slugs** (FR-043): `owner`, any value of `DECK_SLUG`, and `ci` and `dev`,
  the 008 placeholders.
- **No shared passphrases** (FR-003). Two decks of one company never share a passphrase. The
  publish script checks a new passphrase against every existing salt of that company, the
  retired decks included, before it writes.
- **When a company counts as retired** (FR-039): its door is retired when no deck of it has
  `status: "live"`.

## 3. Manifest (`<version>/manifest.json`)

```ts
type Manifest = {
  format: "company-deck/1";          // the marker the leak check looks for (research R13)
  company: CompanySlug;
  role: RoleSlug;
  version: string;
  slides: Array<{
    id: string;                      // ^[A-Za-z0-9_-]{1,64}$, used in the address
    title: string;                   // first h1–h3 text, else the id
    films: string[];                 // film names on this slide, for events
    captions?: Record<string, string>; // film name → its caption file in `media` (added 2026-12-16)
  }>;
  media: Array<{ file: string; sha256: string; contentType: string; bytes: number }>;
                                     // images, films and caption files (`<sha256-12>.vtt`, text/vtt)
  source: { artifact: string; artifactVersion: string; readAt: string };
  report: {
    removed: Array<{ slide: string; what: string }>;   // FR-027, including all caps taken out
    notes?: Array<{ slide: string; what: string }>;    // to fix in the artifact: text typed in capitals
  };
};
```

Validation rules:
- There's at least one slide, and the ids are unique.
- Every media reference in a slide appears in `media`.
- Every `captions` value names a `.vtt` file in `media`, and every key is one of the slide's
  `films`. `captions` is optional, so manifests published before 2026-12-16 stay valid.
- The last slide in `slides` is the one whose view counts as complete.

## 4. Cookies (visitors' browsers)

| Name | Path | Flags | Value | Life |
|---|---|---|---|---|
| `deck_<role>` | `/deck/<company>` | HttpOnly, Secure, SameSite=Lax | `v1.<role>.<exp>.<generation>.<hmac>` | 30 days |
| `deck_tries` | `/deck/<company>` | HttpOnly, Secure, SameSite=Lax | `<count>.<windowStart>.<hmac>` | 10 minutes |
| `deck_via` | `/deck/<company>` | Secure, SameSite=Lax | `cv`, `email`, `linkedin`, `other` or `direct` | session |
| `jg_owner` | `/` | Secure, SameSite=Lax | `1` | 1 year |
| `jg_deck` | `/` | SameSite=Lax, Secure on https; set and read in the browser | `<company>/<role>/<slide>` (URL-encoded) | 30 days from the last slide seen |

`jg_deck` is the site header's way back to the deck (FR-044). It signs nothing and grants nothing;
the header checks each part against the slug rules before it builds the link.

The HMAC is HMAC-SHA256, keyed with `DECK_COOKIE_SECRET`. What it covers:
- **Unlock cookie:** `company|role|exp|generation`.
- **Attempts cookie:** `company|count|windowStart`.

**When an unlock is valid.** Validating an unlock reads the registry, never the cookie alone. The
cookie is valid when all of these hold:
- the HMAC verifies;
- `exp` is in the future;
- the deck exists;
- `status` is `live`;
- the cookie's `generation` equals the deck's.

## 5. States

```text
Deck:     (unpublished) ──publish──▶ live ──retire──▶ retired ──restore──▶ live
                                      │  ▲
                                      └──┘ republish (new version, same generation)
                                      │  ▲
                                      └──┘ change passphrase (generation + 1: ends unlocks)

Company:  derived: live while any deck is live, otherwise retired.

Visitor:  door ──passphrase ok──▶ unlocked(role) ──30 days / retire / generation change──▶ door
          door ──10 failures in 10 min──▶ waiting (5 min) ──▶ door
```

## 6. Fixture (`src/content/decks-example/`)

These are the same files as §1–§3 under `decks/`, with these differences:
- the version folder is named `fixture`;
- the fixture registry has two companies:
  - `example` has three roles: `design-lead` and `research-lead` are live, and `ops-lead` is
    retired, for FR-040;
  - `example-closed` has one retired role, so its whole door is retired, for FR-039.

The fixture's passphrases are fictional and written in `quickstart.md`. It is the only content
in the repo that carries the publish-format marker.

## 7. Analytics events

Every event, with its values, is listed in [contracts/events.md](./contracts/events.md). None is
stored by the site. Vercel Analytics keeps them, for 12 months on Pro.
