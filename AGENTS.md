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
