# Asset provenance – Fix & Drive Oy

The user has confirmed permission to use and publish the company's logo, branding and authorised
company photographs for this demo (Master Prompt §8). Checked 19.12.2026.

## Company assets

| Local file | Source | Platform | Description | Usage | Rights |
|---|---|---|---|---|---|
| `source-assets/brand/logo-original.png` (950 × 264) | fixdrive.fi header image (Google Sites `lh7-us.googleusercontent.com/sitesv-images-rt/…`) | Company website | Original logo | Colour measurement, tracing reference | Company logo – authorised |
| `public/brand/logo.svg` | Traced from the file above (potrace per colour layer: black, red bar with its gradient, red script, white body) | – | Authentic logo as clean SVG, colours #231F20, #E91B24→#870B0E, #EE1C25, #FFFFFF | Header, footer | Company logo – authorised |
| `public/favicon.svg`, `public/og.jpg` | Generated with `npm run brand:assets` from the logo (favicon: the car's front) and the workshop photo | – | Favicon, share image | Site metadata | Company assets – authorised |
| `source-assets/original/site/korjaamo-nostin.jpg` (3856 × 4096) | fixdrive.fi front-page photo (original 1928 × 2048) | Company website | Vellu under a Dacia Duster on a Launch lift in the workshop | Home hero (`hero`, `hero-phone`), Korjaamo page (`korjaamo-nostin`), share image | Company photo – authorised. **Enlarged 2× with Real-ESRGAN (realesrgan-x4plus), no content changes**, original 1928 × 2048. Checked at 100 %: lettering (DUSTER, LAUNCH) sharp and correct; the dealer plate frame's tiny text warped → blurred together with the plate area; face (back of head) natural; floor texture fine. Plate area blurred on the enlarged image. |
| `source-assets/original/facebook/rengas-235-60r18.jpg` (1536 × 2048) | Facebook post 23.6.2025 (photo page https://www.facebook.com/photo/?fbid=122170039490545619) | Company Facebook page | Sidewall of a tyre set the workshop sold (235/60 ZR18 107W) | Renkaat page, service selector (`rengas-kylki`, `rengas-kylki-vaaka`) | Company photo – authorised. No personal data. |

Raw Facebook photos (28, mostly flyers) are in the git-ignored `source-assets/facebook-raw/`
(`photos.json` lists every source post). Flyers are not used as images; their facts are in
docs/CONTENT_SOURCES.md. The Fixus gift card photo (Easter raffle 2025) is not used.

## Illustrative stock photos (Pexels licence – https://www.pexels.com/license/ – free commercial use, no attribution required)

Every one is labelled "Kuvituskuva" on the site (or "(kuvituskuva)" in a band's alt text).

| Local file (git-ignored `source-assets/stock/`) | Pexels URL | Subject | Used as |
|---|---|---|---|
| `stock-oljynvaihto.jpg` | https://www.pexels.com/photo/13065690/ | Oil being poured into an engine | `band-huolto`, `svc-oljynvaihto` |
| `stock-rengastyo.jpg` | https://www.pexels.com/photo/17600886/ | Mechanic changing a wheel | `band-renkaat` |
| `stock-alusta.jpg` | https://www.pexels.com/photo/4489749/ | Mechanic working under a lifted car | `svc-alusta` |
| `stock-jarrut.jpg` | https://www.pexels.com/photo/30470930/ | Gloved hand on a brake disc | `svc-jarrut` |
| `stock-jakohihna.jpg` | https://www.pexels.com/photo/5121549/ | Timing belt close-up | `svc-jakohihna` |
| `stock-diagnostiikka.jpg` | https://www.pexels.com/photo/4116193/ | Diagnostic tablet in a car | `svc-diagnostiikka` |
| `stock-yovalot.jpg` | https://www.pexels.com/photo/10560918/ | Car headlights on a snowy road at night | `svc-valot` |

## Third-party brand logos (identification of brands the company sells)

Shown on the Renkaat page under "Myymme muun muassa" (connection: the company's own flyers list
these brands in its tyre sales). One colour (#231F20), names kept as `alt` text.

| Local file | Source | Licence | Edits |
|---|---|---|---|
| `public/brands/hankook.svg` | https://commons.wikimedia.org/wiki/File:Hankook_Tire_logo.svg | Public domain (Commons) | Tagline "driving emotion" removed, recoloured to one colour, comments/ids removed |
| `public/brands/kumho.svg` | https://commons.wikimedia.org/wiki/File:Kumho_Tire_logo_(2023).svg | Public domain (Commons) | Style block replaced by one fill colour |
| `public/brands/triangle.svg` | https://commons.wikimedia.org/wiki/File:Triangle_Tire_logo.svg | Public domain (Commons) | Recoloured to one colour, comments/ids removed |

All three SVGs checked: no scripts, no external references. Originals in `source-assets/brands/`.
