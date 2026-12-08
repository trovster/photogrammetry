# Tools and skills

Research notes for turning drone photos into the web scenes in [PLAN.md](../PLAN.md). Sources are mostly blogs, vendor pages and community forums, so confirm licences, prices and export formats on the vendor's own site before relying on them. Researched December 2026.

## What Pocket City does and does not give us

The mulberries project used the Pocket City skill, which builds a hand-drawn isometric diorama from OpenStreetMap data. It has no photogrammetry support: it draws, it does not load scanned meshes. We reuse its **page design** (see PLAN.md), not its renderer. No skill or tool found does the whole drone-to-web job, so the pipeline is assembled from the pieces below.

## Pipeline at a glance

| Stage | Choice | Notes |
| --- | --- | --- |
| Flight planning | DJI Fly / Litchi / DroneDeploy / Dronelink | Automated grids and orbits; see [capture.md](capture.md) |
| Reconstruction | RealityScan, Metashape or OpenDroneMap | Pick after one test scene |
| Cleanup | Blender (or the reconstruction tool) | Crop, remove floaters, level, set scale and origin |
| Optimise | glTF Transform CLI | meshopt, WebP or KTX2 textures, simplify |
| Delivery | `.glb` in `public/models/<slug>/` | `low.glb` first, then `full.glb` |
| Viewer | three.js | `GLTFLoader`, `MeshoptDecoder`, `KTX2Loader`, `OrbitControls` |

## Reconstruction software

| Tool | Cost | Strengths | Caveats |
| --- | --- | --- | --- |
| RealityScan (RealityCapture) | Free under a revenue threshold (check current terms) | Fast, high-quality textured meshes; can export COLMAP cameras | Windows only; licence applies to commercial use |
| Agisoft Metashape | Paid (Standard or Professional) | Excellent meshes; exports cameras to COLMAP for splat training; supports GCPs | Check its current glTF export in the docs; OBJ/FBX plus Blender works regardless |
| OpenDroneMap / WebODM | Free, self-hosted | Orthophotos, DEMs, point clouds, georeferencing; runs in Docker; includes a Potree viewer and an experimental `--3d-tiles` option | Built for mapping, not great-looking facades; exports OBJ, not glTF |
| Polycam | Freemium | Simple upload and process; free glTF export; also makes splats | Cloud service; free plan limited to 150 images; see Hosted services |

Recommendation: try **OpenDroneMap** (free, scriptable) and **RealityScan** on the church scene and keep whichever gives the cleaner facades. Do not decide now.

## Hosted services

Useful for a quick test scene before committing to a desktop pipeline. Check each service's terms for the licence on what you upload and download.

