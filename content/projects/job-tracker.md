---
title: Job Tracker
tagline: Agency jobs from quote to sign-off, with budgets, hours, amends, and quote accuracy in one place.
order: 3
kind: professional
icon: i-lucide-clipboard-list
stack: [Laravel 13, PHP 8.4, Inertia v3, Vue 3, TypeScript, Nuxt UI, Chart.js, MariaDB, Entra ID SSO]
cover: /images/projects/job-tracker/01-dashboard.png
gallery:
  - { src: /images/projects/job-tracker/01-dashboard.png, alt: "Dashboard overview with a clients sidebar and totals for budget, hours, and jobs" }
  - { src: /images/projects/job-tracker/02-analytics.png, alt: "Graphs and Analytics tab with donut charts of jobs by budget, hours, and rounds of amends" }
  - { src: /images/projects/job-tracker/03-workload.png, alt: "Your Workload tab listing assigned projects with status badges and clients" }
  - { src: /images/projects/job-tracker/04-client.png, alt: "A client page for the fictional Northline, with its projects and financial summary" }
  - { src: /images/projects/job-tracker/05-mobile.png, alt: "Job Tracker dashboard on a phone, with summary cards stacked in one column", mobile: true }
---

## The problem

Job details lived across spreadsheets and inboxes, which made it hard to answer simple questions: how much of a budget has gone, how many rounds of amends a job has had, and whether our quotes are accurate.

## What I built

Job Tracker is a job and client management platform for digital agencies and production teams, giving visibility from quote to sign-off. It covers project lifecycles, budgets, quoted vs actual hours, automated change-request and amend workflows, variance analytics, and a full audit trail.

Dashboards summarise everything across all clients or for one client, and an "Action required" panel flags completed jobs that are still missing timesheet costs or hours, so the numbers stay trustworthy.

## Technical highlights

- **Laravel 13 / PHP 8.4 with an Inertia v3 + Vue 3 front end.** Composition API and TypeScript throughout, with a Tailwind CSS and Nuxt UI interface.
- **End-to-end typed routing with Laravel Wayfinder.** Routes and controller actions are generated as TypeScript, so a renamed route breaks the build instead of a page.
- **Chart.js reporting.** Charts for amends, budget use, and quote accuracy, filterable by date range.
- **Enterprise SSO.** Sign-in through Microsoft Entra ID (OAuth 2.0) using Laravel Socialite.
- **Role-based access and audit history.** Admins, producers, and leads each see and edit only what their role needs, and every change to a job is recorded.

## What I'd do next

- Alerts when a job's logged hours get close to its quote
- Exports for monthly reporting
