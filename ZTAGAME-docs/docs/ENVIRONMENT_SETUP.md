# Environment Setup

**Status:** Planning guide; no secrets or provider projects have been created.

## 1. Principles

Keep local development independent of cloud services. Commit `.env.example` with placeholders only; ignore `.env`, `.env.local`, service credentials, Firebase private keys and Worker secrets. Never paste production secrets into chat, issue trackers or logs.

## 2. Local development

Expected local tools: supported Node.js LTS, npm, Git and a code editor. Exact Node/Next versions must be pinned and checked against current official compatibility documentation when Phase 1 begins. Local game engine tests must run without Firebase or Supabase credentials.

## 3. Public browser configuration

The only Supabase values permitted in a browser bundle are:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

These values are public by design. RLS and restricted grants must protect all data. Do not use a service-role key, database password or secret token in any `NEXT_PUBLIC_` variable.

Firebase web app configuration is also public client configuration; it is not an authorization boundary. Secure access through database policies and trusted functions.

## 4. Private secrets

Potential server/automation secrets are stored only in the relevant provider's secret manager:
- Cloudflare Worker secret: only the narrowly scoped credential required by the heartbeat RPC, if the restricted function cannot safely use an anonymous/publishable request.
- GitHub Actions secret: Firebase deployment credential only if GitHub-based deploy is selected; prefer least privilege and rotate if exposed.
- Supabase database password: owner-managed, never included in browser code or repository.

Do not create or require a Next.js server secret for the static-export frontend. Static export has no private runtime server.

## 5. Files and environment separation

Maintain `.env.example` with placeholders, `.gitignore` rules for local env files and credential files, and separate development/test/production Supabase projects only if free project limits allow. Since Supabase Free limits active projects, avoid assuming separate environments are available without checking the owner's plan/account constraints.

## 6. Verification

Before commit: inspect `git status`, scan staged files for secret patterns, confirm no private keys are bundled in `out/`, verify client env names are intentionally public, and run a production build. If a secret is exposed, revoke/rotate it immediately and treat the repository history as compromised until cleaned.
