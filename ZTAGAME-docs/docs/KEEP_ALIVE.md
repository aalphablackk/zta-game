# Supabase Keep-Alive & Infrastructure Heartbeat

**Status:** Planned; not implemented. **Scheduler:** one Cloudflare Worker on Free with one Cron Trigger.

## 1. Purpose and limitation

This Worker performs a lightweight, genuine database request to record infrastructure heartbeat activity. Supabase Free projects may pause after about seven days of insufficient database activity. Supabase states that a few genuine database requests each day are usually sufficient, but this is not guaranteed. The Worker is a mitigation, not an uptime guarantee and not a supported substitute for a paid production availability plan.

## 2. Schedule

One Cron Trigger with three daily executions:

```text
5 0,8,16 * * *
```

UTC: 00:05, 08:05, 16:05. Nigeria WAT (UTC+1): 01:05, 09:05, 17:05. The schedule is infrastructure time only. It never advances the ZTA personal calendar or world simulation.

## 3. Operation

The Worker calls a narrowly scoped Supabase RPC such as `record_infrastructure_heartbeat`. The function updates one pre-created `infrastructure_health` row (or equivalent singleton) with `last_success_at`, `last_request_id` and a minimal status. It should not insert a new history row every run. If historical observability is needed, keep bounded logs in Worker logs or a capped table with explicit retention.

The function must be idempotent, fast and isolated from player schemas. It must not update player saves, balances, event logs, NPC state, sleep, game days or world time. It must return a meaningful success result and a timestamp. A 2xx HTTP response alone is insufficient if the RPC body indicates failure.

## 4. Permissions and secrets

Prefer a dedicated restricted role/function with `EXECUTE` only on the heartbeat function and no broad table access. Carefully review `SECURITY DEFINER` use, fixed `search_path`, ownership and grants. The browser must not be able to spoof trusted heartbeat status. If a privileged credential is technically unavoidable, store it only as a Cloudflare Worker secret, never in `NEXT_PUBLIC_*`, Git, client bundles, issue text or logs. Never expose the Supabase service-role key to the browser.

## 5. Reliability and observability

Log scheduled timestamp, request correlation ID, HTTP status, RPC result, duration and success/failure. Do not log secret values or personal data. Record last successful heartbeat. On transient network/5xx failure, retry once with short bounded backoff within the invocation budget; avoid unbounded loops. On 401/403, report authentication/permission failure and do not repeatedly hammer the endpoint. On database pause/unavailability, record failure and alert through available provider logs/owner review. A failed attempt is never marked successful.

Monitor:
- Cloudflare Cron invocation logs and failures.
- `infrastructure_health.last_success_at` via a read-only owner inspection query/dashboard.
- Age of last successful heartbeat (warning after 12 hours; urgent review after 24 hours).
- Supabase inactivity warning emails and project status.

Free-tier observability is limited; document a manual check. Do not add a paid monitoring product.

## 6. Missed runs and retries

Cron Triggers are scheduled executions, not a durable queue. A missed run may not be replayed automatically. The next scheduled invocation should attempt a fresh heartbeat. Do not backfill many writes. Retry only transient failures; authentication/configuration errors require owner correction.

## 7. Critical pause limitation and manual recovery

If the Supabase project is already paused, an ordinary database request cannot wake it. The owner must sign in to the Supabase dashboard and use the provider's restore/resume procedure, then verify the database and RPC before relying on the Worker again. The Worker must report unavailable, not pretend to have restored it.

## 8. Validation before launch

1. Verify current Workers Free limits and Cron availability.
2. Create the restricted RPC and prove the browser cannot call it with arbitrary payloads.
3. Run the Worker manually in a test project, then verify the row timestamp changes.
4. Confirm it cannot access or alter player data.
5. Verify failure logs for wrong secret, permission denial, network timeout and paused database.
6. Verify the three daily Cron times and last-success monitor.
7. Confirm all usage stays within Workers Free and no billing/card is enabled.
8. Confirm the heartbeat does not affect game-time or simulation tests.

## 9. Official references

- Supabase project pausing: https://supabase.com/docs/guides/platform/free-project-pausing
- Cloudflare Workers limits and Cron quotas: https://developers.cloudflare.com/workers/platform/limits/
