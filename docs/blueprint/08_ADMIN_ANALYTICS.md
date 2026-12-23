# Admin and Analytics

## Roles
Owner (all); Moderator (submissions/reports, no secrets/billing); Analyst (read-only aggregates). Enforce roles on backend.

## Admin views
Pending submissions, report queue, isolated game preview, approve/request changes/reject with reason, suspend/reinstate, featured scheduler and audit log.

## Metric definitions
Impression = game card visibly rendered, deduplicated per session.
Launch = Play clicked and player frame loaded.
Unique player = authenticated unique user in defined time window; label anonymous separately.
Session duration = start-to-end, capped and filtered for idle/background time.
7-day return = cohort users returning within 7 days.

Do not call page loads active users. Filter bots/reloads. Show date ranges and definitions. Do not expose individual player identities to developers.

## Developer dashboard
Submission status, impressions, launches, unique players (with definition), median session duration only with sufficient sample size, traffic sources and last 7/30 days.
