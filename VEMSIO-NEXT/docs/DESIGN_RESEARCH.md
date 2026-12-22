# Design research

## Scope and evidence

This page records the available research notes from the preceding official-site and implementation audit. The source pages below were opened or otherwise inspected in that audit, with direct interaction/technical sources distinguished from visual directories. The 30–40 fully opened-reference requirement in the master prompt is **not yet satisfied**; no reference count is inflated by search-result titles. No third-party code or imagery is copied into the project.

## Engineering references inspected

| Reference | URL | Relevant behavior / approach | VEMSIO learning | Adaptation and limits |
|---|---|---|---|---|
| Three.js examples | https://threejs.org/examples/ | Live collection of camera, terrain, raycast, points and material demos | A real spatial scene can explain capture-to-model transformations | Use one route-local scene, lazy-load and dispose resources; do not turn every section into WebGL |
| Three.js canvas texture | https://threejs.org/examples/webgl_materials_texture_canvas.html | Canvas-backed texture applied to a rendered surface | Texture layers can communicate mapped imagery | No custom imagery or borrowed code without license review |
| GSAP ScrollTrigger | https://gsap.com/docs/v3/Plugins/ScrollTrigger/ | Scroll progress, scrub, pin, refresh, fast scrolling | Tie scene state to native scroll and ensure reverse/resize behavior | Keep pin only where it materially aids story; clean up context |
| GSAP cheat sheet | https://gsap.com/cheatsheet/gsap-3-cheat-sheet.pdf | Timeline/tween API reference | Prefer explicit timelines over many unrelated effects | Documentation, not a visual template |
| React Three Fiber introduction | https://r3f.docs.pmnd.rs/getting-started/introduction | React 19 / R3F 9 setup and declarative scene concepts | Existing vanilla Three.js avoids an unnecessary stack migration | No additional dependency required for existing project |
| R3F performance | https://r3f.docs.pmnd.rs/advanced/scaling-performance | On-demand rendering and instancing guidance | Pause or limit inactive rendering | Existing Three.js renderer can follow equivalent principles |
| Lenis README | https://github.com/darkroomengineering/lenis/blob/main/README.md | Native-scroll integration and coordinated GSAP ticker | Keep one scroll clock if smooth scrolling is adopted | Existing native scroll is preferred unless a demonstrated need appears |
| web.dev motion accessibility | https://web.dev/learn/accessibility/motion | Reduced-motion user preference | Keep all essential information available without motion | Implemented scenes must have meaningful static alternatives |
| web.dev CSS transitions | https://web.dev/learn/css/transitions | Transition properties and reduced-motion considerations | Animate transform/opacity selectively | Avoid blanket transitions and avoid motion-only content |
| web.dev accessibility | https://web.dev/learn/design/accessibility | Keyboard focus and accessibility fundamentals | Strong focus visibility and semantic controls | Design for keyboard and touch from the beginning |
| Awwwards mobile excellence | https://www.awwwards.com/mobile-excellence-guidelines.pdf | Mobile usability review principles | Test tap access, media weight and layout behavior at narrow widths | Evaluation guide; not a source of design assets |
| Three.js examples index | https://threejs.org/examples/ | Examples are independently inspectable and technically concrete | Prototype a single terrain/point-cloud narrative | Avoid claiming a specific demo was integrated |

## Visual and storytelling references inspected

