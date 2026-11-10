---
title: Proofsite
tagline: A collaborative review platform for emails and designs, with versioning, annotations and guest review links.
order: 4
kind: professional
stack: [Laravel 13, PHP 8.4, Inertia, Vue 3, TypeScript, Tailwind CSS, MariaDB, PHPUnit, Mailgun]
cover: /images/projects/proofsite/01-preview.png
gallery:
  - { src: /images/projects/proofsite/01-preview.png, alt: "Previewing a demo email for the fictional Bluefjord Cruises inside Proofsite" }
  - { src: /images/projects/proofsite/02-project.png, alt: "A project page listing two HTML email files with type, size and last-modified date" }
  - { src: /images/projects/proofsite/03-mobile.png, alt: "Proofsite on a phone, previewing the Bluefjord Cruises demo email", mobile: true }
---

## The problem

Getting sign-off on HTML emails and designs meant sending screenshots and collecting feedback across long email threads. It was hard to tell which version people had seen, and external reviewers needed accounts just to leave a comment.

## What I built

Proofsite is a collaborative client review platform covering file versioning, design annotation, project management and external stakeholder review through shareable links. You upload HTML emails, preview them at different viewport sizes and in different email clients, leave pinned comments, and share with reviewers through time-limited guest links that don't need an account.

## Technical highlights

- **Versioned storage.** Files move from draft to published, so reviewers always see a stable version while the team keeps working on the next one.
- **Roles, permissions and policies.** Spatie role and permission management plus Laravel policies control who can see, edit and publish each project.
- **Mailgun delivery and engagement tracking.** Review emails are sent through Mailgun, with delivery and engagement tracked back in the app.
- **A responsive Vue 3 + Inertia SPA.** TypeScript composables, optimistic updates and deferred and merged data loading keep big projects quick to browse.
- **Sandboxed previews and signed guest links.** Uploaded HTML renders in a locked-down iframe, and guests get time-limited signed URLs.
- **Entra ID SSO, typed Wayfinder routing, PHPUnit tests and PDF export pipelines.**

## What I'd do next

- Side-by-side comparison of two versions
- Email notifications when a reviewer leaves a comment
