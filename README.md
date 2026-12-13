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
