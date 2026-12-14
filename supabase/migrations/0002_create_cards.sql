-- Ticket 04: cards table. Run by hand in the Supabase SQL editor, after 0001.
-- Front/back length (1-200 chars after trimming) is validated by the app (validateCardInput);
-- the check constraints below are a database backstop for the same rule.

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  front text not null,
  back text not null,
  box int not null default 1,
  created_at timestamptz not null default now()
);

-- Drop-then-add keeps this file safe to re-run and replaces any older version of the rules.
alter table public.cards drop constraint if exists cards_box_check;
alter table public.cards
  add constraint cards_box_check check (box between 1 and 5);

alter table public.cards drop constraint if exists cards_front_check;
alter table public.cards
  add constraint cards_front_check check (char_length(btrim(front)) between 1 and 200);

alter table public.cards drop constraint if exists cards_back_check;
alter table public.cards
  add constraint cards_back_check check (char_length(btrim(back)) between 1 and 200);

-- For loading a deck's cards and counting them.
create index if not exists cards_deck_id_idx on public.cards (deck_id);

-- RLS on with no policies: only the server, using the secret key, can read or write.
alter table public.cards enable row level security;

-- Newer Supabase projects don't grant table access to API roles by default.
-- The server's secret key acts as service_role, so grant only what the app uses:
-- select/insert for this ticket, update for answerCard in ticket 05.
grant select, insert, update on public.cards to service_role;
