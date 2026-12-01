---
title: Job Tracker
tagline: Agency jobs from quote to sign-off, with budgets, hours, amends, and quote accuracy in one place.
order: 2
kind: professional
icon: i-lucide-clipboard-list
stack:
  frontend: [Vue 3, TypeScript, Inertia v3, Nuxt UI, Chart.js]
  backend: [Laravel 13, PHP 8.4]
  data: [MariaDB]
  testing: [PHPUnit, ESLint, Prettier, Laravel Pint]
  integrations: [Entra ID SSO]
cover: /images/projects/job-tracker/01-dashboard.webp
gallery:
  - { src: /images/projects/job-tracker/01-dashboard.webp, alt: "Dashboard overview with a clients sidebar and totals for budget, hours, and jobs" }
  - { src: /images/projects/job-tracker/02-analytics.webp, alt: "Graphs and Analytics tab with donut charts of jobs by budget, hours, and rounds of amends" }
  - { src: /images/projects/job-tracker/03-workload.webp, alt: "Your Workload tab listing assigned projects with status badges and clients" }
  - { src: /images/projects/job-tracker/04-client.webp, alt: "A client page for the fictional Northline, with its projects and financial summary" }
  - { src: /images/projects/job-tracker/05-mobile.webp, alt: "Job Tracker dashboard on a phone, with summary cards stacked in one column", mobile: true }
---

## The problem

Job details were scattered across spreadsheets and Teams messages, so hours and costs could slip through when records went missing or out of date. It was also hard to answer simple questions: how much of a budget has gone, how many rounds of amends a job has had, and whether our quotes are accurate.

## What I built

Job Tracker is a job and client management platform for digital agencies and production teams, giving visibility from quote to sign-off. It covers project lifecycles, budgets, quoted vs actual hours, automated change-request and amend workflows, variance analytics, and a full audit trail.

Dashboards summarise everything across all clients or for one client, and an "Action required" panel flags completed jobs that are still missing timesheet costs or hours, so the numbers stay trustworthy.

Job Tracker is in production and has replaced those spreadsheets. It's used by 10+ producers, project managers, and resource managers across the company.

## Tech stack

::project-stack
::

## Technical highlights

- **End-to-end typed routing with Laravel Wayfinder.** Routes and controller actions are generated as TypeScript, so a renamed route breaks the build instead of a page.
- **Chart.js reporting.** Charts for amends, budget use, and quote accuracy, filterable by date range.
- **Enterprise SSO.** Sign-in through Microsoft Entra ID (OAuth 2.0) using Laravel Socialite.
- **Role-based access and audit history.** Admins, producers, and leads each see and edit only what their role needs, and every change to a job is recorded.

## Under the hood

The interesting part of Job Tracker is the money: a quote changes over a job's life, and the numbers on the dashboard have to stay right as it does.

::data-model
---
entities:
  - name: Client
    fields: [Name and slug, Contact details, Avatar]
    has: [Project]
  - name: Project
    fields: [Job number, Agreed budget and hours, Final cost and hours, Projected start and end dates, Status]
    has: [Job, ChangeRequest, ProjectAudit]
  - name: Job
    fields: [Name, Agreed rounds of amends, Actual rounds of amends]
    has: [ChangeRequest]
  - name: ChangeRequest
    fields: [Type and reason, Paid or unpaid, 'Budget, hours, and amend round adjustments', Estimated revenue lost]
  - name: ProjectAudit
    fields: [Event, Old values, New values, Who made the change]
  - name: User
    fields: [Email, Role, Entra ID]
    has: [Project]
---
::

- **Derived numbers aren't stored.** Revised budgets and amend rounds are calculated when they're read, from paid change requests and jobs, so the totals can't drift.
- **Status follows the dates.** On every save, a model observer sets each project's status and completion date from its projected dates. Status is only set by hand for cancelled or undated projects.
- **One place records the audit trail.** The same observer logs the old and new value of every changed field, so no controller has to remember to.
- **Company-wide totals are worked out in SQL.** The database aggregates the dashboard totals instead of PHP, so they stay quick as the job list grows.
- **Safe SSO account linking.** Users are matched on their Entra object ID, and linking by email only happens once, so a second Microsoft account with the same email can't take over someone else's user.

**How the model changed.** Jobs and hours moved between levels as the app grew. Each move was a migration that carried the live data across, so nothing was re-entered by hand.

## What I'd do next

- Alerts when a job's logged hours get close to its quote
- Exports for monthly reporting
