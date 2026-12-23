# MEKMER — Kurumsal Site (Nuxt 3)

Doğal taş işleme ve satış firması kurumsal sitesi (Pamukkale, Denizli).

**İş modeli:** Ocaklardan taş temini → fason kesim (anlaşmalı tesislerde) → kendi tesiste
ebatlama + yüzey işleme → ebatlı ürün satışı. Kendi ocak yok, blok/plaka kesim yok —
metin yazarken bu sınırı aşma. Koyu endüstriyel premium tasarım,
Türkçe + İngilizce, animasyonlu geçişler.

## Çalıştırma

```bash
npm install
cp .env.example .env   # SMTP bilgilerini doldurun (iletişim formu için)
npm run dev     # http://localhost:3000 (dolu ise otomatik 3001'e geçer)
npm run build   # üretim derlemesi → .output/
npm run preview # derlenmiş hâli çalıştır
```

> **Port:** Bu makinede 3000 portunda eski mekmer.com projesi çalışıyor olabilir.
> Nuxt o durumda otomatik 3001'e geçer; sabitlemek için `npm run dev -- --port 3001`.

> **`npm run build` sonrası `npm run dev` çalıştırırsan** terminalde
> `Failed to resolve import "#app-manifest"` hatası akabilir. Sayfalar yine açılır,
> zararsız: build `.nuxt` klasörünü üretim için yeniden yazdığı için dev'in Vite
> önbelleği eskiyor. Susturmak için önbelleği sil:
>
> ```bash
> rm -rf node_modules/.cache .nuxt && npm run dev -- --port 3001
> ```

## Fotoğrafları ekleme

Site şu an Unsplash placeholder fotoğraflarıyla çalışıyor. Kendi fotoğraflarını
koymak için:

1. `public/images/GORSEL-LISTESI.md` dosyasındaki 18 ismi birebir kullanarak
   fotoğrafları ilgili alt klasörlere at.
2. `nuxt.config.ts` içindeki `usePlaceholderImages` değerini `false` yap
   (ya da proje köküne `.env` açıp `NUXT_PUBLIC_USE_PLACEHOLDER_IMAGES=false` yaz).

Tek satır değişiyor, 18 görsel birlikte yerele geçiyor. Taslaktaki her `<img>`
üzerinde `data-img="dosya-adi.jpg"` attribute'u duruyor — tarayıcıda inceleyerek
hangi kutuya hangi dosyanın geldiğini görebilirsin.

## Klasör yapısı

```
app.vue                     titleTemplate + i18n head (hreflang, lang)
nuxt.config.ts              modüller, i18n, fontlar, görsel bayrağı
assets/css/tokens.css       TÜM renk/ölçü/easing token'ları — stil değişikliği burada başlar
assets/css/base.css         reset, tipografi, .btn, .card, .rev, .mono, .eyebrow
layouts/default.vue         navbar + footer + imleç noktası + scroll reveal
pages/index.vue             ana sayfa: 9 bölümü sırayla dizer
pages/urunler/index.vue     katalog: filtre barı + 12 ürünlük ızgara
pages/urunler/[slug].vue    ürün detay: galeri + teknik tablo + yüzeyler
pages/uretim.vue            üretim & tesis: akış, hatlar, kalite kontrol
pages/tedarik.vue           tedarik: ocak seçimi, bölgeler, süreç
pages/kurumsal.vue          kurumsal: biz kimiz, ilkeler, sertifikalar, ihracat
pages/projeler/index.vue    referans listesi: tip filtresi + 6 proje
pages/projeler/[slug].vue   proje detay: künye, kullanılan taşlar, uygulama, galeri
pages/iletisim.vue          iletişim: kanallar, çalışan form, muhataplar, harita
pages/kvkk.vue              KVKK aydınlatma metni (9 bölüm)
server/api/iletisim.post.ts form gönderim ucu: doğrulama, spam, hız sınırı, SMTP
components/contact/         ContactForm
data/contact.ts             iletişim kanalları, departmanlar, harita koordinatı
components/site/            SiteNavbar, SiteFooter, SiteCursorDot
components/home/            HomeHero, HomeMarquee, HomeCapability, HomeProducts,
                            HomeProcess, HomeShowcase, HomeStats, HomeCounter,
                            HomeProjects, HomeClosing
components/catalog/         ProductCard, FilterBar
components/site/PageHeader  alt sayfaların 60vh üst bloğu
composables/                useScrollReveal, useCountUp, useScrollY,
                            useImage, useReducedMotion, useBusinessHours
data/site.ts                yapısal veri: ürün aileleri, adımlar, projeler, footer kolonları
data/products.ts            12 ürünlük katalog, filtre grupları, teknik değerler
data/projects.ts            6 referans proje, tipler, taş eşleşmeleri
i18n/locales/tr.json        tüm Türkçe metinler
i18n/locales/en.json        tüm İngilizce metinler
public/images/              fotoğraflar (GORSEL-LISTESI.md içinde isim listesi)
.superdesign/               tasarım sistemi + Superdesign taslak brief'i
```

