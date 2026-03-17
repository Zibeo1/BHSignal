## Variant 2 Integration (Webhook + Queue + SSE)

### Services

- `scraper-service`: ingests Klix news and produces normalized location-aware events.
- `integration-api`: receives webhook events, validates and stores map-ready data.
- `web-frontend`: subscribes to live updates and renders circles on map.

### Data Flow

1. Scraper pulls `https://www.klix.ba/rss` on schedule.
2. Each article is normalized and location-resolved.
3. News item is stored in scraper database.
4. Outbox event is created in same transaction boundary.
5. Dispatcher posts signed webhook to integration API.
6. Integration API stores and broadcasts updates over SSE.
7. Frontend updates map circles incrementally.

### Reliability Rules

- Idempotency key: `source + sourceArticleId`
- Outbox retry: exponential backoff
- Failed webhook events remain queryable
- Replay supported through scraper `GET /api/v1/news?since=...`

### Security

- HMAC signature header: `X-Signature-256`
- Event id header: `X-Event-Id`
- Optional API key header between services

### Next Steps

- Implement Spring Boot webhook intake endpoint.
- Add RabbitMQ in integration-api for fanout processing.
- Add SSE endpoint for frontend live updates.
