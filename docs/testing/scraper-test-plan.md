## Scraper Test Plan

### Automated

- `test_klix_rss_client.py`: validates RSS parsing and source article id extraction.
- `test_location_resolver.py`: validates location extraction and category fallback.
- `test_scraper_service.py`: validates insert, dedupe behavior, and outbox enqueueing.

### Manual Smoke Test

1. Start service: `uvicorn app.main:app --reload --port 8081`
2. Check health: `curl http://localhost:8081/health`
3. Trigger scrape: `curl -X POST http://localhost:8081/api/v1/scrape/run`
4. Fetch results: `curl "http://localhost:8081/api/v1/news?limit=10"`
5. Inspect outbox: `curl http://localhost:8081/api/v1/outbox/status`

### Webhook Test

1. Run local webhook stub: `python3 services/scraper-service/tools/mock_webhook_receiver.py`.
2. Set `WEBHOOK_TARGET_URL` and `WEBHOOK_SECRET`.
3. Trigger scrape again.
4. Confirm incoming events contain `X-Event-Id` and `X-Signature-256` headers.
