# Phase 10 – local recovery checkpoint

Existing v2 JSON saves stay compatible. Local autosave retains the last valid snapshot under a separate previous-save key before committing a new snapshot. Corruption loads the prior good state with a visible notice when available; quota failures leave the old snapshot intact and show the existing backup warning. A backup file can also be restored from new-character setup. Explicit reset clears both keys, preventing deleted progress from returning.

Scope is local-device recovery, not cloud sync, encryption, server authority, generation simulation or cross-device saves. Supabase auth/RLS, conflict handling, account deletion, trusted transactions, generation/legacy progression and real device tests are still open. No service has been provisioned, deployed or charged.

Verify: `npm test -- tests/local-save.test.ts`, `npm run typecheck`, and manually create a life, act, reload, export, import and reset. If testing corruption, use a disposable browser profile and export a backup first.
