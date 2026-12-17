# Contract: publishing (012)

`npm run deck:publish -- <command> [options]` runs `scripts/deck-publish.mjs`.
- It's run by Claude in a session, or by Jason.
- It never runs in CI.
- It reads the store token from `.env.decks.local`, which `vercel env pull` writes and
  `.gitignore` covers.

## Commands

### `publish`

```text
npm run deck:publish -- publish \
  --source ~/Repos/cortex/decks/<company>/<role>/source \
  --company <company> --role <role> \
  --name "<Company display name>" --tagline "<door tagline>" \
  --title "<role title>" --kind phrase|job
```

- **The passphrase** comes from `DECK_PASSPHRASE` if it's set, otherwise from a hidden TTY
  prompt. It's never taken as an argument.
- **Options added while building:**
  - `--store-dir <path>` writes to a local folder in the store layout. Used for rehearsals and
    the fixture, with `DECK_FIXTURE_ROOT` pointing a dev server at the same folder.
  - `--history-dir <path>` sets where `manifest.json` and `media.json` go. The default is the
    folder holding `--source`.
  - `--version fixture` fixes the version name, for the fixture only.
  - `--no-check` skips the check.
  - `--base <url>` sets where the check runs. The check is skipped with `--store-dir` unless
    `--base` is given.
- **Version names never repeat.** If one already exists, the script waits a second and takes the
  next.
- **Republishing.** For an existing deck, leave out `--kind` and the passphrase prompt to keep
  them. Pass `--new-passphrase` to change the passphrase, which bumps `generation` and ends
  existing unlocks.

**Steps.** The command stops at the first failure and writes nothing to the registry.

1. Validate:
   - the slugs, against data-model §2, the reserved names included;
   - that `--source` holds `deck.json`, `deck.css` and every slide in `order`;
   - that every file in `source/captions/` is named after a film (added 2026-12-16);
   - that every `/_blob/<id>` a slide references has a matching file in `source/media/`, with
     its sha256 checked.
2. Check the passphrase against every deck of the company, retired decks included. On a clash,
   stop with *"That passphrase already opens <role>."*
3. Convert each slide and `deck.css` (research R8). Any of these stops the publish:
   - an `<x-embed>`;
   - an unsupported font family;
   - a CSS at-rule;
   - a missing media file;
   - a caption file that isn't WebVTT.

   Caption files (research R15, added 2026-12-16): `captions/<film name>.vtt` is copied into
   the media as `<sha256-12>.vtt`, its `NOTE` and `STYLE` blocks removed and reported, and the
   film's button gains `data-film-captions`. Under "To fix in the artifact", published as they
   are: cues over two lines or 42 characters a line, numbers spelled out, typed capitals, a
   caption file no film uses, a film without one, and a film with less than 80 slide pixels
   under it, whose bar will cover its bottom edge.

   Films are prepared for loading ahead (2026-12-16):
   - an MP4 whose index comes after its picture data is rearranged with
     `ffmpeg -c copy -movflags +faststart`, losslessly, and reported. Without ffmpeg it's listed
     under "To fix in the artifact";
   - a film or GIF over 10 MB is listed under "To fix in the artifact". It still plays, but
     Vercel's edge doesn't keep it, so every reader fetches it from Washington.
4. Upload media that isn't already in the store (content-addressed), then the version folder:
   the manifest, `deck.css` and the slides.
5. Write the registry with the deck's new `version`, `status: "live"`, the passphrase entry and
   `publishedAt`.
6. **Check** (FR-031), against `--base` (default `https://jasongrant.me`):
   - POST the passphrase to the door, keeping the cookie;
   - GET every slide address and every media file, expecting 200 or 206;
   - wait out the 60-second registry cache, retrying for up to 2 minutes, before reporting a
     failure.
7. Print the report:
   - what the sanitizer removed, by slide, including where all caps were taken out (FR-027a);
   - text typed in capitals, under "To fix in the artifact" (published as it is);
   - caption problems and films without captions, under the same heading;
   - the media count and bytes;
   - the door's address;
   - the check's result.
8. Write `manifest.json` and `media.json` (file, sha256, bytes) beside `source/`, ready to commit
   to Cortex. **Never** write the passphrase or its hash there.

### `retire` and `restore`

```text
npm run deck:publish -- retire  --company <company> --role <role>
npm run deck:publish -- restore --company <company> --role <role>
```

- These flip `status` in the registry.
- `retire` also deletes the deck's edge-cache tag (`vercel cache dangerously-delete --tag
  deck-media-<company>-<role> --yes`, through the signed-in CLI), so its films stop being served
  from the edge at once. If the CLI can't, it prints the command to run.
- `retire` then checks, within 2 minutes, that the first slide shows the retired notice (with
  status 200, as built) and that the media answers 404.
- `restore` then checks, within 2 minutes, that the door shows the passphrase field and that the
  first slide, without an unlock, redirects to the door. It needs no passphrase; earlier unlocks
  work again, because the generation is unchanged.
- The checks run against `--base` (default `https://jasongrant.me`). A preview behind Vercel
  Authentication can't be reached by them: add `--no-check` and check through a share link.
- Media and versions stay in the store, so restoring is instant. Delete them by hand only if
  Jason asks.

### `list`

```text
npm run deck:publish -- list
```

It prints each company and role, with status, version, `publishedAt` and the number of slides.
It never prints the salt or the hash.

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Published (or retired, or restored) and checked |
| `1` | Validation or conversion failed. Nothing was written. |
| `2` | Uploaded and registered, but the check failed. The report says which address. |
