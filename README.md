# Portfolio website design

This project is a Vite + React SPA portfolio with Sanity-powered blog and case study content.

## Running the code

1. Install dependencies:

```bash
npm install
```

2. Create your env file:

```bash
cp .env.example .env
```

3. Add Sanity values in `.env`:

- `VITE_SANITY_PROJECT_ID`
- `VITE_SANITY_DATASET`
- `VITE_SANITY_API_VERSION`
- `SITE_URL` (optional, defaults to `https://www.vijaywade.com`) for sitemap canonical URLs

4. Start dev server:

```bash
npm run dev
```

## Sanity integration


### Full Sanity dashboard walkthrough

For a complete step-by-step guide (login, project setup, dataset creation, getting env values, CORS, and creating first documents), follow:

- `docs/SANITY_DASHBOARD_SETUP.md`


### Content models

Schemas are available in `src/sanity/schemaTypes`:

- `blog`
- `caseStudy`

Use these schema definitions in your Sanity Studio config.

### CORS setup

In your Sanity project settings, allow these origins:

- `http://localhost:5173`
- Your production domain

### Routes

- `/blog`
- `/blog/:slug`
- `/case-studies`
- `/case-studies/:slug`
- `/ai-products`
- `/ai-products/:slug`

### Deployment notes

- Set all `VITE_SANITY_*` vars in your hosting provider.
- Set `SITE_URL` to your production domain so the sitemap uses the correct canonical base.
- Ensure your Sanity dataset has published blog/caseStudy documents.
- Sanity CDN (`useCdn: true`) is enabled for fast reads.

### Sitemap

- Generate/update `public/sitemap.xml` with `npm run sitemap` (runs automatically before `npm run build`).
- The script pulls ai product slugs from Sanity when network access is available; otherwise it falls back to static routes and logs a warning.


### Important: Sanity API version

Sanity `apiVersion` is date-based (`YYYY-MM-DD`) and is typically **set by you** (not copied from one fixed dashboard field).
A safe default is `2024-01-01`, and you should keep it fixed until you intentionally upgrade.
