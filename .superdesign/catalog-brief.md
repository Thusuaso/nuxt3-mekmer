# MEKMER — Ürünler katalog + Ürün detay sayfası brief'i

Both pages reuse the EXACT navbar and footer of the approved homepage draft, unchanged:
fixed navbar (transparent at top with its own top-down dark scrim, glass + hairline border
after 80px, 88px → 68px), MEKMER wordmark + bronze square, nav links Ana Sayfa · Ürünler ·
Üretim · Tedarik · Kurumsal · Projeler · İletişim with the left-growing bronze underline,
"Ürünler" mega-dropdown, TR/EN switcher, "TEKLİF AL" pill CTA, mobile full-screen overlay.
Footer: outlined MEKMER masthead, 4-column mono-headed link grid, contact block with
Akhan, Cafer Sadık Abalıoğlu Blv. No: 119 / 20180 Pamukkale / Denizli, (0258) 274 64 11,
export e-mail, working-hours line, newsletter pill, bottom bar with certificates and socials.

Since this page is NOT the homepage, the navbar must start in its glass/scrolled state look
is NOT required — keep the same transparent-with-scrim top state so the page header image
reads through it.

## BUSINESS MODEL CONSTRAINT (never violate)

MEKMER does NOT own quarries and does NOT saw blocks or slabs. It sources stone from
selected quarries, has blocks sawn under contract (fason kesim) at partner facilities, and
at its own plant performs sizing (ebatlama) and surface finishing (yüzey işleme), then sells
the finished sized product. Because sourcing is the model, MEKMER can legitimately offer
stone from any Turkish quarry region — use real commercial trade names. Never write copy
claiming own quarries, in-house block/slab cutting, gang-saw or ST lines.

## PAGE 1 — `/urunler` Ürünler (catalog)

### 1. Page header (NOT a 100vh hero)
About 60vh. Full-bleed macro stone photograph with the same bottom-up dark scrim, bottom
aligned content, `padding-top: calc(88px + clamp(1.5rem,5vh,3.5rem))` so nothing hides
under the fixed navbar. Mono eyebrow "KATALOG". h1 "DOĞAL TAŞ KOLEKSİYONU" (single line,
must fit the 86rem container — no horizontal clipping). Short Turkish lede: sourcing from
selected quarries, sized and finished in-house, delivered project-ready. A mono line showing
"12 ÜRÜN" as the result count.
Image: `data-img="katalog-header.jpg"`.

### 2. Sticky filter bar
A hairline-bordered band that sticks directly below the navbar (`position: sticky; top: 68px`)
with `background: rgba(7,7,7,0.82)` + `backdrop-filter: blur(14px)`. Three filter groups,
each with a mono label and a row of pill chips; the pills are `1px solid var(--hairline-strong)`,
transparent, and the ACTIVE pill fills with the bronze gradient and `--ink-900` text:

- TAŞ TİPİ — Tümü · Mermer · Traverten · Oniks · Granit
- RENK — Tümü · Beyaz · Bej · Gri & Antrasit · Koyu · Çok Renkli
- YÜZEY — Tümü · Cilalı · Honlu · Patinato · Eskitme

Right side of the bar: mono result count "12 / 12 ÜRÜN" and a bare-bones sort control
(mono text + chevron) with options Önerilen · İsim (A-Z) · Taş Tipi. On mobile the groups
stack and the chip rows scroll horizontally with hidden scrollbars.

### 3. Product grid
3 columns at desktop, 2 at tablet, 1 under 560px. Gap 1.5rem. Each card:
- 4:3 image at the top, `overflow:hidden`, `scale(1.06)` → `scale(1)` and
  `grayscale(0.25)` → `grayscale(0)` over 700ms on hover
- a small stock pill overlaid on the image top-right: `--success` dot + mono text,
  "STOKTA" or "TEMİN EDİLİR" (glass background, hairline border)
- below: stone name as h3 (1.25rem, 600, no uppercase), then a mono spec row
  "tip · yüzey · maks. ebat"
- card: `--ink-700` bg, 1px hairline, 2px radius; hover lifts 4px and brightens the border
- class `prod` so the bronze cursor dot expands over it
- scroll-reveal with 80ms stagger

The 12 products, with REAL Turkish commercial trade names (use these exactly):

