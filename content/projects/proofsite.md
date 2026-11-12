---
title: Proofsite
tagline: A collaborative review platform for emails and designs, with versioning, annotations, and guest review links.
order: 4
kind: professional
icon: i-lucide-message-square-text
stack:
  frontend: [Vue 3, TypeScript, Inertia, Tailwind CSS]
  backend: [Laravel 13, PHP 8.4]
  data: [MariaDB]
  testing: [PHPUnit, Vitest, ESLint, Prettier, Laravel Pint]
  integrations: [Mailgun]
  ai: [Azure OpenAI]
cover: /images/projects/proofsite/01-preview.png
gallery:
  - { src: /images/projects/proofsite/01-preview.png, alt: "Previewing a demo email for the fictional Bluefjord Cruises inside Proofsite" }
  - { src: /images/projects/proofsite/04-comments.png, alt: "A comment thread on version 1: the client asks for a headline change, and two teammates reply with @mentions before it is resolved" }
  - { src: /images/projects/proofsite/05-versions.png, alt: "The version picker on version 2, listing v2 (latest) with its round 1 amend notes and v1 (initial)" }
  - { src: /images/projects/proofsite/06-viewport.png, alt: "The same email previewed at mobile width inside Proofsite, with a drag handle to try custom widths" }
  - { src: /images/projects/proofsite/07-share.png, alt: "The visitor links dialog: a labelled, week-long guest link for the client's marketing team, with 3 views so far" }
  - { src: /images/projects/proofsite/08-guest.png, alt: "What a guest sees from a visitor link: version 2 of the email, no account needed" }
  - { src: /images/projects/proofsite/09-analyse.png, alt: "The Analyse page: file metadata; responsiveness, deliverability, security, and accessibility scores; and an AI insight summary" }
  - { src: /images/projects/proofsite/10-notifications.png, alt: "A reviewer's notifications: replies to her thread, resolved threads, and a new version being published" }
  - { src: /images/projects/proofsite/11-roles.png, alt: "The admin roles page, showing which permissions each role has" }
  - { src: /images/projects/proofsite/12-history.png, alt: "The admin history page, logging a user's role change and a role's permission change, with who made each one" }
  - { src: /images/projects/proofsite/02-project.png, alt: "A project page listing two HTML email files with type, size, and last-modified date" }
  - { src: /images/projects/proofsite/03-mobile.png, alt: "Proofsite on a phone, previewing the Bluefjord Cruises demo email", mobile: true, caption: Preview }
  - { src: /images/projects/proofsite/13-mobile-comments.png, alt: "A resolved comment thread with @mentions, on a phone", mobile: true, caption: Comments }
---

## The problem

Getting sign-off on HTML emails and designs meant sending screenshots and collecting feedback across long email threads. It was hard to tell which version people had seen, and external reviewers needed accounts just to leave a comment.

## What I built

Proofsite is a collaborative client review platform covering file versioning, design annotation, project management, and external stakeholder review through shareable links.

A typical round of review looks like this:

1. **Upload and preview.** The team uploads an HTML email and previews it at desktop, tablet, and mobile widths, or drags the preview's edge to test any width.
2. **Comment.** Reviewers click anywhere on the email to pin a comment. Threads support replies and @mentions, and everyone involved gets an in-app notification.
3. **Publish the next version.** Amends are uploaded to a draft, then published as v2 with notes on what changed. Threads are resolved against the version that fixed them.
4. **Share with the client.** A visitor link gives anyone outside the business a time-limited view of one version, with no account. Each link has a label, an expiry, and a view count, and it can be revoked.
5. **Check before it sends.** The Analyse page checks the email's metadata, responsiveness, deliverability, security, accessibility, and readability, and adds an AI-written summary.

Admins manage users, roles, and permissions in the app, and every role or permission change is logged with who made it.

## Tech stack

::project-stack
::

## Technical highlights

- **Versioned storage.** Files move from draft to published, so reviewers always see a stable version while the team keeps working on the next one. Comments remember the version they were left and resolved on.
- **Roles, permissions, and policies.** Spatie role and permission management plus Laravel policies. Admins edit roles in the app, some permissions are locked to admins, and changes are written to an audit log.
- **Comments with mentions and notifications.** Mentions are stored as user tokens so they stay correct when someone is renamed, and replies, mentions, resolutions, and new versions all raise queued notifications.
- **Sandboxed previews and signed guest links.** Uploaded HTML renders in a locked-down iframe, and guests get time-limited signed URLs that are tracked and can be revoked.
- **Email analysis with AI insight.** Local checks for accessibility, readability, and deliverability, plus an Azure OpenAI summary of the email.
- **Mailgun delivery and engagement tracking.** Review emails are sent through Mailgun, with delivery and engagement tracked back in the app.
- **A responsive Vue 3 + Inertia SPA.** TypeScript composables, optimistic updates, and deferred and merged data loading keep big projects quick to browse, with a guided tour for new users.
- **Entra ID SSO, typed Wayfinder routing, PHPUnit tests, and PDF export pipelines.**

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

- **Guest links are revoked by expiring them.** A guest link is a signed URL whose signature carries the link's expiry, and every view also checks the link's row, which is what lets a link be ended early. Revoking sets the expiry to now instead of deleting the row, so its view history and notifications stay intact.
- **View counting is safe under concurrency.** Mail clients often prefetch a link as it's opened, so two views can arrive together. The first view is recorded with a single conditional update, so both views are counted and only one of them is treated as the first.
- **Links resolve their file every time.** A link stores the version and file path it points to, and finds the stored file fresh on each view. An earlier design stamped the storage path on the link when it was created, which could go stale.
- **The database enforces version numbers.** Two published versions of the same file could once share a number, and because reads take the first match, the second was unreachable while still using disk space. A unique index on parent and version number now prevents it. Drafts have no number yet, and unique indexes treat nulls as distinct, so drafts aren't affected.
- **Renames don't break history.** Roles were renamed several times as the permission model was overhauled. Each rename came with a migration that rewrote the old name in the audit logs and past notifications, so the history still matches today's roles.

## What I'd do next

- Email digests of unread notifications
