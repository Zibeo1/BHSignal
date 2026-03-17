# Integration API (Spring Boot)

This service will be the canonical read model for the frontend.

## Planned Responsibilities

- receive signed webhook events from scraper-service
- validate signature + idempotency
- persist normalized geo-news data in Postgres/PostGIS
- expose map query APIs (`/news`, `/clusters`)
- broadcast live updates via SSE

## Suggested Starter Dependencies

- Spring Web
- Spring Data JPA
- PostgreSQL Driver
- Spring Validation
- Spring Actuator
- Spring WebSocket (optional if SSE + WS hybrid)

## Contract Inputs

- `POST /api/v1/webhooks/news` (scraper events)
- headers: `X-Event-Id`, `X-Signature-256`
