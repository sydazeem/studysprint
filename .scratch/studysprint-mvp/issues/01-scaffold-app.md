# 01: Scaffold the app with tests, lint and build working

**What to build:** A runnable Next.js app (App Router, TypeScript) with Tailwind and Vitest set up. A developer can start it locally and see a placeholder StudySprint home page, and the project's test, lint and build commands all pass. This is the base every later ticket builds on.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Ask the user before installing any npm package (per CLAUDE.md), listing each one and why it's needed.
- [ ] `npm run dev` serves a placeholder home page titled "StudySprint", styled with Tailwind.
- [ ] Vitest is configured and `npm test` runs and passes at least one trivial test.
- [ ] `npm run lint` and `npm run build` pass.
- [ ] A committed `.env.example` lists `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with no values. No `.env` file is committed.
- [ ] No Supabase code yet.
