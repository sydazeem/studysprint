# Spec: StudySprint MVP

Status: ready-for-agent

## Problem Statement

A learner wants to memorise question/answer pairs without paper flashcards or a heavyweight app. They need somewhere to collect cards into decks and a study mode that keeps showing the cards they struggle with until those cards stick, without signing up for anything.

## Solution

StudySprint is a tiny web app with no login. Anyone can create a deck, add cards to it (front = question, back = answer), and study it. Study uses Leitner boxes: every card sits in a box from 1 to 5. A correct answer moves the card up one box (max 5) and a wrong answer sends it back to box 1. Each session shows the lowest boxes first, so weak cards always come up early. Box positions are saved, so progress carries over between sessions.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on.
2. As a learner, I want the newest decks listed first, so that the deck I just made is easy to find.
3. As a learner, I want to see how many cards each deck has, so that I know how big it is before opening it.
4. As a learner, I want to create a deck by typing a name, so that I can group related cards.
5. As a learner, I want an error if I submit an empty deck name, so that I don't create unnamed decks.
6. As a learner, I want a name made only of spaces to count as empty, so that blank-looking decks can't sneak in.
7. As a learner, I want an error if my deck name is over 100 characters, so that names stay readable.
8. As a learner, I want my typed input kept in the form when validation fails, so that I can fix it instead of retyping.
9. As a learner, I want validation errors shown inline under the form, so that I can see what went wrong.
10. As a learner, I want to be allowed duplicate deck names, so that I'm not blocked by an arbitrary rule.
11. As a learner, I want to open a deck and see all its cards, so that I can review what's in it.
12. As a learner, I want the cards on the deck page listed oldest first, so that they appear in the order I wrote them.
13. As a learner, I want to see each card's current box on the deck page, so that I can tell which cards I know well.
14. As a learner, I want to add a card with a front (question) and a back (answer), so that I can build up a deck.
15. As a learner, I want an error if the front or back is empty (or only spaces), so that every card is complete.
16. As a learner, I want an error if the front or back is over 200 characters, so that cards stay short enough to study.
17. As a learner, I want leading and trailing whitespace removed from what I type, so that stray spaces don't get saved.
18. As a learner, I want a newly added card to start in box 1, so that new material is studied first.
19. As a learner, I want to see a 404 page if I open a deck that doesn't exist, so that a bad link fails clearly.
20. As a learner, I want a "Study" button on the deck page, so that I can start a session.
21. As a learner, I want the Study button disabled when the deck has no cards, so that I can't start an empty session.
22. As a learner, I want the study page to say "No cards yet" and link back if I go to it for an empty deck, so that I'm not stuck.
23. As a learner, I want each study session to go through every card in the deck once, so that a session has a clear end.
24. As a learner, I want cards in lower boxes shown before cards in higher boxes, so that I practise my weakest cards first.
25. As a learner, I want cards in the same box shown oldest first, so that the order is predictable.
26. As a learner, I want to see only the front of a card at first, so that I can try to recall the answer.
27. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
28. As a learner, I want to grade myself with "Got it" (correct) or "Missed it" (wrong) after seeing the answer, so that I don't have to type answers.
29. As a learner, I want a correct answer to move the card up one box, so that cards I know come up later.
30. As a learner, I want a card in box 5 to stay in box 5 when I get it right, so that the box never goes past the top.
31. As a learner, I want a wrong answer to send the card back to box 1, so that cards I forgot come up first next time.
32. As a learner, I want each answer saved immediately, so that progress isn't lost if I leave mid-session.
33. As a learner, I want to see which box the current card is in, so that I know how well I've been doing on it.
34. As a learner, I want to see my progress through the session (e.g. "3 / 12"), so that I know how many are left.
35. As a learner, I want a "Done: X/Y correct" screen at the end, so that I get a summary of the session.
36. As a learner, I want refreshing the study page to start a fresh session using the saved boxes, so that a refresh never breaks anything.
37. As a learner, I want my box progress kept across sessions and visits, so that study builds up over time.
38. As the operator, I want all database access to happen on the server with the secret key, so that the key never reaches browsers.
39. As the operator, I want RLS enabled with no public policies, so that the publishable key can't read or write data directly.
40. As the operator, I want the database to reject box values outside 1–5 and missing required fields, so that bad data can't be stored even if the app has a bug.
41. As a learner, I want to delete a deck I no longer need, so that my deck list stays tidy.
42. As a learner, I want to be asked "Are you sure?" before a deck is deleted, so that one mis-tap can't remove my work.
43. As a learner, I want the confirmation to name the deck and say how many cards will be deleted with it, so that I know exactly what I'll lose.
44. As a learner, I want to cancel at the confirmation step, so that nothing changes if I change my mind.
45. As a learner, I want a deck's cards deleted along with the deck, so that no orphaned cards are left behind.
46. As a learner, I want to land on the home page after deleting, with the deck gone from the list, so that I can see the delete worked.
47. As a learner, I want an old link to a deleted deck (or its study page) to show the 404 page, so that a stale link fails clearly.
48. As a learner, I want the deck page to show how many of its cards are in each box (1–5), so that I can see my overall progress at a glance.

