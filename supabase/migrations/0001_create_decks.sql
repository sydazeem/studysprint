-- Ticket 03: decks table. Run by hand in the Supabase SQL editor.
-- Name length (1-100 chars after trimming) is validated by the app (validateDeckInput);
-- the check constraint below is a database backstop for the same rule.

create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

-- Drop-then-add keeps this file safe to re-run and replaces any older version of the rule.
alter table public.decks drop constraint if exists decks_name_check;
alter table public.decks
  add constraint decks_name_check check (char_length(btrim(name)) between 1 and 100);

-- RLS on with no policies: only the server, using the secret key, can read or write.
alter table public.decks enable row level security;

-- Newer Supabase projects don't grant table access to API roles by default.
-- The server's secret key acts as service_role, so grant only what the app uses.
grant select, insert on public.decks to service_role;
