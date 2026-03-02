# Sanity Studio (in-repo)

This folder is a standalone Sanity Studio so you can add/edit Blog and Case Study content for the frontend app.

## 1) Install

```bash
cd studio
npm install
```

## 2) Configure env

```bash
cp .env.example .env
```

Update values if needed:

- `SANITY_STUDIO_PROJECT_ID`
- `SANITY_STUDIO_DATASET`

## 3) Run local studio

```bash
npm run dev
```

Open the URL shown by Sanity CLI (usually `http://localhost:3333`).

## 4) Add content

- Click **Blog** -> **Create new** -> fill fields -> **Publish**
- Click **Case Study** -> **Create new** -> fill fields -> **Publish**

## 5) Optional deploy

```bash
npm run deploy
```

After deploy, add the generated studio URL in Sanity Manage -> Studios -> Add studio host.
