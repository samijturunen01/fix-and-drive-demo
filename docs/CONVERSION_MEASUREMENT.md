# Conversion measurement – Fix & Drive Oy

No analytics, pixels or tracking cookies are active in the demo. The site calls `track()` (a safe
no-op in demo builds) at the points below, so an approved, consent-based tool (GA4 or a
privacy-friendly alternative) can be connected in production without code changes. No personal
data is ever sent in event parameters (the starter sanitises them).

## Primary conversion metric

**Booking contacts** = `phone_click` + `form_submit_success` (production form only), reported per
week and per season. A click is a micro-conversion, not a booking: confirm real bookings with the
company (e.g. "how many calls/messages came via the website" in a monthly check-in).

## Events in the code

| Event | Where | Parameters |
|---|---|---|
| `phone_click` | Every phone link (header, hero, call bar, bands, CTA sections, form, contact page) | `location` |
| `email_click` | Email links | `location` |
| `cta_click` | Internal CTAs ("Jätä ajanvarauspyyntö", "Kysy aikaa", "Koko hinnasto" …) | `location`, `label` |
| `service_interest` | Service selector selection on the home page | `service`, `location` |
| `form_start` / `form_validation_error` / `form_submit_success` | Inquiry form | form id |
| `directions_click` | Directions links (footer, map) | `location` |
| `map_load` | Click-to-load map | – |
| `page_view` | Every page (production with consent) | path |

## Secondary engagement metrics

Price list views, tyre page views in March–May and September–November, selector use, map loads,
directions clicks, Facebook/Instagram link clicks.

## Implementation requirements (production)

1. Customer approval of an analytics tool and a consent banner (only if a tool that needs consent is chosen).
2. `ANALYTICS_ID` as a GitHub repository variable; `integrations.analytics.selected` in `site.config.ts` (Zeus add-on) or a privacy-friendly cookieless tool.
3. Google Apps Script + Cloudflare Turnstile for the form (`form_submit_success` only fires after real delivery).

## Baseline

No baseline exists: the current site has no analytics visible to us, and no lab speed baseline was
measured for the demo (Master Prompt §15). Suggested baseline: ask the company how many calls and
messages per week come in now, and from which channel.

## Future optimisation (after real data)

- Hero headline variants (slogan + price vs. evening hours first).
- CTA wording "Jätä ajanvarauspyyntö" vs. "Kysy aikaa".
- Form length: is "Auton tuonti" helpful or friction?
- Tyre season landing content and Facebook offer links.
- Share of mobile calls vs. form requests outside service hours.
