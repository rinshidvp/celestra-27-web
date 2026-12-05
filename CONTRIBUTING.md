# Contributing Guide

Thank you for contributing to **CELESTRA · IEI TKMCE**! Whether you are a student coordinator updating event details or a developer extending the platform, follow this guide to keep the codebase and visual design consistent.

---

## 1. Local Development Setup

1. **Clone & Install**
   ```bash
   git clone <repo-url>
   cd celestra-25-new
   npm install
   ```

2. **Environment Configuration**  
   Create `.env` in the repository root with a valid MongoDB connection URL:
   ```env
   DATABASE_URL="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/celestra?retryWrites=true&w=majority"
   ```

3. **Prisma Setup**
   ```bash
   npx prisma generate
   # Optional: push schema changes to a dev database
   npx prisma db push
   # Optional: inspect database records visually
   npx prisma studio
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

---

## 2. How to Add or Update an Event / Competition

Event and competition entries are statically typed so coordinators can update schedules, fees, posters, and registration switches cleanly via pull requests.

### Step 1 — Add Poster & UPI QR Assets
1. Place the event poster image inside:
   ```text
   public/events/<Event-Slug>/<poster>.jpeg
   ```
2. Place the UPI payment QR codes inside:
   ```text
   public/Qr/<Event-Slug>/
   ```
   Prepare QR images matching each pricing tier (`[Non-TKMCE, TKMCE, IEI Member]`).

### Step 2 — Register the Entry in `util/Data/`
- For **Workshops / General Events**, edit `util/Data/Event.ts`.
- For **Competitions**, edit `util/Data/competitions.ts`.

Ensure the following fields are accurate:
- `id`: Sequential `0`-based index matching the item's position in the array (`0, 1, 2, ...`), since dossier pages index directly into the array via `events[parseInt(id)]`.
- `link`: Unique URL-safe slug (e.g., `"EV-Dynamics"`). **Do not rename `link` once registrations start**, as MongoDB records match against `eventname === link`.
- `amount`: Strictly ordered `[nonTkmceFee, tkmceFee, ieiMemberFee]`, e.g., `[250, 200, 150]`.
- `qrcode`: Strictly ordered `[nonTkmceQrPath, tkmceQrPath, ieiMemberQrPath]`, matching the `amount` tiers.
- `isteamevent` & `teammebercount`:
  - Solo event: `isteamevent: false`, `teammebercount: 0`.
  - Team event of max $N$ total members: `isteamevent: true`, `teammebercount: N - 1` (since `member_0` is the team lead, and `teammebercount` renders additional member slots up to `6` teammates).
- `is_open`: Set `true` to open registrations, or `false` to close them immediately regardless of remaining capacity.

---

## 3. UI & Design System Rules

All UI work **must** adhere to **[DESIGN.md](./DESIGN.md)** (*Conceptual Surrealism × Minimalist Editorial*):

- **Palette Only**: Use the defined Tailwind v4 tokens (`cel-blue`, `cel-deep`, `cel-cream`, `cel-yellow`, `cel-off`, `cel-charcoal`) and opacity steps (`text-cel-charcoal/70`, `border-cel-charcoal/15`). Never hardcode random hex values or Tailwind default grays/blues.
- **Typography**:
  - Headings (`h1`–`h3` and `.font-display`) use `Bodoni Moda`.
  - Body text and `.label-kicker` tags use `Manrope`.
  - Precede major section headings with an uppercase `.label-kicker`.
- **Editorial Geometry**:
  - Maintain `0px` border radius on cards, inputs, dossiers, and buttons.
  - Use `.cta-pill` for primary actions, `.cta-ghost` for secondary actions, `.img-cut` for event cards, and `.img-offset` for dossiers/competition cards.
- **Motion & Accessibility**:
  - Wrap new scroll sections/cards in `<Reveal delay={...}>`.
  - Respect `prefers-reduced-motion: reduce` for any custom CSS animation or JS motion listener.

---

## 4. Pre-PR Verification Checklist

Before opening a Pull Request:

- [ ] `npm run lint` passes without new errors.
- [ ] `npm run build` succeeds (`prisma generate && next build`).
- [ ] Responsive layout verified at mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) widths.
- [ ] Contrast and legibility checked on both `.sky-field` and `bg-cel-off` / `bg-cel-cream` surfaces.
- [ ] Event `id`, `amount`, and `qrcode` array indices double-checked if catalogue data changed.
