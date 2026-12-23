# MEKMER — Design System (Marble & Natural Stone Factory)

## 1. Product Context

**Who:** MEKMER — a Turkish marble & natural stone processor and supplier, based in Pamukkale, Denizli.

**Business model (IMPORTANT — never overstate this):** MEKMER does **not** own quarries and does **not** saw blocks or slabs. It sources stone from selected quarries, has blocks sawn into slabs **under contract at partner facilities (fason kesim)**, then at its own plant performs **sizing (ebatlama)** and **surface finishing (yüzey işleme)**, and sells the finished sized product. Never write copy claiming own quarries, in-house block/slab cutting, gang-saw or ST lines, or "integrated production from quarry to shipment".

**Audience (JTBD):**
- **Architects / interior designers** — "I need to find a stone with the right veining, in a slab size my project needs, and know it's available." → needs: product catalog with real stone photography, finish options, technical specs, sample request.
- **Contractors / importers** — "I need reliable volume supply, consistent quality, and on-time container shipping." → needs: capacity figures, machinery list, certificates, export countries, quote request.
- **Project owners** — "Is this supplier credible?" → needs: references, plant scale, certificates, years in business. (NOT quarry ownership — see business model.)

**Language:** Turkish primary + English secondary. Navbar has a TR/EN switcher. All copy in this design system's examples is Turkish.

**Key pages & architecture:**
1. `/` **Ana Sayfa** (this deliverable) — hero, trust strip, processing capability (sizing + finishing), product families, process timeline (sourcing → contract sawing → sizing → finishing → shipment), sourcing/plant showcase, numbers, references, CTA.
2. `/urunler` Ürünler — stone catalog, filter by type/finish/color.
3. `/urunler/:slug` Ürün detay — slab gallery, technical table, finishes, sizes.
4. `/uretim` Üretim & Tesis — sizing and finishing lines, capacity, contract-sawing partners.
5. `/tedarik` Tedarik — which quarries the stone is sourced from, selection criteria.
6. `/kurumsal` Kurumsal — about, timeline, certificates.
7. `/projeler` Projeler / Referanslar — completed project case studies.
8. `/iletisim` İletişim — form, map, export desk.

## 2. Visual Direction — "Cinematic Industrial Premium"

Dark, theatrical, high-contrast. Stone is the hero: huge full-bleed imagery, massive condensed uppercase typography, thin hairline rules, generous negative space. Reads like a luxury material brand, not a generic B2B template. Industrial precision (mono labels, numbered sections, technical specs) grounds the luxury.

### 2.1 Color Tokens

```
--ink-900:   #070707   /* page background — near-black, the base of all depth */
--ink-800:   #0C0C0D   /* alternate section band */
--ink-700:   #121213   /* card surface */
--ink-600:   #1A1A1C   /* raised surface / input */
--hairline:  rgba(255,255,255,0.10)   /* ALL borders: 1px solid */
--hairline-strong: rgba(255,255,255,0.18)
--text-0:    #FFFFFF   /* headings */
--text-1:    #B8B6B2   /* body */
--text-2:    #6E6C68   /* captions, meta, mono labels */
--bronze-400:#D9A868   /* PRIMARY ACCENT — warm travertine bronze */
--bronze-500:#BE8A4A
--bronze-600:#8E6531
--marble-50: #F4F1EC   /* warm off-white, for inverted blocks / light cards */
--marble-100:#E7E2D9
--success:   #7FA37A   /* only for stock / certificate ticks */
```

**Accent gradient (use sparingly — buttons, active underline, number highlights):**
`linear-gradient(100deg, #D9A868 0%, #8E6531 100%)`

**Rules:**
- NO blue, purple, cyan, pink, neon. The only chroma is bronze. Everything else is neutral.
- Depth comes from `--hairline` borders + `backdrop-filter: blur(10px)`, NOT from drop shadows. The one allowed shadow is a soft bronze glow on primary CTA hover: `0 0 40px -10px rgba(217,168,104,0.45)`.
- Light / inverted sections use `--marble-50` background with `--ink-900` text — used at most once or twice per page for rhythm.

