# Design System & Creative Direction

**CELESTRA '27 · IEI TKMCE**  
**Theme:** *Conceptual Surrealism × Minimalist Editorial*

---

## 1. Visual Philosophy & Moodboard Analysis

The visual identity of CELESTRA blends two distinct artistic traditions into a cohesive web experience:

1. **Conceptual Surrealism** — Inspired by René Magritte's daylight skyscapes (*The Son of Man*, *The Blank Signature*) and contemporary surrealist poster art, where open cerulean skies, drifting clouds, luminous orbs, and poetic metamorphosis evoke curiosity, imagination, and invention beyond routine engineering.
2. **Minimalist Editorial** — Grounded in Swiss grid discipline and high-fashion/cultural print publications, using dramatic Didone serif display headlines, wide-tracked uppercase kickers, archival warm-paper surfaces, crisp `1px` hairlines, zero-radius geometry, and numbered catalogue/dossier framing.

### Primary Visual Reference — *Silent Metamorphosis*

![Silent Metamorphosis Reference Poster](./docs/assets/silent-metamorphosis-reference.jpg)

| Poster Element (*Silent Metamorphosis*) | Translation in CELESTRA UI |
| :--- | :--- |
| **Open Cerulean Sky & Horizon Haze** | `.sky-field` multi-layered radial + linear gradient (`#4db7e8` → `#078fd0` → `#075b9b` → `#043a66`) anchoring the Hero and Catalogue headers |
| **Monumental Cream Serif Display (`SILENT`)** | `Bodoni Moda` (`--font-display`) set in `--cel-cream` (`#f5e9d2`) at tight `0.78` line-height and `-0.045em` letter-spacing |
| **Wide-Tracked Canary Subhead (`METAMORPHOSIS`)** | `--cel-yellow` (`#ffd52a`) accents paired with `.label-kicker` (`Manrope`, uppercase, `0.38em` tracking) |
| **Micro-Editorial Prose Block** | Restrained, high-contrast `Manrope` body copy constrained to readable measures (`max-w-md` to `max-w-2xl`) |
| **Surrealist Cloud & Metamorphosis Motifs** | Drifting vector `<Cloud />` layers, floating sun orb (`.float-c`), wireframe geometric rings, and subtle cursor-driven 3D parallax (`Hero.tsx`) |
| **Tailored Charcoal Silhouette Anchor** | Deep `--cel-charcoal` (`#17191d`) grounding the `About` and `Footer` bands, text ink, and hard hover shadows |
| **Tactile Poster Print Grain & Colophon Marks** | `.grain` SVG `feTurbulence` noise overlay (`0.09` opacity, `overlay` blend) + archival colophon labels (`Vol. 27 · IEI TKMCE`, `Catalogue · 01`) |

---

## 2. Color System & Design Tokens

Defined in `app/globals.css` under both `:root` CSS custom properties and Tailwind CSS v4 `@theme` tokens.

| Token | Tailwind Utility | Hex | Role & Surface Usage |
| :--- | :--- | :--- | :--- |
| `--cel-blue` | `cel-blue` (`bg-cel-blue`, `text-cel-blue`) | `#078fd0` | **Cerulean Sky** — Primary brand accent, editorial kickers on light paper, interactive links, mid-sky gradient stop |
| `--cel-deep` | `cel-deep` (`bg-cel-deep`, `text-cel-deep`) | `#075b9b` | **Deep Azure** — Atmospheric depth, link hover states, lower sky gradient |
| `--cel-cream` | `cel-cream` (`bg-cel-cream`, `text-cel-cream`) | `#f5e9d2` | **Editorial Cream** — Monumental display text over sky/charcoal, metrics band, competition dossier canvas, secondary form cards |
| `--cel-yellow` | `cel-yellow` (`bg-cel-yellow`, `text-cel-yellow`) | `#ffd52a` | **Signal Canary** — Primary CTA fill (`.cta-pill`), year badge (`'27`), kickers on dark/sky surfaces, `.img-offset` hard shadow, `::selection` highlight |
| `--cel-off` | `cel-off` (`bg-cel-off`, `text-cel-off`) | `#f5f5f0` | **Archival Paper** — Default `body` background, event dossier canvas, index grid cells, registration form container |
| `--cel-charcoal` | `cel-charcoal` (`bg-cel-charcoal`, `text-cel-charcoal`) | `#17191d` | **Tailored Ink** — Primary body typography, `About` & `Footer` dark sections, `.cta-pill` text & hover offset shadow, hairline dividers |

