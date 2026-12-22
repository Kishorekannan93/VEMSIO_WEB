# API documentation

Base path: `/api` (local API origin `http://localhost:5000`). JSON responses use UTF-8. The API uses Helmet, exact-origin CORS allowlisting, Morgan request logs, a 20 KB JSON limit, and JSON error responses.

## `GET /api/health`

`200 { "status": "ok", "database": "connected" | "not_configured" | "unavailable" }`

This confirms that the HTTP process is responding. Database status is provided separately; it does not expose URI or host details.

## `POST /api/contact`

Rate limit: 5 requests per IP per 15 minutes (in-memory single-process store).

Request JSON:

```json
{
  "name": "Example Name",
  "email": "person@example.com",
  "phone": "+91 9876543210",
  "message": "Please contact me about a mapping requirement.",
  "consent": true
}
```

Fields are validated server-side with Zod, trimmed, bounded, and unknown properties rejected. With MongoDB connected, the record is stored in `contactinquiries` and the API returns `201` with a generated reference. It does not email the visitor or VEMSIO. Without a ready database it returns `503`; invalid input returns `400`; rate limiting returns `429`.

Other paths return JSON `404`. Malformed JSON returns `400`; bodies over 20 KB return `413`; disallowed origins return `403`. Production errors do not include stack traces.
