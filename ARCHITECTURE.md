# System Architecture

**CELESTRA '27 · IEI TKMCE**

This document outlines the technical architecture, data flow, database schema, and API contracts of the CELESTRA web platform.

---

## 1. High-Level Overview

CELESTRA uses a **hybrid static-catalogue + dynamic-registration architecture** built on the **Next.js 16 App Router**:

- **Static Programme Catalogues (`util/Data/`)**: Event and competition metadata (titles, descriptions, schedules, venues, capacities, poster paths, UPI QR codes, tiered fee arrays, and coordinators) live as strongly typed TypeScript arrays in `util/Data/Event.ts` and `util/Data/competitions.ts`. This ensures instant catalogue rendering with zero database latency on browse pages.
- **Dynamic Seat & Registration Engine (`app/api/` + MongoDB)**: Live registration counts, duplicate-registration checks, participant records, and payment verification proofs are persisted in **MongoDB** via **Prisma ORM** (`lib/prisma.ts`).
- **External Media Storage**: Payment screenshots selected by participants during registration are uploaded directly from the browser to **Cloudinary**, storing only the returned `secure_url` string in MongoDB.

```mermaid
flowchart LR
    U["Participant Browser"]
    C["Static Catalogues<br/>(Event.ts / competitions.ts)"]
    CL["Cloudinary Upload API"]
    API["Next.js Route Handlers<br/>(/api/*)"]
    DB[("MongoDB<br/>Prisma Register Model")]

    U -->|"Browse /events & /competitions"| C
    U -->|"GET /api/registerdetail"| API
    U -->|"Upload payment screenshot"| CL
    CL -->|"secure_url"| U
    U -->|"POST /api/register"| API
    API -->|"Prisma Client"| DB
```

---

## 2. Frontend Routing & Component Hierarchy

### App Router Pages (`app/`)

| Route | Source File | Rendering | Responsibility |
| :--- | :--- | :--- | :--- |
| `/` | `app/page.tsx` | Server Component (with client islands) | Landing page: `<Hero />`, 4-column impact metrics, `01–03` Index grid, and `About Celestra` venue block |
| `/events` | `app/events/page.jsx` | Server Component | `Catalogue · 01` grid of workshops/events using `.img-cut` cards |
| `/events/[eventid]` | `app/events/[eventid]/page.tsx` | Client Component | Event dossier; queries `/api/registerdetail` to compute `availableSpots = capacity - count` and toggle registration state |
| `/competitions` | `app/competitions/page.jsx` | Server Component | `Catalogue · 02` grid of competitions using `.img-offset` cards |
| `/competitions/[competitionid]` | `app/competitions/[competitionid]/page.tsx` | Client Component | Competition dossier with live seat check and tiered TKMCE / Non-TKMCE pricing |
| `/register` | `app/register/page.tsx` | Client Component (`<Suspense>`) | Solo/team entry form, `@tkmce.ac.in` fee auto-detection, dynamic QR display, Cloudinary screenshot upload, and submission to `/api/register` |

### Shared UI Primitives (`util/components/`)

- **`Navbar.tsx`**: Fixed top bar that adapts between transparent cream-on-sky mode over the Home hero (`scrollY <= 20`) and frosted archival paper (`bg-cel-off/92 backdrop-blur-md`) on scroll or inner routes.
- **`Hero.tsx`**: Full-viewport (`100svh`) `.sky-field grain` hero with mouse-driven parallax (`translate3d`), floating `<Cloud />` layers, sun orb, wireframe geometry, and monumental `Bodoni Moda` masthead.
- **`Cloud.tsx`**: Reusable SVG cloud silhouette (`#F5F5F0` at `78%` opacity).
- **`Reveal.tsx`**: `IntersectionObserver` wrapper animating elements in with staggered `transitionDelay` while honoring `prefers-reduced-motion: reduce`.
- **`Footer.tsx`**: Charcoal editorial colophon with navigation and brand attribution.

---

## 3. Data Model & Pricing Logic

### Static Catalogue Schema (`Event.ts` & `competitions.ts`)

```ts
export interface Event {
  id: number;                    // Array index used in /events/[eventid]
  title: string;                 // Display title
  description: string;           // Multi-line dossier copy
  time: string;                  // Date & time string
  venue: string;                 // Lab / hall / online
  capacity: number;              // Max registrations allowed
  image: string;                 // Public path under /events/...
  link: string;                  // Canonical slug stored as `eventname` in MongoDB
  isteamevent: boolean;          // Enables extra member inputs on registration
  teammebercount: number;        // Number of additional team members (beyond member_0)
  qrcode: string[];              // [Non-TKMCE QR, TKMCE QR, IEI Member QR]
  amount: number[];              // [Non-TKMCE fee, TKMCE fee, IEI Member fee]
  is_open: boolean;              // Master registration switch
  Coordinator: [string, number][]; // Pairs of [Name, Phone]
}
```