### Surface Pairing Rules

1. **Sky Canvas (`.sky-field`)**: Pair exclusively with `text-cel-cream` for headlines/prose and `text-cel-yellow` for kickers or year accents. Never place `text-cel-charcoal` directly on `.sky-field`.
2. **Archival Paper (`bg-cel-off`) & Warm Cream (`bg-cel-cream`)**: Alternate these two light tonalities across vertical sections to create rhythm without heavy borders. Use `text-cel-charcoal` (`100%` for headings, `65%–75%` opacity for secondary copy) and `text-cel-blue` for kickers.
3. **Charcoal Ground (`bg-cel-charcoal`)**: Reserve for grounding narrative bands (`About Celestra`, `Footer`, closed-registration badges). Pair with `text-cel-cream` and `text-cel-yellow` kickers.
4. **Selection State**: Global `::selection` uses `var(--cel-yellow)` background with `var(--cel-charcoal)` ink.

---

## 3. Typography & Editorial Hierarchy

Loaded via `next/font/google` in `app/layout.tsx` with `display: "swap"`.

### Font Families

- **Display Serif — `Bodoni Moda` (`--font-bodoni` / `.font-display`)**
  - Applied automatically to `h1`, `h2`, `h3`, `.font-display`, and `.editorial-num`.
  - High stroke contrast and vertical stress give headlines an authoritative, gallery-catalogue presence.
- **Editorial Grotesk — `Manrope` (`--font-manrope` / `--font-sans`)**
  - Default `body` typeface used for prose, navigation, metadata tables, form controls, buttons, and wide-tracked kickers.

### Type Scale & Custom Classes

| Class / Element | Font | Size | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `.hero-title` | `Bodoni Moda` (600) | `clamp(4.2rem, 14vw, 12.5rem)` | `0.78` | `-0.045em` | Primary `CELESTRA` masthead |
| `.hero-year` | `Bodoni Moda` | `clamp(3.2rem, 10vw, 8.5rem)` | `0.80` | Tight | Superscripted `'27` in `cel-yellow` |
| `.editorial-num` | `Bodoni Moda` | `clamp(5rem, 18vw, 14rem)` | `0.75` | `-0.06em` | Ghosted (`0.08` opacity) background volume numeral |
| Catalogue `h1` | `Bodoni Moda` | `3.75rem` → `6rem` (`text-6xl md:text-8xl`) | `1.00` | Tight | Page headers (`Events`, `Competitions`) |
| Section `h2` | `Bodoni Moda` | `2.25rem` → `3.75rem` (`text-4xl md:text-6xl`) | `0.95` | Tight | Major section statements |
| Card `h3` | `Bodoni Moda` | `1.875rem` (`text-3xl`) | `1.25` | Normal | Event & competition titles |
| `.label-kicker` | `Manrope` (500) | `0.68rem` (`~11px`) | Normal | `0.38em` | Uppercase section/index/dossier tags |
| Nav / Action Link | `Manrope` | `11px`–`0.72rem` | Normal | `0.28em` | Uppercase navigation, CTAs, `Open dossier →` |

### Editorial Copywriting Conventions

Frame UI labels like an exhibition catalogue rather than a generic SaaS dashboard:
- Use **volume and catalogue markers**: `Vol. 27 · IEI TKMCE`, `Catalogue · 01`, `Catalogue · 02`, `Index`.
- Zero-pad list indices: `01`, `02`, `03`.
- Treat detail views as **dossiers** and **entry forms**: `Event dossier`, `Competition dossier`, `Open dossier →`, `Entry form`, `Confirmed`.

