# PROJECT STATUS – Fix & Drive Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Fix & Drive Oy (brand: Fix & Drive Autokorjaamo Kyllönen), Kontioniemi |
| Original website | https://www.fixdrive.fi/ (Google Sites, one page) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | `samijturunen01/fix-and-drive-demo` |
| Live demo | https://samijturunen01.github.io/fix-and-drive-demo/ |
| Starter | Hades Design Technical Starter v2.6.0 (`package.json` → `hadesStarter`), initialised 2026-12-19 |

## Project-specific requirements and user instructions

- "Read C:\VERKKOSIVUT\Prompt.md and follow its instructions. Target website: Fix&Drive Oy. Build the Apollo package." (19.12.2026)
- **Windows note:** the folder name contains `&`, which breaks npm's `.cmd` shims (`tsc`, `eslint`, `playwright` …). Run npm scripts with bash as the script shell:
  `export npm_config_script_shell="C:/Program Files/Git/bin/bash.exe"` (Git Bash) or `$env:npm_config_script_shell = 'C:\Program Files\Git\bin\bash.exe'` (PowerShell). CI on Linux is unaffected.

## Conversion strategy

Primary goal: booking contact by **phone/text 040 567 6802**; equal secondary path: the
ajanvaraus- ja tarjouspyyntö form (demo). Differentiators: evenings Mon–Fri 16–21 and weekends,
published prices (60 €/h, oil 82–107 €, tyre change 30 €), pick-up service, inspection service,
5,0 Google rating. Details: docs/CONVERSION_STRATEGY.md, docs/CONVERSION_MEASUREMENT.md.

## Brand kit

