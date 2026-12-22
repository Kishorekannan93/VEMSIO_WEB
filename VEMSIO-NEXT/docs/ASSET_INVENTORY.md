# Asset inventory

## Supplied VEMSIO assets

The optimized JPEG derivatives in `client/public/images/` are the files served by the site; unused original PNG working copies are excluded from the clean source package. Technical drawings use `object-fit: contain` so their annotation edges remain visible.

| Original asset (working copy excluded) | Dimensions | Served file | Use |
|---|---:|---|---|
| `chart-4.png` | 800 × 450, 0.93 MB | `spatial-plan.jpg`, 0.21 MB | GIS / spatial plan, Services overview |
| `img2.png` | 1672 × 941, 3.98 MB | `survey-analysis.jpg`, 0.44 MB | Home video poster, About, Home atlas |
| `img3.png` | 1672 × 941, 3.09 MB | `road-design-map.jpg`, 0.39 MB | BIM / CAD, Services, Gallery |
| `img4(1).png` | 1672 × 941, 2.45 MB | `building-elevation.jpg`, 0.28 MB | 3D Modeling, Gallery |
| `video.mp4` | 9.33 MB | Original file used | Muted Home hero video; pauses outside viewport and is disabled for reduced motion |
| `logo/vemsio-mark.svg` | SVG, 309 bytes | Original file used | Header and footer mark; this workspace mark is an authored geometric mark, not a supplied corporate logo lockup |

## New illustrative assets

| Asset | Source master | Served file | Dimensions / size | Use and disclosure |
|---|---|---|---:|---|
| Photogrammetry terrain / mesh scene | Optimized derivative only | `client/public/images/photogrammetry-illustrative.jpg` | 1536 × 1024, 0.44 MB | Generated illustrative image for Photogrammetry; labelled as not a VEMSIO project image |
| LiDAR bridge / point-cloud scene | Optimized derivative only | `client/public/images/lidar-illustrative.jpg` | 1536 × 1024, 0.44 MB | Generated illustrative image for LiDAR; labelled as not a VEMSIO project image |
| Terrestrial scanner / point-cloud scene | Optimized derivative only | `client/public/images/tls-illustrative.jpg` | 1672 × 941, 0.37 MB | Generated illustrative image for TLS / MLS; labelled as not a VEMSIO project image |

JPEG derivatives preserve image quality while reducing public image payloads to 0.2–0.45 MB each.

## CSS and SVG visuals

Map contours, spatial grid, registration marks, point-cloud particles, mesh overlays and scan sweeps are responsive CSS decorations in `client/src/styles/pages.css` and the relevant page-specific CSS files. They are illustrative UI treatments, not measured project deliverables. The authored `client/public/images/logo/vemsio-mark.svg` is the only local mark file; no full original logo package, satellite image, 3D model or source gallery set was supplied in this workspace.

## Asset handling

- Non-critical images use lazy loading and async decoding; route hero media is loaded eagerly.
- Technical drawings are shown without cropping in the About, Services, Products, GIS, 3D Modeling and BIM / CAD compositions.
- The video is muted, inline, metadata-preloaded, paused when offscreen or the tab is hidden, and omitted when reduced motion is requested.
- Fifteen published gallery labels and their order are retained. The original fifteen corresponding gallery files were not present; supplied and illustrative visuals are explicitly identified.
