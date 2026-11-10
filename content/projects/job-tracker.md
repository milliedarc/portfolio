---
title: Job Tracker
tagline: Agency jobs from quote to completion, with budgets, hours and quote accuracy in one place.
order: 3
kind: professional
stack: [Laravel, Inertia, Vue 3, TypeScript, Nuxt UI, Chart.js]
cover: /images/projects/job-tracker/01-dashboard.png
gallery:
  - { src: /images/projects/job-tracker/01-dashboard.png, alt: "Dashboard overview with totals for budget, hours and jobs, and a clients sidebar" }
  - { src: /images/projects/job-tracker/02-analytics.png, alt: "Graphs and Analytics tab with donut charts of jobs within or over budget, hours and rounds of amends" }
  - { src: /images/projects/job-tracker/03-workload.png, alt: "Your Workload tab listing assigned projects with status badges and clients" }
  - { src: /images/projects/job-tracker/04-client.png, alt: "A client page for the fictional Northline, with its projects and financial summary" }
  - { src: /images/projects/job-tracker/05-mobile.png, alt: "Job Tracker dashboard on a phone, with summary cards stacked in one column", mobile: true }
---

## The problem

Job details lived across spreadsheets and inboxes, which made it hard to answer simple questions: how much of a budget has gone, how many rounds of amends a job has had, and whether our quotes are accurate.

## What I built

Job Tracker follows agency jobs from quote to completion: budgets, quoted vs actual hours, change requests, rounds of amends and how accurate quotes were. Dashboards summarise everything across all clients or for one client, and every change is kept in a full audit history.

An "Action required" panel flags completed jobs that are still missing timesheet costs or hours, so the numbers stay trustworthy.

## Technical highlights

- **Nuxt UI dashboard.** A sidebar of clients and projects, tabbed dashboards and date-range filters, built from Nuxt UI components on top of Inertia.
- **Chart.js analytics.** Budget, hours and quote-accuracy charts for any date range.
- **Role-based access.** Admins, producers and leads each see and edit only what their role needs.
- **Audit history.** Every change to a job is recorded, so it's always clear who changed what and when.

## What I'd do next

- Alerts when a job's logged hours get close to its quote
- Exports for monthly reporting
