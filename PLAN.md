# Photogrammetry

## Summary

Build an interactive viewer for photogrammetry scenes captured from my drone, following `docs/info.md`. One page, one tab per scene along the top. Visitors orbit, zoom and fly around the reconstructed 3D model in the browser.

The page looks like the [mulberries](../mulberries) project: warm paper, fine ink, serif wordmark, mono caps labels, a dotted-paper workspace, a left rail of panels and a framed stage. Only the stage content differs: a real textured model instead of a drawn isometric diorama.

Use the same project and hosting approach as the other trovster static sites: Vite, TypeScript, Node 24, Flock locally, GitHub Actions deploying to GitHub Pages. Render with three.js.

## Scenes

One tab each, in this order. Slugs are stable and used for URLs (`/#st-margaret`), file paths and config.

| Tab | Slug | Place | Capture notes |
| --- | --- | --- | --- |
| St Margaret's Church | `st-margaret` | Church of St Margaret, Laceby | Tower, roof, churchyard and trees; leafless trees help |
| St Lawrence Church | `st-lawrence` | St Lawrence Church, Aylesby | Small rural church and churchyard |
| Bradley FDC | `bradley-fdc` | Bradley Football Development Centre (Lincs Inspire), Bradley Road, Grimsby | Pitches and buildings; large flat areas need care |
| Havelock Academy | `havelock-academy` | Havelock Academy, Holyoake Road, Grimsby | School buildings; capture out of term time, no pupils |
| RNLI Cleethorpes | `rnli-cleethorpes` | RNLI Cleethorpes Lifeboat Station | Boathouse and slipway on the seafront; tidal, wet sand |
| Cleethorpes Pier | `cleethorpes-pier` | Cleethorpes Pier | Long thin structure over water and sand; hardest scene |

Havelock Academy and the Bradley centre are different sites, so they are separate scenes. The capture guide in [docs/capture.md](docs/capture.md) has per-scene advice and the legal checks (several are near people, a school and the seafront).

## Design

Copy the look of mulberries; do not copy its drawing engine. [mulberries/src/style.css](../mulberries/src/style.css) and its `index.html` are the reference. Take the tokens and layout, not the isometric renderer.

- **Palette and type.** `--paper #f6f3e9`, `--panel #fffcf3`, `--ink #263c35`, `--muted #626c60`, `--rule #cfcfc0`, `--rust #ac4931`, `--green #36594b`. Iowan/Palatino serif for the wordmark, Helvetica for UI, ui-monospace caps for small labels. Dotted-paper workspace background.
- **Header (68px).** Left: wordmark "Photogrammetry" and a rust stamp line, "Drone scenes · Lincolnshire". Right and centre: **the scene tabs**, then the Notes button. Tabs use the mulberries `chip` / `button` look (panel fill, 1px rule border, 7px radius, `aria-pressed`/`role="tab"` for the active one with a rust underline). On a narrow screen the tabs scroll horizontally.
- **Rail (left).** A paper panel per scene: title, place, capture date, drone and camera, photo count, processing tool, then **Viewpoints** (fly-to rows, like the mulberries legend). A collapsible **Details** panel on a phone.
- **Stage.** A framed canvas on paper. The same toolbar as mulberries, top right: a **Mesh | Splat** toggle first, then rotate (R), zoom out/in with a percentage, plus a compass. A bottom control strip with the gesture hint and view chips.
- **Notes dialog.** Sources, processing notes and credits (three.js, glTF Transform, the processing tool, OpenStreetMap if used), plus the privacy and drone-rules statement.
- **Loading.** A paper-coloured placeholder with the poster image and a thin ink progress bar; the low-detail model appears first, then the full one fades in.
- **Optional "Ink" view (later).** A toggle that re-renders the same model as hairline isometric line art using the iso-glow skill's `.glb` clean-up (see [docs/tools.md](docs/tools.md)). Only if it earns its place; it is not required for launch.

## Interactions

