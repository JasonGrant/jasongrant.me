# Company-deck fixture (fictional)

Everything in this folder is invented. It's the stand-in that development and the quality gates
use for company decks (feature 012), because real decks are never kept in this public
repository. They live in a private store; see `specs/012-company-decks/`.

The folder uses the same layout as the private store (`data-model.md` §1–§3). It's read when
`DECK_STORE=fixture`, which the build refuses in production.

| Deck | Status | Passphrase |
|---|---|---|
| `example/design-lead` | live, 4 slides, one image, one film | `blue harbour` |
| `example/research-lead` | live, 3 slides | `R-0042` (a job number: `r42` and `#42` work too) |
| `example/ops-lead` | retired | `quiet orchard` |
| `example-closed/generalist` | retired, so the whole door is retired | `night ferry` |

The image and the film are abstract gradients made for this fixture. The company names, roles,
taglines and copy are made up. This is the only place in the repository where the publish
format may appear; `scripts/check-deck-leaks.mjs` enforces that.
