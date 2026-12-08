# Photogrammetry

Scenes captured from my drone, rendered in interactive 3D.

One static page with no backend, prepared for [photogrammetry.trovster.com](https://photogrammetry.trovster.com) on GitHub Pages. Each scene is a set of overlapping drone photos reconstructed into a textured 3D model, optimised for the web and viewed with three.js. See [PLAN.md](PLAN.md) for the roadmap and [docs/info.md](docs/info.md) for the original brief. [docs/capture.md](docs/capture.md) explains how to capture a scene with the drone, [docs/drone-setup.md](docs/drone-setup.md) sets up the DJI Mini 5 Pro for it, and [docs/tools.md](docs/tools.md) covers the processing tools and AI skills.

**Status:** planning. No application code yet; the repository holds the project setup, the plan and the GitHub configuration.

## Run locally

Requires Node.js 24 or newer.

With Flock, open <https://photogrammetry.trovster.test/>. Flock starts and manages Vite automatically.

Without Flock:

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:5192/>. Optional local settings (host, port, allowed hosts, hot-reload socket for a proxy) go in an ignored `.env.local`; copy `.env.example` to see them. Production builds never read it.

## Checks

```sh
npm run check              # TypeScript
npm test                   # Node's test runner over tests/
npm run build              # audit, type check, Vite build
npm run audit -- --dist    # after a build: nothing private in dist/
```

## Private sources

Original drone photos, processing projects, point clouds and raw meshes are large and may carry location data. They stay local in the ignored `artifacts/` and `data/` directories (screenshots in `shots/`). Only optimised, published models are committed. AI tooling folders (`.agents/`, `.claude/`, `.codex/`) and `.env*` files (except `.env.example`) are also ignored.

## GitHub Pages

1. Create `trovster/photogrammetry` and push `main` to `https://github.com/trovster/photogrammetry.git`.
2. In Settings → Pages, choose **GitHub Actions** as the source.
3. Set the custom domain to **photogrammetry.trovster.com** in the Pages settings. A `CNAME` file alone does not configure an Actions deployment; see [managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
4. In DNS, add a `CNAME` record `photogrammetry` pointing to **trovster.github.io**.
5. Enable **Enforce HTTPS** once the certificate is ready.
6. If the first push happened before Pages was configured, run **Deploy Photogrammetry** from the Actions tab.

`check.yml` runs `npm ci`, type checking, tests, the build and the deployment audit on pull requests and pushes to `main`. `pages.yml` runs the same on `main` and manual dispatch, then publishes only `dist/`. Both fail until Phase 1 of the plan adds the lockfile, `tsconfig.json`, tests and `tools/audit-public.mjs`.

## Credits and licences

- Models are reconstructed from my own drone photography.
- Add third-party libraries (three.js, etc.) here as they are introduced.

This is a personal, non-commercial project.
