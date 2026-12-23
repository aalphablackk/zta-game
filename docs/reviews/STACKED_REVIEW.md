# ZTA stacked phase review — 23 December 2026

This is a **review stack**, not a release. It starts at the latest illustrated interface checkpoint (`feature/fix-zta-interface`, draft PR #2, 96eac6a) and preserves that design, 24-hour clock, local save key and curated existing artwork. Review each branch in the order shown. No writes to main, no deployments, no paid plans, no billing setup and no new AI artwork.

| Phase | Branch / draft PR | Test count | Implemented and verifiable | Still open |
|---|---|---:|---|---|
| 3 | [feature/phase-3-path-line](https://github.com/aalphablackk/zta-game/pull/3) | 61 | Ten-node Path Line, readiness, OR gate, fork, progress proofs, personal goal | Rich shortcuts, full map sheet and celebration |
| 4 | [feature/phase-4-musician-vertical-slice](https://github.com/aalphablackk/zta-game/pull/4) | 64 | 13 workshop actions alongside beginner gate, gear, practice, audience, mentor | 30–45-minute human pacing, complete 25-action catalog |
| 5 | [feature/phase-5-full-career](https://github.com/aalphablackk/zta-game/pull/5) | 66 | Advanced tiers through Icon, contracts, royalties, specializations, tour, crisis, pivot/resume | Detailed studio/team/tour production and long-form playtest |
| 6 | [feature/phase-6-life-systems](https://github.com/aalphablackk/zta-game/pull/6) | 70 | NPC relationships, wellness, housing shell previews, savings/diversified fictional funds, weekly recap | Full furnishing/editor, debt/liabilities and relationship depth |
| 7 | [feature/phase-7-optional-hustles](https://github.com/aalphablackk/zta-game/pull/7) | 73 | Four optional data-driven ladders; coaching/recovery; lawful fictional racing, combat sports, resale and gigs | Detailed physics/market inventory and broader packs |
| 8 | [feature/phase-8-scenes-minigames](https://github.com/aalphablackk/zta-game/pull/8) | 81 | 29 scenes; all 26 type IDs represented, shared timing/sequence/choice/numeric/allocation controls | Distinct richer motion/puzzle implementation and human balancing |
| 9 | [feature/phase-9-events-coaching](https://github.com/aalphablackk/zta-game/pull/9) | 85 | 54 scenes total, contextual suggestion/pacing, Gentle mode, previews, coaching/reflection | Semantic review of all 688 authored candidates, sound/haptics, human acceptance |
| 10 | [feature/phase-10-persistence-generations](https://github.com/aalphablackk/zta-game/pull/10) | 90 | Journal recovery, onboarding import, optional quests, voluntary successor with bounded inheritance, proposed RLS schema | Supabase project/auth/cloud sync, live RLS and device-to-device verification; no service provisioned |
| 11 | [feature/phase-11-career-expansion](https://github.com/aalphablackk/zta-game/pull/11) | 97 | Distinct enterprise, athletics, engineer, creator packs and learning/hobby/community/wellness lanes | Wider catalogue and deeper career balancing |
| 12 | [feature/phase-12-social-foundation](https://github.com/aalphablackk/zta-game/pull/12) | 99 | Local achievements and explicit non-identifying fictional scorecard share/copy | Authenticated friends, public rankings, authoritative server validation |
| 13 | [feature/phase-13-release-pwa](https://github.com/aalphablackk/zta-game/tree/feature/phase-13-release-pwa) | 103 | PWA manifest/optional installation, 44-resource 3.60 MiB bounded precache, accessibility navigation, 30-day and $1M+ checks | Physical-device install, Lighthouse score, professional playtest, production deployment and owner sign-off |

Every integrated phase passed typecheck, lint (one pre-existing image-element warning) and production static export. Final coverage: 89.27% statements, 85.94% branches, 95.25% functions, 96.53% lines. Report labels refer to local automated verification; do not mistake these for all roadmap acceptance criteria.

## Owner review order

```sh
git fetch origin
git switch --track origin/feature/phase-3-path-line # first time only
npm ci
npm run dev
```

For each subsequent branch, switch to its remote tracking branch (or switch to its existing local copy and `git pull --ff-only`). Only merge a reviewed phase after the previous phase has been accepted. Keep a save backup before switching to older review branches. Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`. To run coverage locally until the dependency is pinned in package.json, use `npm install --no-save --package-lock=false @vitest/coverage-v8@$(node -p "require('vitest/package.json').version")` followed by `npm run test:coverage`.

## Design review

Read the canonical ZTA visual direction and Alpha Design Intelligence's guidance on visible keyboard focus, consistent tokens and hierarchy, 44px mobile targets, fluid layout and reduced-motion support. Retained ZTA's scene artwork, dark palette and bottom navigation. Additional mechanics use existing panel/button styles instead of changing the game identity. Added jump links for long career content. No new external assets.

## Release acceptance

A static local preview is not a public release: review each pull request, test on actual mobile and desktop devices, recruit human playtesters, verify offline install, and only then decide whether to provision approved free/no-card services. No public leaderboard is trusted until the server can independently validate score inputs. The existing Firebase/Supabase decisions remain strictly optional; do not enable paid billing, use a payment card or deploy without separate owner approval.

## Actual integrated browser check

Final static export was served locally and controlled with Chromium: all six view tabs at 320/390/768/1024/1440px, no horizontal overflow or page errors; created a fresh female character, earned $18 in a real job, recorded a Path Line proof, selected Engineer, completed a safe scene, advanced by explicit end-day, exported/reloaded a backup, and reloaded offline under the active service worker with the same saved state. Fixed observed 320px backup-input overflow and navigation scroll position; repeated the entire smoke successfully. See [PWA QA](../PHASE-13-PWA.md) and `scripts/browser-smoke.py`.

GitHub Actions for phase 3–12 PR head commits were verified successful. Phase 13 CI will be checked after publishing the final stack.