- **Mesh | Splat toggle.** Every scene is captured once and processed twice, so each has both a textured mesh and a Gaussian splat. The toggle swaps the representation in place and keeps the camera where it is. A scene missing one of the two shows that button disabled. The choice persists across tabs and is kept in the URL hash (`#st-margaret/splat`); the default is Mesh. Meshes are scaled and clean, so use them for the overall shape and edges; splats show foliage, glass and fine detail better.
- Tabs switch scenes without a page reload; the URL hash tracks the scene, and back/forward work. Each scene lazy-loads its own model.
- Drag to orbit, shift/right-drag or two fingers to pan, pinch or scroll to zoom, arrow keys, `+`/`-`, `Home` or double-click to reset, `R` to auto-rotate (off by default). Clamp the camera so it cannot go under the ground or far away.
- Viewpoint rows fly the camera to named positions per scene (for example "Tower", "Churchyard", "Pier head").
- Fullscreen, and a Day / Sun control only if the model's baked lighting allows (it usually does not; skip otherwise).
- Reduced motion: no auto-rotate, camera moves jump.
- Fallbacks: a message and the poster when WebGL is unavailable or a model fails to load.

## Pipeline

Capture → process → optimise → publish. Only the last step's output is committed. Details and the tool research are in [docs/capture.md](docs/capture.md) and [docs/tools.md](docs/tools.md).

1. **Capture.** A nadir grid plus oblique orbits, 75–80% overlap, fixed exposure, from a legal and safe position. Originals live in ignored `artifacts/<slug>/`.
2. **Process.** Process the same photos twice: a **textured mesh** (RealityScan, Metashape, OpenDroneMap or a hosted service such as Polycam) and a **Gaussian splat** (trained from the aligned cameras, or by a hosted splat tool). Record the tool, version and settings for each in the scene config. Intermediate projects stay in ignored `data/<slug>/`.
3. **Optimise.** Mesh: clean, crop, decimate and compress with glTF Transform (meshopt, KTX2/WebP textures), and make a low-detail version. Splat: crop floaters, reduce the splat count and compress to `.spz`. Align the splat to the mesh's origin, scale and up-axis so the toggle does not jump. Target about 10–25 MB for the mesh and a similar budget for the splat, confirmed in Phase 2.
4. **Publish.** Commit `public/models/<slug>/{low,full}.glb`, `splat.spz` and `poster.webp`, listed in the allowlist. Large or many scenes may move to object storage (open question).

## Tools and skills

Research summary (full notes in [docs/tools.md](docs/tools.md)):

