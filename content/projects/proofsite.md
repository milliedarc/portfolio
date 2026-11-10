---
title: Proofsite
tagline: An email proofing platform with live previews, pinned comments and guest review links.
order: 4
kind: professional
stack: [Laravel, Inertia, Vue 3, TypeScript, Nuxt UI, Puppeteer]
cover: /images/projects/proofsite/01-preview.png
gallery:
  - { src: /images/projects/proofsite/01-preview.png, alt: "Previewing a demo email for the fictional Bluefjord Cruises inside Proofsite" }
  - { src: /images/projects/proofsite/02-project.png, alt: "A project page listing two HTML email files with type, size and last-modified date" }
  - { src: /images/projects/proofsite/03-mobile.png, alt: "Proofsite on a phone, previewing the Bluefjord Cruises demo email", mobile: true }
---

## The problem

Getting sign-off on HTML emails meant sending screenshots and collecting feedback across long email threads. It was hard to tell which version people had seen, and external reviewers needed accounts just to leave a comment.

## What I built

Proofsite is an email proofing platform. You upload HTML emails, preview them at different viewport sizes and in different email clients, leave pinned comments, and share with external reviewers through time-limited guest links that don't need an account.

## Technical highlights

- **Versioned uploads.** Files move from draft to published, so reviewers always see a stable version while the team keeps working on the next one.
- **Sandboxed iframe previews.** Uploaded HTML renders in a locked-down iframe at different viewport widths, so it can't affect the app around it.
- **Signed visitor links.** Guest reviewers get time-limited, signed URLs: no account to create, and access ends on its own.
- **Pinned comments.** Feedback is attached to the exact spot in the email it's about.

## What I'd do next

- Side-by-side comparison of two versions
- Email notifications when a reviewer leaves a comment