| Stone | Tip | Renk | Yüzey | Maks. ebat | Stok | data-img |
|---|---|---|---|---|---|---|
| Afyon Beyaz | Mermer | Beyaz | Cilalı | 320×180 cm | STOKTA | katalog-afyon-beyaz.jpg |
| Muğla Beyaz | Mermer | Beyaz | Honlu | 300×180 cm | STOKTA | katalog-mugla-beyaz.jpg |
| Marmara Beyaz | Mermer | Beyaz | Cilalı | 310×170 cm | TEMİN EDİLİR | katalog-marmara-beyaz.jpg |
| Bursa Bej | Mermer | Bej | Honlu | 305×160 cm | STOKTA | katalog-bursa-bej.jpg |
| Sivas Bej | Mermer | Bej | Cilalı | 300×160 cm | TEMİN EDİLİR | katalog-sivas-bej.jpg |
| Denizli Traverten Klasik | Traverten | Bej | Honlu | 305×160 cm | STOKTA | katalog-traverten-klasik.jpg |
| Denizli Traverten Noce | Traverten | Koyu | Eskitme | 300×150 cm | STOKTA | katalog-traverten-noce.jpg |
| Denizli Traverten Silver | Traverten | Gri & Antrasit | Patinato | 300×160 cm | STOKTA | katalog-traverten-silver.jpg |
| Milas Lilac | Mermer | Çok Renkli | Cilalı | 290×160 cm | TEMİN EDİLİR | katalog-milas-lilac.jpg |
| Toros Siyah | Mermer | Koyu | Cilalı | 300×170 cm | STOKTA | katalog-toros-siyah.jpg |
| Elazığ Vişne | Mermer | Çok Renkli | Cilalı | 280×150 cm | TEMİN EDİLİR | katalog-elazig-visne.jpg |
| Bal Oniks | Oniks | Çok Renkli | Cilalı | 260×140 cm | TEMİN EDİLİR | katalog-bal-oniks.jpg |

Every card links to the product detail page.

### 4. Closing band
Hairline-bordered, dark (not the marble-white band — that one belongs to the homepage).
Mono eyebrow "— ARADIĞINIZI BULAMADINIZ MI?", h2 "Özel Ebat ve Numune", a short Turkish
paragraph about custom sizes and sample requests, then "NUMUNE İSTEYİN" primary +
"TEKLİF ALIN" secondary buttons.

## PAGE 2 — `/urunler/denizli-traverten-klasik` Ürün detay

Example product: **Denizli Traverten Klasik**.

### 1. Breadcrumb
Mono, directly under the navbar with enough top padding to clear it:
Ana Sayfa / Ürünler / Denizli Traverten Klasik — the last item in `--text-0`, separators and
earlier items in `--text-2`.

### 2. Top split — gallery + sticky info panel
Two columns, 7fr / 5fr, gap clamp(2rem,5vw,4rem), align-items start.

LEFT — gallery: one large 4:3 main image (`data-img="urun-traverten-klasik-1.jpg"`) with a
hairline border and 2px radius, and below it a row of 4 thumbnails
(`urun-traverten-klasik-1.jpg` … `-4.jpg`), each 1px hairline, the active one bordered in
bronze. Clicking a thumbnail swaps the main image (plain JS, crossfade 350ms). Add a small
mono caption under the gallery: "Görseller temsilidir; doğal taşta damar ve ton farkı olağandır."

RIGHT — sticky panel (`position: sticky; top: 120px`), inside a hairline-bordered
`--ink-700` card with 2rem padding:
- mono meta line "TRAVERTEN · DENİZLİ"
- h1 "Denizli Traverten Klasik" (2.5rem, 700, no uppercase so it reads as a product name)
- a stock pill: `--success` dot + "STOKTA"
- short Turkish description: warm beige travertine, even texture, suitable for both floors
  and cladding, one of the stones most asked for in Denizli region projects
- a hairline-divided mini spec list: Kalınlık 2 / 3 cm · Maks. plaka 305×160 cm ·
  Yüzey 4 seçenek · Temin süresi 10–15 gün
- "NUMUNE İSTEYİN" primary button + "TEKLİF ALIN" secondary, full width, stacked
- below them a mono line: "Numune talebi ücretsizdir, kargo bize ait."

### 3. Teknik Özellikler
Eyebrow "01 — TEKNİK ÖZELLİKLER", h2 "Teknik Özellikler". A hairline table, 2 columns on
desktop (property | value), rows separated by 1px hairline, values in Archivo 600 bronze:

| Özellik | Değer |
|---|---|
| Yoğunluk | 2.400 – 2.500 kg/m³ |
| Basınç dayanımı | 45 – 60 MPa |
| Eğilme dayanımı | 8 – 14 MPa |
| Su emme oranı | %0,8 – 2,0 |
| Don sonrası basınç kaybı | < %10 |
| Aşınma direnci | 15 – 20 cm³/50 cm² |