### 2.2 Typography

- **Display / headings:** `'Archivo', Inter, sans-serif` — uppercase, weight 700–800, `letter-spacing: -0.02em` at large sizes.
- **Body:** `'Inter', sans-serif` — weight 300–400.
- **Technical labels / numbers / eyebrows:** `'JetBrains Mono', monospace` — uppercase, weight 500, `letter-spacing: 0.18em`, size 0.6875rem, color `--text-2`.

Scale:
```
Hero h1:        clamp(3rem, 8.5vw, 10rem)   / 800 / uppercase / line-height 0.88
Section h2:     clamp(2.25rem, 5vw, 5rem)   / 800 / uppercase / line-height 0.92
Card title h3:  1.375rem / 600
Stat number:    clamp(2.75rem, 6vw, 6rem)   / 800 / tabular-nums
Body lg:        1.0625rem / 300 / line-height 1.7 / max-width 62ch
Body sm:        0.9375rem / 300
Mono eyebrow:   0.6875rem / 500 / tracking 0.18em / uppercase
```

Every section is introduced by a mono eyebrow with a two-digit index and a hairline: `01 — ÜRETİM KABİLİYETİ`.

### 2.3 Spacing, Grid, Radius

- 8px base scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 / 192.
- Content container: `max-width: 86rem`, side padding `clamp(1.25rem, 4vw, 4rem)`.
- Section vertical rhythm: `padding-block: clamp(5rem, 11vw, 11rem)`. Hero is `100vh`.
- 12-column grid on desktop, 1 column under 768px.
- **Radius:** buttons & chips `999px` (pill), cards & media `2px` (near-square — industrial). NEVER large rounded corners on media; stone slabs read as rectangles.
- Full-bleed imagery is allowed to break the container to the viewport edge.

### 2.4 Imagery Rules

- All stone photography: `filter: grayscale(0.25) contrast(1.05)` at rest, animating to `grayscale(0)` over 700ms on hover. Macro vein shots preferred over wide shots.
- Every image sits in a container with `overflow:hidden`; the `<img>` is `scale(1.06)` at rest and `scale(1)` on hover (slow reveal, inverse Ken Burns).
- Dark gradient scrim over any image carrying text: `linear-gradient(to top, rgba(7,7,7,0.92), rgba(7,7,7,0.25) 55%, transparent)`.
- All `<img>` use `loading="lazy"` except the hero, and carry descriptive Turkish `alt`.

## 3. Components

**Primary button** — pill, bronze gradient fill, `--ink-900` text, weight 600, uppercase, tracking 0.08em, padding 1rem 2rem. Hover: `translateY(-2px)` + bronze glow. Contains a trailing arrow glyph that slides `+4px` on hover.

**Secondary button** — pill, transparent, `1px solid var(--hairline-strong)`, `--text-0` text. Hover: border → `--bronze-400`, text → `--bronze-400`.

**Card** — `--ink-700` bg, `1px solid var(--hairline)`, radius 2px. Hover: border → `--hairline-strong`, bg → `--ink-600`, `translateY(-4px)`. Product cards are image-top with a mono spec row at the bottom.

**Navbar** — fixed, full width. Two states:
- *at top:* transparent, no border, logo + links in `--text-0`.
- *scrolled past 80px:* `background: rgba(7,7,7,0.72)`, `backdrop-filter: blur(14px)`, `border-bottom: 1px solid var(--hairline)`, height shrinks 88px → 68px. Transition 350ms.

Left: wordmark `MEKMER` (Archivo 800, tracking 0.2em) + small bronze square mark. Center: nav links (Ana Sayfa, Ürünler, Üretim, Tedarik, Kurumsal, Projeler, İletişim). Right: TR/EN switcher (mono, active = bronze) + primary CTA "TEKLİF AL". Links have an animated bronze underline that grows from left (`scaleX` 0→1, 300ms). "Ürünler" opens a mega-dropdown panel (glass, hairline border) listing stone families in a 3-column grid with thumbnails; panel fades + slides down 8px over 260ms. Mobile: hamburger → full-screen overlay panel, links stagger in from bottom 40ms apart.

