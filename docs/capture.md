# Capturing a scene

How to photograph a place with a drone so it reconstructs into a good 3D model. Written for this project's six scenes, flown with a DJI Mini 5 Pro (set it up first with [drone-setup.md](drone-setup.md)); the advice applies to any building or structure.

Guidance below comes from vendor and survey documentation (links at the end). Treat the numbers as starting points and adjust after the first test scene.

## 1. Before you go

**Legal and safety (UK).** Check the current [Drone and Model Aircraft Code](https://register-drones.caa.co.uk/drone-code/getting-what-you-need-to-fly) on the CAA site; the rules change and this is a summary, not advice.

- A drone with a camera needs an **Operator ID** on the drone, and a drone of 100 g or more needs a **Flyer ID** for the pilot.
- Which Open sub-category you fly in depends on the drone's weight and class mark. Under 250 g (A1) you may fly in built-up areas but should avoid flying over uninvolved people. Heavier drones in A3 must stay at least **150 m** from residential, commercial, industrial and recreational areas, which rules out most of these sites. A2 needs an A2 Certificate of Competency. The Mini 5 Pro has a C0 class mark (UK0), so it falls in A1, but confirm that for your set-up, including the battery. Find out which applies before you plan any scene.
- Never fly over uninvolved people. Keep line of sight, stay under 120 m, check for airspace restrictions on a drone map (Humberside Airport is within range of this area) and ask whether you need the landowner's or site's permission to take off, fly and publish.
- Churches, schools, sports sites and the seafront all have other people and other duties of care. Ask the church wardens, the school, Lincs Inspire, the RNLI station crew and North East Lincolnshire Council as appropriate, and get it in writing.

**Privacy.** Published scenes must not show identifiable people or readable number plates, and must not expose private gardens or windows more than the public view does. Capture out of hours, then check every texture before publishing. UK GDPR applies to images of people.

**Timing.**

- Overcast, bright-cloud light gives even texture with soft shadows. Avoid low sun and hard shadows (they bake into the texture) and avoid wind above about 20 mph.
- Winter, with leafless trees, shows church walls and roofs better; summer gives green churchyards. Choose per scene.
- Seafront scenes: low tide, so sand and the pier legs are visible; calm weather, since sea and moving water reconstruct badly.
- Schools: weekends or holidays. Football centre: when pitches are empty.

**Kit.**

- Drone, spare batteries, a fast microSD card, a landing pad, a hi-vis, and a spotter if possible.
- ND filters if the camera is bright in sunshine, to keep the shutter fast.
- Optional: 4–6 ground control points (GCPs) or printed targets, and a GPS app for the pin positions.

## 2. Camera settings

- **Shoot RAW** if the drone allows it (DNG), or the highest-quality JPEG. Do not use HDR, "beauty", filters or auto-crop.
- **Manual exposure** where possible: fixed ISO (lowest), fixed aperture, shutter 1/500 s or faster to avoid blur. Large exposure changes between photos hurt reconstruction.
- Fixed white balance (daylight or cloudy) and fixed focus (infinity or locked autofocus).
- Single-shot mode, not video. Hovering and shooting is better than shooting on the move; a short pause avoids blur.
- Use the widest rectilinear lens only if the camera has a single fixed lens; do not zoom between flights.
- Turn off the camera's lens-distortion correction only if your software handles it; otherwise leave the default and be consistent.

## 3. Flight plan

Build the scene from several passes, keeping altitude and gimbal angle consistent within each pass. Aim for **75–80% front overlap and 70–80% side overlap**. Photos are cheap; missing coverage is not.

1. **Nadir grid.** Camera straight down (−90°), a lawnmower pattern over the whole site plus a margin. This gives the ground and roofs. Plan the grid on a computer (Mini5Planner or Litchi Hub) and fly it through DJI Fly's waypoint mode; the Mini 5 Pro cannot run Litchi or Dronelink directly (see [drone-setup.md](drone-setup.md)).
2. **Oblique grid or double grid.** The same area at a 45–60° gimbal angle, flown in two perpendicular directions (a crosshatch). This improves facades and edges.
3. **Orbits.** Circle each main structure at **about 45°** at the roofline height or a little above, then again higher and lower. Keep the structure centred in frame, move slowly and overlap each ring by 10–15 photos. For a tower, add a lower orbit at half height.
4. **Close-up detail passes.** A slower ring at 15–30 m from the walls for doors, windows, carved detail and signage (only if safe and permitted).
5. **Links and corners.** Take extra photos while moving from the nadir pass to the facade pass and around building corners, so the software can connect the passes.

Practical numbers (starting points):

| Pass | Height above ground | Gimbal | Overlap |
| --- | --- | --- | --- |
| Nadir grid | 40–60 m | −90° | 80% front, 70–80% side |
| Oblique crosshatch | 40–60 m | −45° to −60° | 80% front, 70% side |
| Roofline orbit | roofline +5 m | −45° | 10–15 photos overlap |
| Close detail | 15–30 m from wall | −10° to −30° | 80% |

Lower altitude means finer detail (ground sample distance, GSD) but many more photos. About 1–2 cm/pixel is plenty for the web. Expect **300–1,000 photos** for a church, **1,000–2,500** for the pier.

**Safety.** Plan the flight before you leave, brief the spotter, and set a return-to-home height above the tallest object (a church tower). Land with at least 30% battery. Pause the flight if anyone walks into the site.

## 4. Per-scene notes

| Scene | Particular points |
| --- | --- |
| **St Margaret's, Laceby** | Tall tower and steep roof: do a high and a low orbit. Trees and yews hide walls; try winter. Keep to the churchyard's boundary and ask the church for permission. |
| **St Lawrence, Aylesby** | Small and isolated: easier. Check the churchyard for people and graves; stay respectful and low-noise. |
| **Bradley FDC** | Pitches are flat and uniform grass, which has little texture: ground reconstruction can fail. Include the buildings, floodlights, fences and surrounding paths in every photo for texture, and consider GCPs. Cars and players move: capture when empty. |
| **Havelock Academy** | Larger site with several buildings and a car park. Holiday or weekend only; no pupils or staff. Needs the academy's written permission. Check overlooking homes. |
| **RNLI Cleethorpes** | Boathouse beside the sea. Low tide, calm, no crowd on the slipway. Watch sea-spray on the lens, gulls, wind off the Humber, and people on the promenade. Reflective roofs and wet sand cause holes. |
| **Cleethorpes Pier** | Long and narrow: capture in strips along the pier, with oblique passes each side and one at each end. Water and wet sand reconstruct poorly. Needs low tide, early morning and permission; split into sections and stitch if needed. Hardest scene, so do it last. |

## 5. After the flight

1. **Copy everything** into `artifacts/<slug>/YYYY-MM-DD/` (ignored by Git) before formatting the card.
2. **Cull blurred photos,** and photos of people or number plates (or mask them).
3. **Write a short capture log** next to them, `capture.json`: date, time, weather, drone, camera, lens, settings, passes, photo count, and who gave permission. This feeds the scene config.
4. Back up the originals elsewhere. They are never committed.

## 6. Processing and optimising

See [docs/tools.md](tools.md) for the tools. In outline:

1. Process the same photos two ways. **Mesh:** align photos (structure from motion), build a dense cloud, then a **textured mesh**. **Splat:** train a Gaussian splat from the aligned cameras (or upload to a splat service). Cropping to the area of interest early saves hours.
2. Clean: remove floating fragments, fill holes, level the ground, set the model's up-axis and scale, and centre it at the origin.
3. Decimate to a web budget (about 300k–1M triangles for the full model; ~50k for the low one) and bake a 4k texture (or tiled 2k textures for the pier).
4. Compress with glTF Transform, in outline: `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp` (or KTX2), then make `low.glb` with a stronger simplify and a 1k texture.
5. Strip metadata, check in a viewer, make `poster.webp` and place both under `public/models/<slug>/`.

## Sources

- [Skandio: data acquisition for buildings](https://intercom.help/skandio/en/articles/12249554-steps-on-proper-data-acquisition-of-aerial-drone-surveys-for-buildings): overlap and oblique orbits.
- [Polycam: drone 3D models](https://learn.poly.cam/hc/en-us/articles/30549134403860-How-to-Create-Drone-3D-Models-in-Polycam): overlap, oblique angles, consistent exposure.
- [Propeller: walls, faces and overhangs](https://www.propelleraero.com/quality-drone-data-part-3-walls-faces-overhangs/ns): consistent gimbal angle between runs.
- [UK CAA: getting what you need to fly legally](https://www.caa.co.uk/drones/open-category/drone-code/getting-what-you-need-to-fly-legally/) and [the Drone Code](https://register-drones.caa.co.uk/drone-code/getting-what-you-need-to-fly): IDs and sub-categories. Confirm distances and fees there.
