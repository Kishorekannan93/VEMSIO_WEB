# Source audit

## Audit scope

The workspace contains the VEMSIO React/Vite client, Express API, route/page modules, reusable components, CSS, tests, package manifests, environment examples and Windows starter. The latest supplied attachment is a redesign brief, not a second source archive. The separate Lumen Roof attachment is an animation reference; its solar-brand copy and dark visual direction were not copied.

Audited the route configuration, all page entry points and shared page components, application/header/footer shell, page and global stylesheets, service/contact data, VideoBackground/Reveal components, frontend API client, package dependencies, current test suites, and every file under `client/public/images/`. The supplied raster and video files are recorded in [ASSET_INVENTORY.md](ASSET_INVENTORY.md); optimized served derivatives are kept under `client/public/images/`; unused original PNG working copies are excluded from the clean source package.

## Supplied prompts

| Attachment | Finding |
|---|---|
| `1b9c649b-4287-4f50-86a1-b98167c998d4/Pasted text.txt` | Full website redesign requirements: bright corporate presentation, unique page identities, service-specific visuals/motion, image handling, responsive layout, accessibility, performance and QA. |
| `b58b663b-40ff-4f98-b6ed-7477036ae083/Pasted text.txt` | Lumen Roof morning/night fog implementation prompt, used as a layered-animation architecture reference only. |

Neither text attachment embeds an additional application source tree. The source project and media were already available in the workspace.

## Public reference inspection

VEMSIO home, About, Services, Contact, Photogrammetry, LiDAR Processing, TLS/MLS, 3D Modeling, and BIM/CAD pages were inspected previously for route/content context. The GIS detail route was unavailable at that time; GIS copy therefore stays limited to the public Services overview description. The public home page listed fifteen gallery labels, retained in their published order. It did not supply the fifteen local gallery files in this workspace.

Public reference: [VEMSIO website](https://www.vemsio.com/).

## Design and content boundaries

- Preserve original page routes, service copy, company vision/mission statements, contact details, API form behavior and 15 gallery entries.
- Use the supplied VEMSIO survey, road plan and elevation visuals without presenting new stock/illustrative scenes as actual client projects.
- Generated service images are explicitly marked illustrative, including the locally served TLS / MLS scanner scene.
- No company facts, project counts or historical dates were invented. The public GIS detail page and original gallery media remain the only content/media gaps identified.

## Application/security scope

The existing Express/Mongoose implementation was retained. Review scope included environment validation, contact validation and persistence behavior, rate limiting, CORS, Helmet, error handling and API tests. This remains a code-level review and does not imply penetration testing or production deployment verification.