- **Logo colours** (exact pixels of `source-assets/brand/logo-original.png`, 950 × 264, from fixdrive.fi; `npm run brand:colors` dominant clusters #FFFFFF, #241F20, #E41B24): outline black **#231F20**, bar red **#E91B24** with a gradient to **#870B0E** at the bottom, script red **#EE1C25**, white **#FFFFFF**, shading grey #B1B0B0.
- **Colour tokens** (`src/styles/index.css` @theme): `red` #E91B24 (logo bar), `red-script` #EE1C25 (logo script), `red-deep` #870B0E (logo gradient end – red text on light, 9:1), `red-glow` #FF5A4F (derived: red text on dark, 5.3:1 on ink), `ink` #231F20 (logo black), `ink-2` #2D2829 / `ink-3` #3B3536 (derived dark surfaces), `ink-soft` #564F50 (derived secondary text, 7.2:1), `steel` #B1B0B0 (logo shading), `paper` #F6F3F2 / `paper-2` #ECE7E5 (white tinted toward the logo's warm black/red). The logo is designed for a light background → light base, black sections for contrast (hero, evening section, CTA, footer). Brand in the wild: the workshop's two **red Launch lifts** and red tool cabinets match the logo red – the hero photo carries the palette.
- **Fonts:** Archivo Variable (OFL, @fontsource-variable/archivo, wdth + italic axes). Display = italic, weight 820, width 108 % → echoes the heavy, slightly wide, slanted grotesque of "FIX & DRIVE" and the italic "AUTOKORJAAMO". Body = Archivo regular. The script "Kyllönen" stays only in the logo.
- **Motifs:** (1) the **roofline of the logo car** (bumper, hood, mirror, windscreen, roof, boot), traced from the logo's own silhouette (`src/components/Roofline.tsx`): hero moment line, faint section backgrounds, the band bottom edge (car silhouette cut into the band), 404. (2) The **slanted red AUTOKORJAAMO bar** with its gradient and black outline → `.tag` eyebrows, slanted button faces, slanted list bullets, active nav underline.
- **Brand in the wild:** logo on white in flyers and the Facebook cover; red lifts, red tool cabinets, white walls in the hall; flyers mix red headings with black text.
- **Voice:** relaxed, practical, "me" (company speaks as we), customers addressed with *sinä* in flyers ("Soita ja varaa aika", "parantaa sinun ajoturvallisuuttasi") and *te* on the website ("Teitä auttamassa"). Slogans kept: "Huollot ja korjaukset ammattitaidolla 60 €/h" (H1), "ammattitaidolla ja joustavasti", "Toimintamme ajoittuu iltoihin sekä viikonloppuihin", "Teitä auttamassa Vellu, Viljami & Maiju", "Kun talvi yllättää – hyvät renkaat eivät!", "Soita tai laita viesti", "Tervetuloa asioimaan paikalliseen autokorjaamoon!".

## Creative direction – "Iltavuoro" (the evening shift)

The workshop opens when the day job ends: lights on in the hall, red lifts, black and red like the
logo. Light paper base, black "after hours" sections, italic heavy headings, slanted red tags.

- **Hero composition**
  - Material inventory: 1 authentic workshop photo (1928 × 2048, sharp, Vellu under a car between two red lifts – the company's strongest proof), 2 authentic tyre photos (1536 × 2048), the rest flyers; Google has no business photos.
  - Material in the hero: yes – the workshop photo is sharp, authentic and shows exactly what the customer buys.
  - Strongest material: one showpiece photo (no volume of finished work exists).
  - Candidates: (A) text over a full-bleed photo; (B) text left, portrait photo right; (C) typography-/logo-led hero with the photo in the next section.
  - Chosen: **A, text over the full-bleed workshop photo**, enlarged 2× with Real-ESRGAN (passed the 100 % checks, see ASSET_PROVENANCE). Phones use a portrait crop of the same photo in the top part, text below on ink. B lost: the photo would shrink to a narrow column and lose the red lifts that carry the brand colour. C lost: a clearly strong authentic photo exists, so leaving it out of the first screen would waste the best trust signal.
- **Subpage bands:** Huolto ja korjaus (Pexels oil change, labelled in alt), Renkaat (Pexels wheel change). **Fallback brand bands** (ink + red roofline + car-silhouette edge) on **Hinnasto** (a utility-type price page where the figures are the content) and **Korjaamo** (the only authentic workshop photo is the home hero and may not repeat in a band; it is shown large in the page content instead). Contact, privacy and 404 use compact headers.
- **Signature hero moment "Iltavuoro alkaa"** (`src/styles/index.css`, `Hero.tsx`, html.intro only, ≈1.5 s): the hall starts dark, the fluorescent tubes flicker on (overlay 0.86 → 0.3 → 0.78 → 0.18 → 0.6 → 0 in ~0.55 s), then the logo car's roofline draws itself in red above the tag (0.5–1.45 s). Decorative layers only; H1, text, CTAs and navigation are in place from the first paint. Reduced motion: final state at once. Not replayed on internal navigation.
- **Custom interactions:** service selector with hover preview (mouse only, 100 ms intent) and equal-height panels; slanted red image wipes on scroll; live service status.

## Pages

Etusivu `/` · Huolto ja korjaus `/huolto-ja-korjaus` · Renkaat `/renkaat` · Hinnasto `/hinnasto` ·
Korjaamo `/korjaamo` · Yhteystiedot `/yhteystiedot` (form first) · Tietosuojaseloste · 404.

## Current phase

Phase 14 – Handover (deployed and verified live 19.12.2026).

## Completed

- Research (website, PRH, Google Business Profile with all 5 reviews, Facebook posts 2024–2026 + 28 photos, Instagram bio, newspaper lede) → docs/CONTENT_SOURCES.md
- Logo traced to SVG per colour layer (incl. bar gradient); favicon (car front) and share image
- Photo pipeline: workshop photo enlarged 2× + plate area blurred; tyre photo; 7 Pexels photos; 3 tyre brand logos (Commons, one colour)
- All pages, layout, sticky phone call bar, form (demo), live status (+ unit tests), FAQ structured data
- Customer tests `tests/site/fixdrive.spec.ts`: hero first screen at 4 sizes, roofline not clipped at 7 sizes, selector equal height + hover preview + keyboard, contact form first + preselect + demo sends nothing, map click-to-load coordinates, live status, word breaks at 6 widths on every page, no links to the old domain
- docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (.md + .pdf, visually inspected, 4 pages)

## Remaining

- Customer confirmations (see CONTENT_SOURCES "Conflicts"): weekend hours (round the clock vs. from 7), oil change filter, lights offer, tyre brands, holiday hours, form retention period.
- Production: Apps Script + Turnstile, domain, analytics decision, refresh Google reviews.

## Design decisions

- Phone is the primary CTA everywhere; the form is the second button, and on phones both sit in the sticky call bar.
- Prices are shown as text in three places (home oil table, service pages, Hinnasto) – the company already publishes prices, so transparency is its strength.
- Seasonal tyre flyers are not reproduced (they change often); the site points to Facebook/Instagram where the company posts them.
- Brand icons (Facebook/Instagram) are text links: Lucide no longer ships brand icons and logos are not redrawn.

## Known issues

- None open. Folder name `&` requires the bash script shell locally (see above).

## Asset permissions

Company logo and photos: covered by the user's authorisation. Stock: Pexels licence. Brand logos:
Wikimedia Commons public domain, used for identification only. Details: docs/ASSET_PROVENANCE.md.

## Testing status (19.12.2026)

`npm run lint`, `typecheck`, `test` (unit, 178 passed), `build`, `check` (0 errors, 0 warnings),
`check:secrets`, `test:e2e` (140 passed, 23 skipped by design) – all green locally.

## Deployment status

Deployed 19.12.2026 with GitHub Actions (Pages source: GitHub Actions, repository variable `DEPLOY_ENABLED=true`; workflow run 50475882295: build + tests + verify:deploy + deploy all green). Live check: all 7 pages return 200, unknown URLs return the branded 404, `noindex, nofollow` present, no console errors at 1440 and 390 px, menu navigation opens pages at the top, form preselect and demo message work, no horizontal overflow.

## Next recommended action

Present the demo and the PDF report to the customer; collect the confirmations listed under "Remaining".
