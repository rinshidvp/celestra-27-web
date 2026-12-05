# Changelog

All notable visual, architectural, and documentation updates to the **CELESTRA** platform are recorded in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [Unreleased]

### Added
- **Theme & Design System Documentation (`DESIGN.md`)**: Comprehensive specification of the *Conceptual Surrealism × Minimalist Editorial* creative direction, *Silent Metamorphosis* visual reference analysis (`docs/assets/silent-metamorphosis-reference.jpg`), `--cel-*` color tokens, `Bodoni Moda` × `Manrope` typography scale, `.sky-field` / `.grain` atmospheric primitives, motion choreography, and component guardrails.
- **Technical & Contributor Documentation**:
  - Replaced default `create-next-app` `README.md` with full CELESTRA '27 overview, setup instructions, script table, and repository tree.
  - Added `ARCHITECTURE.md` covering the hybrid static-catalogue + MongoDB/Prisma architecture, tiered pricing logic, and REST API contracts.
  - Added `CONTRIBUTING.md` with step-by-step instructions for adding events, competitions, posters, and tiered UPI QR codes.
  - Added `AGENTS.md` with AI coding agent guardrails for design tokens and domain invariants.

---

## [0.2.0] — CELESTRA '27 Editorial & Surrealist UI Overhaul

### Changed
- **Brand & Visual Identity (`PR #1`)**: Reimagined the interface around **Conceptual Surrealism × Minimalist Editorial** for **CELESTRA '27 · IEI TKMCE**.
- **Global Styling (`app/globals.css`, `app/layout.tsx`)**:
  - Configured Tailwind CSS v4 `@theme` tokens (`cel-blue`, `cel-deep`, `cel-cream`, `cel-yellow`, `cel-off`, `cel-charcoal`).
  - Integrated `Bodoni Moda` display serif and `Manrope` sans-serif via `next/font/google`.
  - Added `.sky-field` multi-stop atmosphere, `.grain` SVG noise overlay, `.img-cut` angled clip-path, `.img-offset` hard yellow shadow, `.cta-pill` / `.cta-ghost` actions, and `@media (prefers-reduced-motion: reduce)` support.
- **Core Components (`util/components/`)**:
  - Built full-viewport `<Hero />` with cursor parallax, `<Cloud />` silhouettes, sun orb, and geometric wireframes.
  - Added `<Reveal />` `IntersectionObserver` scroll entrance wrapper.
  - Redesigned adaptive `<Navbar />` and editorial `<Footer />`.
- **Pages (`app/`)**: Restyled Home, Events (`Catalogue · 01`), Competitions (`Catalogue · 02`), Event/Competition Dossiers, and Registration entry form into archival editorial layouts.

---

## [0.1.0] — Initial Platform Foundation

### Added
- Next.js App Router + TypeScript + Tailwind CSS foundation for CELESTRA (`IEI TKMCE`).
- Prisma + MongoDB `Register` schema supporting solo and up to 7-member team registrations.
- Registration API endpoints (`/api/register`, `/api/registerdetail`, `/api/allevents`, `/api/event`) with duplicate email+event detection (`409 Conflict`) and CORS support.
- Tiered registration fee calculation (Non-TKMCE, `@tkmce.ac.in` auto-detection, IEI Member) with dynamic UPI QR display and Cloudinary payment screenshot uploads.
- Static programme catalogues and poster/QR assets for workshops and competitions (`EV Dynamics`, `Primavera`, `STM32`, `LaTeXplore`, `Cloud X DevOps`, `Civicon`, `Celestral Valo Cup`, `Perfect Murder II`, `The Arcade Vault`, `BGMI Tournament`).