| Service | What it offers | Notes |
| --- | --- | --- |
| [Polycam: drone photogrammetry](https://poly.cam/tools/drone-photogrammetry) | Upload drone photos or video; free up to 150 images or 3 minutes of video. glTF export is free; OBJ, FBX and STL need the Basic plan; point-cloud formats (PLY, LAS, DXF) need Business. Also has a separate [Gaussian splat tool](https://poly.cam/tools/gaussian-splatting) | Advises at least 60 photos and about 80% overlap in all directions, a grid or pre-programmed mission, even light and a level, steady drone. Its drone page describes meshes only, so confirm splat export formats on the splat tool |
| [Crown 3D Studio](https://crown3dstudio.com) | Browser-based drone photos or video to a textured GLB, plus orthomosaics. Free beta is one invited project of up to 75 images, kept for 7 days; paid plans in CAD by image count | Toronto-based and new, with no splats on its site. Pricing wording on the page is inconsistent, so check it live. Results are not surveys. Advice: keep the building central, include the roof and every side, shoot from several heights, avoid reflective or moving subjects |
| [Pixpro](https://www.pix-pro.com/blog/gaussian-vs-photogrammetry) | A vendor blog (Nov 2025) comparing Gaussian splats with photogrammetry | Background reading, not a tool for this project; its claims are the vendor's own |

## Optimising for the web

- **glTF Transform** (`@gltf-transform/cli`) does simplify, weld, prune, resize and texture compression, and can write meshopt-compressed `.glb`. Run it through `npx`; it is a build-time authoring tool, not a dependency of the site.
- Targets: full model about 300k–1M triangles and a 4k texture (WebP or KTX2), low model about 50k triangles and a 1k texture, 10–25 MB total per scene.
- For very large scenes (the pier), split into tiles and use [`3d-tiles-renderer`](https://www.npmjs.com/package/3d-tiles-renderer), which streams detail levels into three.js. OpenDroneMap's `--3d-tiles` can produce them. Only worth it if one `.glb` is too big.

## Viewer

- **three.js** with `OrbitControls`; a paper-coloured background and soft ambient light, since photogrammetry textures already contain baked lighting (do not add strong shadows).
- **Potree** is the established viewer for large point clouds (WebODM uses it), but it bundles an old three.js and is awkward beside a current one. Only use it if we want point clouds; the default is textured meshes.
- **Giro3D** is a three.js-based geospatial library that handles point clouds, 3D Tiles and glTF. Heavier than we need; keep it as a fallback.

## Gaussian splats and meshes together

- A splat captures foliage, glass and soft surfaces better than a mesh, but is large (one comparison found about 130 MB as a splat against 20 MB as an OBJ) and hard to convert to a mesh.
- Train from camera poses exported from Metashape or RealityScan (COLMAP format) in a tool such as LichtFeld Studio, Postshot or Nerfstudio's splatfacto. Check each tool's current licence and export limits (a Postshot free-tier export change was reported in March 2026).
- Render with **SparkJS**, which integrates with three.js and loads `.ply`, `.spz`, `.splat`, `.ksplat` and more. Prefer `.spz` for size.
- Decision: **ship both for every scene** and let the visitor toggle between them (Mesh | Splat, mesh by default). The same photos feed both. A splat has no reliable scale and no watertight surface, so it cannot become a measured mesh; that is why the mesh stays. Align the two to one origin, scale and up-axis so the camera does not jump when toggling. ([Pixpro's comparison](https://www.pix-pro.com/blog/gaussian-vs-photogrammetry) makes the same point; it is a vendor blog.)

## Claude Code skills

Installed already: `iso-glow` (isometric line-art figures; it can turn a `.glb` into hairlines, which is the optional "Ink" view), `colorfigures`, and the Matt Pocock skills.

Worth installing (read each `SKILL.md` first; these are community skills):

| Skill | Install | Use |
| --- | --- | --- |
| [`cloudai-x/threejs-skills`](https://github.com/cloudai-x/threejs-skills) | `npx skills add cloudai-x/threejs-skills` | three.js patterns, loaders, and a glTF Transform asset-pipeline skill (Draco, meshopt, KTX2, WebP) |
| [`shi3z/sparkjs-skill`](https://github.com/shi3z/sparkjs-skill) | clone into `~/.claude/skills/` | SparkJS for Gaussian splats; used for splat rendering |
| glTF Transform skill ([listing](https://mcpmarket.com/tools/skills/gltf-transform-3d-optimizer)) | see listing | Runs the CLI on demand; optional, `npx` does the same |

No photogrammetry-specific skill and no MCP server for it turned up. If one is installed later, keep AI tooling folders out of Git: `.agents/`, `.claude/` and `.codex/` are already ignored.

## Sources

- [WebODM 3D model viewer (Potree and three.js)](https://deepwiki.com/OpenDroneMap/WebODM/4.2-3d-model-viewer) and the [OpenDroneMap community on embedding a model](https://community.opendronemap.org/t/can-i-embed-a-3-model-in-my-home-page/10447)
- [Potree](https://github.com/potree/potree/), [3d-tiles-renderer](https://www.npmjs.com/package/3d-tiles-renderer), [threedtiles](https://github.com/ebeaufay/threedtiles), [Giro3D](https://www.osgeo.org/projects/giro3d/)
- [Best free photogrammetry software 2026](https://www.skyebrowse.com/news/posts/free-photogrammetry-software.md) and [3DMag's guide](https://www.3dmag.com/3d-scanners/free-photogrammetry-software-worth-using-2026/)
- [RealityScan to LichtFeld Studio (forum)](https://forums.unrealengine.com/t/georeferencing-and-orientation-issue-in-drone-pipeline-realityscan-to-lichtfeld-studio/2745319) and [Gaussian splatting online and local](https://bookstack.hku.nl/books/3d-scan/page/gaussian-splatting-online-and-local)
- [Polycam drone photogrammetry](https://poly.cam/tools/drone-photogrammetry), [Crown 3D Studio](https://crown3dstudio.com), [Pixpro: Gaussian splatting vs photogrammetry](https://www.pix-pro.com/blog/gaussian-vs-photogrammetry)
- [threejs-skills](https://github.com/cloudai-x/threejs-skills), [sparkjs-skill](https://github.com/shi3z/sparkjs-skill)
