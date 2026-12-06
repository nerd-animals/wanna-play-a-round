# Riot production application and RSO review

Official guidance: https://developer.riotgames.com/docs/faqs and https://developer.riotgames.com/docs/lol

## Review path
Deploy an isolated prototype on an owned HTTPS domain. Open / and follow /demo. English interactive demo uses fictional rosters and ranks; no real accounts, API keys, network notifications or production DB writes. Simulate consent, registration, conflict acknowledgement, matching, rejection/withdrawal, mutual acceptance, cancellation and reminder. Production match search must ultimately be server-side; demo buttons simulate events.

## Before submission
- Run build, lint, unit and browser tests; verify demo from a clean browser.
- Isolate legacy routes and prevent access to live invite/match mutation endpoints in review deployment.
- Replace placeholder support/privacy contacts with real operator contact; review policies against actual processing and applicable law.
- Deploy on owned domain; complete Riot-provided verification challenge.
- Submit Production application as LFG/scrim scheduling tool; request RSO through approved application messaging.
- Do not publish a real service with development/personal API keys.

## After approval
Implement state-protected OAuth/OIDC with approved RSO configuration; persist verified PUUID uniquely; refresh rank through approved server-side APIs. Never trust client-supplied rank or identity. Keep secrets server-side. Implement transactional queue and outbox, production UI, reminders and cancellation. Demo data must never be accepted as verified identity.

## Suggested application description
Wanna Play a Round is an independent League of Legends KR 5v5 scrim scheduling and LFG tool. Players authorize Riot account linking to verify ownership and retrieve current solo queue rank. Team representatives register a roster, acceptable opponent average rank range, start time and BO3/BO5 format. The service automatically proposes compatible teams; both representatives must accept. Confirmed schedules can be viewed or cancelled and receive reminders. Teams independently create and play their custom games. No live-game assistance, hidden information, custom match history publication, wagering or MMR prediction. The review demo is fictional and does not use Riot credentials or real player data. We request production API access and RSO for account ownership verification and rank retrieval.
