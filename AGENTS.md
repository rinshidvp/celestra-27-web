# AGENTS.md

Context and operational guardrails for AI coding agents working in `celestra-25-new` (**CELESTRA '27 · IEI TKMCE**).

---

## 1. Commands & Environment

- **Dev server**: `npm run dev`
- **Production build & typecheck**: `npm run build` (runs `prisma generate && next build`)
- **Lint**: `npm run lint`
- **Database**: MongoDB via Prisma 6 (`prisma/schema.prisma`, singleton client in `lib/prisma.ts`). Requires `DATABASE_URL` in `.env`. Run `npx prisma generate` after modifying `prisma/schema.prisma`.

---

## 2. Mandatory Design System Guardrails

This project uses a strict **Conceptual Surrealism × Minimalist Editorial** aesthetic documented in **[DESIGN.md](./DESIGN.md)**. Read `DESIGN.md` and `app/globals.css` before creating or modifying any UI component.

1. **Color Tokens Only (`@theme` in `app/globals.css`)**:
   - `cel-blue` (`#078fd0`), `cel-deep` (`#075b9b`), `cel-cream` (`#f5e9d2`), `cel-yellow` (`#ffd52a`), `cel-off` (`#f5f5f0`), `cel-charcoal` (`#17191d`).
   - Do **not** introduce default Tailwind grays (`gray-*`, `slate-*`, `zinc-*`), off-palette blues, or neon gradients.
2. **Typography**:
   - Display serif: `Bodoni Moda` (`font-display`, automatic on `h1`–`h3`).
   - Sans & kickers: `Manrope` (`font-sans`, `.label-kicker` with wide `0.38em` uppercase tracking).
3. **Sharp Editorial Geometry**:
   - Keep `border-radius: 0` on all cards, buttons, inputs, and containers (only celestial sun/orbital accents and `.loader` use `rounded-full`).
   - Reuse `.sky-field`, `.grain`, `.cta-pill`, `.cta-ghost`, `.img-cut`, `.img-offset`, `.hairline`, and `<Reveal />` rather than inventing competing button/card styles.
4. **Motion Accessibility**:
   - Any new CSS keyframe, transition, or JS pointer/scroll effect must honor `prefers-reduced-motion: reduce`.

---

## 3. Data & Domain Invariants

- **Catalogue Indexing**: `app/events/[eventid]/page.tsx` and `app/competitions/[competitionid]/page.tsx` look up items by array index (`events[parseInt(id)]`). Keep `id` fields in `util/Data/Event.ts` and `util/Data/competitions.ts` sequential (`0..n-1`).
- **Tiered Fee & QR Arrays**: `amount` and `qrcode` arrays always follow `[Non-TKMCE (0), TKMCE (1), IEI Member (2)]`.
- **Database Key**: `Register.eventname` in MongoDB corresponds to `event.link` / `competition.link`. Never mutate `link` for an event with active registrations.
