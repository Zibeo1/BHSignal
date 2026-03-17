# GeoNews Platform

GeoNews is a multi-service platform that maps live news by location.

This repository is organized for the Variant 2 integration model:

- scraper service with its own database
- webhook delivery to integration API
- queue/outbox style reliability
- frontend consuming normalized geo-news data

## Repository Structure

```
.
├── apps/
│   └── web-frontend/           # Angular + Tailwind (frontend workspace)
├── services/
│   ├── integration-api/        # Spring Boot integration API (scaffold docs)
│   └── scraper-service/        # Klix scraper service (implemented)
├── infra/
│   └── docker-compose.yml      # Local infra stack
└── docs/
    └── architecture/
```

## Current Status

- scraper service implemented with:
  - Klix RSS ingestion
  - location extraction + coordinates from local catalog
  - dedicated database
  - outbox webhook delivery with retry/backoff
  - API for news feed and operational endpoints
- integration API and frontend prepared as clean modules for next step

## Quick Start (Scraper Only)

```bash
cd services/scraper-service
python3 -m pip install '.[test]'
pytest
uvicorn app.main:app --reload --port 8081
```

Then trigger a scrape run:

```bash
curl -X POST http://localhost:8081/api/v1/scrape/run
```

Read normalized news data:

```bash
curl "http://localhost:8081/api/v1/news?limit=20"
```
