-- Ticket 06: let the app delete decks. Run by hand in the Supabase SQL editor, after 0002.
-- Safe to re-run: granting a privilege that is already granted changes nothing.

-- The server's secret key acts as service_role, which until now could only select and insert.
grant delete on public.decks to service_role;

-- No grant on public.cards is needed. A deck's cards are removed by the existing
-- `on delete cascade` foreign key (0002), and Postgres runs that cascade as the
-- table owner, not as service_role.

-- Optional check, run after the grant. Expect DELETE, INSERT and SELECT:
--   select privilege_type
--   from information_schema.role_table_grants
--   where table_schema = 'public' and table_name = 'decks' and grantee = 'service_role'
--   order by privilege_type;
