# 07: Show box progress on the deck page

**What to build:** At the top of the deck page, under the deck name, a "Progress" section shows five tiles, Box 1 to Box 5, each with how many of the deck's cards are in that box. A learner can see at a glance how far along a deck is. Each card keeps its own "Box N" label in the list. User story 48 and the spec's "Deck progress" acceptance criteria are the source of truth.

**Blocked by:** 05

**Status:** ready-for-agent

- [ ] `boxCounts(cards)` is written test-first. Tests cover: an empty list gives `[0, 0, 0, 0, 0]`; a mixed deck gives the right count per box; the counts add up to the number of cards; the input isn't changed.
- [ ] A `BoxProgress` component shows a "Progress" heading and five tiles ("Box N" label and count), styled like the existing cards. Screen readers hear each tile as "Box N: X cards".
- [ ] The deck page renders `BoxProgress` between the header and the add-card form, using the cards it already loads. No new query and no schema change.
- [ ] An empty deck shows 0 in every tile.
- [ ] After a study session, the deck page shows the updated counts.
- [ ] The five tiles fit in one row on a phone-width screen.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.
