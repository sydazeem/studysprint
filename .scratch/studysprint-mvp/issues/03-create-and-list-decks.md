# 03: Create and list decks

**What to build:** On the home page, a learner sees every deck (newest first) and can create a new one by typing a name. Invalid names are rejected with an inline error that keeps what they typed. This is the first slice through the database: the `decks` table, the server-only Supabase access path and deck validation. See the Data Model section of the spec for the table definition.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Ask the user before installing `@supabase/supabase-js`.
- [ ] A SQL migration in the repo creates `decks` as described in the spec's Data Model, with RLS enabled and no policies. The user runs it in the Supabase SQL editor.
- [ ] Database access uses a single server-only Supabase client built from `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `process.env`. It is never imported into a client component.
- [ ] `validateDeckInput` is written test-first. Tests cover: a valid name is accepted and trimmed; empty and whitespace-only names are rejected; 100 chars is accepted; 101 is rejected; length is counted after trimming.
- [ ] The home page lists all decks, newest first.
- [ ] Submitting a valid name creates the deck, and it appears at the top of the list.
- [ ] An invalid name shows an inline error under the form. Nothing is saved, and the typed value stays in the field.
- [ ] Two decks can have the same name.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.
- [ ] If ticket 02 is done: after pushing, the feature works on the live Vercel URL.
