# 05: Study a deck with Leitner boxes

**What to build:** A learner clicks Study and works through every card in the deck once, lowest box first and oldest first within a box. For each card they see the front, click "Show answer" to see the back, and grade themselves "Got it" (correct) or "Missed it" (wrong). Correct moves the card up one box (max 5) and Wrong sends it back to box 1. The new box is saved immediately. A "Box N" label and "i / total" progress are shown throughout, and the session ends on "Done: X/Y correct". The spec's Leitner Rules section is the source of truth for this behaviour.

**Blocked by:** 04

**Status:** ready-for-agent

- [ ] `nextBox` is written test-first. Tests cover: correct from boxes 1–4 goes up one; correct at box 5 stays at 5; wrong from every box goes to 1.
- [ ] `orderForSession` is written test-first. Tests cover: lower boxes come first; ties are oldest first; an empty list gives an empty list; the input isn't changed.
- [ ] The card order is computed on the server with `orderForSession`, and the ordered list is passed to a client component that runs reveal → grade → next.
- [ ] Each "Got it"/"Missed it" click calls an `answerCard` Server Action that saves the box from `nextBox` before moving to the next card.
- [ ] Every card appears exactly once per session. A card answered Wrong is not shown again in the same session.
- [ ] The "Box N" label and "i / total" progress are visible for each card. After the last card, "Done: X/Y correct" is shown.
- [ ] An empty deck shows "No cards yet" with a link back to the deck. An unknown deck id shows the 404 page.
- [ ] Refreshing mid-session starts a new session from the saved boxes. Earlier answers stay saved.
- [ ] After a session, the deck page shows the updated boxes and the next session's order reflects them.
- [ ] `npm test`, `npm run lint` and `npm run build` pass.
- [ ] If ticket 02 is done: after pushing, the feature works on the live Vercel URL, and no Supabase secret key appears in client bundles.
