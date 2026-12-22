# Content inventory

Company name, public email addresses, phone, location, motto, About statements and service descriptions were transcribed or summarized from accessible pages on the public VEMSIO website. Exact copy was not duplicated where the original phrasing contained errors; technical meaning was kept at a summary level. See the source audit for pages unavailable to inspection.

The About page on the public site displays “20+ Years Experience” and “1000+ Projects Completed,” while the home page also displays “over 6 years of experience” in its company narrative. These claims conflict and were not reused as facts in this implementation. See `CONTENT_CONFLICTS.md`.

There are 15 product/gallery image entries on the live home page. Their visible labels and ordering are retained in the gallery interface (`12_11zon (1)`, then `1_11zon (1)` through `11_11zon (1)`, then `13_11zon (1)` through `15_11zon (1)`). Their image files and descriptive copy were not supplied. The gallery explicitly notes that its schematic visuals are not VEMSIO project images.

The Contact page preserves name, email, mobile number and message fields, and adds an explicit consent checkbox. The form posts to `POST /api/contact`. It reports success only after MongoDB persistence; without a connected database it displays an error and the public info email.
