# Design system

## Visual direction

Bright and spacious with white, warm-paper and pale-green surfaces. Primary green `#08783C` anchors buttons and emphasis; forest green `#073D25` is used for headings and selective contrast. Soft green `#E5F3E8`, lime `#7ED957`, copper `#D97736`, ink `#102219` and muted text `#65746B` remain in the token set. The footer and CTA use light surfaces; original survey imagery is allowed its native darker technical palette.

## Typography and layout

Space Grotesk for display, Manrope for body/UI, and DM Mono for compact coordinate/mapping labels. Responsive type uses `clamp()`. Layouts use a 1320px maximum content width, fluid section spacing and route-specific compositions; technical assets retain their 16:9/3:2 proportions. Header navigation and footer links use readable 13–14px text.

## Components and motion

Shared elements include sticky Header, accessible mobile navigation/dropdown, Footer, Buttons, CTA, Visual, SectionTitle, ContactForm, GalleryControls and ServiceCards. Page styles are split across `Home.css`, `About.css`, `Services.css`, six service scene styles, `Products.css`, `Contact.css` and `NotFound.css`.

Each service has its own scene: photogrammetry terrain mesh, LiDAR point cloud/sweep, TLS/MLS scan rings, 3D model inspection, GIS map layers, and CAD/BIM wireframe geometry. Home uses the supplied mapping video with a still poster, layered contour lines and Framer Motion scroll depth. Services/Products use differentiated image compositions and interactive states. CSS motion and Framer Motion respect reduced-motion preferences; video playback is visibility-aware.

Technical visualizations are illustrative unless they come from the supplied VEMSIO technical drawings. Generated service art, including the TLS/MLS scanner scene, is disclosed as illustrative. No generic dark dashboard or unlabelled project claims are used.