IMPORTANT: directly under the table add a mono disclaimer line in `--text-2`:
"Değerler doğal taş için temsili aralıklardır; parti bazlı deney raporları talep üzerine
paylaşılır." The values must be presented as ranges, never as certified single figures.

### 4. Ebatlar ve Yüzeyler
Eyebrow "02 — EBATLAR VE YÜZEYLER". Two sub-blocks side by side:

LEFT "Ebatlar" — a hairline list: Plaka 305×160 cm (2 cm / 3 cm) · Fayans 30×60 cm ·
60×60 cm · 60×120 cm · Özel ebat (projeye göre ebatlama).
A small mono note: "Ebatlama kendi tesisimizde yapılır, projeye özel ölçü verilebilir."

RIGHT "Yüzey Seçenekleri" — four cards in a 2×2 grid, each with a small square texture
image on top and the finish name below, plus a one-line mono description:
- Cilalı — parlak, yansımalı (`data-img="yuzey-cilali.jpg"`)
- Honlu — mat, pürüzsüz (`data-img="yuzey-honlu.jpg"`)
- Patinato — hafif dokulu, mat (`data-img="yuzey-patinato.jpg"`)
- Eskitme — antik görünüm (`data-img="yuzey-eskitme.jpg"`)

### 5. Kullanım Alanları
Eyebrow "03 — KULLANIM ALANLARI". A row of 5 hairline-bordered tiles, each with a lucide
iconify icon in bronze and a Turkish label: İç Zemin (lucide:grid-3x3) · Duvar Kaplama
(lucide:layout-panel-left) · Banyo & Islak Hacim (lucide:droplets) · Cephe
(lucide:building-2) · Havuz Çevresi (lucide:waves). Stacks 2-up on mobile.

### 6. Bu Taşla Yapılan Projeler
Eyebrow "04 — REFERANSLAR". Two editorial project cards, same style as the homepage
projects (3:4 image in `.img-wrap`, mono meta, name, one-line description):
- Otel · Denizli — "Kervan Termal Otel" — Lobi ve ıslak hacimlerde honlu traverten.
  (`data-img="proje-otel.jpg"`)
- Rezidans · İzmir — "Marina Residence" — Cephe ve teras kaplamasında eskitme traverten.
  (`data-img="proje-rezidans.jpg"`)

### 7. Benzer Ürünler
Eyebrow "05 — BENZER ÜRÜNLER". Three product cards identical in style to the catalog grid
(image, name, mono spec row, stock pill): Denizli Traverten Noce, Denizli Traverten Silver,
Bursa Bej — reusing `katalog-traverten-noce.jpg`, `katalog-traverten-silver.jpg`,
`katalog-bursa-bej.jpg`.

### 8. Closing CTA
The same marble-white (`--marble-50`) inverted band as the homepage, centred: mono eyebrow
"— PROJENİZ İÇİN", h2 "Taşınızı Birlikte Seçelim", short paragraph, "TEKLİF ALIN" +
"NUMUNE İSTEYİN".

## SHARED RULES FOR BOTH PAGES

- Single self-contained HTML file each: inline `<style>` + inline vanilla JS, no framework.
- All copy in Turkish, realistic, no Lorem Ipsum.
- Placeholder photography from `https://images.unsplash.com/...` (marble / travertine /
  stone / interior), and EVERY `<img>` must carry the `data-img="..."` attribute named in
  this brief so the client can swap files 1:1 later. All images `loading="lazy"` except the
  page-header one. Descriptive Turkish `alt` on every image.
- Motion, reused from the homepage: IntersectionObserver scroll reveal with 80ms stagger,
  per-line mask reveal on headings via `clip-path: inset(-0.2em -100% 0 0)` (NEVER
  `overflow:hidden` on a line mask — it clips the last letter), slow inverse Ken Burns plus
  grayscale lift on image hover, navbar transparent→glass transition, mega-dropdown fade,
  the lagging bronze cursor dot over `.prod` cards. Wrap every animation in
  `@media (prefers-reduced-motion: no-preference)`.
- The catalog filters MUST actually work in the draft: clicking a chip filters the grid with
  plain JS, updates the result count, and supports multiple groups at once (tip AND renk AND
  yüzey). Reflect the active filters in the URL query string (e.g. `?tip=traverten&yuzey=honlu`)
  and read them back on load.
- Semantic landmarks, exactly one `h1` per page, WCAG AA contrast, bronze focus rings.