- **Renderer:** three.js with `GLTFLoader`, `MeshoptDecoder` and `KTX2Loader` for meshes, and SparkJS inside the same three.js scene for splats (one camera and one set of controls for both). Optionally [`3d-tiles-renderer`](https://www.npmjs.com/package/3d-tiles-renderer) if a scene (the pier) is too big for one `.glb`.
- **Optimiser:** glTF Transform CLI (run with `npx`, not a dependency of the site).
- **Processing:** RealityScan (free under the revenue threshold) or Metashape for the best textured meshes; OpenDroneMap/WebODM as the open-source option, better for maps and point clouds than for glTF.
- **Gaussian splats:** used alongside the mesh, not instead of it. Splats suit foliage, glass and soft detail but are heavy, unscaled, and cannot be measured or turned into a clean mesh. Meshes are scaled and light but lose fine detail. Hence the toggle.
- **Hosted services** worth a test: Polycam (drone mesh, splat tool and glTF export), Crown 3D Studio (textured GLB from drone photos), and Pixpro's comparison of splats and photogrammetry as background. See [docs/tools.md](docs/tools.md).
- **Claude skills to install:** `cloudai-x/threejs-skills` (three.js, loaders, glTF Transform asset pipeline), `shi3z/sparkjs-skill` (splat rendering), and the already-installed `iso-glow` (the optional Ink view). Pocket City remains the reference for the page look; it has no photogrammetry support, so it is not used for rendering. Read any third-party skill before installing it.

## Project, assets and deployment

- Typed scene configuration (`src/scenes.ts`): slug, tab label, title, place, coordinates (rounded), capture date, drone and camera, photo count, processing tool, model paths, poster, viewpoints, credits.
- Keep original photos, point clouds, raw meshes and machine settings ignored. Photogrammetry is an explicit authoring step; builds and deployment only use committed, optimised models.
- Strip EXIF and GPS metadata from anything published.
- Public-asset allowlist and deployment audit (`tools/audit-public.mjs`, `tools/public-assets.json`) as in mulberries: fail on anything not listed, on private directories in `dist/`, on EXIF/GPS data, and on any model over the size limit. Block the private directories from the dev server.
- Local URL: Flock Node site `photogrammetry-trovster` with the extra domain <https://photogrammetry.trovster.test/>, as for office and mulberries (Flock's site name is the hyphenated form, so that URL also works). Vite listens on 5192 unless Flock passes `--port`; host, allowed hosts and HMR overrides live in the ignored `.env.local`.
- Favicon (SVG plus ICO/PNG fallbacks, Apple touch icon, manifest icons) and social images from a real scene render: OG **1200 × 630**, square **1200 × 1200**, story **1080 × 1920**.
- Static title, description, canonical URL, Open Graph/Twitter metadata, image dimensions and alt text, theme colour (`#f6f3e9`), robots file and sitemap.
- `trovster/photogrammetry`, with PR checks and deployment on `main` or manual dispatch. Configure Pages for `photogrammetry.trovster.com`, DNS CNAME to `trovster.github.io`, HTTPS (see the README).

## Phases

1. **Foundation.** `tsconfig.json`, `vite.config.ts`, `index.html` with the mulberries header, rail and stage shell and the tabs, `src/style.css` tokens, audit tool and a first test, so CI goes green.
2. **One scene end to end.** Capture St Margaret's (the best-behaved subject), run it through the pipeline, settle the size budget and optimise script, render it in the stage.
3. **Viewer.** Controls, viewpoints, loading states, low-to-high detail swap, fallbacks, mobile touch.
4. **Remaining scenes.** One at a time in the order above; Pier last. Add per-scene notes.
5. **Polish.** Icons, social images, metadata, sitemap, accessibility, reduced motion, performance. Optional Ink view.
6. **Launch.** Create the repository, configure Pages, DNS and HTTPS; smoke-test.

## Validation

- Every tab loads its scene, the URL hash and back/forward work, and unknown hashes fall back to the first scene.
- Each scene shows the low-detail model first on a throttled connection and reaches the full model without errors.
- Orbit, pan, zoom, touch, keyboard, viewpoints, reset and fullscreen work; the camera stays within bounds; no console errors.
- The header and tabs match mulberries at desktop and phone widths (tabs scroll, rail collapses).
- WebGL-unavailable and failed-load states show the fallback.
- No published file contains EXIF/GPS data, readable number plates or identifiable people; the school scene shows no pupils.
- A clean checkout builds without private artifacts; the audit passes and `dist/` holds only allowlisted files.
- Icons and social images have the right dimensions; canonical and Open Graph URLs are correct.
- Smoke-test the Flock URL and the deployed HTTPS site.

## Confirmed defaults

- Static site, no backend or public API; personal, non-commercial.
- Six scenes as tabs; separate scenes for Bradley FDC and Havelock Academy.
- three.js for rendering. Meshes (`.glb`) and Gaussian splats (`.spz`) are both shipped for every scene, with a Mesh | Splat toggle in the interface; Mesh is the default.
- Repository `trovster/photogrammetry`; domain `photogrammetry.trovster.com`; Flock site `photogrammetry.trovster.test`.

## Open questions

- **Drone rules.** The drone is a DJI Mini 5 Pro (set-up in [docs/drone-setup.md](docs/drone-setup.md)). It is C0/UK0, so A1, but confirm its weight with the battery you use, and the permission for each site; see [docs/capture.md](docs/capture.md).
- **Orbits.** The Mini 5 Pro's onboard waypoint engine reportedly cannot do orbits, so they are flown by hand or as waypoint rings; test this on the dry run.
- **Model hosting.** GitHub Pages limits a site to about 1 GB and files to 100 MB. Six optimised scenes should fit; if not, move models to object storage (for example Cloudflare R2).
- **Splat tooling.** Which trainer (LichtFeld Studio, Postshot, Nerfstudio or Polycam's splat tool), and how to align splat and mesh so the toggle does not jump.
- **Processing software.** RealityScan, Metashape or OpenDroneMap: pick after one test scene.
- **Ink view.** Worth building, or leave it out?
