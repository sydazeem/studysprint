# 02: Deploy to Vercel early, with automatic redeploys

**What to build:** The scaffolded app is live on a public Vercel URL, and every push to the production branch redeploys it automatically. From here on, each finished ticket goes live just by being pushed. The Supabase environment variables are set in Vercel now, so later tickets that talk to the database work on the live site without more setup.

**Blocked by:** 01

**Status:** ready-for-human (needs the user's GitHub, Vercel and Supabase accounts)

- [ ] A GitHub repository exists for the project and the local repo is pushed to it. (There is no remote yet; the only local branch is `master`.)
- [ ] The production branch is agreed and used consistently. `master` is the only local branch, but `main` is the expected default, so either rename `master` to `main` or set Vercel's production branch to `master`.
- [ ] A Supabase project exists, and its URL and secret key are set in Vercel as `SUPABASE_URL` and `SUPABASE_SECRET_KEY` for Production (and Preview if wanted). They are never committed or printed.
- [ ] The Vercel project is linked to the GitHub repo and the placeholder home page loads at the production URL.
- [ ] Pushing a trivial change to the production branch triggers a new deployment that goes live with no manual steps.
