---
title: Pets for Vets
tagline: One app for vet clinics and pet owners, with a repeat prescription feature tied to the pets' records.
order: 6
kind: personal
icon: i-lucide-paw-print
stack:
  frontend: [Vue 3, TypeScript, PrimeVue, Vite]
  backend: [Go, net/http]
  data: [PostgreSQL, sqlc, goose]
  delivery: [Docker]
cover: /images/projects/pets-for-vets/01-clinic-dashboard.webp
gallery:
  - { src: /images/projects/pets-for-vets/01-clinic-dashboard.webp, alt: "The clinic dashboard greeting Priya, with counts for requests to review, preparing, and ready to collect, and a queue of repeat prescription requests to approve or reject" }
  - { src: /images/projects/pets-for-vets/02-prescriptions.webp, alt: "Bella's repeat prescriptions as her owner sees them: Bravecto ready to request again, and a pending Metacam request that can be cancelled" }
  - { src: /images/projects/pets-for-vets/03-patient.webp, alt: "The clinic's view of Bella, with her owner's contact details, her microchip and other details, her prescriptions, and her open and finished requests" }
  - { src: /images/projects/pets-for-vets/04-my-pets.webp, alt: "My pets: cards for Bella, a Labrador Retriever, and Mochi, a British Shorthair, each with buttons for prescriptions and editing details" }
  - { src: /images/projects/pets-for-vets/05-add-pet.webp, alt: "The Add a pet form for a dog called Biscuit, with each question using the pet's name, such as What breed is Biscuit?" }
  - { src: /images/projects/pets-for-vets/06-mobile-prescriptions.webp, alt: "Bella's repeat prescriptions on a phone, with a Request a repeat button", mobile: true, caption: Pet owner }
  - { src: /images/projects/pets-for-vets/07-mobile-clinic.webp, alt: "The clinic dashboard on a phone, with request counts in a two by two grid above the review queue", mobile: true, caption: Clinic team }
repo: https://github.com/milliedarc/petsForVets
---

## The problem

When I worked at a vet clinic, I found a lot of our processes slow and easy to get wrong. The worst was prescriptions: they lived in a separate system, not in the practice management software, so we were constantly copying pet and client details from one to the other. Every copy took time, and every copy was a chance for a mistake.

I wanted to imagine what it would look like if one app handled everything, with prescriptions connected to the pet's record automatically.

## How it started

Pets for Vets was my first project, from before I knew any backend. I built the Vue front end on PocketBase, a ready-made backend, so I could focus on the interface.

Two years later, I came back to it and rebuilt the front end with PrimeVue. I also replaced PocketBase with my own API and PostgreSQL database, so the app owns its schema, its SQL, and its login.

I wrote the new backend in Go, mostly with AI. I'd been curious about Go and wanted to see what a real API looks like in it and how it behaves next to the PHP I use every day. I chose how it should be structured, but it's a first look, not something I'd claim to know well yet. Go is a language I'd like to learn properly.

It isn't finished, but the main flow works from start to end.

## What I built

You sign in as either a client or a member of the clinic team, and both sides work from the same pet records, so nothing is copied between systems.

Clients keep a profile for each pet, with species, breed, age, and microchip number, and request repeats of the medicines their vet has prescribed. Each request moves from *Pending* to *Ready* for collection, or shows why it was rejected.

The clinic team sees every pet linked to its owner. They have a dashboard of requests to review, prepare, and hand over, patient search, and a page for each patient where they can write new prescriptions straight onto the pet's record.

## Tech stack

::project-stack
::

## Technical highlights

- **No web framework.** The API uses Go's standard library HTTP server. Each route is wrapped in a small function that checks the session before the handler runs.
- **Hand-written SQL, type-checked.** Queries are plain `.sql` files that sqlc turns into typed Go functions, so a wrong column name fails when the code is generated, not when someone uses the app.
- **Sessions in its own database.** Passwords are hashed with bcrypt. The session cookie is `HttpOnly`, and the database stores only a SHA-256 hash of its token, so a leaked database can't be used to log in.
- **One origin, no CORS.** Vite forwards `/api` to the Go server in development, so the browser only ever talks to one address.

## Under the hood

I wanted the database to enforce the rules itself, so bad data can't get in, whichever code path writes it.

::data-model
---
entities:
  - name: User
    fields: [Email, Password hash, Clinic staff or pet owner]
    has: [Pet, Session]
  - name: Session
    fields: [Hashed token, Expires at]
  - name: Pet
    fields: [Species and breed, Date of birth, Microchip number]
    has: [Prescription]
  - name: Prescription
    fields: [Medicine, Dosage, Quantity]
    has: [PrescriptionRequest]
  - name: PrescriptionRequest
    fields: [Status, Rejection reason, Approved or rejected by]
---
::

- **A breed must belong to its species.** The foreign key covers breed and species together, so the database itself refuses a Labrador cat.
- **One open request per prescription.** A partial unique index only counts *Pending* and *Approved* requests, so a double tap can't create two, while finished requests are kept as history.
- **Every query is scoped to the logged-in owner.** That `WHERE owner_id = $1` is the access rule PocketBase used to enforce. Now it's in the app's own code.
- **Migrations run on start-up.** The schema lives in numbered goose migrations, applied automatically when the API starts.

Here's the partial index:

```sql [api/internal/db/migrations/00004_prescription_requests_cleanup.sql]
-- At most one *open* request per prescription. Finished requests
-- (Ready, Rejected) don't count and are kept as history.
CREATE UNIQUE INDEX prescription_requests_one_open_idx
    ON prescription_requests (prescription_id)
    WHERE status IN ('Pending', 'Approved');
```

## What I'd do next

- Messaging clients from their pet's record
- Integrate a pet's medical history
- Automatic reminders, such as when a repeat prescription is due
- An AI chatbot to answer clients' common questions
- Bring back pet photo uploads, which haven't been moved to the new API yet
- Contact details and addresses for owners
- Automated tests for the API
