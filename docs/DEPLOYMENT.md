# Deployment (GitHub Pages)

The site is static. GitHub Actions builds it and publishes it to GitHub Pages. There are no servers and no recurring costs.

## One-time setup (repository owner)

1. **Settings → Pages → Build and deployment → Source: `GitHub Actions`.** No branch needs to be picked.
2. Merge the working branch into `main`. That push runs **Deploy to GitHub Pages** (`.github/workflows/deploy.yml`).
3. When the run is green, the site is at **https://rjovicic.github.io/BellaGrooming/**.

You can also start a deploy by hand: Actions → _Deploy to GitHub Pages_ → _Run workflow_.

## What the workflows do

| Workflow     | When                                               | Steps                                                                                  |
| ------------ | -------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `ci.yml`     | every PR, every push to a branch other than `main` | `npm ci` → `npm run check` → build for the Pages subpath → build for a root domain     |
| `deploy.yml` | push to `main`, manual run                         | `npm ci` → `npm run check` → `npm run build` → upload `dist/` → `actions/deploy-pages` |

`deploy.yml` uses the minimal permissions Pages needs: `pages: write`, `id-token: write`, `contents: read`.

The `pages` concurrency group lets only one deploy run at a time. A deploy that is already running is not cancelled.

## Base path and site URL

`astro.config.mjs` reads two environment variables, so no URL is hard-coded:

| Variable    | Default                      | Used for                                          |
| ----------- | ---------------------------- | ------------------------------------------------- |
| `SITE_URL`  | `https://rjovicic.github.io` | canonical URL, Open Graph image, sitemap, JSON-LD |
| `BASE_PATH` | `/BellaGrooming/`            | path prefix of every asset and link               |

`BASE_PATH` is case-sensitive and must match the repository name.

In the deploy workflow both variables come from **repository variables** of the same name (Settings → Secrets and variables → Actions → Variables). The defaults above apply when they are unset.

## Verifying a deploy

```bash
npm ci && npm run build && npm run qa    # same checks, locally, under /BellaGrooming/
```

After the first deploy, open the live URL on a phone and check three things:

- The phone number opens the dialer.
- WhatsApp opens a chat with the pre-filled message.
- The gallery opens full-size photos.

## Rollback

Revert the offending commit on `main` (`git revert <sha>` and push). The workflow redeploys the previous state.

Alternatively, re-run an older successful _Deploy to GitHub Pages_ run from the Actions tab.

## Notes

- Dependabot (`.github/dependabot.yml`) opens monthly PRs for npm packages and for the action versions pinned in the workflows. CI checks each one before you merge it.
- GitHub Pages is free for public repositories. The site uses no other paid service.
