# ZTA Deployment & Zero-Cost Operations

**Status:** Design only. No Firebase project, Supabase project, Cloudflare Worker, GitHub deployment secret or production deployment has been created.  
**Owner constraint:** strictly $0/month, no payment card, no billing account activation, no automatic paid upgrades and no pay-as-you-go services.

## 1. Approved architecture

| Responsibility | Service | Plan | Output / purpose |
|---|---|---|---|
| Frontend | Next.js + TypeScript | Static export | Browser game |
| Hosting | Firebase Hosting | Spark | HTTPS and free `*.web.app` hostname |
| Database/Auth/cloud saves | Supabase | Free | PostgreSQL, Auth, RLS, RPC, saves |
| Independent heartbeat | Cloudflare Workers | Free | One Cron Trigger, three scheduled database requests/day |
| Source/CI | GitHub | Free | Repository, lightweight checks and optional deployment workflow |

Do not substitute Firebase App Hosting, Firebase Blaze, Vercel, Supabase Pro or paid Cloudflare services without a new explicit owner decision. A custom domain is not included.

## 2. Next.js static export

The initial application must use Next.js static export because Firebase Hosting Spark is static hosting, not a continuously running Next.js server. Check the exact selected Next.js version's official static-export documentation during Phase 1. Current official guidance uses `output: 'export'` and emits the `out/` directory during `next build`.

Example `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
```

`images.unoptimized` is appropriate only if using `next/image` without a server image optimizer. Prefer local/static assets for the initial build.

### Static route rules

- Every route that must be directly opened/refreshed must exist in the static output.
- Dynamic routes require build-time `generateStaticParams()` for every emitted path. Unknown user-generated IDs cannot be dynamically rendered by a static Next server; use a static application route with client-side data/query state where appropriate.
- Do not assume a blanket Firebase rewrite to `/index.html` will reproduce Next.js runtime routing. Verify every deep link and 404 behaviour against the generated `out/` files.
- Use `trailingSlash: true` and verify directory-style output (for example `out/profile/index.html`).
- Client Components must guard browser APIs such as `window` and `localStorage` until running in the browser; they are prerendered during build.
- Static build may use build-time Server Components, but cannot depend on request-specific headers, cookies or dynamic server functions.

Unsupported in the initial deployment: request-time SSR, ISR, Server Actions, runtime Route Handlers, runtime middleware/proxy, request-dependent rewrites/redirects/headers, default Next image optimisation and other features requiring a running Next.js server. Use Supabase RLS/RPC for trusted backend operations.

## 3. Firebase Hosting Spark setup (future implementation)

1. Confirm the Firebase account can create a project on Spark without a payment card or billing activation. If a card is requested, stop.
2. Create a project only after owner approval; do not enable Blaze or link Cloud Billing.
3. Install Firebase CLI locally and authenticate.
4. Configure Hosting `public` as `out`. Example starting `firebase.json`:

```json
{
  "hosting": {
    "public": "out",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "trailingSlash": true
  }
}
```

5. Run a clean production build and verify `out/index.html`, route files, static assets and `404.html`.
6. Deploy using `firebase deploy --only hosting`.
7. Confirm the Firebase `*.web.app` URL, HTTPS, navigation, hard refresh, asset paths, 404s and Supabase connectivity.

## 4. GitHub workflow

Start with a documented local Firebase CLI deployment. Add GitHub Actions only after the local process is repeatable. CI should run formatting/lint, typecheck, unit tests, content validation and static build. Keep workflow minutes and artifact storage within current GitHub Free quotas. If automated deployment is later approved, use a least-privilege Firebase deployment credential stored only as a GitHub secret. Never commit secrets or export them into build artifacts.

## 5. Supabase Free constraints

Published limits checked 2026-12-09: 500 MB database per project, 1 GB file storage, 5 GB egress, 5 GB cached egress, 50,000 MAU, and up to two active Free projects. Free projects may pause after a week of insufficient database activity. Free plan does not include automatic backups. Verify current values before account creation and launch.

