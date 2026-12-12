# Contributing to OnlyFlakes ❄️

A short guide so we can all work at the same time without breaking each other's work.

## The one rule

**`main` must always run.** Vercel deploys from `main`, and that is what we demo.

## The app

- **`app/` is the app we ship.** Build there.
- `demo/` is an earlier prototype and serves only as a parts bin. Its live weather, video and animation code is being folded into `app/`. Don't start new work in `demo/`.
- Run it locally from the repository root, then open http://127.0.0.1:8000/app/

  ```sh
  python3 -m http.server 8000 --bind 127.0.0.1
  ```

## Workflow (every 10–15 minutes)

1. **Get the latest:** `git switch main && git pull`
2. **Branch per task:** `git switch -c <role>-<topic>`, for example `art-snowwoman`, `copy-oslo-posts` or `brains-melt-speed`
3. **Work only in your own files** (see the table below). Keep changes small.
4. **Check it runs:** reload the page, click through your part, and make sure the browser console shows no errors.
5. **Update and push:**

   ```sh
   git pull --rebase origin main
   git push -u origin <your-branch>
   ```

6. **Open a pull request into `main`.** Use a one-line title that says what changed.
7. **Nico merges.** If your pull request touches someone else's files, tag them in the description.

Small and often beats big and late. A pull request that changes a few lines gets merged in a minute. One that rewrites everything at 1:45 does not.

## Who edits what

| Role | Owns |
|---|---|
| **Art** | Creator art, `app/assets/` (images, videos, animations), visual effects and styles |
| **Brains** | Weather, the melt formula, tips, saved state and media playback |
| **Copy** | Creator names, bios, posts, members-only reveals and media captions |
| **Deck** | Layout, screens, the presentation walkthrough and the Vercel deploy |

`app/README.md` lists the exact files for each role. If you need a change in someone else's file, ask them, or keep it to a few lines and mention it in your pull request.

## Adding a video or animation

1. Drop the file in `app/assets/video/` (MP4) or `app/assets/anim/` (Lottie JSON).
2. Add one entry for it in the creators data, following the example in `app/README.md`.
3. Keep clips short, looping and small: about 3–8 seconds, under 5 MB, MP4 (H.264), no sound needed. Compress before committing.

## Content rules

- **Keep everything PG.** The "spicy" content is accessories only: scarves, carrots, berets, earmuffs.
- **The repo is public.** Never commit API keys, tokens, passwords or `.env` files. If you commit one by mistake, tell the team immediately so it can be revoked. Deleting the file is not enough.
- **No personal data.** Don't include real people's photos, names or contact details without their consent.
- **Only assets we may use:** our own work, or free-licensed material with credit noted in the pull request.
- **No file over 10 MB.**

## When things go wrong

- **Merge conflict in your own file:** fix it, re-test, push.
- **Merge conflict in someone else's file:** stop and ask them. Don't overwrite their work.
- **`main` is broken:** say so in the team chat right away. The person who merged last reverts or fixes it.

## Timeline

- **1:10:** first merge. Everything that runs goes into `main`.
- **1:50:** **feature freeze.** Only fixes from here on. Deck deploys and we rehearse the demo.
