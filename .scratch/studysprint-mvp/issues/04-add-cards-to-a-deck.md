# 04: Add cards to a deck

**What to build:** A learner opens a deck from the home page and sees its cards, oldest first, each with its front, back and current box. They can add a card with a front (question) and back (answer), and it lands in box 1. The home page now shows each deck's card count, and the deck page has a Study button that's disabled while the deck is empty. Opening a deck that doesn't exist shows the 404 page. See the spec's Data Model for the `cards` table.

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] A SQL migration creates `cards` as described in the spec's Data Model: `box` check between 1 and 5, default 1; `deck_id` references `decks` with `on delete cascade`; an index on `deck_id`; RLS enabled with no policies.
- [ ] `validateCardInput` is written test-first. Tests cover: valid input is accepted and trimmed; an empty or whitespace-only front or back is rejected with an error for that field; 200 chars is accepted; 201 is rejected; length is counted after trimming.
- [ ] Each deck on the home page links to its deck page and shows its card count.
- [ ] The deck page shows the deck name and its cards, oldest first, with front, back and box.
- [ ] Submitting a valid card creates it in box 1, and it appears in the list.
- [ ] Invalid input shows inline field errors. Nothing is saved, and the typed values stay in the form.
- [ ] An unknown deck id shows the 404 page.
- [ ] A Study button links to the study route and is disabled when the deck has 0 cards. The study route itself is built in ticket 05.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.
- [ ] If ticket 02 is done: after pushing, the feature works on the live Vercel URL.
