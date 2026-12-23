# Phase 10 – optional generational progression

Daily goals are derived from today's actual activities and grant 2 Insight XP once per day on explicit acknowledgement. Historic participation and best consecutive days never decrease when a player misses a day. No real-time daily deadline, punishment, spending, or external notification.

After 30 completed personal days, players can voluntarily name a successor and preview an explicit handoff. The successor receives half the prior financial assets (integer cents), up to two reduced skills, reduced NPC connection values, legacy points and a bounded confidence advantage. A fresh calendar and starter home replace the previous life, without duplicating the prior portfolio. Export a backup first if desired. This is a local voluntary legacy mechanic, not full aging, family/children simulation or forced death.

Add DailyQuestsPanel to Day and LegacyPanel to More using the existing game/commitLife props; they persist through the existing flags and save system. No new save version required.

The optional SQL migration sketches an authenticated owner-only snapshot table (RLS and grants) and compare-and-swap replacement RPC. Supabase project setup, login, local SQL/RLS integration tests and actual cross-device conflict handling remain unverified and unimplemented in the client. Do not run the migration against any project without owner approval and documented free-tier/no-card review. Never put service-role keys in the frontend. Snapshot payloads must not be treated as authoritative ledger or leaderboard scores.
