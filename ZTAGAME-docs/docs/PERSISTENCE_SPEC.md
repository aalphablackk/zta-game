# Persistence & Cloud Save Specification

**Status:** Approved design baseline; local engine serialization/validation is implemented incrementally. Browser storage integration and cloud persistence remain unimplemented.  
**Local-first:** mandatory. **Cloud provider:** Supabase Free, when Phase 10 is reached.

## 1. Persistence goals

A player must be able to play locally without creating an account or having an active network connection. Cloud sync is an optional continuity layer, not a prerequisite for the first local prototype. Save integrity, ownership and recoverability are more important than silent conflict resolution.

## 2. Data classes

Separate: (a) local player save snapshot; (b) authoritative cloud progression and ledger records; (c) content/configuration version; (d) sync metadata; (e) infrastructure heartbeat data. Never mix infrastructure health rows with player game state.

## 3. Local saves

Use versioned serialization with `schemaVersion`, `contentVersion`, save ID, player ID/local profile ID, state version, seed, game clock, last world checkpoint and checksum. Write atomically where browser storage permits. Keep a recoverable previous snapshot. Handle quota errors, corrupted JSON, interrupted writes and private browsing limitations gracefully. Provide export/import of a portable save file.

## 4. Cloud schema and RLS

Cloud saves are scoped to `auth.uid()`. Every player-owned table must have RLS enabled and policies for select/insert/update/delete restricted to the authenticated owner. Use foreign keys, unique constraints, checks and indexes. A cloud save should carry schema version, state version, updated timestamp and payload/checkpoint. Keep ledger and critical progression records separately validated rather than trusting a full browser snapshot as authoritative.

## 5. Synchronisation and conflicts

Use optimistic concurrency: client sends expected version; database accepts only if current version matches. On conflict, do not silently overwrite either copy. Preserve both versions and present a recovery choice: use cloud, use local, export both, or ask for help. Never merge financial ledger entries by naive JSON union. Merge only explicitly mergeable low-risk preferences and non-authoritative settings.

## 6. Trusted operations

Financial transactions, inventory changes, rewards, milestones, day transitions, event resolution and competitive scores require server-side database validation through restricted RPC functions/transactions. Validate ownership, state version, eligibility, balance, allowed transition, idempotency key and replay protection. Service-role keys are never shipped to the browser. Use publishable/anon key only with RLS and least privilege.

## 7. Offline play and sync

Local play continues while offline. Queue only commands designed to be replay-safe and versioned; do not queue unbounded arbitrary state snapshots. On reconnect, sync metadata first, compare versions, then reconcile using server validation. The game calendar does not advance merely because the device was offline. Any bounded offline world catch-up is governed by `SIMULATION_SPEC.md` and `WORLD_SYSTEMS.md`.

## 8. Backups and recovery

Supabase Free does not include automatic database backups. Keep migrations in Git, export SQL/data manually on an owner-defined cadence and before risky schema changes, and test restoring into a separate local database. Keep encrypted owner-controlled exports; do not commit production user data or secrets. Document manual project restoration if a Free project pauses. The Worker heartbeat cannot resume an already paused project through an ordinary query.

## 9. Migration strategy

Every schema change has a numbered migration, forward compatibility notes, rollback/recovery plan and tests. Save payloads use explicit migration functions from version N to N+1. Never silently drop unknown fields or downgrade a newer save. Preserve old saves and provide a clear unsupported-version recovery path. The local engine currently uses save schema version 2: version-one saves are migrated by preserving their existing state and adding the canonical starter home only when the old payload has no home. Version-two saves are loaded without replacing their home. This migration is covered by tests; browser storage, export/import, checksums, atomic snapshots and cloud sync are still outstanding.

## 10. Deletion and privacy

Provide account export and deletion workflows before public launch. Delete player-owned cloud data through authenticated, audited operations. Retain only minimal operational records required for security and explain retention. Do not collect real health, financial account or sensitive personal data for the fictional game simulation.

## 11. Tests

Test RLS cross-user isolation, unauthenticated denial, ownership checks, optimistic concurrency, conflict recovery, idempotency, corrupted local save, quota failure, schema migration, export/import, cloud pause fallback and backup restore drills.


## Character appearance and wardrobe persistence

Persist the player's stable character identity, editable appearance configuration, owned cosmetic item IDs, equipped slots, saved outfit presets and unlock provenance. Store catalogue IDs and structured options rather than arbitrary image URLs or client-provided item prices. A save migration must tolerate removed/renamed cosmetic catalogue entries by mapping to a supported fallback without blocking the player from loading the save. Purchase/unlock and equip operations must validate ownership and slot compatibility; any money debit is an atomic integer-cent transaction. Appearance and wardrobe state syncs with the same player ownership and conflict-resolution rules as the rest of the save.


## Character and portfolio persistence additions

Persist the selected Male/Female avatar base, optional pronouns, appearance catalogue IDs, equipped items and saved outfit presets as versioned character data. Changing avatar base through the editor must not reset progression, relationships, career state, owned items or finances. Validate compatible wardrobe slots on the engine side and apply documented fallbacks for retired assets.

Persist money accounts and the immutable transaction ledger separately from investment positions. Investment records include instrument ID, units/quantity at safe precision, acquisition cost, fees, current valuation snapshot, realised/unrealised performance and settlement references. Market settlement must be deterministic/idempotent for a given in-game settlement event ID; do not settle based on client wall-clock time. Supabase RLS must scope every record to its owner, while trusted functions validate contribution, sale, withdrawal and market-settlement transactions.


## 9. Character and financial persistence

Persist avatar base selection, optional pronouns, display name, structured appearance IDs, equipped wardrobe slots, owned cosmetics, saved looks and asset/content version. Persist financial accounts, immutable ledger entries, assets, liabilities, business ownership, investment positions, cost basis, fees, realised/unrealised changes and transaction idempotency keys. Cloud synchronisation must preserve transaction ordering and prevent duplicate investment purchases, payouts, business revenue or recurring expenses. Do not store balances as floating-point values. If a portfolio price snapshot is stale, label it and avoid implying a real-time valuation.
