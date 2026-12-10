# ZTA — Agent Instructions

Read `ZTAGAME-docs/HANDOFF.md` before making changes, then consult the relevant specifications.

- Preserve the owner's strict $0/month and no-payment-card infrastructure requirement.
- Do not work directly on `main`; use a feature branch and pull request.
- The game engine must remain pure TypeScript and independent of React, Zustand, browser APIs and network calls.
- The personal day is exactly 1,440 minutes including sleep. Only a validated explicit end-of-day action advances it.
- Use USD stored as integer cents; never use floating-point currency.
- Keep the app local-first. Cloud persistence is a later phase.
- Static hosting uses Next.js `output: "export"` and Firebase Hosting Spark. Do not introduce runtime SSR, Server Actions, middleware or server-only secrets.
- Never commit credentials, `.env` files, service-role keys or private deployment secrets.
- Validate with lint, typecheck, tests and production build. Update HANDOFF, CHANGELOG and DECISIONS when project status or decisions change.
- Do not mark a phase complete until its acceptance criteria and owner testing pass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