## İçerik düzenleme

- **Metin değiştirmek:** `i18n/locales/tr.json` (ve karşılığı `en.json`).
  Component'lerde sabit metin yok.
- **Ürün/proje/adım eklemek:** `data/site.ts` içine kayıt ekle, sonra iki locale
  dosyasına aynı `id` ile başlık/metin yaz.
- **Renk veya ölçü değiştirmek:** `assets/css/tokens.css`. Tek aksan rengi bronz
  (`--bronze-400`); tasarım sistemi başka chroma kullanmamayı öngörüyor.

> vue-i18n'de `@` karakteri özel operatör. E-posta gibi metinlerde
> `export{'@'}mekmer.com.tr` şeklinde kaçırılmalı, yoksa build hata verir.

## Animasyonlar

Hepsi vanilla (ekstra paket yok), `prefers-reduced-motion` ile korumalı:

| Animasyon | Nerede |
|---|---|
| Scroll reveal + 80ms stagger | `composables/useScrollReveal.ts` |
| Satır satır mask reveal | `HomeHero.vue` (`.line-mask`) |
| Hero 1600ms scale-in | `HomeHero.vue` (`.zoom-in`) |
| Hero parallax (rAF throttle) | `HomeHero.vue` + `useScrollY` |
| Navbar şeffaf → cam geçişi | `SiteNavbar.vue` (`.scrolled`) |
| Mega menü fade + slide | `SiteNavbar.vue` (`.mega.open`) |
| Hairline soldan sağa çizilme | `HomeProcess.vue` (`.tl-line.in`) |
| Ters Ken Burns + gri→renk | `base.css` `.img-wrap`, `HomeProducts.vue` |
| Sayan rakamlar | `composables/useCountUp.ts` |
| Sonsuz marquee | `HomeMarquee.vue` |
| Pinli cross-fade | `HomeShowcase.vue` |
| İmleci takip eden bronz nokta | `components/site/CursorDot.vue` |

## Henüz yapılmadı

- **Tüm sayfalar hazır.** Footer'daki "Çerez Politikası" linki ayrı bir
  sayfa değil, `/kvkk` içindeki çerez bölümüne gidiyor (sitede takip
  çerezi yok).
- **İletişim formu SMTP ayarı bekliyor.** `.env` dosyasına SMTP bilgileri
  girilene kadar form kullanıcıya "form devre dışı" diyor ve mesajı
  sunucu log'una yazıyor — mesaj kaybolmuyor ama mail de gitmiyor.
  Ayrıntı: `.env.example`.
- **KVKK metni hukukçu onayından geçmeli.** Metin formun gerçekten
  topladığı alanlar üzerinden yazıldı (uydurma değil) ama saklama süresi
  ve yurt dışı aktarım kısmı şirkete özgü.
- **6 referans projenin tamamı örnek veri.** Gerçek referanslarla
  değiştirilmeli (`data/projects.ts` + `projectCopy.*` locale anahtarları).
  İsimler bilinçli jenerik: gerçek kurum adı yazmak asılsız iddia olur.
- **Kurumsal sayfada kronoloji (firma geçmişi) bölümü YOK** — gerçek tarihler
  bilinmediği için uydurulmadı. Kuruluş yılı ve dönüm noktaları verilince
  eklenebilir.
- Bülten formu ve iletişim formu sadece arayüz; `@submit.prevent` ile duruyor,
  arkada endpoint yok.
- Logo ve sertifika görselleri hâlâ yazı olarak. SVG'leri
  `public/images/logo/` ve `public/images/sertifikalar/` altına atınca bağlanır.

## Tasarım kaynağı

Superdesign canvas:
<https://superdesign.dev/teams/b04db013-663c-4e26-833b-dd85a1654ab6/projects/9de76dd8-e28c-49cd-8435-8c565a666c58>

Taslak önizleme: <https://p.superdesign.dev/draft/345a60ae-9fc1-432b-a419-f8af2711b57d>

Tasarım sistemi `.superdesign/design-system.md` içinde — yeni sayfa tasarlarken
Superdesign'a context olarak bu dosya verilmeli.
