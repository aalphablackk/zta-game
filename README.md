# Zero to Alpha (ZTA)

A local-first browser life simulation: plan a 24-hour day, develop skills, earn and save money, explore relationships and follow a career or your own goals. Personal time advances only on explicit end-day.

## Run and review
Node.js 22.13+; run `npm ci` then `npm run dev`. Open the local URL. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before review. The static output is in `out/`. Save your progress locally and download a backup from More.

See [handoff](ZTAGAME-docs/HANDOFF.md), [roadmap](ZTAGAME-docs/docs/ROADMAP.md), and [path design](ZTAGAME-docs/docs/PATH_SYSTEM.md). No cloud account, AI API key or paid plan is required for local play. Do not deploy or merge review branches without owner approval.

## Phase review
The implementation review stack and exact outstanding acceptance criteria are in [Stacked review](docs/reviews/STACKED_REVIEW.md). For the final PWA branch, run the production build and optional local browser smoke documented in [PWA QA](docs/PHASE-13-PWA.md).
