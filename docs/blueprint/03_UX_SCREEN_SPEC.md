# UX Screen Specification

Design mobile-first for 360–430 px. Telegram safe areas. Bottom nav: Home, Explore, Challenges, Developers, Profile.

## Home
Header/PlayBox wordmark; featured game hero; Popular Today; category chips; New Games grid; Continue Playing when history exists.

## Explore
Search, category filters, sort (Popular/New/Recently Updated), responsive game grid, empty state.

## Game Detail
Large thumbnail; title; developer; description; category; orientation; controls; content rating; Play; Favorite; Report.

## Player
Dedicated player canvas; top bar with Back/title/report; iframe; loading, timeout, unsupported and network-error states. Always provide a clear return path.

## Challenges
Free non-cash daily/weekly challenges in V1. Show game, rules, dates, scoring method and leaderboard. Mark scores verified/unverified. Never show a prize unless funded and approved.

## Developer Center
Submission form, submission statuses, game stats, integration guide.

## Submit Game
Title, description, category, HTTPS URL, thumbnail, orientation, controls, content rating, developer display name, rights declaration, privacy URL if relevant.

## Profile
Telegram display name/avatar when available, favorites, recent games, challenge history, settings and report/support links. Never expose Telegram numeric ID.

## Admin
Submission queue, reports, game status, feature scheduler and audit log. Authorization must be enforced server-side.