---

## 4. Atmospheric & Surrealist Primitives

### Sky Field (`.sky-field`)
Multi-stop daylight sky atmosphere combining a warm upper-right sunlight bloom, deep lower-left shadow pool, and vertical horizon gradient:
```css
.sky-field {
  background:
    radial-gradient(1200px 600px at 80% 10%, rgba(255, 213, 42, 0.28), transparent 55%),
    radial-gradient(900px 500px at 10% 80%, rgba(7, 91, 155, 0.55), transparent 50%),
    linear-gradient(180deg, #4db7e8 0%, #078fd0 38%, #075b9b 78%, #043a66 100%);
}
```

### Tactile Print Grain (`.grain`)
An inline SVG `feTurbulence` (`type="fractalNoise"`, `baseFrequency=".85"`, `numOctaves="4"`) pseudo-element overlaid with `pointer-events: none`, `opacity: 0.09`, and `mix-blend-mode: overlay`. Always pair `relative overflow-hidden` on `.grain` containers so the pseudo-element stays bounded.

### Surrealist Sky Objects (`Hero.tsx` & `Cloud.tsx`)
- **`<Cloud />`**: Custom minimalist vector cloud silhouette filled in `#F5F5F0` at `0.78` opacity, layered at varying widths and opacities across the sky canvas.
- **Geometric & Celestial Accents**: A blurred `bg-cel-yellow/85` sun sphere (`.float-c`), thin `1px` `border-cel-cream/30` orbital circle, and rotated wireframe square create tension between organic clouds and drafted engineering geometry.
- **Cursor Parallax**: `Hero.tsx` translates the decorative layer up to `±12px` horizontally and `±8px` vertically on `mousemove` (`will-change-transform`), keeping foreground typography rock-solid.

---

## 5. Motion Choreography & Accessibility

All motion uses a smooth, decelerating editorial curve: `cubic-bezier(0.22, 1, 0.36, 1)`.

| Primitive | Mechanism | Behavior |
| :--- | :--- | :--- |
| `<Reveal delay={ms}>` | `IntersectionObserver` (`threshold: 0.14`) | Fades from `opacity: 0; translateY(28px)` to rest over `0.9s`; disconnects after first reveal |
| `.cloud-slow` | `@keyframes cloudSlide` (`22s`) | Gentle `-4%` ↔ `4%` horizontal horizon drift |
| `.float-a` / `.float-b` / `.float-c` | CSS Keyframes (`7s`–`12s`) | Slow ambient levitation and micro-rotation for surrealist sky motifs |
| `.card-editorial` | Hover transition (`0.45s` / `0.8s`) | Lifts card `-8px` while scaling inner poster artwork to `1.06` |
| `.cta-pill:hover` | Hover transition (`0.35s`) | Lifts `-3px` and snaps an `8px 8px 0 var(--cel-charcoal)` hard offset shadow |

### Reduced Motion Contract
Both `app/globals.css` (`@media (prefers-reduced-motion: reduce)`) and JS hooks in `Hero.tsx` and `Reveal.tsx` explicitly check `prefers-reduced-motion: reduce`. When enabled:
- Mouse parallax listeners do not attach.
- `<Reveal />` renders immediately visible without observer delay.
- CSS animations, transitions, and hover transforms are disabled (`!important`).

---

## 6. Layout, Borders & Component Grammar

1. **Zero Border-Radius Discipline**: Cards, inputs, buttons, dossiers, and containers use crisp `90°` corners (`border-radius: 0`). Only surrealist celestial orbs and the loading spinner use `rounded-full`.
2. **Poster Framing Treatments**:
   - **`.img-cut`**: Angled parallelogram clip-path (`polygon(6% 0, 100% 0, 94% 100%, 0 100%)`) used on event catalogue cards.
   - **`.img-offset`**: Hard graphic print shadow (`box-shadow: 18px 18px 0 0 var(--cel-yellow)`) used on event/competition dossiers and competition cards.
