# Accessibility report

Implemented: semantic header/nav/main/footer, skip link, visible focus styling, mobile menu state and Escape handling, labelled contact fields, native required validation, form bounds, consent checkbox, gallery keyboard controls, status announcements, descriptive image alternatives and reduced-motion behavior for the intro, video, Framer Motion, service scenes and About WebGL/motion interactions. The About page keeps WebGL decorative and supplies image/CSS fallbacks.

The route audit directly loads all twelve routes at 320, 360, 375, 390, 425, 430, 768, 1024, 1280, 1440 and 1920px. It verifies the main heading, checks document width for horizontal overflow and records desktop/mobile screenshots. Unit tests cover route headings, navigation and contact validation; Playwright also covers About content, interactions and reduced-motion fallback.

This is not a WCAG conformance claim. No automated axe scan, contrast measurement, assistive-technology test or complete manual keyboard walkthrough has been performed.
