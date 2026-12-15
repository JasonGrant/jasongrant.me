---
title: "From Sprawl to One Shared Voice Card"
result: "The call card I designed and built shipped at Hi Marley in November 2026, and a second team has started using the component. The first insurance carrier is due to turn it on in December. Nobody has measured its effect yet."
why: "Adjusters needed to open a call on a case and see its summary, transcription and recording. The conversation already drew voice content four different ways."
part: "I designed the card family and built the component myself. The call feature, its data and the phone integration belong to other teams."
company: "Hi Marley"
period: "October 2026 to December 2026"
---

## The problem

The request was small: show a phone call on a case. The place it had to go was not. Four components on three styling systems already drew voice records in the conversation. The voicemail component had been copied several times, whenever it didn’t fit what a team needed.

There was pressure from both sides. Two ways of storing call data were still being designed, and a team was blocked waiting for the card.

## What I decided

**A family in place of a fifth case.** Extending the voicemail component was the smaller job. I recommended replacing it with one family for every voice record: shared parts for the header, summary, player, transcription, translation and actions, and presets for a call, a voicemail and a voice story. The cost was taking on the voicemail work as well, against a deadline.

**Ask first.** On October 26, 2026 I published a proposal. It set out ten decisions for reviewers and ended with 25 open questions, each with an owner and the reason the interface cared.

**Settle the words.** The cards say “Transcription” for voice turned into text, because “Transcript” already meant the case’s conversation log. They say “Representative” for a person at a call center, because “Agent” already meant an insurance agent.

**Mark AI once.** An early draft had an icon and a second “AI-generated” badge. We agreed that an icon and a color say it, so the words don’t have to.

## The card

One compact card. The summary comes first, because most of the time it is enough. Playback is second and the transcription third. The line being spoken is highlighted, and selecting a line jumps to it. Longer transcriptions open in a drawer that follows the playback.

It also has to work when something is missing. There are states for a call still being processed, a call with no transcription and a call with no recording.

[DEMO: voice-card]

I built the component myself in the week I published the proposal.

## The result

The call card shipped in November 2026. A second team, beyond the one that asked, has started using the component. The first insurance carrier is due to turn it on in December. I have no usage or task numbers yet.

## What I would do next time

Publish the shared rule first. We agreed how to mark AI while the card was being built, so a second team could have built on something that was still moving. A second team choosing the component is what I want from a shared part. The rules it depends on should be settled by then.