## Data Model

Two tables in Supabase Postgres, created by one SQL migration in the repo and run by hand in the Supabase SQL editor (no Supabase CLI).

**`decks`**

| Column | Type | Constraints |
|---|---|---|
| `id` | uuid | primary key, default `gen_random_uuid()` |
| `name` | text | not null (1–100 chars after trimming, enforced by the app) |
| `created_at` | timestamptz | not null, default `now()` |

**`cards`**

| Column | Type | Constraints |
|---|---|---|
| `id` | uuid | primary key, default `gen_random_uuid()` |
| `deck_id` | uuid | not null, references `decks(id)` `on delete cascade` |
| `front` | text | not null (1–200 chars after trimming, enforced by the app) |
| `back` | text | not null (1–200 chars after trimming, enforced by the app) |
| `box` | int | not null, default `1`, check `box between 1 and 5` |
| `created_at` | timestamptz | not null, default `now()` |

- **Relationship:** a deck has many cards, and each card belongs to exactly one deck.
- **Index:** `cards(deck_id)`, for loading a deck's cards and counting them.
- **Security:** RLS is enabled on both tables with no policies, so only the server, using the secret key, can read or write.
- **Card counts** on the home page are computed in the query, not stored as a column.
- **Session state** (current card, revealed, correct count) is never stored in the database.

## Leitner Rules

1. Every card has a box from 1 to 5. Lower boxes hold cards that need more practice.
2. A new card starts in box 1.
3. **Correct answer:** the card moves up one box. A card already in box 5 stays in box 5.
4. **Wrong answer:** the card goes back to box 1, whatever box it was in.
5. The new box is saved right after each answer and kept across sessions.
6. **Session order:** a session contains every card in the deck exactly once, sorted by box ascending, then by `created_at` ascending (oldest first) within a box.
7. The order is fixed when the session starts. A card answered during the session is not shown again in that session, even if it dropped to box 1.
8. There are no due dates or time-based scheduling. Every card is studied every session, and only the order depends on the box.

| Current box | Correct → | Wrong → |
|---|---|---|
| 1 | 2 | 1 |
| 2 | 3 | 1 |
| 3 | 4 | 1 |
| 4 | 5 | 1 |
| 5 | 5 | 1 |

## Implementation Decisions

This section covers how the code is structured. What gets stored is in Data Model, the study behaviour in Leitner Rules, and what the user sees in Acceptance Criteria.

- **Data access:** every read and write goes through server components and Server Actions, using one server-only Supabase client built from `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `process.env`. No Supabase client exists in the browser.
- **Dependencies:** `@supabase/supabase-js` is the only new package (ask before installing, per CLAUDE.md).
- **Pure logic modules** (no I/O; this is the testing seam):
  - `nextBox(currentBox, correct) → box` implements Leitner Rules 3–4.
  - `orderForSession(cards) → cards` implements Leitner Rule 6 and doesn't change its input.
  - `validateDeckInput({ name })` and `validateCardInput({ front, back })` trim the fields, then return either the cleaned values or field-level error messages, using the limits in Data Model.
- **Server Actions:**
  - `createDeck(formState, formData)`: validate, insert, revalidate `/`. On failure, return the errors and the submitted values.
  - `createCard(deckId, formState, formData)`: validate, insert (box defaults to 1), revalidate the deck page. On failure, return the errors and the submitted values.
  - `answerCard(cardId, correct)`: read the current box, compute `nextBox`, save it, return the new box. Single-card update, no locking.
  - `deleteDeck(deckId)`: delete the deck (its cards go with it through `on delete cascade`), revalidate `/`, then redirect to `/`. Deleting a deck that's already gone is not an error: it still redirects to `/`.
- **Deleting needs a grant:** a migration grants `delete` on `decks` to `service_role`. No grant on `cards` is needed, because Postgres runs the cascade as the table owner.
- **Study page split:** a server component loads the deck's cards and orders them with `orderForSession`, then passes the list to a client component. The client component runs the reveal → grade → next loop and calls `answerCard`.
- **Unknown deck id:** both deck routes call `notFound()`.
- **Styling:** plain Tailwind, simple centred layout, no component library.

## Acceptance Criteria

**Decks**
- [ ] `/` lists every deck, newest first, each showing its name and card count.
- [ ] Submitting a valid name on `/` creates the deck, and it appears at the top of the list.
- [ ] An empty, whitespace-only or 101+ character name is rejected with an inline error. Nothing is saved, and the typed value stays in the field.
- [ ] A 100-character name is accepted. Saved names are trimmed.
- [ ] Two decks can have the same name.

**Deck progress**
- [ ] `/decks/[id]` shows a "Progress" section above the add-card form with five tiles, Box 1 to Box 5, each showing how many of the deck's cards are in that box.
- [ ] An empty deck shows 0 in every tile. The counts always add up to the deck's card count.
- [ ] After a study session, the tiles show the updated counts.

**Cards**
- [ ] `/decks/[id]` shows the deck name and all its cards, oldest first, each showing front, back and current box.
- [ ] Submitting a valid front and back creates a card in box 1, and it appears in the list.
- [ ] An empty, whitespace-only or 201+ character front or back is rejected with an inline error for that field. Nothing is saved, and the typed values stay in the form.
- [ ] A 200-character front or back is accepted. Saved values are trimmed.
- [ ] `/decks/[id]` and `/decks/[id]/study` with an unknown id show the 404 page.

**Study**
- [ ] The Study button is disabled when the deck has 0 cards. Opening `/decks/[id]/study` directly for an empty deck shows "No cards yet" with a link back to the deck.
- [ ] A session shows every card exactly once, in the order from Leitner Rule 6.
- [ ] Each card first shows only its front, its "Box N" label and "i / total" progress. "Show answer" reveals the back and the "Got it" / "Missed it" buttons.
- [ ] "Got it" (correct) and "Missed it" (wrong) update the card's saved box as in the Leitner Rules table, then move on to the next card.
- [ ] After the last card, a "Done: X/Y correct" screen shows the correct count.
- [ ] Refreshing mid-session starts a new session ordered by the saved boxes. Answers already given stay saved.
- [ ] Box changes show on the deck page and affect the order of the next session.

**Deleting decks**
- [ ] The deck page has a "Delete deck" button. Clicking it doesn't delete anything: it asks "Are you sure?", naming the deck and its card count, and warns that this can't be undone.
- [ ] Cancel closes the confirmation and changes nothing.
- [ ] Confirming deletes the deck and all its cards, then shows `/` without the deck.
- [ ] Afterwards, `/decks/[id]` and `/decks/[id]/study` for the deleted deck show the 404 page.

**Non-functional**
- [ ] No Supabase client or secret key appears in client bundles. All database access happens in server code.
- [ ] RLS is enabled on `decks` and `cards`, and no policies exist.
- [ ] The database rejects a `box` outside 1–5 and null `name`, `front`, `back` or `deck_id`.
- [ ] `.env.example` lists `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with no values, and no `.env` file is committed.
- [ ] `npm test`, `npm run lint` and `npm run build` all pass.
- [ ] Unit tests cover `nextBox`, `orderForSession`, `validateDeckInput` and `validateCardInput` as described in Testing Decisions.
- [ ] The app is deployed on Vercel and works against the Supabase database.

