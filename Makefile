.PHONY: scraper-install scraper-test scraper-run

scraper-install:
	cd services/scraper-service && python3 -m pip install '.[test]'

scraper-test:
	cd services/scraper-service && pytest

scraper-run:
	cd services/scraper-service && uvicorn app.main:app --reload --port 8081
