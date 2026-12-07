# AGENTS.md — project rules

- Canonical URLs, `og:url`, `sitemap.xml`, `robots.txt` Sitemap line and JSON-LD entity `@id`/`url`s all use `https://wellmindai.in` (non-www). Why: www and non-www both serve 200s; mixed signals split SEO/OG attribution.
- Feedback collection is PostHog-native only (`PostHogNps` fires `nps_survey_opportunity`, then shows the dashboard survey). Why: user explicitly removed the custom in-app NPS widget; do not reintroduce one.
- Organization JSON-LD contains only verified inputs (Wikidata Q141582620, official logo, founder Ratan Bajaj). Why: fabricated founding dates/social URLs harm Knowledge Panel eligibility — add `sameAs` links only when the user supplies verified profiles.
- MCP tools require verified Supabase OAuth tokens, and sign-in return targets must be canonical same-origin paths. Why: delegated access must not accept copied sessions or external redirect URLs.
- Metered Edge Functions use the shared security helpers for verified callers and server-side entitlements. Why: direct function calls must not bypass the app's sign-in and payment gates.