### Tiered Pricing & QR Resolution (`app/register/page.tsx`)

Both `amount` and `qrcode` follow strict positional indexing:

| Index | Audience Tier | Condition |
| :---: | :--- | :--- |
| `0` | **Non-TKMCE / General** | Default (`!isIEIMember && !tkm`) |
| `1` | **TKMCE Student** | `tkm === true` (auto-checked when `email_0` ends with `@tkmce.ac.in`, or toggled manually) |
| `2` | **IEI Member** | `isIEIMember === true` (takes highest priority on Events; requires `ieimembershipid`) |

### Prisma / MongoDB Schema (`prisma/schema.prisma`)

Single `Register` collection storing primary participant (`member_0`) plus up to 6 optional teammates (`member_1` through `member_6`):

- **Primary Participant (`_0` fields, required)**: `member_0`, `email_0`, `phone_number_0`, `college_0`, `year_0`, `branch_0`, `batch_0`
- **Event & Payment Metadata**:
  - `eventname` (`String`): Matches `Event.link` / `Competition.link`
  - `isIEIMember` (`Boolean`), `ieimembershipid` (`String?`), `tkm` (`Boolean`, default `false`)
  - `amount` (`Float`), `transactionid` (`String`), `img_url` (`String` — Cloudinary receipt URL)
  - `referal_id` (`String?`), `createdAt` (`DateTime`), `updatedAt` (`DateTime`)
- **Team Members (`_1` .. `_6`, all `String?`)**: `member_N`, `email_N`, `phone_number_N`, `college_N`, `year_N`, `branch_N`, `batch_N`

### Prisma Client Lifecycle (`lib/prisma.ts`)
Uses a global singleton (`global.prisma`) in development to prevent exhausting MongoDB connections across Next.js HMR reloads.

---

## 4. REST API Specification

All API routes include permissive CORS headers (`Access-Control-Allow-Origin: *`) and `OPTIONS` preflight handlers so external organizer dashboards can query registration telemetry.

### `POST /api/register`
Creates a new solo or team registration.
- **Duplicate Guard**: Queries `prisma.register.findFirst({ where: { email_0, eventname } })`. Returns **`409 Conflict`** (`{ error: "User already registered for this event." }`) if found.
- **Success**: Returns **`201 Created`** with the created `Register` document.
- **Failure**: Returns **`400 Bad Request`** with `{ error, details }`.

### `GET /api/registerdetail?eventname=<link>`
Returns the current registration count for a specific event or competition.
- **Query Params**: `eventname` (required, matches `event.link`).
- **Success (`200 OK`)**: `{ "eventname": "EV-Dynamics", "count": 42 }`.
- **Errors**: `400` if `eventname` is missing; `500` on database query error.

### `GET /api/allevents`
Aggregates registration totals grouped by `eventname` (`export const dynamic = 'force-dynamic'`).
- **Success (`200 OK`)**: Array of Prisma `groupBy` objects:
  ```json
  [
    { "_count": { "eventname": 42 }, "eventname": "EV-Dynamics" }
  ]
  ```

### `POST /api/event`
Fetches full registration documents for an event (used by organizer/admin tooling).
- **Request Body**: `{ "eventlink": "EV-Dynamics" }`
- **Success (`200 OK`)**: Array of matching `Register` records.
- **Errors**: `400` if `eventlink` is missing; `500` on query failure.

---

## 5. Implementation Notes & Maintenance Checklist

1. **Registration Route Path Alignment**:
   - Event and competition dossier pages currently link to `/Register/${event.link}?type=event` (and `?type=competition`), whereas the registration page resides at `app/register/page.tsx` and reads `useParams()?.eventname`. When opening registrations for a live cycle, ensure dynamic route nesting (`app/register/[eventname]/page.tsx` or case-consistent `/register/...` links) matches Linux case-sensitive hosting on Vercel.
2. **Admin Endpoint Protection**:
   - `POST /api/event` returns full participant PII (`email_0`, `phone_number_0`, `transactionid`, `img_url`). Add bearer token or session middleware before exposing the production domain publicly if external admin dashboards do not already gate access.
3. **Cloudinary Configuration**:
   - Client uploads in `app/register/page.tsx` target a preset (`upload_preset`) and cloud name directly. Consider moving these to `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` and `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` environment variables when rotating credentials between symposium editions.
