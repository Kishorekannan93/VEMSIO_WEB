# Route inventory

| Path | Page | Component | Origin/content | SEO | Verification |
|---|---|---|---|---|---|
| `/` | Home | `Home` | Public home copy summarized; authored layout | Page-specific metadata | Unit route coverage |
| `/about/` | About | `About` | Public About content summarized | Page-specific metadata | Unit route coverage |
| `/services/` | Services | `Services` | Public services overview | Page-specific metadata | Unit route coverage |
| `/photogrammetry/` | Photogrammetry | `Service` | Public detail page inspected | Page-specific metadata | Unit route coverage |
| `/lidar-processing/` | LiDAR Processing | `Service` | Public detail page inspected | Page-specific metadata | Unit + browser direct-load/refresh |
| `/tlsmls/` | TLS / MLS | `Service` | Public detail page inspected | Page-specific metadata | Unit route coverage |
| `/3d-modeling/` | 3D Modeling | `Service` | Public detail page inspected | Page-specific metadata | Unit route coverage |
| `/gis/` | GIS | `Service` | Public overview copy; detail page inaccessible | Page-specific metadata | Unit route coverage |
| `/bimcad/` | BIM / CAD | `Service` | Public detail page inspected | Page-specific metadata | Unit route coverage |
| `/products/` | Products | `Products` | Fifteen public gallery labels/order retained; supplied and illustrative images used until originals are available | Page-specific metadata | Unit + responsive route audit |
| `/contact/` | Contact | `Contact` | Public contact details; API form | Page-specific metadata | Unit + browser unavailable-state coverage |
| `*` | Not found | `NotFound` | New branded fallback | Page-specific metadata | Unit route coverage |

Every route was loaded directly in Chrome and checked at the requested desktop/mobile viewport widths. No additional legacy route family or redirect was named by the supplied prompt. Page-specific title/description, Open Graph and canonical URLs use the public VEMSIO domain; confirm the canonical host before deployment.
