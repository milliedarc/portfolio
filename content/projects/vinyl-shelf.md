---
title: Vinyl Shelf
tagline: My Spotify library as a tactile 3D record shelf.
order: 1
kind: personal
icon: i-lucide-disc-3
stack: [Laravel, Inertia, Vue 3, TypeScript, Tailwind CSS, GSAP, Spotify API]
cover: /images/projects/vinyl-shelf/01-shelf.png
gallery:
  - { src: /images/projects/vinyl-shelf/01-shelf.png, alt: "Record shelf with Back to Black by Amy Winehouse pulled forward, its blue artwork casting a matching glow" }
  - { src: /images/projects/vinyl-shelf/02-pulled.png, alt: "channel ORANGE by Frank Ocean pulled from the shelf, with an orange glow taken from its cover" }
  - { src: /images/projects/vinyl-shelf/03-mobile.png, alt: "Vinyl Shelf on a phone, with channel ORANGE selected above the shelf", mobile: true }
  - { src: /images/projects/vinyl-shelf/04-tracklist.png, alt: "Rumours by Fleetwood Mac flipped over to show its tracklist on the back of the sleeve" }
  - { src: /images/projects/vinyl-shelf/05-add-record.png, alt: "Add a record dialog searching Spotify for Hounds of Love, listing matching albums with their artwork" }
repo: https://github.com/milliedarc/vinyl-shelf
---

## The problem

Streaming apps can be quite underwhelming for an audiophile. I missed browsing a physical shelf/book: spotting a spine, pulling a record out and turning it over to read the tracklist. I wanted to replicate this nostalgic feeling and mix it with modern tech!

## What I built

Vinyl Shelf turns a Spotify album library into a virtual record shelf. You can keep it in sync with your Spotify library in real time, and albums stand as spines whose colours come from their artwork. You can pull one out, slide the disc from its sleeve, flip it for the tracklist and start playback on any of your Spotify devices.

Shelf tools (search, jump to artist, filters, sort and shelf management) keep a big library easy to get around.

## Technical highlights

- **Palette extraction with GD.** Each album's dominant colours are worked out on the server from its artwork, then used to tint the spine and the glow behind the record.
- **GSAP animations that feel physical.** Pulling, sliding and flipping records use easing and timing tuned to feel like real objects, not UI transitions.
- **Keyboard and touch navigation.** The shelf can be browsed with arrow keys as well as by swiping on a phone.
- **Two Spotify auth flows.** OAuth for the signed-in user's library and playback, and a client-credentials flow for searching the catalogue when adding albums.

## What I'd do next

- Integrate Tidal OAuth for alternative login and album fetching (in progress)
