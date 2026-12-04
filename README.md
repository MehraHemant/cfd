# Vistaar Media / Chalti Firti Dukan website

Next.js site. Page content (text, images, team, services, case studies, contact details, home page SEO) is managed in [Sanity](https://www.sanity.io), edited in the Sanity Studio at **`/studio`** of this same app. Blog posts come from Cosmic.

```
src/app/(frontend)/          website pages
src/app/studio/[[...tool]]/  Sanity Studio at /studio
sanity.config.js             Studio configuration
src/sanity/env.js            project id / dataset from env
src/sanity/lib/              client, GROQ queries, image + rich text helpers
src/sanity/schemaTypes/      content types editors see in the Studio
```

## Environment

One `.env` for everything (see `.env.example`); on Vercel add the same variables under Project → Settings → Environment Variables.

```
NEXT_PUBLIC_SITE_URL=https://your-domain
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_REVALIDATE_SECRET=
NEXT_PUBLIC_COSMICJS_BUCKET_SLUG=
NEXT_PUBLIC_COSMICJS_READ_KEY=
```

## First-time setup

**CORS:** in https://www.sanity.io/manage → your project → API → CORS origins, add `http://localhost:3000` and your live domain (e.g. `https://vistaar.media`), each with **Allow credentials** ticked. Without this the Studio can't log in.

**Refresh on publish:** the site caches Sanity content until something is published. In sanity.io/manage → your project → API → Webhooks → Create webhook:

| Setting | Value |
| --- | --- |
| URL | `https://<your-domain>/api/revalidate` |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | *(leave empty)* |
| Projection | `{_type}` |
| HTTP method | POST |
| Secret | the same value as `SANITY_REVALIDATE_SECRET` |

Blog posts (Cosmic) don't need this: the blog pages refresh at most every 60 seconds (`revalidate = 60`).

## Day to day

```bash
npm run dev   # site on http://localhost:3000, Studio on http://localhost:3000/studio
```

Published changes appear on the next page visit (via the webhook above). The webhook can't reach your local machine, so in local development restart `npm run dev` if a published change doesn't show.

## Where content lives in the Studio

The Studio sidebar is organised by page. Inside each page, sections are listed in the order they appear on the site.

| Studio sidebar | What's in it |
| --- | --- |
| Home page → Page sections | 1. Banner slider, 3. Feature image, 4. Team heading, 5. Services (cards, images, brand name), 6. Testimonials, 7. Partner logos, 8. Contact text, Google & social sharing |
| Home page → Intro section | "Humari Pehchan" block (also shown on the CFD page) |
| Home page → Team members | The team carousel (drag to reorder) |
| CFD page → Page sections | Store slides, section headings, costing plan images, Google & social sharing |
| CFD page → Intro section | Same "Humari Pehchan" block as on the Home page |
| CFD page → Benefits / Case studies | The cards in those sections (drag to reorder) |
| BTL / ATL / Digital Marketing page | Page heading and Google & social sharing, + the services listed on it (drag to reorder) |
| Blog page | Banner, headings and Google & social sharing of /blog (posts are in Cosmic; each post's title, text and cover image are used for its Google listing) |
| Header, footer & SEO defaults | Logo, emails, phones, address, social links, default tab title, Google description, keywords and share image |

## SEO

Every page has a **Google & social sharing** block in the Studio (title, description, keywords, share image, hide from Google). Empty fields fall back to *Header, footer & SEO defaults*. Each page also gets a canonical link, Open Graph and X (Twitter) preview tags. `/sitemap.xml` and `/robots.txt` are generated automatically; `/studio` and `/api` are excluded from Google.

Set `NEXT_PUBLIC_SITE_URL` to the live domain so links in the sitemap and previews are correct (on Vercel it falls back to the project's production domain). After going live, submit `https://<your-domain>/sitemap.xml` in Google Search Console.