**Footer** — `--ink-800`, hairline top border. Four zones:
1. Oversized outlined wordmark `MEKMER` (`clamp(4rem,16vw,14rem)`, `-webkit-text-stroke: 1px var(--hairline-strong)`, transparent fill) as an editorial masthead.
2. 4-column link grid: Ürünler / Kurumsal / Üretim / İletişim, each with a mono heading.
3. Contact block: factory address (Akhan, Cafer Sadık Abalıoğlu Blv. No: 119, 20180 Pamukkale / Denizli), phone (0258) 274 64 11, a live open/closed line with closing time 17:00, export email, plus a compact newsletter input (pill, hairline border, bronze submit arrow).
4. Bottom bar: © year, KVKK + Çerez links, certificate badge strip (CE, ISO 9001, ISO 14001), social icons (hairline circles, bronze on hover).

**Stat counter** — mono label above, huge tabular number, hairline divider between items; number counts up when scrolled into view.

**Process timeline** — horizontal on desktop (5 numbered steps connected by a hairline that draws itself left→right as it enters view), vertical stack on mobile.

## 4. Motion & Animation Patterns

This is a core requirement — transitions must feel refined, never bouncy or playful.

**Easing & duration:**
```
--ease-out:    cubic-bezier(0.16, 1, 0.3, 1)   /* default for entrances */
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)  /* state changes */
fast 180ms · base 350ms · slow 700ms · reveal 900ms
```

**Patterns:**
1. **Scroll reveal** — every section's children enter with `opacity 0 → 1` + `translateY(28px) → 0`, triggered by IntersectionObserver at 15% visibility, staggered 80ms per child. Runs once.
2. **Masked line reveal** — headings are split per line; each line sits in an `overflow:hidden` wrapper and slides up from 110% with 90ms stagger. Used on hero h1 and every section h2.
3. **Hero entrance** — background image scales 1.12 → 1 over 1600ms while the scrim fades; h1 lines mask-reveal; eyebrow + CTAs fade up last.
4. **Hero parallax** — background translates `translateY(scrollY * 0.3)` on scroll (rAF-throttled).
5. **Hairline draw** — section divider rules and the process connector animate `scaleX: 0 → 1` from the left over 900ms when entering view.
6. **Image hover** — slow inverse Ken Burns + grayscale lift (see Imagery Rules), 700ms.
7. **Counter animation** — stats count 0 → target over 1800ms with ease-out, once.
8. **Marquee** — reference / certificate logo strip scrolls infinitely at 45s per loop, pausing on hover.
9. **Sticky section** — the quarry/factory showcase pins while two stone images cross-fade on scroll progress.
10. **Cursor-follow** — a 10px bronze dot lags the cursor on desktop over interactive media; expands to 56px with "GÖRÜNTÜLE" when over a product card. Desktop / pointer-fine only.

**Accessibility:** every animation is wrapped in `@media (prefers-reduced-motion: no-preference)`. With reduced motion requested, all elements render in their final state — no transforms, no marquee, no counters.

## 5. Project Requirements

- Single-file HTML draft: inline `<style>` + inline vanilla JS, no build step, no framework.
- Deliverable for this round: **Ana Sayfa + Navbar + Footer**, desktop-first but fully responsive down to 390px.
- All copy in Turkish, realistic for a marble factory — never Lorem Ipsum, never English placeholder text.
- Images: use `https://images.unsplash.com/...` marble / stone / industrial photographs as placeholders. Every placeholder image must carry a `data-img` attribute naming the final asset file the client will drop in (e.g. `data-img="hero-fabrika-genel.jpg"`) so they can be swapped 1:1 later.
- WCAG AA contrast on all text. Semantic landmarks (`header` / `nav` / `main` / `section` / `footer`), one `h1`, visible focus rings in `--bronze-400`.
