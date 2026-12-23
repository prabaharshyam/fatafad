# Fatafad

The Fatafad website and the Fatafad app, in one Next.js project.

| Address | What it is | Who can open it |
|---|---|---|
| `/` and all other pages | Public website | Everyone |
| `/app` | The tool: Brand, Rival ads, Brief, Studio, Ship | Password (`APP_PASSWORD`) |
| `/api/*` | AI steps, which cost money | Password, except `/api/lead` |

## Run it

Needs Node 22.18 or later.

```bash
npm install
```

```bash
npm run dev
```

Copy `.env.example` to `.env.local` and fill it in. In production, `/app` stays closed until `APP_PASSWORD` is set, and the enquiry form shows an error until `LEADS_WEBHOOK_URL` is set.

## Where things are

- `lib/site.ts`: example ads, plans, FAQ. `lib/pages.ts`: categories, comparisons, guides. `lib/formats.ts`: ad formats, also used when writing briefs.
- `lib/tools.ts`: the sums behind the free tools and the 2027 festival dates.
- `components/site/motion.tsx`: the scroll engine. `app/(site)/scenes.css`: the 3D scenes.
- `app/(site)`: website pages. `app/(tool)`: the app.

## Before launch

- Have a lawyer read `/privacy` and `/terms`, and add the company's legal name and address.
- Have native speakers check the example ads in `lib/site.ts`.

Tests: `npm test`. Every example brand on the site is made up.
