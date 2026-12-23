# PlayBox — Earning, Prize and Discovery Plan

**Status:** Founder-approved direction, 23 December 2026. Planning document, not a public promise.
**Scope:** Developer prize contest, player TON rewards, long-term developer earning, game-ranking algorithm, seed audience, partner program, sequencing, and risks.

> **Honesty note on numbers.** Every figure in this plan is either (a) a founder decision, (b) a budget cap we control, or (c) an **estimate** based on typical Telegram mini-app behaviour. Estimates are labelled "(estimate)". Nothing here is a forecast or a guarantee to developers, players, or partners.

> **Note on the blueprint.** The original blueprint excluded cash prizes in V1 and advised no paid prizes before revenue. The founder has consciously overridden that for one reason: without an incentive, developers and players will not come to an empty platform. This plan therefore treats the $1,000 prize and the TON reward budget as a **capped, one-time user-acquisition cost**, not as an open-ended expense. If the caps in this plan are removed, the plan stops being safe.

---

## 1. Developer Prize Contest — $1,000 for the Top 3 Developers

### 1.1 Why we pay from our own pocket

An empty arcade attracts nobody. Developers will not submit games to a platform with no players, and players will not stay on a platform with no games. The $1,000 contest breaks that deadlock: it gives developers a concrete reason to submit their best game in the first month **and to bring their own players with them**, because winning depends on real players (see 1.4). We are buying our first developers and our first audience at the same time. That is the whole logic; the prize is marketing spend, not charity.

### 1.2 Prize split

| Place | Prize |
|---|---|
| 1st | $500 |
| 2nd | $300 |
| 3rd | $200 |
| **Total** | **$1,000** |

