# WellMindAI roadmap

## Active request
- [ ] Add a two-minute chat trial and a ₹99 continuation offer with privacy-conscious repeat-use controls.
- [ ] Redesign the chat experience around Ava/Yaro selection and a polished conversation view.
- [ ] Disable automatic session recording and implement the confirmed smart auto-scroll behavior.
- [ ] Complete a DPDP privacy + DPIIT recognition review and direct-to-consumer privacy/security gap assessment; do not claim HIPAA certification.
- [ ] Fix audit-log insert access and the selected partner-session/medicine rules after database migration access is enabled.

## Active security request
- [x] Apply 47 selected application/server fixes and focused access/pricing tests; leave all unselected findings untouched.
- [ ] Apply the 9 remaining database-backed application fixes and 11 selected database-policy fixes; migration access is blocked by project approval preference.

## Done
- [x] MindCore-3B (HF Space `MrBajaj/mindcore-3b-api`) as primary clinical model
  - [x] Server-side Gradio call from `ai-counselor` with `HF_TOKEN` (verified live)
  - [x] Language auto-detect + same-language reply lock (chat, voice, video all route here)
  - [x] C-SSRS SOS badge + MindCore clinical disclaimer in chat & voice UI
- [x] OG + Twitter card meta with real 1200×630 `og-preview.png`
- [x] PostHog analytics: connector linked, auto pageviews, person profiles always, funnel + page-duration events
- [x] Sign-in + subscription gating on chat/audio/video routes; edge functions reject unauthenticated callers
- [x] Custom in-app NPS prompt removed → PostHog-native survey trigger (`PostHogNps` + `nps_survey_opportunity`)
- [x] Search discoverability: consolidated Organization/WebSite/SoftwareApplication JSON-LD (verified inputs only),
      canonical/sitemap/robots normalized to https://wellmindai.in (non-www), OAI-SearchBot allowed, sitemap line fixed

## Queued
- [ ] Responsive UI overhaul (per uploaded spec) — deferred
- [ ] Partner network booking flow: emails/calendar, branded payment QR polish
- [ ] Video therapy: re-test Tavus flow after provider credit top-up (code restored, credits exhausted at last check)
- [ ] Automated tests: access gating, plan limits, NPS trigger cadence
- [ ] Per-page social previews need SSR (offer TanStack Start migration)

## Blocked (waiting on user)
- [ ] Apply the selected database access-rule fixes, including audit logs, partner sessions, and medication visibility — migration tool is disabled by the project approval preference; no database changes were applied.
- [ ] Deploy the OAuth-protected MCP function manually, then republish so the advertised server uses the protected revision.
- [ ] PostHog NPS survey must be created in the PostHog dashboard (event: `nps_survey_opportunity`)
- [ ] Verified company social profile URLs for Organization `sameAs` (Knowledge Panel)
- [ ] Google/Bing manual steps: Search Console sitemap submit, Bing Webmaster Tools
