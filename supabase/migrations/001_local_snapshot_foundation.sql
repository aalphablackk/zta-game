-- Optional, unexecuted foundation for owner-scoped portable snapshots.
-- These snapshots are NOT authoritative financial progression or competition scores.
create table public.player_snapshots (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  schema_version integer not null check (schema_version > 0),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 1000000)
);
alter table public.player_snapshots enable row level security;
revoke all on public.player_snapshots from anon, authenticated;
grant select, insert, delete on public.player_snapshots to authenticated;
create policy "owner reads snapshot" on public.player_snapshots for select to authenticated using (owner_id = auth.uid());
create policy "owner creates snapshot" on public.player_snapshots for insert to authenticated with check (owner_id = auth.uid() and revision = 1);
create policy "owner deletes snapshot" on public.player_snapshots for delete to authenticated using (owner_id = auth.uid());

-- No direct update grant; compare-and-swap via explicit authenticated RPC.
create function public.replace_player_snapshot(expected_revision bigint, new_schema integer, new_payload jsonb)
returns bigint language plpgsql security definer set search_path = '' as $$
declare next_revision bigint;
begin
  if auth.uid() is null or expected_revision < 1 then raise exception 'Not authorised or invalid revision'; end if;
  update public.player_snapshots
     set revision = revision + 1, schema_version = new_schema, payload = new_payload, updated_at = now()
     where owner_id = auth.uid() and revision = expected_revision
     returning revision into next_revision;
  if next_revision is null then raise exception 'Snapshot conflict: keep both copies'; end if;
  return next_revision;
end
$$;
revoke all on function public.replace_player_snapshot(bigint, integer, jsonb) from public, anon;
grant execute on function public.replace_player_snapshot(bigint, integer, jsonb) to authenticated;
