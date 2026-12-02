---
title: LNER Perks 5th Birthday
tagline: A gift-reveal microsite for LNER Perks members, with a one-time gift box that opens on Perks credit or competition entries.
order: 1
kind: professional
icon: i-lucide-gift
award: DMA Silver Award
stack:
  frontend: [SvelteKit, Svelte 5, TypeScript, Tailwind CSS 4, tsParticles, Luxon]
  testing: [ESLint, Prettier]
  delivery: [Vite, ffmpeg, Docker, GitLab CI]
cover: /images/projects/lner-perks/01-landing.webp
gallery:
  - { src: /images/projects/lner-perks/01-landing.webp, alt: "The landing page: a wrapped LNER Perks gift box under the 'All credit to you' birthday banner, with a Claim your gift button" }
  - { src: /images/projects/lner-perks/02-perks-reveal.webp, alt: "The opened box revealing £10 Perks credit, with silver star balloons rising and star confetti falling" }
  - { src: /images/projects/lner-perks/03-competition.webp, alt: "The competition prize: the box opens on 10 bonus entries into the Perks 5th Birthday competition" }
  - { src: /images/projects/lner-perks/04-entered.webp, alt: "Eleanor, the LNER mascot, in a party hat holding a star balloon above a 'Yay! You're in' competition confirmation" }
  - { src: /images/projects/lner-perks/05-already-opened.webp, alt: "What a returning member sees after opening their gift: a reminder to plan a trip, a Get inspired button, and a note about the LNER App" }
  - { src: /images/projects/lner-perks/06-invalid.webp, alt: "The invalid link page: Eleanor holding her phone above an 'Oops, that didn't work' message" }
  - { src: /images/projects/lner-perks/07-mobile-landing.webp, alt: "The wrapped gift box and Claim your gift button on a phone", mobile: true, caption: Landing }
  - { src: /images/projects/lner-perks/08-mobile-reveal.webp, alt: "£5 Perks credit revealed on a phone, followed by partner offers", mobile: true, caption: Reveal }
---

## The problem

LNER wanted to thank Perks members for the scheme's fifth birthday with a personal gift: Perks credit for some members, and bonus competition entries for others. Each member's gift had to come from a unique email link, open only once, and still make sense when they came back to the page later.

## What I built

I was the sole developer: I built the microsite, the reveal sequence, the celebration effects, the video pipeline, and deployment.

1. **Landing.** A member arrives from their email link and sees a wrapped gift box gently wiggling, with a prompt to claim it.
2. **Reveal.** Tapping the box plays an opening animation for their gift, either £5 or £10 Perks credit or 10 competition entries. Then star balloons float up and star confetti falls.
3. **Claim.** Perks credit is recorded as claimed straight away. Competition winners confirm their entry, and Eleanor, the LNER mascot, celebrates with them.
4. **Coming back.** The page remembers what has happened. Returning members get a reminder of their gift instead of a second reveal, and broken or shared links get a friendly explanation.

::project-award{src="/images/projects/lner-perks/dma-silver-award.webp" alt="DMA Awards artwork reading 'Silver Winner 2026', between two red glass trophies"}
LNER Perks 5th Birthday won a **Silver Data & Marketing Association (DMA) Award** for its front-end build and user engagement.
::

## The award film

::project-video{src="/videos/lner-perks/award-film.mp4" poster="/videos/lner-perks/award-film-poster.webp" label="LNER Perks 5th Birthday DMA award film"}
The campaign film entered for the DMA awards, covering the idea, the gift reveal, and how members responded.
::

## Tech stack

::project-stack
::

## Technical highlights

- **Transparent video, chosen per browser.** An ffmpeg script renders each animation as HEVC with alpha for Safari and VP9 WebM for other browsers, served from a CDN. The page loads only the videos that member's gift needs.
- **Preloading for a smooth reveal.** Images and the right videos load into object URLs while a loading screen shows, so nothing pops in mid-animation.
- **Hand-built celebration effects.** Star confetti with tsParticles, and CSS balloons that each have their own rise speed, sway, and rotation.
- **Prerendered SvelteKit with Svelte 5 runes and Tailwind CSS 4.** A static, mobile-first build, with campaign close dates handled in UK time through Luxon, shipped as a Docker image through GitLab CI.

## Under the hood

Perks was mostly a front-end build, but everything the page shows depends on one API: each member's gift record, which can only be opened once.

- **A small state machine over a one-time API.** The page moves through landing, revealing, seen, claimed, and already-claimed states based on the member's API record, so a refresh or a second visit always lands on the right screen.
- **The reveal is recorded only after the animation.** The gift is marked as seen only once the opening animation has finished, so a member can't miss their prize by closing the tab mid-reveal.
