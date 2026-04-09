import { HttpClient, HttpParams } from '@angular/common/http';
import { Inject, Injectable, NgZone } from '@angular/core';
import { Observable, Subject, catchError, map, of } from 'rxjs';

import { API_BASE_URL } from '../config/api-base-url.token';
import { NewsItem, NewsListResponse, NewsStreamEvent } from '../models/news-item.model';

interface RawListResponse {
  items: unknown[];
  nextSince: string | null;
}

interface ListQuery {
  category?: string;
  location?: string;
  limit?: number;
  from?: string;
  to?: string;
}

function toNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function toStringOrNull(value: unknown): string | null {
  return typeof value === 'string' ? value : null;
}

function mapRawItem(raw: any): NewsItem {
  return {
    id: String(raw.id ?? raw.sourceArticleId ?? crypto.randomUUID()),
    source: String(raw.source ?? 'unknown'),
    sourceArticleId: String(raw.sourceArticleId ?? raw.source_article_id ?? ''),
    title: String(raw.title ?? ''),
    summary: String(raw.summary ?? ''),
    url: String(raw.url ?? '#'),
    category: toStringOrNull(raw.category),
    author: toStringOrNull(raw.author),
    imageUrl: toStringOrNull(raw.imageUrl ?? raw.image_url),
    publishedAt: String(raw.publishedAt ?? raw.published_at ?? new Date().toISOString()),
    scrapedAt: toStringOrNull(raw.scrapedAt ?? raw.scraped_at),
    locationTagRaw: toStringOrNull(raw.locationTagRaw ?? raw.location_tag_raw),
    locationName: toStringOrNull(raw.locationName ?? raw.location_name),
    latitude: toNumber(raw.latitude),
    longitude: toNumber(raw.longitude),
    locationConfidence: toNumber(raw.locationConfidence ?? raw.location_confidence) ?? 0,
    precision: String(raw.precision ?? 'unknown'),
    updatedAt: String(raw.updatedAt ?? raw.updated_at ?? new Date().toISOString()),
  };
}

@Injectable({
  providedIn: 'root',
})
export class NewsApiService {
  constructor(
    private readonly http: HttpClient,
    private readonly zone: NgZone,
    @Inject(API_BASE_URL) private readonly apiBaseUrl: string,
  ) {}

  listNews(query: ListQuery = {}): Observable<NewsListResponse> {
    let params = new HttpParams();

    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });

    return this.http.get<RawListResponse>(`${this.apiBaseUrl}/api/v1/news`, { params }).pipe(
      map((response) => ({
        items: Array.isArray(response.items) ? response.items.map((item) => mapRawItem(item)) : [],
        nextSince: response.nextSince,
      })),
      catchError(() =>
        of({
          items: [],
          nextSince: null,
        }),
      ),
    );
  }

  streamNews(): Observable<NewsStreamEvent> {
    const stream$ = new Subject<NewsStreamEvent>();
    const eventSource = new EventSource(`${this.apiBaseUrl}/api/v1/stream/news`);

    const forwardEvent = (event: MessageEvent<string>) => {
      this.zone.run(() => {
        try {
          const parsed = JSON.parse(event.data);
          if (!parsed.data) {
            return;
          }
          stream$.next({
            eventType: String(parsed.eventType ?? parsed.event ?? 'news.updated'),
            emittedAt: String(parsed.emittedAt ?? new Date().toISOString()),
            data: mapRawItem(parsed.data ?? parsed),
          });
        } catch {
          // ignore malformed events
        }
      });
    };

    eventSource.onmessage = forwardEvent;
    eventSource.addEventListener('news.created', forwardEvent as EventListener);
    eventSource.addEventListener('news.updated', forwardEvent as EventListener);

    eventSource.onerror = () => {
      this.zone.run(() => {
        stream$.complete();
      });
      eventSource.close();
    };

    return new Observable<NewsStreamEvent>((observer) => {
      const subscription = stream$.subscribe(observer);
      return () => {
        subscription.unsubscribe();
        eventSource.close();
      };
    });
  }
}