3. **Hairline Architecture**:
   - Use `.hairline` (`1px`, `currentColor`, `0.22` opacity) or `1px` grid gaps (`grid gap-px bg-cel-charcoal/10` with `bg-cel-off` cells) instead of heavy drop-shadows or thick card outlines.
4. **Buttons**:
   - **Primary (`.cta-pill`)**: Solid `--cel-yellow` fill, `--cel-charcoal` uppercase tracked label (`0.28em`), optional `ArrowUpRight` icon, hard charcoal offset shadow on hover.
   - **Secondary (`.cta-ghost`)**: Transparent background, `1px solid currentColor`, matching `0.28em` uppercase typography.
5. **Adaptive Navigation (`Navbar.tsx`)**:
   - Over the top of the Home hero (`scrollY <= 20` and mobile menu closed): transparent background with `text-cel-cream` links and `text-cel-yellow` active state.
   - On scroll or inner routes: transitions (`duration-500`) to `bg-cel-off/92 backdrop-blur-md` with `border-b border-cel-charcoal/10` and `text-cel-charcoal` ink.

---

## 7. Design Guardrails (Do's & Don'ts)

### Do
- Keep container widths aligned to `max-w-7xl mx-auto px-6` with generous vertical breathing room (`py-16 md:py-24` or `py-24 md:py-32`).
- Pair every major `Bodoni Moda` heading with a preceding `.label-kicker` to anchor editorial hierarchy.
- Use `<Reveal>` with staggered `delay` multiples (`80ms`–`140ms`) across multi-column grids.
- Preserve strict `prefers-reduced-motion` fallbacks for any new interactive or animated element.

### Don't
- Do **not** introduce `rounded-lg`, `rounded-xl`, soft blurred SaaS card shadows (`shadow-lg`), or glassmorphic neon gradients.
- Do **not** add off-palette colors (stick to the 6 `--cel-*` tokens; use opacity modifiers like `text-cel-charcoal/70` or `border-cel-charcoal/15` for hierarchy).
- Do **not** center-align long body paragraphs; maintain clean left-aligned editorial columns.
- Do **not** clutter `.sky-field` sections with dense form controls—forms and data-heavy views belong on calm `bg-cel-off` or `bg-cel-cream` paper surfaces.

---

## 8. Brand Mark & Logo System

The **CELESTRA Brand Mark** is a single-color geometric emblem composed of a skewed architectural frame pierced diagonally by a concentric rhombic star and floating diamond core.

- **Vector Asset**: [`public/logo/logo.svg`](./public/logo/logo.svg) (`viewBox="120 120 760 760"`, `fill-rule="evenodd"` transparent negative space)
- **Raster Legacy Asset**: [`public/logo/logo.png`](./public/logo/logo.png) (`1000 × 1000`, original fill `#fac715` — prefer `logo.svg` for all web, print, and UI uses to avoid raster anti-aliasing fringes)
- **Interactive HTML Specimen**: [`docs/logo-specimen.html`](./docs/logo-specimen.html) (open directly in any browser for live colorway swatches, layer-toggle geometry blueprint, scale tests, and copyable SVG/HTML)

### Geometric Anatomy (Centered at `500, 500`)

| Layer | Geometry | Coordinates & Proportions |
| :--- | :--- | :--- |
| **01 · Outer Hairline Frame** | Razor-thin (`~3u`) skewed bracket frame floating `16u` outside the bold frame | Anchored at `(241, 239)` & `(759, 761)`; terminates cleanly at the slashing star edge |
| **02 · Fused Frame & Star** | Bold (`~52u`) skewed square merged with an elongated 45° rhombic star (`~2.55:1` ratio) | Spans `(137, 863)` → `(863, 137)` (`726u × 726u`); 3 transparent holes punched via `fill-rule="evenodd"` |
| **03 · Floating Core Diamond** | Solid concentric inner rhombus mirroring the `~2.55:1` star proportion | Vertices `(582, 418)`, `(533, 533)`, `(418, 582)`, `(467, 467)`; width (`164u`) defines the `1×` clearspace unit |

