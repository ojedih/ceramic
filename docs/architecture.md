# Ceramic — Architecture

## Overview

Ceramic is a multi-tenant SaaS platform for auto detailing businesses. Each business (organization) gets their own branded booking page and manages operations through a manager portal. Field technicians use a mobile PWA. Customers book without creating an account.

---

## Monorepo Structure

```
ceramic/
├── apps/
│   ├── api/                  # Hono API server (Node.js)
│   ├── manager-portal/       # Next.js — app.ceramic.app
│   ├── customer-booking/     # Next.js — *.ceramic.app
│   └── field-portal/         # React + Vite PWA — field.ceramic.app
├── packages/
│   ├── db/                   # Drizzle ORM schema + client
│   ├── auth/                 # Better Auth configuration
│   ├── email/                # Resend email functions
│   └── ui/                   # Shared React components
├── db/
│   └── migrations/           # Drizzle-generated SQL migrations
└── docs/
```

**Tooling:** Turborepo + pnpm workspaces

---

## Apps

### `api` — Hono on Node.js, port 4000
The single backend for all three frontends. Handles:
- Auth (Better Auth)
- Business logic (appointments, invoices, memberships)
- Stripe webhooks (platform subscriptions + Connect)
- Email dispatch via Resend

### `manager-portal` — Next.js App Router
- Domain: `app.ceramic.app`
- Users: managers and admins
- Features: dashboard, services, resources, customers, invoices, analytics, org settings, Stripe Connect onboarding

### `customer-booking` — Next.js App Router
- Domain: `<slug>.ceramic.app` (wildcard)
- Users: customers (no account required)
- Subdomain resolved via Next.js middleware → `x-org-slug` header → API lookup
- Booking flow: vehicle info → service + pricing by vehicle class → date/time → customer info → confirm

### `field-portal` — React + Vite PWA
- Domain: `field.ceramic.app`
- Users: employees (email/password)
- Mobile-first, installable PWA, works with degraded connectivity
- Features: today's appointments, status updates, before/after photos, notes, collect payment (Stripe payment link)

---

## Database

**PostgreSQL** with **Drizzle ORM**. Row-level multi-tenancy — every table carries `organization_id`.

### Schema Summary

| Table | Purpose |
|---|---|
| `organizations` | SaaS tenant — one per detailing business |
| `users` | Managers + employees, scoped to an org |
| `customers` | End customers, scoped to an org |
| `customer_notes` | Private org-visible notes on a customer |
| `vehicles` | Customer vehicles (year/make/model/plate/class) |
| `vehicle_class` enum | sedan, suv, truck, van, coupe, convertible, wagon, other |
| `services` | Services an org offers |
| `service_pricing` | Price per service per vehicle class |
| `resources` | Bookable resources: employee or bay (max 3 on current plan) |
| `resource_schedules` | Weekly recurring availability per resource |
| `resource_blocks` | Manual overrides (holidays, sick days) |
| `appointments` | Links customer + vehicle + service + resource + time |
| `invoices` | Payment record per appointment |
| `invoice_items` | Line items on an invoice |
| `membership_plans` | Recurring detailing plans an org offers |
| `customer_memberships` | A customer's active subscription to a plan |
| `email_logs` | Record of all sent transactional emails |

---

## Authentication

**Better Auth** — single instance in `packages/auth`, consumed by the API.

| Portal | Auth method |
|---|---|
| Manager portal | Email + password |
| Field portal | Email + password |
| Customer booking | Email only (magic link for return visits) |

Session cookies scoped per domain. Org context resolved from `users.organization_id`.

---

## Payments

Two distinct Stripe integrations:

### 1. Platform subscriptions (orgs pay Ceramic)
- Single Stripe product/price: flat monthly fee, up to 3 resources
- Stripe Checkout on signup → `organizations.subscription_id`
- Stripe webhook updates `organizations.subscription_status`

### 2. Customer payments via Stripe Connect Express
- Each org onboards their own Stripe account
- Appointments → invoices → Stripe payment links sent to customers
- Field techs can trigger payment link from the field portal
- Ceramic takes no cut (or optionally a platform fee via Connect)

---

## Routing (Caddy)

```
api.ceramic.app     → API (port 4000)
app.ceramic.app     → manager-portal (port 3001)
field.ceramic.app   → field-portal (port 3003)
*.ceramic.app       → customer-booking (port 3002)  ← wildcard catch-all
```

Caddy handles automatic HTTPS for all subdomains including the wildcard.

---

## Deployment (Linux VPS)

Docker Compose — all services in one `compose.yml`:
- `api` container
- `manager-portal` container
- `customer-booking` container
- `field-portal` container (static, served by Caddy)
- `postgres` container
- `caddy` container (reverse proxy + SSL)

---

## Email (Resend)

Triggered from the API. Events:
- Appointment confirmation → customer
- Appointment reminder (24h) → customer
- Appointment completion + invoice → customer
- Membership renewal reminder → customer
- New booking notification → manager/staff
- Cancellation notification → manager/staff

---

## Key Design Decisions

- **Row-level multi-tenancy** over schema-per-tenant: simpler queries, easier migrations, sufficient for this scale
- **Stripe Connect Express** for customer payments: orgs own their Stripe account, Ceramic never holds customer funds
- **No free trial**: card required at signup, reduces abuse and ops overhead
- **3-resource cap** enforced at API level on resource creation
- **Vehicle-class pricing**: service prices vary by sedan/SUV/truck etc., set per org
- **Membership plans** use Stripe Connect subscriptions: customer's card → org's Stripe account
- **PWA for field portal**: installable on technician phones, works offline for viewing appointments
