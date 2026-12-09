# Infrastructure Architecture

**Approved target:** $0/month, no payment card, no billing account, no automatic paid upgrade, no pay-as-you-go. This is a strict constraint, not a promise of unlimited uptime or capacity.

## 1. Approved services

| Responsibility | Approved technology | Role |
|---|---|---|
| Frontend | Next.js + TypeScript | Static browser application |
| Hosting | Firebase Hosting Spark | HTTPS static files, `*.web.app` URL |
| Database/Auth/cloud saves | Supabase Free | PostgreSQL, Auth, RLS and validated RPC |
| Independent scheduler | Cloudflare Workers Free | Three daily infrastructure heartbeat attempts |
| Source control/CI | GitHub Free | Repository, issues, lightweight CI |
| Tests | Vitest; Playwright later | Engine and UX verification |

No provider project, account, Worker, secret or deployment has been created as part of this documentation task.

## 2. Separation of responsibilities

```text
Player browser
  └─ Firebase Hosting Spark (static Next.js export: out/)
       ├─ Pure TypeScript simulation engine (client-side, deterministic)
       └─ Supabase client using publishable key + RLS
            └─ Supabase Free PostgreSQL / Auth / RPC / cloud saves

Cloudflare Workers Free Cron (independent of player traffic)
  └─ restricted Supabase heartbeat RPC
       └─ infrastructure_health heartbeat row only

GitHub Free
  └─ source, docs, migrations, tests, optional CI/deployment workflow
```

The heartbeat service is operational infrastructure, not a game simulation service. It never updates a player's day, sleep, NPCs, economy or events.

## 3. Zero-cost controls

- Do not attach a card or activate billing.
- Do not select Firebase Blaze or App Hosting.
- Do not select Supabase Pro or paid add-ons.
- Do not select Cloudflare Workers Paid, paid Durable Objects or R2.
- Do not purchase a domain, email service, AI API or analytics service.
- If a dashboard asks for payment details, stop and report; do not proceed.
- If free quotas are reached, allow the relevant service to pause/fail safely; never silently upgrade.

## 4. Published limits checked 2026-12-09

| Provider | Free allowance / limitation | Failure behaviour / response |
|---|---|---|
| Firebase Hosting Spark | 10 GB stored hosting content; 10 GB/month data transfer | At free quota, hosting can be disabled after any grace period until reset; do not enable Blaze |
| Supabase Free | 500 MB database; 1 GB file storage; 5 GB egress; 5 GB cached egress; 50,000 MAU; up to 2 active free projects | Project may pause after 7 days of insufficient activity; no automatic backups; restore manually |
| Cloudflare Workers Free | 100,000 requests/day; 10 ms CPU per invocation; 128 MB memory; 5 Cron Triggers/account | Failed/over-quota invocation must be observable; do not upgrade |
| GitHub Free | Public/private repositories and included Actions quota subject to current plan terms | Keep CI lightweight; check current included minutes/storage before enabling workflows |

Provider limits can change. Re-verify official docs and the owner's account onboarding flow before implementation and before launch. Do not assume the plan or a signup flow remains card-free forever.

## 5. Availability and dependency risks

The static frontend can load while Supabase is unavailable, but account login/cloud sync and trusted cloud operations may not work. Local-first play must continue. Supabase Free is not an always-on production SLA. The heartbeat may reduce inactivity-pause risk but does not guarantee immunity. Firebase Hosting quota exhaustion may make the public site unavailable until reset. GitHub Actions quota exhaustion may stop CI but must not stop local testing.

## 6. Monitoring and owner checklist

Track Firebase transfer/storage; Supabase database/storage/egress and pause notices; Worker cron success and last heartbeat; GitHub Actions minutes. Keep a manual export and restore drill. Keep deployment logs free of secrets and player data. Every alert must identify owner action and safe fallback.

## 7. Official references

- Next.js static export: https://nextjs.org/docs/app/guides/static-exports
- Firebase Spark plans: https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- Firebase Hosting quotas: https://firebase.google.com/docs/hosting/usage-quotas-pricing
- Supabase pricing: https://supabase.com/pricing
- Supabase project pausing: https://supabase.com/docs/guides/platform/free-project-pausing
- Supabase Free backups: https://supabase.com/kb/faqs/platform/free-plan-backups
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
