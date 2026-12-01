---
title: Proofsite
tagline: A collaborative review platform for emails and designs, with versioning, annotations, and guest review links.
order: 3
kind: professional
icon: i-lucide-message-square-text
stack:
  frontend: [Vue 3, TypeScript, Inertia, Tailwind CSS]
  backend: [Laravel 13, PHP 8.4]
  data: [MariaDB]
  testing: [PHPUnit, Vitest, ESLint, Prettier, Laravel Pint]
  integrations: [Mailgun]
  ai: [Azure OpenAI]
cover: /images/projects/proofsite/01-preview.webp
gallery:
  - { src: /images/projects/proofsite/01-preview.webp, alt: "Previewing a demo email for the fictional Bluefjord Cruises inside Proofsite" }
  - { src: /images/projects/proofsite/04-comments.webp, alt: "A comment thread on version 1: the client asks for a headline change, and two teammates reply with @mentions before it is resolved" }
  - { src: /images/projects/proofsite/05-versions.webp, alt: "The version picker on version 2, listing v2 (latest) with its round 1 amend notes and v1 (initial)" }
  - { src: /images/projects/proofsite/06-viewport.webp, alt: "The same email previewed at mobile width inside Proofsite, with a drag handle to try custom widths" }
  - { src: /images/projects/proofsite/07-share.webp, alt: "The visitor links dialog: a labelled, week-long guest link for the client's marketing team, with 3 views so far" }
  - { src: /images/projects/proofsite/08-guest.webp, alt: "What a guest sees from a visitor link: version 2 of the email, no account needed" }
  - { src: /images/projects/proofsite/09-analyse.webp, alt: "The Analyse page: file metadata; responsiveness, deliverability, security, and accessibility scores; and an AI insight summary" }
  - { src: /images/projects/proofsite/10-notifications.webp, alt: "A reviewer's notifications: replies to her thread, resolved threads, and a new version being published" }
  - { src: /images/projects/proofsite/11-roles.webp, alt: "The admin roles page, showing which permissions each role has" }
  - { src: /images/projects/proofsite/12-history.webp, alt: "The admin history page, logging a user's role change and a role's permission change, with who made each one" }
  - { src: /images/projects/proofsite/02-project.webp, alt: "A project page listing two HTML email files with type, size, and last-modified date" }
  - { src: /images/projects/proofsite/03-mobile.webp, alt: "Proofsite on a phone, previewing the Bluefjord Cruises demo email", mobile: true, caption: Preview }
  - { src: /images/projects/proofsite/13-mobile-comments.webp, alt: "A resolved comment thread with @mentions, on a phone", mobile: true, caption: Comments }
---

## The problem

The agency already had a Proofsite for sharing HTML emails and designs with clients, but it was old and unfinished. Some features didn't work reliably, and others it needed were missing. Feedback on a specific part of an email still ended up as screenshots in Teams threads, because there was no way to say exactly where a comment applied. Desktop and mobile previews went out as two separate links, and it was hard to tell which version people had seen.

Rather than patch it, I rebuilt it from scratch: everything the old one did, working properly, plus the features it was missing.

## What I built

Proofsite is a review platform for HTML emails and designs, with versioning, pinned comments, and guest review links. A typical round of review looks like this:

1. **Upload and preview** an HTML email at desktop, tablet, or mobile width, or any custom width.
2. **Comment** by clicking anywhere on the email to pin a thread, with replies, @mentions, and notifications.
3. **Publish the next version** with notes on what changed, and resolve threads against the version that fixed them.
4. **Share with the client** through a time-limited visitor link that needs no account and can be revoked.
5. **Check before it sends.** The Analyse page checks accessibility, deliverability, readability, and more, and adds an AI-written summary.

Admins manage roles and permissions in the app, and every change is logged.

Proofsite is in production and is now the client's first view of each project, with 50+ projects shared with clients so far.

## Tech stack

::project-stack
::

## Technical highlights

- **Versioned storage.** Files move from draft to published, so reviewers always see a stable version while the team works on the next one.
- **Roles, permissions, and policies.** Spatie permissions plus Laravel policies. Admins edit roles in the app, and changes go to an audit log.
- **Mentions that survive renames.** Mentions are stored as user tokens, and replies, mentions, and new versions raise queued notifications.
- **Sandboxed previews.** Uploaded HTML renders in a locked-down iframe.
- **Email analysis and delivery.** Local accessibility, readability, and deliverability checks, an Azure OpenAI summary, and Mailgun sending with engagement tracking.
- **A fast Vue 3 + Inertia front end.** Optimistic updates and deferred data loading keep big projects quick to browse.
- **Also:** Entra ID SSO, typed Wayfinder routes, PHPUnit tests, and PDF export.

## Under the hood

Most of the backend work in Proofsite is about access, meaning who can see which version of a file and for how long, without anyone outside the team needing an account.

::data-model
---
entities:
  - name: Client
    fields: [Name]
    has: [Project]
  - name: Project
    fields: [Name, Job code and type]
    has: [Version, Comment, VisitorLink]
  - name: Version
    fields: [Version number, Amend notes, Draft or published]
  - name: Comment
    fields: [Version left on and resolved on, Pin position on the design, Body with mention tokens]
    has: [Comment]
  - name: VisitorLink
    fields: [Pinned version and file, Label, Expiry, First, last, and total views]
    has: [PageImpression]
  - name: PageImpression
    fields: [Who or which link, Page, When]
  - name: User
    fields: [Email, Extra send-to addresses, Roles and permissions]
    has: [Project, Comment, VisitorLink]
---
::

- **Guest links are revoked by expiring them.** Each view checks both the signed URL and the link's database row. Revoking sets the expiry to now instead of deleting the row, so the view history stays intact.
- **View counting is safe under concurrency.** Mail clients often prefetch links, so two views can arrive together. A single conditional update records the first view, so both views are counted but only one is treated as the first.
- **Links resolve their file every time.** A link stores the version and file path, and finds the stored file fresh on each view. An earlier design stored the full storage path, which could go stale.
- **The database enforces version numbers.** A unique index on parent and version number stops two published versions from sharing a number, which used to leave one unreachable. Drafts have no number yet, and unique indexes treat nulls as distinct, so drafts aren't affected.
- **Renames don't break history.** Each role rename came with a migration that rewrote the old name in audit logs and past notifications.

## What I'd do next

- Email digests of unread notifications
