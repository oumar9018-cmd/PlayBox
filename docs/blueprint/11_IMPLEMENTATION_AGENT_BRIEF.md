# Implementation Agent Brief — PlayBox

You are implementing PlayBox from this blueprint. Treat the numbered documents as product source of truth.

## Before coding
Read every document. Return:
1. Product understanding.
2. Screen inventory and user journeys.
3. Proposed stack and trade-offs.
4. Security threat model.
5. Milestones and file structure.

## Build rules
- Start with Phase 0 clickable mobile-first prototype using clearly labeled mock data.
- Premium, friendly, polished UI; no casino styling, dark/gold styling, clutter or generic dashboard template.
- Implement all primary screens and loading/empty/error/success states.
- Do not add features or change business model silently.
- Keep secrets out of frontend; validate Telegram initData server-side.
- Treat submitted games as untrusted; isolate iframe on separate origin with minimum sandbox permissions.
- No cash prizes, paid entry, betting or unverified cash-score competitions.
- Do not claim free tiers are unlimited.
- Add tests for auth, authorization, moderation, iframe messaging and rate limits.
- Provide Termux/Ubuntu-friendly setup, README, .env.example, deployment guide and manual QA checklist.
- Do not claim a feature is complete without testing it.

## Deliverables
Source code, component map, database migrations, environment example, deployment instructions, tests, security notes and a working demo.
