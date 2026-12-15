# Contract: Ask Jason and the wider record

Since 2026-12-13 the chat answers from Jason's writing and from the case studies and stories
marked public in his private record. This contract says what each side owes. The chat service
is a separate, private repository; its own contracts are the source of truth for its API.

## What the site does

- A cited source with no URL renders as plain text. This is today's behavior and stays.
- A cited source whose URL is on this site renders as a link in the visitor's language.
- The words "From" and "(opens in new tab)" beside sources come from the catalog, not from
  code.
- The local stand-in used in development shows the same disclosure as the service.
- The site shows the service's disclosure unchanged, and adds only the note that answers are
  written in English.

## What the chat service owes

- **Links.** When a study is released here, the service gives its page as the source URL for
  the matching record entry. Until then the URL is null.
- **Names.** A source's title and id carry no internal name.
- **Wording.** The disclosure, and the reply when there is no answer, say that the chat answers
  from Jason's writing and the public record of his work. The proposed text is in the approval
  packet (item E13) and is Jason's to approve.
- **Mode.** Nothing here changes the chat's mode. It stays private until Jason switches it on.

## When a study is released

The release checklist in quickstart.md includes one line for the service: add the study's page
as the URL for its record entry, and rebuild the chat.
