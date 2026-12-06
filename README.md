# Wanna Play a Round

League of Legends KR automatic 5v5 scrim matchmaking. Current milestone: Riot Production API application review prototype, not a live service.

## Run
```sh
npm ci
npm run dev
npm run typecheck
npx vitest run src/shared/matchmaking/policy.test.ts
npm run build
```

Open /demo to experience fictional account consent, roster, registration, matching, acceptance and schedule cancellation. No credentials or database are needed for the demo. Middleware blocks legacy routes during this milestone.

## Before submission
Set REVIEW_CONTACT_EMAIL to a real monitored operator address. Deploy on an owned HTTPS domain, verify the demo and policies, then apply through Riot Developer Portal. When supplied, set RIOT_SITE_VERIFICATION to the exact challenge string; /riot.txt exposes it. Remove it after verification.

See [review requirements](docs/requirements/riot-review.md) and [target MVP](docs/requirements/automatic-matching-v1.md). Legacy docs and code describe an earlier implementation, not the active review flow.
