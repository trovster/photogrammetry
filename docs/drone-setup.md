# Setting up the DJI Mini 5 Pro

Steps to get the DJI Mini 5 Pro ready for photogrammetry, in the order to do them. Read [capture.md](capture.md) for what to fly and [tools.md](tools.md) for what to do with the photos afterwards.

Sources are retailer pages, vendor guides and forum threads from 2025 and 2026 (listed at the end). Menu names in DJI Fly change between versions, so where a setting is named here, confirm it in your app. Items marked **unverified** could not be confirmed.

## What the drone gives us

- About 249.9 g with the standard battery, a 1-inch 50 MP sensor, stills as JPEG and DNG (RAW), omnidirectional obstacle sensing and about 36 minutes of flight on the standard battery (52 with the Plus battery).
- A C0 class mark, which the CAA treats as UK0 during the transition. That puts it in the **A1** sub-category (see below).
- **No third-party flying app.** Litchi Pilot and Dronelink need DJI's Mobile SDK, which DJI has not published for this drone. Missions are planned on a computer and flown by DJI Fly's own waypoint mode.

## 1. Paperwork (once)

1. Take the CAA **Flyer ID** test (needed for drones of 100 g or more) and register for an **Operator ID** (needed because the drone has a camera). Label the drone with the Operator ID.
2. Check the weight for your exact set-up. The Plus battery makes the drone heavier than the standard one (**unverified**: confirm against DJI's UK listing), and anything above 250 g changes which rules apply. Fly with the standard battery for these scenes.
3. Re-read the [Drone Code](https://register-drones.caa.co.uk/drone-code/getting-what-you-need-to-fly) before the first flight. A1 allows flying in built-up areas, but not over uninvolved people, and the church, school and seafront sites still need permission (see [capture.md](capture.md)). Remote ID is not required for a UK0 drone under 250 g.
4. Install a drone-safety map app for airspace and restrictions, and check each site on it.

## 2. Hardware and firmware

1. Update the aircraft, the controller and DJI Fly to the latest versions, at home and on Wi-Fi, not at the site.
2. Buy or check: two or three standard batteries, a fast microSD card (V30 or faster, 128 GB or more), a landing pad, spare propellers, a lens cloth and an SD card reader.
3. Controller: the **RC 2** (screen) or RC-N3 with a phone. Only DJI Fly runs on it; you cannot install other apps on the RC 2.
4. Format the SD card in the drone before each capture day. Do the compass and IMU calibration only if the app asks.
5. Do a short test flight in an open field, in your own time, before any real site.

## 3. Camera settings in DJI Fly

Set these once, then leave them alone for the whole scene. Consistent settings matter more than perfect ones.

| Setting | Value |
| --- | --- |
| Mode | Photo, **50 MP** (full resolution) |
| Format | **JPEG + RAW (DNG)** (RAW gives room to fix exposure; keep JPEG for quick tests) |
| Exposure | **Manual** (Pro mode): lowest ISO, shutter **1/500 s or faster** |
| White balance | Fixed (Cloudy or a Kelvin value), not Auto |
| Focus | Locked (tap to focus on the subject, or manual focus at distance) |
| Style / filters / HDR / beautify | Off |
| Gimbal | Pitch set by the mission: −90° for the nadir grid, −45° to −60° for oblique |
| Obstacle sensing | Leave on, in Brake mode, when flying near structures |
| Return-to-home height | Above the tallest object (a church tower) plus 20 m |

At 50 MP a photo takes about **5 seconds to save** (the Mini5Planner vendor's figure), so a mission that fires faster than that silently loses photos. Let the planner set the speed; do not override it.

**Unverified:** the exact lens, aperture and sensor numbers. A forum post that quoted focal length and sensor size was called unreliable by another user. Planners such as Mini5Planner and Litchi Hub use DJI's published field of view, so you do not need to enter them.

## 4. Mission planning

The Mini 5 Pro flies missions only through DJI Fly's **Waypoints**, using a `.kmz` file. DJI Fly has no grid tool and cannot import KML routes, so the grid is made on a computer.

| Planner | Cost | Use it for |
| --- | --- | --- |
| [Mini5Planner](https://www.anleggtech.no/en/mini5planner/guides/litchi-alternative-mini-5-pro-rc-2) | Free (Mac, Windows); Pro is a one-time purchase | Single and double (crosshatch) grids with set overlap and gimbal angle; speed capped for the camera; checks the photos after the flight. No orbits |
| [Litchi Hub](https://flylitchi.com) (web) | Check the site | Waypoint missions with a 3D preview and an area-mapping grid; exports a DJI Fly `.kmz`. Open beta |
| [Dronelink](https://www.dronelink.com) (web) | Paid for `.kmz` export (reported; confirm) | Converts plans to DJI waypoints. Linear maps and facades are reported as not fully supported |

**Start with Mini5Planner**: it is free and made for exactly this drone.

### Getting a mission onto the controller

1. In DJI Fly, create a throwaway waypoint mission (two points) and save it. This creates the file DJI Fly expects.
2. On the computer, plan the grid and export the `.kmz`.
3. Connect the controller to the Mac over USB-C. Copy the planned `.kmz` over the placeholder mission's file. On a Mac, use a tool such as **OpenMTP** to browse the controller. The on-device folder path and any limit on the number of waypoints are **unverified**; Mini5Planner's guide links the full steps.
4. Open the mission in DJI Fly, check the route on the map, fly it.
5. Split large areas into several flights, one per battery. Plan on about 25 minutes of flying per battery, and land with at least 30%.

### Orbits and facades

The onboard waypoint engine does not do orbits or spirals (a 2025 forum report; **unverified** that this has changed). Options, in order of preference:

1. **Fly the orbit by hand** in DJI Fly at a steady speed with interval shooting on (a photo every 2 to 3 seconds), keeping the subject centred. Practise on a field first.
2. **Plan a ring of waypoints** around the structure in Litchi Hub, each pointing the camera at the centre. Test that the Mini 5 Pro accepts it.
3. Try FocusTrack's Point of Interest mode to circle the subject, but check whether stills can be taken during it (**unverified**).

Use the grid missions for the nadir and oblique crosshatch passes, and the manual or ring approach for the orbits and close detail in [capture.md](capture.md).

## 5. First-day checklist

- [ ] Flyer ID and Operator ID done; label on the drone
- [ ] Standard battery, charged; two spares charged
- [ ] SD card formatted, firmware up to date
- [ ] Site checked on the airspace map; permission obtained
- [ ] Weather: dry, light wind, even cloud
- [ ] Camera: 50 MP, JPEG + DNG, manual exposure, fixed white balance, focus locked, filters off
- [ ] Mission loaded and previewed; return-to-home height set above the tallest object
- [ ] Spotter briefed; site clear of people
- [ ] After landing: count the photos against the plan, check a few for blur and exposure

## 6. Dry run

Before the first real scene, do a 10-minute grid over an empty field or your own garden, then:

1. Count the photos against what the planner expected (Mini5Planner's check tool reads the photo metadata).
2. Upload them to [Polycam](https://poly.cam/tools/drone-photogrammetry) (free up to 150 images) or process them locally to confirm the whole path works before spending a battery on a church.
3. Adjust speed, overlap or exposure from what you see.

## 7. After the flight

- Copy the DNG and JPEG files to `artifacts/<slug>/YYYY-MM-DD/` (ignored by Git).
- Photogrammetry software reads DNG, but processing the JPEGs is faster for a first pass. If you convert DNG to JPEG or TIFF, apply the **same** settings to every photo in the scene.
- The photos carry GPS in their EXIF data, which the software uses to place and scale the model. Keep it in the originals and strip it from anything published (see the audit in [PLAN.md](../PLAN.md)).
- Write the `capture.json` log described in [capture.md](capture.md).

## Sources

- Specs: [Techpoint](https://techpoint.africa/guide/dji-mini-5-pro-review/), [Digital Camera World](https://www.digitalcameraworld.com/drones/dji-5-mini-pro-review), [Heliguy](https://www.heliguy.com/blogs/posts/top-10-features-dji-mini-5-pro/). One review quoted a different resolution, so check DJI's own page.
- UK rules: [DJI on the 2026 UK rules](https://viewpoints.dji.com/blog/new-uk-drone-regulations), [Heliguy on sub-250 g drones](https://www.heliguy.com/blogs/posts/sub-250g-drones-uk-drone-laws/), [CAA class marks](https://www.caa.co.uk/drones/getting-started-with-drones-and-model-aircraft/class-marks/). Sources disagree on weight with the Plus battery.
- Apps: [Mini5Planner guide (vendor)](https://www.anleggtech.no/en/mini5planner/guides/litchi-alternative-mini-5-pro-rc-2), [Litchi forum thread](https://forum.flylitchi.com/t/dji-mini-5-pro-with-litchi/21331) (2025), [Dronelink community post](https://support.dronelink.com/hc/en-us/community/posts/48520389244691-Dji-mini-5-pro) (not readable by the tool I used; Dronelink details are second-hand).
