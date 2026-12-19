/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Authentic photos first (source-assets/original, from fixdrive.fi and the company's Facebook page),
 * licensed Pexels photos as the documented fallback (source-assets/stock, git-ignored; every one is
 * labelled "Kuvituskuva" on the site). Sources: docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md.
 * crop = [left, top, width, height] in source pixels.
 */
const HERO = 'source-assets/original/site/korjaamo-nostin.jpg' // 3856 × 4096, enlarged 2× (Real-ESRGAN)
const TYRE = 'source-assets/original/facebook/rengas-235-60r18.jpg' // 1536 × 2048

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 80,
  images: {
    // Home hero (the page's priority image): landscape crop for tablets and desktops …
    hero: { file: HERO, widths: [960, 1280, 1600, 1920, 2400, 2880], crop: [0, 520, 3856, 2860] },
    // … and a portrait crop of the same photo for phones (the lifts, the car and Vellu).
    'hero-phone': { file: HERO, widths: [480, 640, 800, 1000], crop: [380, 260, 3100, 3500], quality: 72 },
    // Korjaamo page: the same authentic photo as a tall content image (not a band).
    'korjaamo-nostin': { file: HERO, widths: [480, 720, 960, 1280], crop: [0, 0, 3856, 4096] },
    // Renkaat page and service selector: the company's own tyre photo.
    'rengas-kylki': { file: TYRE, widths: [480, 720, 960, 1200] },
    'rengas-kylki-vaaka': { file: TYRE, widths: [480, 720, 960, 1280], crop: [0, 620, 1536, 1000] },

    // Subpage bands (illustrative Pexels photos, one per page).
    'band-huolto': { file: 'source-assets/stock/stock-oljynvaihto.jpg', widths: [960, 1280, 1600, 1920, 2400], crop: [0, 260, 2600, 1300] },
    'band-huolto-phone': { file: 'source-assets/stock/stock-oljynvaihto.jpg', widths: [480, 720, 960], crop: [1050, 0, 1400, 1733] },
    'band-renkaat': { file: 'source-assets/stock/stock-rengastyo.jpg', widths: [960, 1280, 1600, 1920, 2400], crop: [0, 420, 2600, 1300] },
    'band-renkaat-phone': { file: 'source-assets/stock/stock-rengastyo.jpg', widths: [480, 720, 960], crop: [700, 0, 1700, 2041] },

    // Service selector photos (illustrative Pexels photos).
    'svc-alusta': { file: 'source-assets/stock/stock-alusta.jpg', widths: [480, 720, 960, 1280], crop: [0, 0, 2600, 1733] },
    'svc-jarrut': { file: 'source-assets/stock/stock-jarrut.jpg', widths: [480, 720, 960, 1280] },
    'svc-jakohihna': { file: 'source-assets/stock/stock-jakohihna.jpg', widths: [480, 720, 960, 1280] },
    'svc-diagnostiikka': { file: 'source-assets/stock/stock-diagnostiikka.jpg', widths: [480, 720, 960, 1280] },
    'svc-oljynvaihto': { file: 'source-assets/stock/stock-oljynvaihto.jpg', widths: [480, 720, 960, 1280], crop: [500, 0, 2100, 1400] },
    'svc-valot': { file: 'source-assets/stock/stock-yovalot.jpg', widths: [480, 720, 960, 1280], quality: 84 },
  },
}
