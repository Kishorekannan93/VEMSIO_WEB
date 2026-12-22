# Performance report

No Lighthouse score, browser trace, bundle analyzer or Core Web Vitals measurement has been produced; no performance score is claimed.

## Implemented

- React route chunks remain lazy-loaded. Swiper is only loaded on Products; no Three.js/WebGL dependency was added.
- Four supplied PNG masters are preserved but not copied into the public build. Optimized JPEG derivatives (0.21–0.44 MB each) are served instead. Generated PNG masters remain in source assets; only JPEG derivatives are public.
- Non-critical imagery uses lazy loading and async decoding. Technical drawings preserve aspect ratio to avoid cropping their annotation content.
- The supplied 9.33 MB hero video is muted, metadata-preloaded, disabled for reduced-motion users, and paused when outside the viewport or when the tab is hidden. A local image poster remains visible when video playback is unavailable.
- Service motion uses CSS transforms/SVG contours and Framer Motion scroll mapping; no permanent animation canvas or per-frame WebGL loop is created.

## Follow-up

Google Fonts currently loads from its external CSS service; self-host fonts if deployment privacy/network policy requires it. Validate video encoding and mobile bandwidth in the target hosting/CDN environment, then measure LCP/CLS/INP and tune the hero media accordingly.
