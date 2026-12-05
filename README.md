# CELESTRA '27 · IEI TKMCE

Official web platform and event registration system for **CELESTRA**, the flagship technical symposium organized by the **Institution of Engineers (India) Student Chapter at TKM College of Engineering (IEI TKMCE)**, Kollam, Kerala.

Designed around a **Conceptual Surrealism × Minimalist Editorial** visual identity—pairing daylight cerulean skyscapes, tactile print grain, and floating surrealist motifs with high-contrast Didone typography and Swiss catalogue precision.

---

## Documentation Map

| Document | Purpose |
| :--- | :--- |
| **[DESIGN.md](./DESIGN.md)** | Creative direction (*Conceptual Surrealism × Minimalist Editorial*), moodboard breakdown, `--cel-*` color tokens, typography scale, motion choreography, and UI guardrails |
| **[ARCHITECTURE.md](./ARCHITECTURE.md)** | System architecture, directory layout, hybrid static/MongoDB data flow, Prisma schema, and REST API specifications |
| **[CONTRIBUTING.md](./CONTRIBUTING.md)** | Developer setup, step-by-step guide for adding events/competitions & UPI QR codes, styling rules, and PR workflow |
| **[AGENTS.md](./AGENTS.md)** | Concise instructions and guardrails for AI coding agents working in this repository |
| **[CHANGELOG.md](./CHANGELOG.md)** | Release and milestone history across platform and visual updates |

---

## Key Features

- **Editorial Programme Catalogues**: Dedicated **Events** (`/events`) and **Competitions** (`/competitions`) catalogues with dossier detail views, venue/schedule metadata, coordinator contacts, and tiered fee breakdowns.
- **Live Capacity Tracking**: Real-time seat availability calculated against MongoDB registration counts before opening an entry form.
- **Tiered Registration & Auto-Detection**: Supports solo and multi-member team registrations (up to 7 members), automatic TKMCE fee tier selection via `@tkmce.ac.in` email detection, IEI membership verification, dynamic UPI QR code rendering, and Cloudinary payment screenshot uploads.
- **Surrealist × Editorial UI System**: Custom Tailwind CSS v4 `@theme` palette, `Bodoni Moda` × `Manrope` typography, mouse-parallax sky hero, SVG print grain, and `IntersectionObserver` scroll reveals with full `prefers-reduced-motion` accessibility support.

---

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) + Custom CSS Design Tokens (`app/globals.css`)
- **Typography**: `Bodoni Moda` (Display Serif) & `Manrope` (Editorial Sans) via `next/font/google`
- **Database & ORM**: [MongoDB](https://www.mongodb.com/) + [Prisma ORM 6](https://www.prisma.io/)
- **Media Uploads**: Cloudinary REST upload API (payment verification screenshots)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Quick Start

### 1. Prerequisites
- **Node.js** `>= 20.x` and **npm**
- A **MongoDB** connection string (MongoDB Atlas or local replica set)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root:
```env
DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/celestra?retryWrites=true&w=majority"
```

### 4. Generate Prisma Client & Run Dev Server
```bash
npx prisma generate
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js local development server at `http://localhost:3000` |
| `npm run build` | Generates the Prisma client (`prisma generate`) and builds the production Next.js bundle |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint across the project |

---

## Project Structure

```text
celestra-25-new/
├── app/
│   ├── api/
│   │   ├── allevents/route.ts       # GET grouped registration counts across all events
│   │   ├── event/route.ts           # POST fetch full participant list for an event
│   │   ├── register/route.ts        # POST create solo/team registration (409 duplicate check)
│   │   └── registerdetail/route.ts  # GET registration count for a single event
│   ├── competitions/
│   │   ├── [competitionid]/page.tsx # Competition dossier & live seat check
│   │   └── page.jsx                 # Catalogue · 02 (Competitions grid)
│   ├── events/
│   │   ├── [eventid]/page.tsx       # Event dossier & live seat check
│   │   └── page.jsx                 # Catalogue · 01 (Events & workshops grid)
│   ├── register/page.tsx            # Solo/team registration form, QR payment & upload
│   ├── globals.css                  # Theme tokens, sky-field, grain, motion & editorial classes
│   ├── layout.tsx                   # Root layout, Google Fonts (Bodoni Moda & Manrope), Navbar/Footer
│   └── page.tsx                     # Landing page (Hero, Metrics, 01–03 Index, About)
├── docs/
│   └── assets/                      # Visual theme & design reference artwork
├── lib/
│   └── prisma.ts                    # Singleton PrismaClient instance
├── prisma/
│   └── schema.prisma                # MongoDB Register model
├── public/
│   ├── events/                      # Event & competition poster assets
│   ├── logo/                        # Brand favicon & IEI/Celestra logos
│   └── Qr/                          # Tiered UPI payment QR codes per event
└── util/
    ├── components/                  # Hero, Navbar, Footer, Cloud, Reveal
    └── Data/                        # Static typed catalogues (Event.ts, competitions.ts)
```

---

## Deployment

Built for seamless deployment on **[Vercel](https://vercel.com/)**:
1. Connect the GitHub repository to a Vercel project.
2. Add `DATABASE_URL` in **Project Settings → Environment Variables**.
3. Deploy — the `build` script automatically runs `prisma generate && next build`.

---

**Organized by IEI TKMCE · TKM College of Engineering, Kollam**
