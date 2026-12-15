-- Keep-alive v2 (15 Dec 2026): the ping now WRITES to the database.
--
-- Why. v1 (20261123000000_keep_alive.sql) only ran `select now()`. The
-- project was still paused twice (around 3 Dec and 14 Dec 2026) while the
-- twice-weekly read pings were succeeding, so a read-only call is not counted
-- as activity by the free plan. Each ping now updates a row in a real table.
--
-- Safety. The ping still uses only the publishable (anon) key, so no secret
-- is needed in GitHub:
-- - the table has RLS on and no grants: anon cannot read or write it directly;
-- - anon can only call keep_alive(), which always updates the same single row
--   (id = 1), so repeated calls cannot grow the table;
-- - security definer with an empty search_path and fully qualified names.
-- Safe to re-run.

create table if not exists public.keep_alive_pings (
  id smallint primary key default 1 check (id = 1),
  pinged_at timestamptz not null default now(),
  pings bigint not null default 0
);

alter table public.keep_alive_pings enable row level security;
revoke all on table public.keep_alive_pings from public, anon, authenticated;

create or replace function public.keep_alive()
returns timestamptz
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  t timestamptz;
begin
  insert into public.keep_alive_pings as k (id, pinged_at, pings)
  values (1, now(), 1)
  on conflict (id) do update
    set pinged_at = excluded.pinged_at, pings = k.pings + 1
  returning k.pinged_at into t;
  return t;
end
$$;

revoke all on function public.keep_alive() from public;
grant execute on function public.keep_alive() to anon;