- Keep local-first play available if Supabase is paused or unreachable.
- Use RLS for all player-owned rows and restrictive database grants.
- Validate money, progression, inventory, rewards, event outcomes and cloud-save versions in trusted database functions/RPCs.
- Never expose the service-role key in browser code.
- Export database data manually before risky migrations and on an owner-defined schedule; test restore.
- Monitor database size, storage, egress, MAU and inactivity warnings.

## 6. Independent Cloudflare heartbeat

One Cloudflare Workers Free Worker with one Cron Trigger uses:

```text
5 0,8,16 * * *
```

UTC 00:05, 08:05, 16:05; Nigeria WAT 01:05, 09:05, 17:05. Each run calls a restricted Supabase heartbeat RPC that updates one infrastructure-health row. It does not touch player saves or simulation state. Log each result and expose the last successful timestamp. Retry transient failures once with bounded backoff; authentication failures need owner correction.

This is not a guarantee against inactivity pausing. Test whether Supabase counts the actual scheduled RPC as sufficient activity. If the project is already paused, the Worker cannot restore it through a normal query; the owner must manually restore it in the Supabase dashboard. Full design and monitoring: `KEEP_ALIVE.md`.

## 7. Current free-plan limits to monitor

| Service | Published free limits checked 2026-12-09 |
|---|---|
| Firebase Hosting Spark | 10 GB stored hosting content; 10 GB/month data transfer |
| Supabase Free | 500 MB DB; 1 GB file storage; 5 GB egress; 5 GB cached egress; 50,000 MAU; inactivity pause; no automatic backups |
| Cloudflare Workers Free | 100,000 requests/day; 10 ms CPU per invocation; 128 MB memory; 5 Cron Triggers/account |

When a quota is reached, stop/degrade safely and ask the owner. Never enable billing or auto-upgrade.

## 8. Rollback and recovery

- Firebase: deploy the last known-good static build from a tagged Git commit; retain the previous build artifact locally.
- Supabase: restore from owner-controlled manual export or provider's documented restore procedure; test migrations against a copy first.
- Cloudflare Worker: roll back to the previous Worker version; if the heartbeat fails, database pause risk increases but game time remains unaffected.
- GitHub workflow: revert the workflow commit and continue local tests/deployments.
- Data conflict: preserve both local/cloud versions; never silently overwrite a newer save or financial ledger.

## 9. Pre-launch checklist

- [ ] Firebase Spark project created without card or billing activation.
- [ ] Next.js `output: "export"` verified with selected Next.js version.
- [ ] `out/` contains all required routes/assets.
- [ ] Firebase Hosting Spark serves the app with HTTPS and correct deep links.
- [ ] Supabase Free created without card/billing activation; otherwise stop.
- [ ] RLS isolation tests pass.
- [ ] Trusted RPC validates ledger and progression changes.
- [ ] Local play continues offline and during Supabase pause.
- [ ] Cloudflare Worker runs on three daily times and updates only infrastructure health.
- [ ] Heartbeat failure and already-paused recovery paths tested.
- [ ] Manual backup export and restore tested.
- [ ] All usage remains within free quotas.
- [ ] No billing account, payment card, paid trial, paid add-on or paid domain.
- [ ] Owner signs off before public deployment.

## 10. Official references checked 2026-12-09

- Next.js static export: https://nextjs.org/docs/app/guides/static-exports
- Firebase pricing plans: https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- Firebase Hosting quotas: https://firebase.google.com/docs/hosting/usage-quotas-pricing
- Supabase pricing: https://supabase.com/pricing
- Supabase pausing: https://supabase.com/docs/guides/platform/free-project-pausing
- Supabase Free backups: https://supabase.com/kb/faqs/platform/free-plan-backups
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
