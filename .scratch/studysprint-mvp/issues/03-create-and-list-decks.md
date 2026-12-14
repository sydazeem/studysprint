# 03: Create and list decks

**What to build:** On the home page, a learner sees every deck (newest first) and can create a new one by typing a name. Invalid names are rejected with an inline error that keeps what they typed. This is the first slice through the database: the `decks` table, the server-only Supabase access path and deck validation. See the Data Model section of the spec for the table definition.

**Blocked by:** 01

**Status:** done

- [x] Ask the user before installing `@supabase/supabase-js`.
- [x] A SQL migration in the repo creates `decks` as described in the spec's Data Model, with RLS enabled and no policies. The user runs it in the Supabase SQL editor.
- [x] Database access uses a single server-only Supabase client built from `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `process.env`. It is never imported into a client component.
- [x] `validateDeckInput` is written test-first. Tests cover: a valid name is accepted and trimmed; empty and whitespace-only names are rejected; 100 chars is accepted; 101 is rejected; length is counted after trimming.
- [x] The home page lists all decks, newest first.
- [x] Submitting a valid name creates the deck, and it appears at the top of the list.
- [x] An invalid name shows an inline error under the form. Nothing is saved, and the typed value stays in the field.
- [x] Two decks can have the same name.
- [x] `npm test`, `npm run lint` and `npm run build` pass.
- [x] If ticket 02 is done: after pushing, the feature works on the live Vercel URL.

## Comments

- Done in `d4bcd31`; works locally and on the live Vercel URL.
- The Supabase project doesn't grant table access by default, so the migration grants `select, insert` on `decks` to `service_role`. Ticket 04's `cards` migration needs the same, plus `update` for `answerCard`.
- The migration adds a database check constraint (1–100 chars after trimming) as a backstop. It replaced a hand-made 80-char constraint that didn't match the spec.
- Vercel needed `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set for Production and a redeploy.
- Card counts on the home page (spec story 3) are deferred to ticket 04, where the `cards` table is created.
