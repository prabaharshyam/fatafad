# Fatafad

The Fatafad website and the Fatafad app, in one Next.js project.

| Address | What it is | Who can open it |
|---|---|---|
| `/` and all other pages | Public website | Everyone |
| `/app` | The tool: rival ads, templates, video clips, image ads | Password (`APP_PASSWORD`) |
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

- `lib/site.ts`: plans, FAQ, the five eras. `lib/pages.ts`: categories, comparisons, guides. `lib/formats.ts`: ad formats, also used when writing briefs.
- `lib/tools.ts`: the sums behind the free tools and the 2027 festival dates.
- `components/site/motion.tsx`: the scroll engine. `app/(site)/scenes.css`: the 3D scenes.
- `lib/templates.ts`: the clip templates, the AI-made people and places, and how templates are ranked. Pictures are in `public/clips`, each a 2 by 2 sheet of frames, with half-size copies in `public/clips/s`.
- `lib/clip.ts`: draws a clip on a canvas and exports it as a silent 1080 × 1920 video or a GIF. Every clip carries a “Made with AI” label.
- `lib/learn.ts` and `components/learner.tsx`: the learning loop.
- `app/(site)`: website pages. `app/(tool)`: the app.

## How it learns

While the app is open, any rival ad that has run 45 days or more is turned into a template. Only the structure is kept. Each ad costs one AI call, up to 12 a visit, and it can be switched off on the Templates page.

- **Google:** set `SERPAPI_KEY` and each rival is looked up once a week.
- **Meta:** Meta’s ad API returns commercial ads only if they also ran in the EU, and automated collection needs Meta’s permission. The app reminds you to check each rival weekly and reads the screenshots you paste.
- **Memes and reels:** add screenshots on the Templates page. The format is kept, and the person in the picture is replaced with one of ours.

What it learns is saved in that browser. Sharing it between people needs a database.

## Before launch

- Have a lawyer read `/privacy` and `/terms`, and add the company's legal name and address.
- Have native speakers check the example lines in `lib/templates.ts` and `lib/formats.ts`.

Tests: `npm test`. Every example brand on the site is made up.

## Design

`DESIGN.md` holds the look and the reasons for it. The design skills in `.claude/skills` load by themselves in Claude Code. Each keeps its own licence.
