## Scraper -> Integration API Webhook Contract (v1)

### Endpoint

- `POST /api/v1/webhooks/news`

### Headers

- `Content-Type: application/json`
- `X-Event-Id: <uuid>`
- `X-Signature-256: sha256=<hex-hmac>`

### Body

```json
{
  "eventType": "news.created",
  "occurredAt": "2026-03-17T19:35:10Z",
  "source": "klix-scraper",
  "data": {
    "source": "klix",
    "sourceArticleId": "260317188",
    "title": "...",
    "summary": "...",
    "url": "...",
    "publishedAt": "2026-03-17T18:54:00Z",
    "category": "BiH",
    "author": "D. R.",
    "imageUrl": "https://...jpg",
    "locationTagRaw": "sarajevu",
    "locationName": "Sarajevo",
    "latitude": 43.8563,
    "longitude": 18.4131,
    "locationConfidence": 0.91,
    "precision": "city",
    "updatedAt": "2026-03-17T19:35:10Z"
  }
}
```

### Verification

- receiver recreates HMAC SHA256 over raw body using shared secret
- receiver validates idempotency using `X-Event-Id`
