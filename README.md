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
│   └── integration-api/        # Spring Boot integration API (scaffold docs)
├── infra/
│   └── docker-compose.yml      # Local infra stack
└── docs/
    └── architecture/
```

## Current Status

- scraper service moved to its own repository: https://github.com/Zibeo1/bhsignal-scraper
  (Klix + crna-hronika RSS ingestion, location extraction, outbox webhook delivery)
- integration API and frontend prepared as clean modules for next step

## Quick Start (Scraper)

The scraper now lives in its own repository:
https://github.com/Zibeo1/bhsignal-scraper

Then trigger a scrape run:

```bash
curl -X POST http://localhost:8081/api/v1/scrape/run
```

Read normalized news data:

```bash
curl "http://localhost:8081/api/v1/news?limit=20"
```
