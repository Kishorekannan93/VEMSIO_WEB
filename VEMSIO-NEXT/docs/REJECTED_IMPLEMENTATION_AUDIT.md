# Rejected implementation audit

## User feedback reviewed

The December 19 recording transcript and rejection prompt call out the prior output as visually weak and specifically reject the quiet/empty image treatment, small/ordinary global chrome, weak typographic hierarchy, generic animation, and the incomplete employee showcase. The requested employee flow is a ten-person editable sample gallery, scroll-led portraits, and a distinct per-person profile experience. All ten profiles must be visibly marked as replaceable samples.

## Findings in the workspace at audit time

- Home contained unverified coordinate readouts, “live spatial view” labeling, synthetic scale/data markings and map decoration. The existing `/images/video.mp4` hero implementation is explicitly protected by the master prompt and must remain untouched.
- About had a Three.js/GSAP pinned geospatial journey, but its people area had no profile data or interactive profile experience.
- Products repeated fifteen public image labels over six unrelated local visuals. It was a gallery index, not a catalog of verified commercial products.
- There was no `/gallery/` route even though the master prompt requires one.
- Gallery original project media was unavailable locally; available illustrations were mixed with supplied technical imagery and must be identified accurately.
- Shared green/white typography tokens and imported Space Grotesk / Manrope / DM Mono already existed, but section labels/coordinates and repetitive graphic decorations were overused.
- Official experience-year claims conflict; do not repeat them as confirmed until the company resolves the discrepancy.

## Changes started against those findings

- Added a dedicated Gallery route and moved local visual browsing there.
- Replaced Products' duplicate visual index with six service-output summaries tied to official service routes; no invented named product or specification is asserted.
- Added 10 editable placeholder profile records and an individual profile interaction, all explicitly labeled sample content.
- Added Gallery and route metadata to shared navigation/footer/SEO.
- No project files or protected hero media were deleted or overwritten.

## Still required before acceptance

- Rework Home/About/Services/Contact and shared header/footer to meet the user’s rejected-design feedback across the complete site.
- Replace Home's unverified map labels/decorations without changing the protected hero video placement or implementation.
- Build a genuine cloth/deformable portrait interaction or document an honest optimized alternative.
- Implement and inspect distinct route-level 3D motion and product selection details.
- Produce verified 30–40-reference research and the required source audit / asset inventory / final report.
- Run real browser interaction, desktop/tablet/mobile, console and route-refresh checks. A build/unit pass alone is not completion.

## Evidence status

At this point the React/Vite production build succeeds, and the client unit suite passed 18 tests. Build emits a large Three.js chunk warning. No actual browser QA is recorded here; do not describe this implementation as accepted or complete.