### Approved Colorway & Surface Pairings

Always style inline SVGs with `fill="currentColor"` and apply one of the 6 `--cel-*` tokens:

| Context | Mark Token | Surface | Notes |
| :--- | :--- | :--- | :--- |
| **Hero / Posters (Primary)** | `text-cel-yellow` (`#ffd52a`) | `.sky-field` | High-energy surrealist anchor |
| **Dark Editorial / Footer** | `text-cel-yellow` (`#ffd52a`) | `bg-cel-charcoal` (`#17191d`) | Signature dark lockup |
| **Light Editorial / Navbar** | `text-cel-deep` (`#075b9b`) | `bg-cel-off` (`#f5f5f0`) | Avoid yellow on light paper (low contrast) |
| **Monochrome Print** | `text-cel-charcoal` (`#17191d`) | `bg-cel-cream` (`#f5e9d2`) | Certificates, formal dossiers, monochrome print |
| **Inverted Badge** | `text-cel-cream` (`#f5e9d2`) | `bg-cel-deep` (`#075b9b`) | Passes, stamps, social headers |

### Inline SVG & HTML Lockup

```html
<!-- Standalone currentColor SVG (scalable, transparent negative space) -->
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="120 120 760 760"
  fill="none"
  class="h-8 w-8 text-cel-yellow"
  role="img"
  aria-label="CELESTRA brand mark"
>
  <g fill="currentColor">
    <path
      fill-rule="evenodd"
      d="M 241 239 L 598 255 L 590 258 L 244 242 L 258 589 L 255 598 Z
         M 759 761 L 402 745 L 410 742 L 756 758 L 742 411 L 745 402 Z"
    />
    <path
      fill-rule="evenodd"
      d="M 137 863 L 273 557 L 261 259 L 557 272 L 863 137 L 727 443 L 739 741 L 443 728 Z
         M 313 313 L 448 318 L 360 358 L 319 449 Z
         M 687 687 L 552 682 L 640 642 L 681 551 Z
         M 281 719 L 415 415 L 719 281 L 585 585 Z"
    />
    <polygon points="582,418 533,533 418,582 467,467" />
  </g>
</svg>
```

### Usage & Sizing Guardrails

- **Clearspace**: Maintain at least `1×` the width of the inner core diamond (`~22%` of the mark's width) around all four sides.
- **Minimum Size**: `24px` for standard UI lockups (at `16px` favicon scale, the outer hairline may be omitted for crisp pixel rendering).
- **Do not** rotate, mirror, stretch, add drop shadows/glows, or fill the negative-space cutouts with solid colors—always preserve `fill-rule="evenodd"` transparency.

### Kinetic Counter-Rotation Spec

Because the emblem is built from two concentric parallelograms centered at `(500, 500)`, it supports an astrolabe-like **counter-rotation** choreography (previewable in [`docs/logo-specimen.html`](./docs/logo-specimen.html)):

- **Parallelogram 1 (Outer Hairline + Bold Skewed Frame)**: rotates **clockwise** around `transform-origin: 500px 500px`.
- **Parallelogram 2 (Slashing Rhombic Star)**: rotates **counter-clockwise** around `500px 500px`.
- **Optical Portal Mask**: apply an SVG `<mask>` rotating with Parallelogram 2 to keep the inner diamond hole cleanly transparent at `0°` and during rotation.
- **Core Diamond**: remains anchored at `(500, 500)` (optional subtle `1.0 → 1.08` breath).
- **Modes**: `Continuous Orbit` (`16s–28s` ambient hero, `6s` page loader), `Editorial Breath` (`±22°` oscillation), or `Hover Twist` (`±45°` on `Navbar` brand hover).
- **Reduced Motion**: Always freeze all layers at `transform: none` under `@media (prefers-reduced-motion: reduce)`.
