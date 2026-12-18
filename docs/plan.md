# The site as it stands

What is on rexchao.com now and why. History lives in git; this file holds only what is current.

## Where facts come from

Every claim about a project must come from that project's current source, read at the time of writing. Never from this repo's history, old screenshots, or a stale local copy.

- **Edition:** the GitHub repo `rexchao1/Edition`, default branch. On Mickey's Mac mini the current checkout is `~/Projects/rexchao1-marble`; `~/Projects/Edition` and `~/Projects/Marble` there are old copies (last commit 2026-11-25) and gave the site stale copy once. Useful docs: `docs/chat.md` (the tutor), `docs/lab.md` (the AI lab), `docs/ci.md`, `docs/architecture.md`.
- **Tooey:** the owner app, `rexchao1/tooey-bots` (private; `~/Projects/tooey-bots`). Screens are shot from `pnpm dev` (its made-up Osteria Lucia). The forecast figures come from the older `tooeyai/tooeyapp`, whose model is moving into tooey-bots.
- **Dental front desk:** private. Only the test-data screen and the counts Rex gave.
- **ROB:** `rexchao1/ROB` (public).
- **Rex's own words** (the intro paragraph, the "On my mind" notes): keep exactly as written, fixing grammar only when asked.

## Content rules

- For recruiters. No awards to show. Rex's setup in "How I work" is only what he really uses (agents ranked Codex, Claude Code, Antigravity, all in T3 Code); never cite projects he doesn't use there.
- No private data in any image or copy: no real patient, customer, grade or restaurant data.
- Avoid: the landing-page look (colour bands, device mockups, giant stat callouts, pill buttons), mono eyebrow labels, 01/02 numbering, invented details about Rex.

## How it's built

- Home (`src/Home.tsx`): name and intro in a sticky left column with the GitHub card and contact; project cards on the right, then ROB, experience, how I work, on my mind, off the clock.
- Project pages at `/<id>` (`src/ProjectPage.tsx`): shots on the left, write-up on the right. Cards grow into them with the View Transitions API (`src/App.tsx`). `scripts/routes.mjs` copies index.html into `dist/<id>/` so direct links work on GitHub Pages and Vercel.
- Content is all in `src/content.ts`. Tech marks are `src/logos.ts` (Simple Icons, CC0).
- GitHub card: `scripts/github.mjs` reads the public contribution calendar into `src/github.json` before each build; the deploy workflow also runs every morning and commits the json when it changed, which redeploys both hosts.

## Deploy

A push to the public repo's `main` (`rexchao1/rexchao1.github.io`) deploys GitHub Pages through `.github/workflows/deploy.yml`, and Vercel builds rexchao.com from the same branch. Only with Rex's go-ahead.

## Open

- The resume PDF (`public/Rex_Chao.pdf`) still says Computer Science; Rex supplies the new one.
- Rex to confirm: the off-the-clock one-liners, "Engineer on BChat", a line about StudioApp.ai.
