# Deployment

GitHub Pages serves everything a visitor opens: the game, the design deck, and
the build story. Replit hosting is optional.

## Production URLs

| What | GitHub Pages | Replit autoscale path (optional copy) |
|---|---|---|
| Game | https://okhp3.github.io/glee-fully-chai-chasers/ | `/` |
| Design deck | https://okhp3.github.io/glee-fully-chai-chasers/chai-chasers-slides/ | `/chai-chasers-slides/` |
| Build story | https://okhp3.github.io/glee-fully-chai-chasers/chai-chasers-video/ | `/chai-chasers-video/` |

The deck and build story used to be served only from
`https://glee-fully-chai-chasers.replit.app/`. The game's links to them are now
relative to wherever the game itself is served.

## How the Pages site is built

A push to `main` runs `.github/workflows/deploy.yml`, which runs:

```bash
pnpm run build:pages
```

1. `pnpm run build` writes the game to `dist/`.
2. `scripts/build-showcase.mjs` builds `artifacts/chai-chasers-slides` and
   `artifacts/chai-chasers-video` and copies each into its own folder in `dist/`.
3. The same script writes `slide1.html` to `slide14.html` and `allslides.html`
   for the deck, because Pages has no rewrite rules and the deck's router owns
   those addresses. It then fails the build if an address the deck or build
   story loads has no file.

`ci.yml` runs the same command on every pull request.

The deck and build story carry no analytics tag.

## Base-path strategy

| Channel | `BASE_PATH` env | Resolved base |
|---|---|---|
| GitHub Pages CI | not set | `/glee-fully-chai-chasers/` (fallback) |
| Replit autoscale | `BASE_PATH=/` (set in `artifact.toml`) | `/` |
| Local dev | not set | `/` (dev-mode fallback) |

`vite.config.ts` and `scripts/build-showcase.mjs` read `BASE_PATH` first and fall
back to the GitHub Pages path in production. If a custom domain is ever added,
set `BASE_PATH=/` for `build:pages` as well.

## What Replit still does

Nothing that visitors reach. `artifacts/api-server` only answers a health check,
and neither the game, the deck, nor the build story calls it.
`artifacts/mockup-sandbox` is a design canvas; its scene files reach the game at
build time from this repository.

```bash
# Optional Replit builds
BASE_PATH=/ NODE_ENV=production pnpm --filter @workspace/chai-chasers run build
BASE_PATH=/chai-chasers-slides/ PORT=20742 pnpm --filter @workspace/chai-chasers-slides run build
BASE_PATH=/chai-chasers-video/ PORT=22469 pnpm --filter @workspace/chai-chasers-video run build
```
