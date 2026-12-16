# Company-deck fixture (fictional)

Everything in this folder is invented. It's the stand-in that development and the quality gates
use for company decks (feature 012), because real decks are never kept in this public
repository. They live in a private store; see `specs/012-company-decks/`.

The folder uses the same layout as the private store (`data-model.md` §1–§3). It's read when
`DECK_STORE=fixture`, which the build refuses in production.

| Deck | Status | Passphrase |
|---|---|---|
| `example/design-lead` | live, 5 slides, one image, two films (one narrated stand-in with a caption file, one silent without) | `blue harbour` |
| `example/research-lead` | live, 3 slides | `R-0042` (a job number: `r42` and `#42` work too) |
| `example/ops-lead` | retired | `quiet orchard` |
| `example-closed/generalist` | retired, so the whole door is retired | `night ferry` |

The image and the films are abstract gradients made for this fixture. The `story` film's sound
is a quiet tone standing in for a voice, and `source/…/design-lead/captions/story.vtt` is its
caption file, also invented. The company names, roles,
taglines and copy are made up. This is the only place in the repository where the publish
format may appear; `scripts/check-deck-leaks.mjs` enforces that.

`source/` holds the same four decks in Claude's slide-artifact format, which is the publish
script's input. `decks/` is what the publish script made from them, so the fixture doubles as a
worked example of the converter. To regenerate (the passphrases are in the table above):

```bash
DECK_PASSPHRASE="blue harbour" npm run deck:publish -- publish --store-dir /tmp/fixture-store --source src/content/decks-example/source/example/design-lead --company example --role design-lead --name "Example Ltd" --tagline "A fictional company, for testing the deck viewer" --title "Design lead (fictional)" --kind phrase --version fixture --history-dir /tmp/fixture-history
```

To regenerate one deck without new passphrase hashes, copy `decks/` into the store folder first:
publishing an existing deck keeps its passphrase. Then copy back only that deck's folder.

Repeat for each deck, retire `example/ops-lead` and `example-closed/generalist`, then copy
`/tmp/fixture-store/decks` over `decks/`.