Paid in TON or USDT (winner's choice) to a wallet the winner provides. No bank transfer, no cash. Payment within 14 days of results being announced, after the fraud check in 1.5 is complete.

### 1.3 Requirements to enter

- The game must be **submitted and approved** through the normal review queue (HTTPS URL, rights declaration, content rating, no gambling, no malware — same checklist as every game). A rejected or unapproved game cannot win, no matter how popular.
- **One entry per developer.** A developer may submit several games, but only their single best-scoring game counts for the contest. This stops one developer from taking all three prizes.
- The game must reach a **minimum of 100 unique real players** during the contest window to be eligible (estimate: this floor is low enough for a genuine small developer, high enough that fake accounts alone cannot qualify a game cheaply).
- The game must hold an **average player rating of at least 3.5 / 5** from at least 20 ratings, so a game people click but hate cannot win on clicks alone.
- The developer must have a complete developer profile (display name, avatar, bio) and a valid payout wallet on file before results day.
- No cheating: no bots, no paid fake players, no self-playing with alternate accounts, no score manipulation. One proven case removes the developer from the contest entirely (all games), and the game is suspended pending review.

### 1.4 How winners are chosen — the contest score

Winners are **not** chosen by one number. Each eligible game gets a contest score out of 100, built from four verified signals measured over the contest window:

| Signal | Weight | Why |
|---|---|---|
| Unique real players | 35% | Reach matters most — did people actually come? |
| Total verified play time | 30% | Did people stay, or bounce in 5 seconds? |
| Returning players (played again on a later day) | 20% | The strongest sign a game is genuinely good |
| Average rating | 15% | Player satisfaction, kept small so rating brigades cannot decide |

Each signal is normalised against the best game in that signal (best = full marks), then weighted. The formula is published **before** the contest starts and does not change during it. Ties are broken by returning players, then by total play time.

### 1.5 Stopping fake players

This is where prize contests usually die, so it is designed in from day one:

- **Server-verified identity only.** Every player is a Telegram account verified server-side via initData signature. Anonymous or unverifiable sessions do not count toward any contest signal.
- **Play time is capped and idle-filtered.** A session stops counting after inactivity, and no single player can contribute more than a capped number of minutes per game per day (estimate: 60 minutes cap). Leaving a game open overnight earns nothing.
- **One device, many accounts = flagged.** Accounts sharing device/network fingerprints beyond a normal household pattern are excluded from contest signals automatically and reviewed by a human.
- **New-account discount.** Players whose Telegram account was created during the contest window still count, but a game whose players are overwhelmingly brand-new accounts with no other activity gets a manual review before any prize is paid.
- **7-day audit before payment.** Results are announced as provisional, then audited for 7 days. Prizes are paid only after the audit. This is stated in the contest rules up front, so nobody is surprised.
- **Admin decision is final** on fraud, with the reason recorded in the audit log. A developer may appeal once, with evidence.

### 1.6 Timing

- The contest runs for **the first 30 days after public launch** (not during closed testing). Developers can submit and get approved before launch day so their games are live from day one; only play during the 30-day window counts.
- Announce the contest **at least 2 weeks before launch** in developer communities, so developers have time to prepare a game. A contest nobody hears about buys nobody.
- One contest only, as planned. A second contest happens only if the first one demonstrably brought real, returning players (see Section 7 gates) **and** a sponsor or revenue covers it. We do not repeat a $1,000 spend on hope.

### 1.7 Legal care — skill contest, not gambling

- **Entry is completely free.** No entry fee, no paid boost, no purchase of any kind affects the result. The moment money can buy advantage, it starts to look like gambling.
- Winners are decided by **measured performance of their game** (players, play time, returns, rating) — a skill/effort outcome, not chance. No random draw decides any prize.
- Published rules before launch: eligibility, scoring formula, audit period, payment method and timing, fraud rules, age requirement (18+ for prize winners; a winner under 18 cannot be paid and the prize passes to the next eligible developer — this must be in the rules).
- Prize contests are regulated differently in different countries, and some regions restrict them entirely. Before announcing publicly, get a one-time legal review of the contest rules for our main target markets. This is a small fixed cost that prevents a large problem. *(This plan is not legal advice.)*

---

## 2. Player Rewards — TON Coins for Play Time and Referrals

### 2.1 The honest warning first

**Without a hard budget cap, this system will eat money.** Reward-for-time systems attract farmers who run the app all day on multiple accounts. Every rule below exists to keep the total cost fixed and predictable. The cap is not optional decoration; it is the mechanism.

### 2.2 What earns coins

Rewards are paid from a **fixed monthly pool**, split by points — not a fixed coin rate per minute. This is the key design: if 10,000 people farm, each person's share shrinks; our cost never grows.

| Action | Points (starting values, tunable) |
|---|---|
| Verified play time | 1 point per 10 minutes, capped at 12 points/day (2 hours) |
| Daily challenge completed | 5 points |
| Returning on a new day (daily streak) | 2 points |
| Referral: invited friend who plays on 2 different days | 20 points |
| Referral: that friend also invites someone who plays | 5 points (one level only, no chain) |

At month end, the pool is divided by total points. Example (estimate): pool $300, total points 100,000 → each point = $0.003 in TON. A heavy player earning 400 points gets about $1.20. Small, honest, sustainable. We must never advertise a fixed "earn $X per hour" rate — the rate depends on the pool and participation, and the rules say so.

### 2.3 Budget cap

- **Month 1 (launch): maximum $300** for player rewards, from our pocket, as part of acquisition spend.
- After month 1, the pool is funded **only from actual revenue** (ads/sponsors, Section 3): a fixed share, e.g. 20% of net ad revenue, goes into the player pool. No revenue = small or paused pool, announced honestly. We never fund rewards from hope.
- Total launch acquisition budget is therefore known in advance: **$1,000 developer contest + $300 player pool = $1,300 maximum**, plus normal running costs. That number is the ceiling, whatever happens.

### 2.4 Stopping fake referrals and farming

- A referral counts only when the invited person is a **real, verified Telegram account who plays on at least 2 different days**. Inviting yourself with a second account that never really plays earns zero.
- Play-time points use the same idle filtering and daily caps as the contest (Section 1.5). Background/idle time earns nothing.
- Accounts flagged for multi-account farming lose their points for the month; repeat offenders are removed from rewards permanently.
- Referral points are capped per month (estimate: max 1,000 points from referrals), so nobody can dominate the pool with a spam network.

### 2.5 Withdrawal

- Minimum withdrawal: **$1 worth of TON** (estimate; set near the point where network fees stay a small fraction). Below that, balance rolls to next month.
- Withdrawals processed in a weekly batch to the player's TON wallet, after the same fraud check as points.
- Balances expire after 6 months of account inactivity (stated in rules), so old unclaimed dust does not become a growing liability.

---

## 3. Developer Earning — The Permanent Mechanism

The contest is one month. Developers stay for years only if the platform earns them money every month. Four earning streams, in order of importance:

### 3.1 Ad revenue share (the main stream)

- Ads run **inside/around the game session** through a Telegram-compatible ad network (e.g. rewarded/interstitial formats common in mini apps). The developer chooses whether their game shows ads; no ads = no ad income, their choice.
- **Split: 70% to the developer, 30% to PlayBox.** Why 70/30 and not 50/50: developers can publish on large portals that already offer roughly this range (estimate: major HTML5 portals commonly pay developers 50–70% of ad revenue). A new platform asking 50% while offering a smaller audience gives developers no reason to come. 70% is our competitive weapon while we are small; it can be revisited only for *new* terms with notice, never retroactively.
- Honest scale (estimate): mini-app ad revenue is roughly $1–$5 per 1,000 ad impressions depending on country mix. A game with 10,000 plays a month showing one ad per play might gross $10–$50, of which the developer keeps 70%. Early on this is pocket money, not a salary — we say so plainly instead of promising income we cannot deliver. The number grows only with audience.

### 3.2 Sponsored placement share

- When a sponsor pays for a featured slot or a sponsored challenge, the developer whose game is featured receives a share (estimate: 50% of that placement fee for their game), because their game is carrying the campaign. Sponsored slots are always labelled "Sponsored" — never disguised as organic ranking.

### 3.3 Followers as an earning asset

Followers are not vanity; they are the developer's portable audience inside PlayBox:

- A developer with followers gets **launch notification reach**: when they publish a new game, followers see it first (in-app; Telegram message only if the user opted in). This is free distribution no ad can buy.
- Follower count and returning-player rate feed the **trust signals** in ranking (Section 4) — a developer people follow starts each new game with a warmer seed audience.
- Later (only with real audience): follower-only perks, early access, and developer-set cosmetic items sold via Telegram Stars with a revenue share. **Cosmetics only — never sell gameplay power.** This is a later phase, not a launch promise.

### 3.4 Payouts and dashboard

- Minimum payout: **$10** (estimate), paid monthly in TON/USDT, with a statement showing impressions, gross revenue, split, and net. Below minimum, balance rolls over.
- Developer dashboard shows, per game and total: impressions, launches, unique players, median session time, returning players, followers gained, ad revenue (gross, share %, net), pending vs paid balance, and payout history. Every metric carries its definition (per blueprint: page loads are never called "active users").
- No guaranteed income is ever promised, in writing anywhere. Earnings depend on players and advertisers; the dashboard proves the numbers instead of us claiming them.

---

## 4. Discovery Algorithm — Good Games Rise, Junk Sinks

The home screen is the shop window. If weak games sit on it, players leave and never learn the good games exist. Ranking is therefore earned by player behaviour, not by submission order or payment (sponsored slots excepted, and labelled).

### 4.1 The ranking score

Each approved game has a rolling score from the last 14 days (recent behaviour weighs more, so a game that got worse sinks and a game that improved rises):

| Signal | Weight | Meaning |
|---|---|---|
| Click-through rate (card seen → game opened) | 25% | Does the poster make people want to play? |
| Median session length | 30% | The strongest quality signal — do people stay? |
| Return rate (players who come back another day) | 25% | Do people remember and choose it again? |
| Rating | 10% | Satisfaction, deliberately small |
| Freshness boost | 10% | Decays over ~14 days so new games get seen, then must earn their place |

Scores are computed per category as well as overall, so a great puzzle game is not crushed by a popular racing game on the puzzle shelf.

### 4.2 Seed audience — every new game gets a fair first chance

A new game has no data, so a pure behaviour ranking would bury it forever. Solution — a controlled test:

1. Every newly approved game is shown to a **seed audience of 100–500 players** (estimate; exact size depends on total traffic) in a "New games" row and mixed into Explore.
2. During seeding, we measure click rate, session length, and return rate on that sample.
3. If the game beats the category median, it graduates into normal ranking with its measured score. If it performs poorly, it drops to the long tail — still searchable and playable, just not on the home screen.
4. Developers with followers get their seed partly from followers (warm audience), which rewards building a following.

This is the same principle large portals use: small test, measured result, then scale. It means **no game is judged by our opinion** — players judge it, quickly, with data.

### 4.3 How junk sinks

- Low click rate + short sessions = score falls = home-screen position falls automatically. No manual demotion needed for merely weak games.
- Games that break (fail to load), get repeated reports, or violate rules are suspended by moderators immediately — quality control is human for safety, algorithmic for ranking.
- A game inactive/broken for 30+ days is removed from shelves (still in developer dashboard with a fix notice).

### 4.4 Stopping fake clicks

- Impressions and clicks are deduplicated per verified user per session; refresh-spam counts once.
- Clicks without a real session (open-and-instantly-close patterns, bot-like timing) are filtered out of the score.
- A developer clicking their own game, or a ring of accounts boosting each other, is detectable in the same fingerprint checks as Section 1.5 and excluded from ranking signals; repeat abuse suspends the game.

---

## 5. Seed Audience — Where the First Players Come From

Honest starting point: we have no audience today. The first players come from people who already have audiences, in this order:

1. **Developers bringing their own players (biggest source).** The contest score rewards unique players and returning players, so every competing developer is motivated to share their PlayBox game link with their existing community. Estimate: 10 competing developers bringing 50–300 players each = **500–3,000 first players**, at zero ad cost. This is exactly what the $1,000 buys.
2. **Telegram groups and channels.** Gaming and mini-app communities where posting is allowed and genuinely useful (not spam). Estimate: careful, permission-based posting might bring **100–1,000 players** in month one. Spam posting brings bans and a bad name; we do not do it.
3. **Player referrals.** The TON referral points (Section 2) turn early players into recruiters. Estimate: if 20% of players invite one friend who stays, growth compounds slowly but cheaply.
4. **Partner program** (Section 6) — other mini apps and channels promoting PlayBox for a revenue share. This starts small and grows with our revenue.

**Realistic month-one target (estimate, not a forecast):** 1,000–5,000 real players, 10+ approved games, and — the number that actually matters — **at least 20–30% of players returning in week two**. If people come for prizes and never return, the product, not the marketing, is the problem, and we fix the product before spending more.

---

## 6. Partner Program — Others Promote PlayBox Inside Their Apps and Channels

### 6.1 The offer

Partners (Telegram mini-app owners, channel owners, community admins, small game sites) place a PlayBox entry point — a button, banner, or game shelf — inside their own app or channel. In return:

- **Revenue share:** the partner earns a share of the net ad revenue generated by players they brought, for as long as those players stay active (estimate: 20% of PlayBox's 30% share — i.e. the developer's 70% is never touched; partner money comes out of our slice, so developers never pay for our partnerships).
- **Referral credit:** players arriving via a partner link are attributed to that partner permanently (first-touch), visible in a partner dashboard.
- Later, top partners can run co-branded challenges with their own prize contribution.

### 6.2 What the partner must do

- Place the PlayBox link/button honestly (no misleading "you won" bait, no forced clicks, no incentivised fake installs).
- Keep their own content within the same rules we enforce (no gambling promotion to our users, no scams).
- One account, real identity for payout, minimum payout same as developers ($10 estimate, monthly, TON/USDT).

### 6.3 Why start with small partners

Large partners will not talk to a platform with no audience, and chasing them wastes months. Small channel and mini-app owners (estimate: 1,000–50,000 followers) answer messages, move fast, and their audiences actually click. Ten small partners who genuinely promote us beat one big logo that ignores us. As revenue grows, the same program scales up-market without changing its rules.

### 6.4 Fraud rules

Fake traffic from a partner (bots, click farms, incentivised installs) earns nothing and ends the partnership. Attribution uses the same verified-identity and fingerprint checks as everything else in this plan — one fraud system for contest, rewards, ranking, and partners.

---

## 7. Sequence — What Happens in What Order, and the Gates Between

Each step starts only when the previous gate is met. Skipping gates is how money gets wasted.

| Step | What | Gate to proceed |
|---|---|---|
| 1 | Finish the real app: Telegram bot, hosting, server-verified auth, admin review queue, 5–10 curated games live | A stranger can open PlayBox in Telegram and play a real game without errors |
| 2 | Developer submission + profiles + followers live; invite founding developers privately | At least 5 developers with approved games ready before launch |
| 3 | Publish contest rules + reward rules; legal review of both | Rules written, reviewed, and public before any prize is announced |
| 4 | **Public launch + 30-day developer contest + player reward pool ($1,300 cap)** | Steps 1–3 complete; fraud checks (1.5) working before day one |
| 5 | Audit, pay winners, publish results honestly (players, retention, what worked) | Audit complete; numbers reported as measured, not rounded up |
| 6 | Ads on, developer revenue share live, dashboard payouts | Enough daily players that ads do not annoy more than they earn (estimate: 500+ daily players) |
| 7 | Partner program opens to small partners | Real revenue exists to share; partner dashboard ready |
| 8 | Sponsored challenges/placements | Audience large enough that a sponsor gets value (estimate: 5,000+ monthly players) |

If a gate fails — for example, retention is weak after the contest — we stop and fix the product instead of buying more traffic. Spending more on a leaking bucket is the one unforgivable move.

---

## 8. Risks and Their Remedies

| Risk | How it hurts | Remedy in this plan |
|---|---|---|
| **Cheating / fake players** | Prizes and rewards go to farmers; real developers leave angry | Verified identity, idle filtering, caps, fingerprint flags, 7-day audit before payment, published fraud rules (1.5, 2.4) |
| **Money runs out** | Rewards promised but unpaid = reputation death | Hard caps everywhere: $1,000 contest once, $300 player pool month one, then rewards funded only from real revenue (2.3) |
| **Prize hunters who never return** | Traffic spike, then empty platform | Contest score weights returning players; success measured by week-two retention, not launch-day clicks (5, 7) |
| **Legal trouble over prizes** | Fines, forced shutdown in a region, payment blocks | Free entry, skill-based outcome, published rules, 18+ winners, legal review before announcing (1.7) |
| **TON payout problems** | Wallet errors, price swings, users in restricted regions | Pay in TON or USDT at winner's choice, value fixed in USD at announcement, weekly batches, minimums to keep fees sane (1.2, 2.5) |
| **Developers earn too little and leave** | Catalog empties | 70% ad share, followers as free distribution, honest numbers instead of income promises (3.1, 3.3) |
| **Junk games flood the shelves** | Players bounce off a weak home screen | Seed-audience testing + behaviour ranking; weak games sink automatically (4.2, 4.3) |
| **Partner fraud** | We pay for fake traffic | Partner share only from real, verified player revenue; same fraud system; instant termination (6.4) |
| **Ad annoyance** | Players leave because of ads | Ads only after audience exists, developer opt-in, rewarded formats preferred over forced ones (3.1, 7) |
| **Name/trademark conflict** | Forced rename after building a brand | PlayBox name check (trademark/domain/handles) before public launch, per blueprint |

---

## 9. The Whole Plan in One Paragraph

We spend a capped $1,300 once — $1,000 to the top 3 developers and $300 to active players — to buy our first developers and first audience, with fraud checks and published rules so the money reaches real people. Developers then earn permanently from a 70% ad revenue share, sponsored placements, and a follower audience they own. Players earn small TON rewards from a fixed pool that later funds itself from revenue, never from hope. A behaviour-based algorithm with seed-audience testing keeps good games on the home screen and lets junk sink without arguments. Partners promote PlayBox inside their own apps and channels for a share of our revenue slice, starting small. Every step has a gate: if players do not return, we fix the product before spending another rupee.
