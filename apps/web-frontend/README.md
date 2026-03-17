# Web Frontend (Angular + Tailwind)

This module is reserved for the Angular application that renders the live map.

## Planned Responsibilities

- map view with clustered circles
- realtime updates from integration API (SSE)
- article detail panel and filtering (time/category/source/confidence)

## Suggested Bootstrap Command

```bash
npx @angular/cli@latest new web-frontend --directory . --routing --style css --skip-install
```

After bootstrap:

```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```
