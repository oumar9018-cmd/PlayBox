# Technical Architecture

## Suggested stack
Frontend: React + TypeScript + Vite; Telegram Mini Apps SDK.
Prototype hosting: GitHub Pages (static frontend only).
Backend: Supabase/Postgres + Edge Functions or equivalent managed backend.
Game hosting V1: developer-hosted HTTPS URLs only.
Later: mirror selected approved games to object storage/CDN after budget and security review.

## Flow
Telegram Mini App → PlayBox frontend → trusted API → database.
Game player → isolated iframe → third-party game origin.
Optional event bridge → strict allowlisted event endpoint.

## Authentication
Frontend sends Telegram initData to backend. Backend validates Telegram signature using bot token and documented algorithm. Never trust a raw Telegram ID from client. Never expose bot token or service-role key in frontend.

## Hosting reality
GitHub Pages is not a backend, database, file upload service or guaranteed high-traffic CDN. Free tiers have quotas and may change. Monitor usage, backup data and plan migration.

## Environments
Separate local, preview/staging and production configuration/secrets. Never test destructive migrations on production.
