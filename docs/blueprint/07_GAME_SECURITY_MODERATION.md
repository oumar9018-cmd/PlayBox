# Game Submission, Security and Moderation

## V1 rules
Only HTTPS URLs to games the developer owns or is authorized to distribute. Manual admin approval required. Do not accept ZIP uploads in V1.

## Isolation
Use a dedicated player origin separate from the PlayBox app origin if possible. Embed games in sandboxed iframes with minimum permissions. Do not grant top navigation, popups, downloads, camera, microphone, geolocation or clipboard by default. Avoid allow-same-origin for untrusted content unless a strong isolation design justifies it.

Use restrictive referrer policy, CSP and Permissions Policy. Never expose app cookies, local storage, auth tokens or privileged APIs to game frames. Validate postMessage origin and schema. Block localhost/private IPs and unsafe redirects at validation boundaries; protect against SSRF. Do not proxy arbitrary submitted URLs.

## Review checklist
HTTPS works; no suspicious redirects/downloads; no credential harvesting; no malware/exploit behavior; rights declaration; accurate content rating; mobile layout; clear controls/return path; no prohibited gambling; privacy disclosure if data is collected.

## Moderation
Reports queue for human review. Suspend a game promptly when credible serious risk exists. Keep a minimal audit trail. Provide reason and appeal/contact path where appropriate.

## Child safety
Minimize personal data. No public direct messaging in V1. Avoid behavioral advertising. Provide reporting/moderation and obtain privacy/legal review before launch in target markets.
