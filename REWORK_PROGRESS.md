# DeutschLernen — 23 December 2026

## Implemented
- Reconnected the static entry point with hash navigation, guarded onboarding and placement, responsive light/dark layouts, illustrated dashboard, profile and daily goals. The dl-v2 art, local fonts, GIFs, sounds and original voice greeting are used throughout.
- Combined the existing 30 practical units with 46 independent grammar lessons across A0–C1. Seven stages, separate HABEN and SEIN conjugations and assessments, feedback, resume/review, module checks and timed 40-question finals (10 per section).
- Added 88 vocabulary cards with interval review, 22 interactive scenarios, XP, streaks, badges and exam history. Kept v2 storage and legacy import; removed the legacy destructive reset. No remote service or build step required.
- Active scripts are listed in index.html. The older controllers, lesson templates and styles are not loaded. js/assets/pack.js contains a static copy of the bundled JSON used by the app.

## Remaining
- Manual device, accessibility, offline, timer and migration checks. Browser speech depends on the installed German voice; greeting autoplay may be blocked.
- Editorial review of inherited questions and translations, expansion of advanced vocabulary and accepted answer variants. Writing uses normalized model answers, not semantic grading. Placement is an estimate, not certification.
- Checks limited to active script syntax/loading, startup and main navigation, and final-exam counts. No full test suite or visual audit.
