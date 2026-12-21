# Portfolio evidence and open questions

The résumé uses the confirmed city and email. Keep telephone numbers off public pages and documents.

## The SCI Club

- The application scaffold, onboarding and peer filters are recorded on September 11, 2026 (8f6c9748, 550b85dd, d891af8e). The September 17 handoff (ac70062c) already describes the web app as live. This is an upper bound on launch, not an exact launch date. Several people contributed.
- [Apple’s release metadata](https://itunes.apple.com/lookup?country=us&id=6825594961) dates iOS to November 5, 2026. [Google Play](https://play.google.com/store/apps/details?id=com.thesciclub.app) lists December 8, 2026 as the release date.
- [Chat permissions](https://github.com/Alfredx48/TheSciClub/commit/9e2be9af) documents equivalent visibility for 19 test users across 31 tables and functions. [Event queries](https://github.com/Alfredx48/TheSciClub/commit/951239b9) documents the December 3 test measurement of 364 ms before and 47 ms after. Neither figure measures production adoption or end-to-end screen speed.
- Both display settings screenshots use a fictional account on the test site, hidden from peer browsing. The message example is fictional.

## Mardini’s Deli Cafe

- Database migrations date to January 2023. The project handoff records the kitchen screen as live September 27, 2026, before the current repository's October 17 initial commit. The kitchen screen and later Android wrapper are separate milestones.
- The Stripe timeout and webhook handling change (1d63e6f) and the polling interval change (81fcfbd) document implementation details. The latter is a timer setting, not a measured delivery guarantee.
- The kitchen image is the unmodified local React client from df146bd with fictional API responses for three tickets. No backend or production data was used.

## Portfolio scope

- Target roles include frontend, backend and full-stack engineering. Junior level, seeking a first engineering role. AI-assisted project work is separate from employment.
- Approved wording: “100+ members”. Verified against Stats → Overview → current members on December 20, 2026. This is membership, not monthly active users.
- Exact first public web launch and first paid order dates are unverified and omitted.
