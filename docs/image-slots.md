# Image slots (display size map)

All runtime images are exported at **1× display px** + **2×**, WebP quality ~82, with JPG (or PNG for logo) fallback. Full-res uploads live as `*-src.*` and are **gitignored** — never referenced from HTML.

## How to add / replace an image

1. Save the upload as `assets/<folder>/<name>-src.png` (same stem as the slot).
2. Run:

```bash
npm install
npm run optimize:images
```

Optional watch mode (re-exports when any `*-src.*` changes):

```bash
npm run optimize:images:watch
```

Single slot:

```bash
node scripts/optimize-images.mjs --only=kesfet/tarihi-mekanlar
```

Outputs per slot (example `kesfet/tarihi-mekanlar`, 115×130):

| File | Size |
|------|------|
| `*-1x.webp` | 115×130 |
| `*.webp` | 230×260 (2×) |
| `*.jpg` | 230×260 (fallback) |

Config source of truth: `scripts/image-slots.mjs`.

## Size map (from `styles.css` / `index.html`)

| Slot key | Section | 1× (px) | 2× (px) | Notes |
|----------|---------|---------|---------|-------|
| `banner-akilli-oneri` | Hero carousel | 361×132 | 722×264 | `.hero` |
| `banner-cilingir` | Hero carousel | 361×132 | 722×264 | |
| `banner-temizlik` | Hero carousel | 361×132 | 722×264 | |
| `banner-ev-yasam` | Hero carousel | 361×132 | 722×264 | |
| `hizli-erisim/*` | Hizmetler | 76×100 | 152×200 | 5 tiles; aspect 76/100 |
| `yakin-hizmetler/*` | Etkinlikler | 85×110 | 170×220 | 4 tiles; aspect 85/110 |
| `sehrimden/sehrimden-haberler` | Şehrimden | 361×82 | 722×164 | full-width banner |
| `firsat/*` | Fırsat | 115×82 | 230×164 | 3 tiles; aspect 115/82 |
| `yeme-icme/konaklama` | Yeme & İçme | 177×82 | 354×164 | 2 tiles; 8px gap (177×2+8≈361) |
| `yeme-icme/yeme-icme` | Yeme & İçme | 177×82 | 354×164 | 2 tiles with Konaklama |
| `kesfet/*` | Keşfet | 115×130 | 230×260 | 3 tiles; height 130 |
| `ilanlar/*` | İlanlar | 175×82 | 350×164 | 2 tiles; aspect 175/82 |
| `sosyal-dayanisma/sosyal-dayanisma` | Sosyal & Dayanışma | 361×82 | 722×164 | full-width banner (above Acil Destek) |
| `acil-destek/*` | Acil Destek | 115×82 | 230×164 | 3 tiles; aspect 115/82 |
| `11-logo` | Header brand | 288×96 | 576×192 | contain; PNG fallback |
| `acil-yardim/banner-acil` | Acil Yardım hero source | 361×132 | 722×264 | cover; source 1024×375 |
| `acil-yardim/siren` | Acil hero siren crop | 78×114 | 156×228 | cover; transparent background, PNG fallback |
| `acil-yardim/icon-247` | Acil chip 7/24 | 36×36 | 72×72 | contain; PNG fallback |
| `acil-yardim/icon-location` | Acil chip En Yakın | 36×36 | 72×72 | contain; PNG fallback |
| `acil-yardim/icon-quick` | Acil chip Hızlı Ulaşım | 36×36 | 72×72 | contain; PNG fallback |
| `acil-yardim/icon-shield` | Acil chip Güvenilir | 36×36 | 72×72 | contain; PNG fallback |
| `acil-yardim/cilingir` | Acil list Çilingir | 32×32 | 64×64 | contain; PNG fallback |
| `acil-yardim/oto-lastik` | Acil list Oto Lastik | 32×32 | 64×64 | contain; PNG fallback |
| `acil-yardim/cekici` | Acil list Çekici | 32×32 | 64×64 | contain; PNG fallback |
| `acil-yardim/aku-takviye` | Acil list Akü Takviye | 32×32 | 64×64 | contain; PNG fallback |
| `acil-yardim/tesisatci` | Acil list Tesisatçı | 32×32 | 64×64 | contain; PNG fallback |
| `acil-yardim/sigorta` | Acil list Sigorta | 32×32 | 64×64 | contain; PNG fallback |
| `acil-yardim/acil-durum-hatti` | Acil list Acil Durum Hattı | 32×32 | 64×64 | contain; PNG fallback |
| `hizmetler/banner` | Hizmetler banner | 353×129 | 706×258 | cover; 361 frame with 2px color + 2px white |
| `hizmetler/one-cikan-*` | Öne Çıkan cards | 107×76 | 214×152 | cover; 115 card frame |
| `hizmetler/saglik` and category icons | Kategori tiles | 58×58 | 116×116 | contain; PNG fallback; outer white knocked out |
| `hizmetler/diger-hizmetler` | Diğer Hizmetler | 58×58 | 116×116 | contain; PNG fallback; outer white knocked out |

Content width reference: `--content: 361px` (phone canvas 393 with 16px side padding).
