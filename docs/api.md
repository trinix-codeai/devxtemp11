# API Outline

## Current demo endpoints
- `GET /api/properties`
  - Returns all properties
- `GET /api/properties/[slug]`
  - Returns a property plus agent and office context
- `GET /api/agents`
  - Returns the agent directory
- `GET /api/dashboard`
  - Returns executive metrics, analytics, clients, and campaigns

## Production endpoints to add
- `POST /api/auth/login`
- `GET /api/me`
- `GET /api/listings`
- `POST /api/listings`
- `PATCH /api/listings/:id`
- `POST /api/listings/:id/media`
- `GET /api/clients`
- `POST /api/clients`
- `GET /api/transactions`
- `PATCH /api/transactions/:id/stage`
- `POST /api/documents/signature-request`
- `GET /api/reports/:id/export`

## Notes
- Protect portal routes with session-aware middleware
- Add rate limiting for public inquiry and authentication routes
- Validate uploads and normalize MLS payloads before persistence
