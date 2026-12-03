---
order: 1
name: Hora
type: Spatial Audio Exhibition App
card: Developed an iOS app that streams each presenter's voice in spatial audio at their real position in the hall, using UWB indoor positioning and AirPods head tracking for look-to-focus listening. Tested with up to 8 simultaneous users and selected for the Apple Developer Academy Pan-Indonesia Graduate Showcase.
summary: Developed an iOS app that helps visitors follow presenters in a crowded exhibition hall with the iPhone and AirPods they already carry. Each presenter's voice is streamed over the venue's local Wi-Fi and placed in spatial audio at their real position; looking at a presenter brings their voice into focus, with an on-device live transcript and translation. Demoed to Es Teler 77 at ICE BSD.
tags: [Swift, SwiftUI, Nearby Interaction, CoreMotion, Speech]
timeline: '2026'
stack: [Swift, SwiftUI, Nearby Interaction, CoreMotion, AVFoundation, Speech, Translation, Network]
---

## Problem

Exhibitions run on conversation, but a crowded hall makes one-way communication hard. Presenters have to shout over the noise and visitors miss half the explanation.

## Research

Observed exhibition visitors and interviewed presenters to find out how audiences follow presentations in busy exhibition spaces. The findings shaped the app's core concept.

## Decisions

- Use the iPhone and AirPods visitors already carry, with no extra hardware for visitors.
- Stream each presenter's voice live and place it in spatial audio at their real position in the hall, using UWB indoor positioning with Nearby Interaction.
- Arrange presenters on a dial around the visitor by direction and distance. Looking at one, or focusing with a tap or a nod through AirPods head tracking, brings that voice forward.
- Show an on-device live transcript of the focused presenter, translated with the Translation framework.
- Run everything on a local relay over the venue's Wi-Fi: no cloud, no accounts. Visitors join through an App Clip and an entrance QR code.

## Outcome

- Tested the system with up to 8 simultaneous users.
- Demoed to Es Teler 77 at ICE BSD.
- Selected for the Apple Developer Academy Pan-Indonesia Graduate Showcase.
