# 06: Delete a deck, with an "Are you sure?" step

**What to build:** On the deck page, a learner clicks "Delete deck". Nothing is deleted yet: a confirmation step asks "Are you sure?", names the deck, says how many cards will be deleted with it, and warns that this can't be undone. Cancel closes it and changes nothing. Confirming deletes the deck and all its cards, then takes the learner to the home page, where the deck is no longer listed. Old links to the deck show the 404 page. User stories 41–47 and the spec's "Deleting decks" acceptance criteria are the source of truth.

**Blocked by:** 04

**Status:** ready-for-agent

- [ ] `cardCountLabel(n)` is written test-first. Tests cover: 0 → "0 cards", 1 → "1 card", 2 → "2 cards". The home page uses it in place of its inline wording.
- [ ] A SQL migration grants `delete` on `decks` to `service_role`, and is run by hand in the Supabase SQL editor. Cards are removed by the existing `on delete cascade`; no grant on `cards` is needed.
- [ ] A `deleteDeck(deckId)` Server Action deletes the deck, revalidates `/` and redirects to `/`. An unknown or malformed id is not an error: it still redirects to `/`.
- [ ] The deck page has a "Delete deck" button, set apart from the main actions and styled as a destructive action.
- [ ] Clicking it shows the confirmation inline, without deleting: "Delete "<deck name>" and its N cards? This can't be undone." with "Delete deck" and "Cancel" buttons. "1 card" and "0 cards" read correctly.
- [ ] Cancel hides the confirmation and changes nothing. Focus returns to the "Delete deck" button.
- [ ] While the delete runs, the confirm button is disabled and says "Deleting…", so a double click can't send it twice.
- [ ] After a delete, `/` doesn't list the deck, and `/decks/[id]` and `/decks/[id]/study` for that id show the 404 page.
- [ ] The confirmation works on a phone screen: full-width buttons, at least 48px tall.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.
- [ ] If ticket 02 is done: after pushing, deleting works on the live Vercel URL.
