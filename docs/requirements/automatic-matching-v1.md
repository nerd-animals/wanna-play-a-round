# Automatic scrim MVP — target specification

Status: target design, not a claim of deployed implementation.

## Scope
LoL KR first; preserve game-specific policy extension points. Discord login and notification, Riot ownership verification for all five participants, team invite flow. Remove guild membership requirement and manual recruitment/discovery/application after automatic flow works. No game results, no-show policing, chat or match operation.

## Registration
Owner registers exactly five verified participants; refresh current solo rank via Riot API. Snapshot PUUID, rank, team and representative, message, start instants, format, bilateral inclusive min/max rank. Average ordered tier/division, round nearest, exclude unranked. All-unranked policy provisionally permits only full-range opponents. Reject invalid/missing fields; warn of overlaps with non-cancelled confirmed schedules for any participant using 60 minutes per possible game, require explicit acknowledgment. Do not subtract warned times or recheck during matching. Never substitute a guessed rank for API errors.

## Matching
Identical game/server/format (BO3/BO5), common future start instant, disjoint rosters and mutual rank ranges. FIFO by mutable queue priority, earliest common start. Notes are display-only. Both sides must accept; pending proposals reserve request IDs, not player schedules. Response deadline maximum 24h, no later than start. Reject/withdraw/timeout demotes responsible side, other side retains priority. Exclude failed request pairs to prevent repeated alerts (new request may match again). Cancel request removes it entirely.

## Persistence and delivery
Use transactional DB operations to reserve both requests, accept both, finalize exactly once, remove from queue and create schedule and notification outbox. Cancel confirmed schedule without auto-requeue. Notify both sides on proposal, confirmation, cancellation and before start; retry delivery idempotently. Store start instant and format, not actual end. Store policy version. Treat past instants as expired. No Riot/schedule lookups inside engine.

## Migration sequence
1. Pure matching policy and unit tests.
2. Replace legacy posts/proposals persistence with request snapshots, transactional transitions and outbox; retain historical records until migration verified.
3. Secure registration including Riot identity persistence and rank refresh; remove guild gate.
4. Replace manual discovery UI/API with queue, proposals and schedule; remove obsolete code and tests only after replacements.
5. Scheduler, notifications, integration/E2E tests; production RSO approval and deployment configuration.

Existing auto-match job remains dry-run until step 2; do not deploy this branch as a completed MVP.