| Reference | URL | Relevant visual/interaction | VEMSIO learning | Adaptation and limits |
|---|---|---|---|---|
| SiteInspire Photography | https://www.siteinspire.com/websites/category/photography | Image-led compositions and varied gallery pacing | Let image hierarchy guide gallery rhythm | Directory only; inspect individual source sites before borrowing |
| SiteInspire Editorial | https://www.siteinspire.com/websites/category/editorial | Long-form typography and content pacing | Build a readable company story with intentional whitespace | Do not copy a specific publication layout |
| SiteInspire Web & Interactive | https://www.siteinspire.com/websites/category/web-and-interactive-design | Interactive work collection | Use interaction as navigation/storytelling | Directory reference; individual sites need their own verification |
| SiteInspire Portfolio | https://www.siteinspire.com/websites/category/portfolio | Project-led portfolio presentations | Make actual supplied technical visuals primary | Do not invent project names or clients |
| Behance Planetono | https://www.behance.net/gallery/245955521/Planetono | Scroll narrative with 3D scene changes | Reveal spatial process in clear stages | Performance and responsive fallbacks required |
| Behance Radugadesign Digital Space | https://www.behance.net/gallery/19315735/Radugadesign-Digital-Space | Interactive 3D information space | Explore depth as a navigation aid | Do not transplant the visual identity |
| Arc Marumo / Mesh3D Gallery | https://www.mesh3d.gallery/website/arc-marumo | Curved image display, keyboard carousel, shader-led movement | Images can have a strong spatial frame and keyboard controls | Keep image aspect ratio and a conventional accessible fallback |
| Mesh3D metrics case study | https://dokle.design/awards/mesh3d-metrics-page-threejs-scroll | Scroll-based 3D page and usability trade-offs | Cinematic framing needs legible content controls | Do not sacrifice native scroll clarity |
| Hubtown | https://hubtown.co.in/ | B2B real-estate story, structured sections and project navigation | Pair visual chapters with clear wayfinding | Avoid borrowing real-estate motifs irrelevant to geospatial services |
| Sleep Well Creatives | https://sleep-well-creatives.com/ | Editorial interactive story | Use deliberate scroll rhythm rather than uniform sections | Adapt pacing, not visual language |
| Dogstudio | https://dogstudio.co/ | Agency navigation, showreel and hierarchy | Shared chrome can be expressive while remaining usable | Keep sound optional; don't reproduce branding |
| Oryzo by Lusion | https://oryzo.ai/ | Product hero and one-object explanation | One dominant visual can clarify a product story | VEMSIO has service deliverables, not a verified named product catalog |
| IVRESS | https://brand.ivress.co.jp/ | Chapter-based interactive brand narrative | Give About a progression with clear sections | Do not copy its brand styling or replace factual company content |
| Shopify Editions Spring 2026 | https://www.shopify.com/editions/spring2026 | High-density product updates with domain navigation | Organize deliverables by capability, not a repetitive card wall | VEMSIO output descriptions must stay within public source claims |
| VanMoof / RESN case study | https://assets.awwwards.com/awards/gallery/2020/10/resn-vanmoof.pdf#page=5 | Product reveal and AR case study | Interaction should make a real object easier to understand | Case study only; no borrowed assets/code |
| Creative Bloq parallax overview | https://www.creativebloq.com/web-design/parallax-scrolling-1131762 | Retrospective on parallax storytelling | Depth is useful when it supports narrative | Article is secondary; avoid heavy motion and scroll hijacking |

## Official VEMSIO source pages inspected

| Page | URL | Design/content relevance | Adaptation |
|---|---|---|---|
| Home | https://www.vemsio.com/ | Industry coverage, services, “Our Products” unlabeled image set, conflicting experience statement | Preserve published capabilities, flag conflicting years, do not make fake projects |
| About | https://www.vemsio.com/about/ | Who We Are, mission, motto, claims and contact details | Use actual copy; employee data remains explicit placeholders until supplied |
| Services | https://www.vemsio.com/services/ | Six service lines and service summaries | Use these as capability taxonomy |
| Contact | https://www.vemsio.com/contact/ | Public channels and contact form | Do not invent social URLs or imply unverified form delivery |
| Photogrammetry | https://www.vemsio.com/photogrammetry/ | Orthophoto, triangulation, stereo compilation and elevation outputs | Product page can describe these deliverable types |
| TLS / MLS | https://www.vemsio.com/tlsmls/ | Mapping, point-cloud classification, high-resolution 3D data | Use source-level descriptions only |
| 3D Modeling | https://www.vemsio.com/3d-modeling/ | Mesh/reality models, GIS/CAD formats and city-model integration | Avoid unsupported accuracy/performance claims |
| BIM / CAD | https://www.vemsio.com/bimcad/ | As-built models and Revit, ReCap, AutoCAD references | Keep tool names tied to official wording |

## Direction selected from research

Use a shared green/white identity with Space Grotesk display, Manrope body and DM Mono utility text already imported in the project. Keep the Home hero video in place. Use section-specific composition and continuous typography/color rules; use scroll-linked Three.js only for the existing About transformation journey and other scenes only after real browser inspection. Gallery gets an asymmetric archive with keyboard/touch image viewing; Products represents published deliverable types because no standalone catalog is verified. Use native scroll and `prefers-reduced-motion` fallbacks. Avoid decorative coordinate text, faux project annotations, generic card repetition, and unverified people imagery.

## Outstanding research work

The user’s 30–40-reference acceptance gate is not met. Additional direct opens and technical verification are required before reporting research complete. In particular, individual Awwwards, Godly, Dribbble, Spline, GitHub, geospatial and navigation/footer references must be inspected rather than counted from directory/search result pages.