## Testing Decisions

- Good tests check external behaviour through a module's public interface (inputs → outputs), not internals. They must not call a real Supabase project or the network, and must not render React.
- The seam is the set of pure logic modules. Write the tests first (per CLAUDE.md):
  - **Leitner rule:** correct from each of boxes 1–4 goes up one; correct at box 5 stays at 5; wrong from any box goes to 1.
  - **Session ordering:** lower boxes come first; ties are broken oldest first; an empty list gives an empty list; the input array isn't changed.
  - **Validation:** valid input passes and comes back trimmed; empty or whitespace-only input is rejected for each field; exactly 100 (deck) or 200 (card) chars is accepted, one more is rejected; lengths are counted after trimming.
  - **Box counts:** `boxCounts(cards)` gives five counts for boxes 1–5: all zeros for an empty list; correct counts for a mixed deck; the counts add up to the number of cards; the input isn't changed.
  - **Card count wording:** `cardCountLabel(n)` gives "0 cards", "1 card" and "2 cards". The home page list and the delete confirmation both use it.
- Server Actions and data-layer functions (`src/lib/decks.ts`, `src/lib/cards.ts`) may have unit tests that mock the Supabase client, `next/cache` and `next/navigation` with `vi.mock`. Such tests cover the outcomes callers depend on: what is returned or thrown, and whether revalidation and redirects happen and in what order. Example: `deleteDeck` and `removeDeck` (ticket 06).
- Pages and the database itself are not unit-tested. They are checked by hand with `npm run dev` and a successful `npm run build`.
- There are no existing tests to follow (fresh repo). Use Vitest with plain `describe`/`it` tests next to the modules.

## Out of Scope

- Login, users, ownership, per-browser scoping
- Editing decks or cards, and deleting single cards
- Undoing a delete, or restoring a deleted deck
- Resetting progress, review history, and statistics beyond the per-box counts on the deck page
- Due dates or day-based Leitner scheduling
- Typing answers or automatic answer checking
- Search, import/export, dark mode, deck descriptions
- End-to-end or component tests
- Any AI features or paid APIs

## Further Notes

- Junk decks can be deleted in the app (ticket 06). Single junk cards can still only be removed by hand in the Supabase dashboard. That's acceptable for this 2-hour assignment.
- There is no login, so anyone with the link can delete any deck, just as anyone can create one. This is a known trade-off of the no-login design, not a bug.
- `on delete cascade` removes a deck's cards when the deck is deleted, whether that happens in the app or by hand in the dashboard.
- `SUPABASE_SECRET_KEY` must only be used in server-only modules, never imported into a client component.
