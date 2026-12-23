# Data Model and API Outline

## Tables
**users:** UUID, private telegram_user_id, display_name, avatar_url, status, created_at.
**developers:** id, user_id, public_name, bio, website_url, verification_status.
**games:** id, developer_id, slug, title, description, category, HTTPS game_url, thumbnail_url, orientation, controls, content_rating, status, timestamps.
**game_sessions:** id, game_id, nullable user_id, start/end, duration, source, measurement_quality.
**favorites:** user_id, game_id, created_at; unique user/game.
**challenges:** id, game_id, title, rules, start/end, scoring_type, status, optional approved prize description.
**challenge_entries:** id, challenge_id, user_id, score, verification_status, submitted_at.
**reports:** id, reporter, game, reason, details, status, created_at.
**moderation_audit:** admin, action, target, reason, timestamp.

## API outline
GET /games; GET /games/:slug; POST /auth/telegram; POST /developer/submissions; GET /developer/submissions; POST/DELETE /games/:id/favorite; POST /games/:id/session/start; POST /games/:id/session/end; POST /games/:id/report; GET /challenges; POST /challenges/:id/score; GET /developer/analytics; POST /admin/games/:id/approve|reject|suspend.

All endpoints require server-side authorization, validation, rate limits and structured errors.

## Score integrity
Browser games can lie about client scores. Use casual unverified leaderboards only, or support games with server-authoritative scoring. Never pay cash prizes based on client-reported scores.
