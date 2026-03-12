# Sanity Dashboard Setup (Step-by-Step)

Use this guide to connect this Vite + React SPA to Sanity from scratch.

## 1) Create or log in to your Sanity account

1. Open: https://www.sanity.io/
2. Click **Log in** (top-right).
3. Choose your sign-in method (GitHub / Google / email).
4. After login, open the **Sanity Manage** dashboard: https://www.sanity.io/manage

## 2) Create a Sanity project

1. In Manage, click **Create project**.
2. Enter a project name (example: `portfolio-content`).
3. Select organization (or personal account).
4. Finish project creation.

## 3) Create dataset(s)

1. Open your project in Manage.
2. Go to **Datasets** in the left menu.
3. Click **Create dataset**.
4. Recommended dataset name: `production`.
5. (Optional) Create `development` dataset for local testing.

## 4) Get environment values for this app

From the same project in Sanity Manage:

1. Go to **API**.
2. Copy **Project ID**.
3. Note dataset name created above (for example `production`).
4. Set API version manually as a date string (example: `2024-01-01`).

### Important: where to find Sanity API version

Sanity API version is **not shown as a single value in the dashboard** like Project ID.
You usually choose it yourself as a date string (`YYYY-MM-DD`) in code/env.

Recommended approach:

- Use a fixed date like `2024-01-01` for stability.
- Update it only when you intentionally adopt newer API behavior.
- Keep the same value across local + production.

Official format reference: `apiVersion: 'YYYY-MM-DD'` in Sanity client config.

Create `.env` in this project from `.env.example` and fill:

```env
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-01-01
```

## 5) Configure CORS for local + production frontend

1. In Sanity Manage, open **API** → **CORS origins**.
2. Add local origin: `http://localhost:5173`
3. Add production origin: `https://your-domain.com`
4. Save changes.

## 6) Add project schema types into your Sanity Studio

This repository includes schema files:

- `src/sanity/schemaTypes/blog.ts`
- `src/sanity/schemaTypes/caseStudy.ts`
- `src/sanity/schemaTypes/index.ts`

If your Studio is in another repo, copy these schema definitions there and register them in your Studio `schemaTypes` export.

## 7) Create your first document (example blog)

1. Open Sanity Studio for your project.
2. Click **Create new** → **Blog**.
3. Fill required fields:
   - `title`
   - `slug` (auto-generate from title)
   - `publishedAt`
4. Fill optional fields:
   - `excerpt`, `mainImage`, `body`, `isPopular`, SEO fields
5. Click **Publish**.

## 8) Verify in this frontend

1. Start the app:

```bash
npm run dev
```

2. Visit:
   - `/blog` for list view
   - `/blog/<your-slug>` for detail view
   - `/case-studies` and `/case-studies/<your-slug>` for case studies
   - `/ai-products` and `/ai-products/<your-slug>` for AI products


## 9) (Optional) Create first case study document

1. In Sanity Studio, click **Create new** → **Case Study**.
2. Fill required fields (`title`, `slug`, `publishedAt`) and optional metadata.
3. Publish and verify on `/case-studies`.
