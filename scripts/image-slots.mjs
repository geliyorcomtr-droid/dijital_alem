/**
 * Display-size map for Ana Sayfa image slots (1× CSS/HTML px).
 * 2× exports are width*2 × height*2.
 * Source: styles.css aspect-ratio / fixed heights + index.html width/height.
 */
export const WEBP_QUALITY = 82;
export const JPG_QUALITY = 82;

/** @typedef {{ w: number, h: number, fit?: 'cover'|'contain', fallback?: 'jpg'|'png', position?: string, scale2x?: boolean }} Slot */

/** @type {Record<string, Slot>} */
export const SLOTS = {
  // Hero carousel — CSS .hero 361×132
  'banner-akilli-oneri': { w: 361, h: 132, fit: 'cover' },
  'banner-cilingir': { w: 361, h: 132, fit: 'cover' },
  'banner-temizlik': { w: 361, h: 132, fit: 'cover' },
  'banner-ev-yasam': { w: 361, h: 132, fit: 'cover' },

  // Hizmetler — aspect 76/100
  'hizli-erisim/saglik': { w: 76, h: 100, fit: 'cover' },
  'hizli-erisim/ev-yasam': { w: 76, h: 100, fit: 'cover' },
  'hizli-erisim/egitim-kurslar': { w: 76, h: 100, fit: 'cover' },
  'hizli-erisim/cilingir': { w: 76, h: 100, fit: 'cover' },
  'hizli-erisim/temizlik': { w: 76, h: 100, fit: 'cover' },

  // Etkinlikler — aspect 85/110
  'yakin-hizmetler/tiyatro': { w: 85, h: 110, fit: 'cover' },
  'yakin-hizmetler/konser': { w: 85, h: 110, fit: 'cover' },
  'yakin-hizmetler/cocuk-etkinligi': { w: 85, h: 110, fit: 'cover' },
  'yakin-hizmetler/festival': { w: 85, h: 110, fit: 'cover' },

  // Full-width banners — aspect 361/82
  'sehrimden/sehrimden-haberler': { w: 361, h: 82, fit: 'cover' },
  'sosyal-dayanisma/sosyal-dayanisma': { w: 361, h: 82, fit: 'cover' },

  // Yeme & İçme — 2 tiles in 361px: (361 - 8) / 2 ≈ 176.5 ≈ 177; asset 177×82
  'yeme-icme/konaklama': { w: 177, h: 82, fit: 'cover' },
  'yeme-icme/yeme-icme': { w: 177, h: 82, fit: 'cover' },

  // Fırsat — aspect 115/82
  'firsat/geliyor-tr': { w: 115, h: 82, fit: 'cover' },
  'firsat/egitim': { w: 115, h: 82, fit: 'cover' },
  'firsat/aksaray-kesfet': { w: 115, h: 82, fit: 'cover' },

  // Keşfet — 115×130 fixed
  'kesfet/sehrin-populer-noktalari': { w: 115, h: 130, fit: 'cover' },
  'kesfet/tarihi-mekanlar': { w: 115, h: 130, fit: 'cover' },
  'kesfet/gezilecek-yerler': { w: 115, h: 130, fit: 'cover' },

  // İlanlar — aspect 175/82
  'ilanlar/ilanlar': { w: 175, h: 82, fit: 'cover' },
  'ilanlar/is-kariyer': { w: 175, h: 82, fit: 'cover' },

  // Acil Destek — aspect 115/82 (same 3-up as Fırsat)
  'acil-destek/112': { w: 115, h: 82, fit: 'cover' },
  'acil-destek/nobetci-eczane': { w: 115, h: 82, fit: 'cover' },
  'acil-destek/acil-hizmetler': { w: 115, h: 82, fit: 'cover' },

  // Brand logo — HTML 288×96 (CSS height 48, contain); no 2× upscale (single webp+png in HTML)
  '11-logo': { w: 288, h: 96, fit: 'contain', fallback: 'png', scale2x: false },

  // Acil Yardım — hero 361×132 (banner 1024×375); siren crop; feature chips 36×36 contain
  'acil-yardim/banner-acil': { w: 361, h: 132, fit: 'cover' },
  'acil-yardim/siren': { w: 78, h: 114, fit: 'cover', fallback: 'png' },
  'acil-yardim/icon-247': { w: 36, h: 36, fit: 'contain', fallback: 'png' },
  'acil-yardim/icon-location': { w: 36, h: 36, fit: 'contain', fallback: 'png' },
  'acil-yardim/icon-quick': { w: 36, h: 36, fit: 'contain', fallback: 'png' },
  'acil-yardim/icon-shield': { w: 36, h: 36, fit: 'contain', fallback: 'png' },
  'acil-yardim/cilingir': { w: 32, h: 32, fit: 'contain', fallback: 'png' },
  'acil-yardim/oto-lastik': { w: 32, h: 32, fit: 'contain', fallback: 'png' },
  'acil-yardim/cekici': { w: 32, h: 32, fit: 'contain', fallback: 'png' },
  'acil-yardim/aku-takviye': { w: 32, h: 32, fit: 'contain', fallback: 'png' },
  'acil-yardim/tesisatci': { w: 32, h: 32, fit: 'contain', fallback: 'png' },
  'acil-yardim/sigorta': { w: 32, h: 32, fit: 'contain', fallback: 'png' },
  'acil-yardim/acil-durum-hatti': { w: 32, h: 32, fit: 'contain', fallback: 'png' },

  // Hizmetler — banner inner 353×129 (361 frame, 2px color + 2px white each side)
  'hizmetler/banner': { w: 353, h: 129, fit: 'cover' },
  'hizmetler/one-cikan-dis': { w: 107, h: 76, fit: 'cover' },
  'hizmetler/one-cikan-oto': { w: 107, h: 76, fit: 'cover' },
  'hizmetler/one-cikan-veteriner': { w: 107, h: 76, fit: 'cover' },
  'hizmetler/saglik': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/ev-yasam': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/egitim': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/cilingir': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/temizlik': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/oto': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/evcil-hayvan': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/tamir-bakim': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/is-kariyer': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/yeme-icme': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/guzellik': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/spor-fitness': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/teknik-servis': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/organizasyon': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
  'hizmetler/diger-hizmetler': { w: 58, h: 58, fit: 'contain', fallback: 'png' },
};
