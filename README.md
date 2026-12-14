# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes.
Next.js (App Router, TypeScript), Tailwind, Vitest. Package manager: npm.
Tailwind v4 is wired as a Turbopack CSS loader in `next.config.ts`, so dev and build must use Turbopack (the Next 16 default), not `--webpack`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values (never commit .env files)
npm run dev                  # http://localhost:3000
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run the Vitest suite once |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Generate Next route types, then `tsc --noEmit` |
| `npm run build` | Production build |

The PRD and tickets live in `.scratch/studysprint-mvp/`.

## Deployment

Deployed on Vercel. Every push to `main` redeploys production automatically.
`SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in the Vercel project settings, not in the repo.

## Assignment Details

### Links

- **Git repository:** https://github.com/sydazeem/studysprint/tree/main
- **Live application (Vercel):** https://studysprint-np41in4oo-lmkr1.vercel.app/

### PRD

The PRD is [`.scratch/studysprint-mvp/spec.md`](.scratch/studysprint-mvp/spec.md). It contains:

- **Testable acceptance criteria:** checkbox lists for decks, cards, study mode, deleting a deck, deck progress, and data/security.
- **Out-of-scope list:** login, editing, undo, statistics beyond per-box counts, due dates, typed answers, search/import/export, end-to-end tests and AI features.
- **Data model:** the `decks` and `cards` tables with their columns, constraints, `on delete cascade` and the `cards(deck_id)` index.
- **Exact Leitner rules:**
  - Every card has a box from 1 to 5, and new cards start in box 1.
  - A correct answer moves a card up one box, to a maximum of 5.
  - A wrong answer sends a card back to box 1.
  - A session shows each card once, lower boxes first and oldest first within a box.

### Tickets

The project has seven vertical-slice tickets in [`.scratch/studysprint-mvp/issues/`](.scratch/studysprint-mvp/issues/). Each one has its dependencies listed:

| # | Ticket | Blocked by |
|---|---|---|
| 01 | Scaffold the app | None |
| 02 | Deploy to Vercel | 01 |
| 03 | Create and list decks | 01 |
| 04 | Add cards to a deck | 03 |
| 05 | Study a deck with Leitner boxes | 04 |
| 06 | Delete a deck | 04 |
| 07 | Show box progress on the deck page | 05 |

### Tests

`npm test` runs 48 Vitest tests in 9 files, all passing. They cover:

- **Leitner rules:**
  - `nextBox`: a correct answer in boxes 1–4 moves the card up one box, a correct answer in box 5 keeps it in box 5, and a wrong answer from any box sends it to box 1.
  - `orderForSession`: lower boxes come first, older cards come first within a box, an empty list stays empty, and the input list isn't changed.
- **Validation:**
  - `validateDeckInput` and `validateCardInput`: required fields, whitespace-only input rejected, the 100- and 200-character limits checked at the boundary, and values trimmed.
- **Other:**
  - `cardCountLabel`: the singular and plural wording.
  - `boxCounts`: five per-box counts for the deck progress tiles, including an empty deck, counts that add up to the card count, and an unchanged input.
  - `removeDeck` and `deleteDeck`: database errors, malformed ids, and the order of refresh and redirect.

### Reflection

#### Grill-me session answers

The session was capped at 8 questions. I accepted these recommendations:

| # | Question | Decision |
|---|---|---|
| Q1 | Shared data or per-browser ownership? | One shared, global set of decks. No user or owner concept. |
| Q2 | What is a study session? | One pass over every card, lowest box first and oldest first within a box, ending on "Done: X/Y correct". No dates or due logic. |
| Q3 | How is an answer graded? | Show the front, click "Show answer", then self-grade with two buttons. No typed answers. |
| Q5 | Where does box state live? | One `box` column (1–5, default 1) on `cards`, saved right after each answer. No history table. |
| Q6 | Reset progress and stats? | Neither. Study shows only a "Box N" label and a "3 / 12" progress count. |
| Q7 | How is the database accessed? | Server code only, using `SUPABASE_SECRET_KEY`. RLS is on with no policies, and there is no Supabase client in the browser. |
| Q8 | Which pages? | Exactly three routes: `/`, `/decks/[id]` and `/decks/[id]/study`. |

#### Where I disagreed

**Q4, what users can create, edit and delete.** Claude recommended create and delete for decks and cards, with no editing. I disagreed and chose an even smaller option (B): **create only**, so decks and cards can only be added. The reason was to keep the MVP as small as possible within the 2-hour budget.

Later, ticket 06 added deleting a whole deck (its cards go with it). Editing anything and deleting a single card are still out of scope. Ticket 07 added a read-only "Progress" row on the deck page, showing how many cards are in each box. That narrows the Q6 "no stats" decision, while resetting progress is still out.

#### Out of scope

These were deliberately left out (see the PRD's Out of Scope section):

- Login, users and ownership. Anyone with the link can create or delete decks, which is a known trade-off.
- Editing decks or cards, and deleting single cards.
- Undoing a delete.
- Resetting progress, review history, and statistics beyond the per-box counts on the deck page.
- Due dates or day-based Leitner scheduling.
- Typing answers or automatic answer checking.
- Search, import/export, dark mode and deck descriptions.
- End-to-end and component tests.
- AI features and paid APIs.
